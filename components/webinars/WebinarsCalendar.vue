<template>
  <div class="calendar-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100 to-blue-100 text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'calendar-alt']"
              class="mr-2 text-purple-600"
            />
            <span class="font-semibold">Webinar Schedule</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Your Learning
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Calendar
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Stay organized with our interactive calendar. View upcoming sessions, plan your learning journey, and never miss an important webinar.
        </p>
      </div>

      <!-- Calendar Controls -->
      <div class="calendar-controls mb-8">
        <div class="calendar-nav">
          <button class="nav-btn" @click="previousMonth">
            <font-awesome-icon :icon="['fas', 'chevron-left']" />
          </button>
          <h3 class="calendar-title">{{ currentMonthYear }}</h3>
          <button class="nav-btn" @click="nextMonth">
            <font-awesome-icon :icon="['fas', 'chevron-right']" />
          </button>
        </div>
        
        <div class="view-toggle">
          <button
            class="toggle-btn"
            :class="{ active: calendarView === 'month' }"
            @click="setCalendarView('month')"
          >
            Month
          </button>
          <button
            class="toggle-btn"
            :class="{ active: calendarView === 'week' }"
            @click="setCalendarView('week')"
          >
            Week
          </button>
        </div>
      </div>

      <!-- Calendar Grid -->
      <div class="calendar-container">
        <div class="calendar-grid" v-if="calendarView === 'month'">
          <!-- Calendar Header -->
          <div class="calendar-header">
            <div class="day-header" v-for="day in daysOfWeek" :key="day">
              {{ day }}
            </div>
          </div>
          
          <!-- Calendar Days -->
          <div class="calendar-body">
            <div
              class="calendar-day"
              v-for="day in calendarDays"
              :key="day.date"
              :class="{
                'other-month': day.isOtherMonth,
                'today': day.isToday,
                'selected': day.isSelected,
                'has-events': day.events.length > 0
              }"
              @click="selectDate(day)"
            >
              <div class="day-number">{{ day.dayNumber }}</div>
              <div class="day-events">
                <div
                  class="event-dot"
                  v-for="event in day.events.slice(0, 3)"
                  :key="event.id"
                  :class="event.type"
                  :title="event.title"
                ></div>
                <div class="more-events" v-if="day.events.length > 3">
                  +{{ day.events.length - 3 }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Week View -->
        <div class="week-view" v-if="calendarView === 'week'">
          <div class="week-header">
            <div class="time-column"></div>
            <div class="week-day-header" v-for="day in weekDays" :key="day.date">
              <div class="week-day-name">{{ day.dayName }}</div>
              <div class="week-day-number">{{ day.dayNumber }}</div>
            </div>
          </div>
          
          <div class="week-body">
            <div class="time-slots">
              <div class="time-slot" v-for="hour in timeSlots" :key="hour">
                <div class="time-label">{{ hour }}</div>
                <div class="hour-events">
                  <div class="week-day-column" v-for="day in weekDays" :key="day.date">
                    <div
                      class="week-event"
                      v-for="event in getEventsForHour(day, hour)"
                      :key="event.id"
                      :class="event.type"
                      @click="viewEventDetails(event)"
                    >
                      {{ event.title }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Event Details Sidebar -->
      <div class="selected-date-events" v-if="selectedDate && selectedDateEvents.length > 0">
        <h4>Events for {{ formatSelectedDate }}</h4>
        <div class="event-list">
          <div
            class="event-item"
            v-for="event in selectedDateEvents"
            :key="event.id"
            :class="event.type"
          >
            <div class="event-time">{{ event.time }}</div>
            <div class="event-details">
              <div class="event-title">{{ event.title }}</div>
              <div class="event-speaker">{{ event.speaker }}</div>
              <div class="event-category">{{ event.category }}</div>
            </div>
            <button class="event-action-btn" @click="registerForEvent(event)">
              Register
            </button>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center mt-12">
        <button class="view-full-schedule-btn" @click="viewFullSchedule">
          <font-awesome-icon :icon="['fas', 'external-link-alt']" class="mr-2" />
          View Full Schedule
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface CalendarEvent {
  id: number
  title: string
  speaker: string
  category: string
  time: string
  type: string
  date: string
}

interface CalendarDay {
  date: string
  dayNumber: number
  isToday: boolean
  isSelected: boolean
  isOtherMonth: boolean
  events: CalendarEvent[]
}

interface WeekDay {
  date: string
  dayName: string
  dayNumber: number
  events: CalendarEvent[]
}

export default Vue.extend({
  name: 'WebinarsCalendar',
  data() {
    return {
      currentDate: new Date(),
      selectedDate: null as Date | null,
      calendarView: 'month',
      
      daysOfWeek: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      timeSlots: ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
      
      events: [
        {
          id: 1,
          title: 'Performance Management Mastery',
          speaker: 'Dr. Sarah Ahmed',
          category: 'Performance Management',
          time: '2:00 PM',
          type: 'webinar',
          date: '2024-12-20'
        },
        {
          id: 2,
          title: 'UAE Employment Law Updates',
          speaker: 'Mohammed Al-Rashid',
          category: 'Legal & Compliance',
          time: '10:00 AM',
          type: 'workshop',
          date: '2024-12-22'
        },
        {
          id: 3,
          title: 'Building Inclusive Teams',
          speaker: 'Lisa Thompson',
          category: 'Leadership',
          time: '3:00 PM',
          type: 'masterclass',
          date: '2024-12-25'
        },
        {
          id: 4,
          title: 'AI in Recruitment',
          speaker: 'James Park',
          category: 'HR Technology',
          time: '11:00 AM',
          type: 'webinar',
          date: '2024-12-28'
        },
        {
          id: 5,
          title: 'Remote Work Best Practices',
          speaker: 'Emma Wilson',
          category: 'Management',
          time: '1:00 PM',
          type: 'workshop',
          date: '2025-01-03'
        }
      ] as CalendarEvent[]
    }
  },
  computed: {
    currentMonthYear(): string {
      return this.currentDate.toLocaleDateString('en-US', { 
        month: 'long', 
        year: 'numeric' 
      })
    },
    
    calendarDays(): CalendarDay[] {
      const days: CalendarDay[] = []
      const year = this.currentDate.getFullYear()
      const month = this.currentDate.getMonth()
      
      // Get first day of month and last day of month
      const firstDay = new Date(year, month, 1)
      const lastDay = new Date(year, month + 1, 0)
      
      // Get first Sunday of the calendar view
      const startDate = new Date(firstDay)
      startDate.setDate(startDate.getDate() - startDate.getDay())
      
      // Generate 42 days (6 weeks)
      for (let i = 0; i < 42; i++) {
        const date = new Date(startDate)
        date.setDate(startDate.getDate() + i)
        
        const dateString = date.toISOString().split('T')[0]
        const dayEvents = this.events.filter(event => event.date === dateString)
        
        days.push({
          date: dateString,
          dayNumber: date.getDate(),
          isToday: this.isToday(date),
          isSelected: this.isSelectedDate(date),
          isOtherMonth: date.getMonth() !== month,
          events: dayEvents
        })
      }
      
      return days
    },
    
    weekDays(): WeekDay[] {
      const days: WeekDay[] = []
      const startOfWeek = new Date(this.currentDate)
      startOfWeek.setDate(this.currentDate.getDate() - this.currentDate.getDay())
      
      for (let i = 0; i < 7; i++) {
        const date = new Date(startOfWeek)
        date.setDate(startOfWeek.getDate() + i)
        
        const dateString = date.toISOString().split('T')[0]
        const dayEvents = this.events.filter(event => event.date === dateString)
        
        days.push({
          date: dateString,
          dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
          dayNumber: date.getDate(),
          events: dayEvents
        })
      }
      
      return days
    },
    
    selectedDateEvents(): CalendarEvent[] {
      if (!this.selectedDate) return []
      const dateString = this.selectedDate.toISOString().split('T')[0]
      return this.events.filter(event => event.date === dateString)
    },
    
    formatSelectedDate(): string {
      if (!this.selectedDate) return ''
      return this.selectedDate.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    }
  },
  methods: {
    previousMonth() {
      this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1)
    },
    
    nextMonth() {
      this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1)
    },
    
    setCalendarView(view: string) {
      this.calendarView = view
    },
    
    selectDate(day: CalendarDay) {
      this.selectedDate = new Date(day.date)
      this.$emit('date-selected', this.selectedDate)
    },
    
    isToday(date: Date): boolean {
      const today = new Date()
      return date.toDateString() === today.toDateString()
    },
    
    isSelectedDate(date: Date): boolean {
      if (!this.selectedDate) return false
      return date.toDateString() === this.selectedDate.toDateString()
    },
    
    getEventsForHour(day: WeekDay, hour: string): CalendarEvent[] {
      return day.events.filter(event => event.time.startsWith(hour.split(':')[0]))
    },
    
    viewEventDetails(event: CalendarEvent) {
      console.log('Viewing event details:', event)
    },
    
    registerForEvent(event: CalendarEvent) {
      console.log('Registering for event:', event)
    },
    
    viewFullSchedule() {
      this.$emit('view-schedule')
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Text Gradient */
.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #9333ea;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #9333ea !important;
    background: none !important;
  }
}

/* Badge */
.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
}

/* Calendar Controls */
.calendar-controls {
  @apply flex justify-between items-center;
}

.calendar-nav {
  @apply flex items-center space-x-4;
}

.nav-btn {
  @apply w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200;
  @apply flex items-center justify-center transition-colors;
}

.calendar-title {
  @apply text-2xl font-bold text-gray-800;
}

.view-toggle {
  @apply flex space-x-2 bg-gray-100 rounded-lg p-1;
}

.toggle-btn {
  @apply px-4 py-2 rounded-md font-medium transition-all duration-300;
  @apply text-gray-600 hover:text-gray-800;
}

.toggle-btn.active {
  @apply bg-white text-purple-600 shadow-md;
}

/* Calendar Grid */
.calendar-container {
  @apply bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden;
}

.calendar-grid {
  @apply w-full;
}

.calendar-header {
  @apply grid grid-cols-7 bg-gray-50;
}

.day-header {
  @apply p-4 text-center font-semibold text-gray-700 border-b;
}

.calendar-body {
  @apply grid grid-cols-7;
}

.calendar-day {
  @apply p-2 border-b border-r border-gray-200 cursor-pointer;
  @apply hover:bg-gray-50 transition-colors relative;
  min-height: 6rem;
}

.calendar-day.other-month {
  @apply text-gray-400 bg-gray-50;
}

.calendar-day.today {
  @apply bg-blue-50 border-blue-200;
}

.calendar-day.selected {
  @apply bg-purple-100 border-purple-300;
}

.calendar-day.has-events {
  @apply border-l-4 border-l-purple-500;
}

.day-number {
  @apply font-semibold mb-1;
}

.day-events {
  @apply flex flex-wrap gap-1;
}

.event-dot {
  @apply w-2 h-2 rounded-full;
}

.event-dot.webinar {
  @apply bg-blue-500;
}

.event-dot.workshop {
  @apply bg-green-500;
}

.event-dot.masterclass {
  @apply bg-purple-500;
}

.more-events {
  @apply text-xs text-gray-600;
}

/* Week View */
.week-view {
  @apply w-full;
}

.week-header {
  @apply grid grid-cols-8 bg-gray-50 border-b;
}

.time-column {
  @apply w-20;
}

.week-day-header {
  @apply p-4 text-center border-r;
}

.week-day-name {
  @apply font-semibold text-gray-700;
}

.week-day-number {
  @apply text-sm text-gray-600;
}

.week-body {
  @apply overflow-y-auto max-h-96;
}

.time-slots {
  @apply space-y-0;
}

.time-slot {
  @apply grid grid-cols-8 border-b border-gray-200;
}

.time-label {
  @apply w-20 p-2 text-sm text-gray-600 text-right border-r;
}

.hour-events {
  @apply grid grid-cols-7 col-span-7;
}

.week-day-column {
  @apply border-r border-gray-200 p-1;
  min-height: 3rem;
}

.week-event {
  @apply text-xs p-1 rounded mb-1 cursor-pointer;
}

.week-event.webinar {
  @apply bg-blue-100 text-blue-800;
}

.week-event.workshop {
  @apply bg-green-100 text-green-800;
}

.week-event.masterclass {
  @apply bg-purple-100 text-purple-800;
}

/* Selected Date Events */
.selected-date-events {
  @apply mt-8 bg-gray-50 rounded-xl p-6;
}

.selected-date-events h4 {
  @apply text-lg font-bold text-gray-800 mb-4;
}

.event-list {
  @apply space-y-3;
}

.event-item {
  @apply flex items-center justify-between bg-white rounded-lg p-4 border-l-4;
}

.event-item.webinar {
  @apply border-l-blue-500;
}

.event-item.workshop {
  @apply border-l-green-500;
}

.event-item.masterclass {
  @apply border-l-purple-500;
}

.event-time {
  @apply font-semibold text-purple-600;
}

.event-details {
  @apply flex-1 ml-4;
}

.event-title {
  @apply font-semibold text-gray-800;
}

.event-speaker {
  @apply text-sm text-gray-600;
}

.event-category {
  @apply text-xs text-gray-500;
}

.event-action-btn {
  @apply px-4 py-2 bg-purple-600 text-white rounded-lg;
  @apply hover:bg-purple-700 transition-colors;
}

.view-full-schedule-btn {
  @apply px-8 py-4 text-white rounded-full;
  @apply font-semibold transition-all duration-300 transform hover:scale-105;
  @apply flex items-center;
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.3);
}

.view-full-schedule-btn:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.5);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .calendar-controls {
    @apply flex-col space-y-4;
  }
  
  .calendar-day {
    @apply p-1;
    min-height: 4rem;
  }
  
  .day-header {
    @apply p-2 text-sm;
  }
  
  .week-view {
    @apply text-xs;
  }
  
  .event-item {
    @apply flex-col items-start space-y-2;
  }
  
  .view-full-schedule-btn {
    @apply w-full justify-center;
  }
}

@media screen and (max-width: 480px) {
  .calendar-nav {
    @apply space-x-2;
  }
  
  .calendar-title {
    @apply text-lg;
  }
  
  .calendar-day {
    min-height: 3rem;
  }
  
  .day-events {
    display: none;
  }
}
</style>