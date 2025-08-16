<template>
  <section class="interactive-calendar-section py-16 bg-gradient-to-br from-purple-50 to-indigo-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <div class="inline-block mb-4">
            <span class="bg-purple-100 text-purple-800 px-6 py-2 rounded-full text-sm font-semibold flex items-center">
              <font-awesome-icon :icon="['fas', 'calendar-alt']" class="mr-2" />
              Interactive Holiday Calendar 2024
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Your Complete
            <span class="text-gradient-safe">Interactive Calendar</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Navigate through 2024 with our comprehensive interactive calendar. Filter by holiday types, 
            view detailed information, and export personalized calendars for your organization.
          </p>
        </div>

        <!-- Calendar Controls -->
        <div class="calendar-controls mb-8">
          <div class="controls-grid">
            <!-- Month Navigation -->
            <div class="month-navigation">
              <button 
                class="nav-btn prev" 
                @click="previousMonth"
                :disabled="isFirstMonth"
              >
                <font-awesome-icon :icon="['fas', 'chevron-left']" />
              </button>
              <div class="current-month">
                <h3 class="month-title">{{ currentMonthName }} {{ currentYear }}</h3>
              </div>
              <button 
                class="nav-btn next" 
                @click="nextMonth"
                :disabled="isLastMonth"
              >
                <font-awesome-icon :icon="['fas', 'chevron-right']" />
              </button>
            </div>

            <!-- Holiday Type Filters -->
            <div class="holiday-filters">
              <div class="filter-group">
                <label class="filter-label">Show Holiday Types:</label>
                <div class="filter-checkboxes">
                  <label v-for="filter in holidayFilters" :key="filter.id" class="checkbox-wrapper">
                    <input 
                      type="checkbox" 
                      v-model="filter.active"
                      @change="updateCalendar"
                      class="holiday-checkbox"
                    />
                    <span class="checkbox-label" :class="filter.colorClass">
                      <span class="checkbox-indicator" :class="filter.colorClass"></span>
                      {{ filter.name }}
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <!-- View Options -->
            <div class="view-options">
              <label class="view-label">Calendar View:</label>
              <div class="view-buttons">
                <button 
                  v-for="view in viewModes" 
                  :key="view.id"
                  :class="['view-btn', { active: currentView === view.id }]"
                  @click="changeView(view.id)"
                >
                  <font-awesome-icon :icon="view.icon" class="mr-2" />
                  {{ view.name }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Interactive Calendar Widget -->
        <div class="calendar-widget">
          <div class="calendar-container">
            <!-- Calendar Header -->
            <div class="calendar-header">
              <div class="weekdays">
                <div v-for="day in weekdays" :key="day" class="weekday">
                  {{ day }}
                </div>
              </div>
            </div>

            <!-- Calendar Grid -->
            <div class="calendar-grid">
              <div 
                v-for="day in calendarDays" 
                :key="day.date"
                :class="['calendar-day', {
                  'other-month': !day.isCurrentMonth,
                  'today': day.isToday,
                  'has-holiday': day.holidays.length > 0,
                  'weekend': day.isWeekend
                }]"
                @click="selectDay(day)"
              >
                <div class="day-number">{{ day.dayNumber }}</div>
                <div v-if="day.holidays.length > 0" class="holiday-indicators">
                  <div 
                    v-for="(holiday, index) in day.holidays.slice(0, 3)" 
                    :key="holiday.id"
                    :class="['holiday-dot', holiday.type]"
                    :title="holiday.name"
                  ></div>
                  <div v-if="day.holidays.length > 3" class="holiday-more">
                    +{{ day.holidays.length - 3 }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Holiday Details Panel -->
          <div v-if="selectedDay" class="holiday-details-panel">
            <div class="panel-header">
              <h4 class="panel-title">
                {{ selectedDay.dayName }}, {{ selectedDay.monthName }} {{ selectedDay.dayNumber }}, {{ selectedDay.year }}
              </h4>
              <button class="close-panel" @click="closePanel">
                <font-awesome-icon :icon="['fas', 'times']" />
              </button>
            </div>

            <div v-if="selectedDay.holidays.length > 0" class="panel-content">
              <div class="panel-subtitle">
                {{ selectedDay.holidays.length }} Holiday{{ selectedDay.holidays.length > 1 ? 's' : '' }} on this day
              </div>
              
              <div class="holidays-list">
                <div 
                  v-for="holiday in selectedDay.holidays" 
                  :key="holiday.id"
                  class="holiday-item"
                >
                  <div class="holiday-info">
                    <div class="holiday-header">
                      <h5 class="holiday-name">{{ holiday.name }}</h5>
                      <span :class="['holiday-type-badge', holiday.type]">
                        {{ holiday.typeName }}
                      </span>
                    </div>
                    <p class="holiday-description">{{ holiday.description }}</p>
                    
                    <div class="holiday-actions">
                      <button class="quick-action-btn" @click="addToCalendar(holiday)">
                        <font-awesome-icon :icon="['fas', 'calendar-plus']" />
                        Add to Calendar
                      </button>
                      <button class="quick-action-btn secondary" @click="shareHoliday(holiday)">
                        <font-awesome-icon :icon="['fas', 'share']" />
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div v-else class="panel-content no-holidays">
              <div class="no-holidays-icon">
                <font-awesome-icon :icon="['fas', 'calendar']" />
              </div>
              <p class="no-holidays-text">No holidays on this date</p>
              <button class="add-custom-btn" @click="addCustomEvent">
                <font-awesome-icon :icon="['fas', 'plus']" class="mr-2" />
                Add Custom Event
              </button>
            </div>
          </div>
        </div>

        <!-- Calendar Legend -->
        <div class="calendar-legend">
          <h4 class="legend-title">Holiday Types</h4>
          <div class="legend-items">
            <div v-for="legend in legendItems" :key="legend.id" class="legend-item">
              <div :class="['legend-color', legend.colorClass]"></div>
              <span class="legend-text">{{ legend.name }}</span>
            </div>
          </div>
        </div>

        <!-- Export Options -->
        <div class="export-section">
          <div class="export-card">
            <div class="export-header">
              <h3 class="export-title">Export Your Customized Calendar</h3>
              <p class="export-description">
                Download your personalized holiday calendar with your selected filters applied.
              </p>
            </div>
            
            <div class="export-options">
              <button class="export-btn primary" @click="exportCalendar('pdf')">
                <font-awesome-icon :icon="['fas', 'file-pdf']" class="mr-2" />
                Export as PDF
              </button>
              <button class="export-btn" @click="exportCalendar('ics')">
                <font-awesome-icon :icon="['fas', 'calendar']" class="mr-2" />
                Calendar File (.ics)
              </button>
              <button class="export-btn" @click="exportCalendar('csv')">
                <font-awesome-icon :icon="['fas', 'file-csv']" class="mr-2" />
                Excel/CSV Export
              </button>
              <button class="export-btn" @click="exportCalendar('print')">
                <font-awesome-icon :icon="['fas', 'print']" class="mr-2" />
                Print Calendar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface Holiday {
  id: string
  name: string
  type: string
  typeName: string
  description: string
  date: string
}

interface CalendarDay {
  date: string
  dayNumber: number
  dayName: string
  monthName: string
  year: number
  isCurrentMonth: boolean
  isToday: boolean
  isWeekend: boolean
  holidays: Holiday[]
}

interface HolidayFilter {
  id: string
  name: string
  colorClass: string
  active: boolean
}

interface ViewMode {
  id: string
  name: string
  icon: string[]
}

export default Vue.extend({
  name: 'Interactive2024Calendar',
  data() {
    return {
      currentMonth: new Date().getMonth(),
      currentYear: 2024,
      currentView: 'month',
      selectedDay: null as CalendarDay | null,
      weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      months: [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ],
      holidayFilters: [
        { id: 'federal', name: 'Federal', colorClass: 'federal', active: true },
        { id: 'state', name: 'State & Regional', colorClass: 'state', active: true },
        { id: 'religious', name: 'Religious', colorClass: 'religious', active: true },
        { id: 'cultural', name: 'Cultural', colorClass: 'cultural', active: true },
        { id: 'international', name: 'International', colorClass: 'international', active: false }
      ] as HolidayFilter[],
      viewModes: [
        { id: 'month', name: 'Month', icon: ['fas', 'calendar'] },
        { id: 'list', name: 'List', icon: ['fas', 'list'] }
      ] as ViewMode[],
      legendItems: [
        { id: 'federal', name: 'Federal Holidays', colorClass: 'federal' },
        { id: 'state', name: 'State & Regional', colorClass: 'state' },
        { id: 'religious', name: 'Religious Observances', colorClass: 'religious' },
        { id: 'cultural', name: 'Cultural Celebrations', colorClass: 'cultural' },
        { id: 'international', name: 'International Days', colorClass: 'international' }
      ],
      allHolidays: [
        {
          id: 'new-years-day',
          name: "New Year's Day",
          type: 'federal',
          typeName: 'Federal Holiday',
          description: 'The first day of the Gregorian calendar year.',
          date: '2024-01-01'
        },
        {
          id: 'mlk-day',
          name: 'Martin Luther King Jr. Day',
          type: 'federal',
          typeName: 'Federal Holiday',
          description: 'Honoring the civil rights leader.',
          date: '2024-01-15'
        },
        {
          id: 'chinese-new-year',
          name: 'Chinese New Year',
          type: 'cultural',
          typeName: 'Cultural Celebration',
          description: 'Year of the Dragon celebration.',
          date: '2024-02-10'
        },
        {
          id: 'presidents-day',
          name: "Presidents' Day",
          type: 'federal',
          typeName: 'Federal Holiday',
          description: 'Honoring U.S. Presidents.',
          date: '2024-02-19'
        },
        {
          id: 'womens-day',
          name: "International Women's Day",
          type: 'international',
          typeName: 'International Day',
          description: 'Celebrating women\'s achievements.',
          date: '2024-03-08'
        },
        {
          id: 'holi',
          name: 'Holi',
          type: 'religious',
          typeName: 'Religious Observance',
          description: 'Hindu festival of colors.',
          date: '2024-03-25'
        },
        {
          id: 'earth-day',
          name: 'Earth Day',
          type: 'international',
          typeName: 'International Day',
          description: 'Environmental awareness day.',
          date: '2024-04-22'
        },
        {
          id: 'memorial-day',
          name: 'Memorial Day',
          type: 'federal',
          typeName: 'Federal Holiday',
          description: 'Honoring fallen military personnel.',
          date: '2024-05-27'
        },
        {
          id: 'juneteenth',
          name: 'Juneteenth',
          type: 'federal',
          typeName: 'Federal Holiday',
          description: 'Commemorating the end of slavery.',
          date: '2024-06-19'
        },
        {
          id: 'independence-day',
          name: 'Independence Day',
          type: 'federal',
          typeName: 'Federal Holiday',
          description: 'Celebrating U.S. independence.',
          date: '2024-07-04'
        },
        {
          id: 'labor-day',
          name: 'Labor Day',
          type: 'federal',
          typeName: 'Federal Holiday',
          description: 'Honoring American workers.',
          date: '2024-09-02'
        },
        {
          id: 'columbus-day',
          name: 'Columbus Day',
          type: 'federal',
          typeName: 'Federal Holiday',
          description: 'Commemorating Columbus\'s arrival.',
          date: '2024-10-14'
        },
        {
          id: 'diwali',
          name: 'Diwali',
          type: 'religious',
          typeName: 'Religious Observance',
          description: 'Hindu festival of lights.',
          date: '2024-11-01'
        },
        {
          id: 'veterans-day',
          name: 'Veterans Day',
          type: 'federal',
          typeName: 'Federal Holiday',
          description: 'Honoring military veterans.',
          date: '2024-11-11'
        },
        {
          id: 'thanksgiving',
          name: 'Thanksgiving Day',
          type: 'federal',
          typeName: 'Federal Holiday',
          description: 'Day of gratitude and family.',
          date: '2024-11-28'
        },
        {
          id: 'christmas',
          name: 'Christmas Day',
          type: 'federal',
          typeName: 'Federal Holiday',
          description: 'Celebrating the birth of Jesus Christ.',
          date: '2024-12-25'
        }
      ] as Holiday[]
    }
  },
  computed: {
    currentMonthName(): string {
      return this.months[this.currentMonth]
    },
    isFirstMonth(): boolean {
      return this.currentMonth === 0
    },
    isLastMonth(): boolean {
      return this.currentMonth === 11
    },
    activeHolidays(): Holiday[] {
      const activeTypes = this.holidayFilters
        .filter(filter => filter.active)
        .map(filter => filter.id)
      
      return this.allHolidays.filter(holiday => activeTypes.includes(holiday.type))
    },
    calendarDays(): CalendarDay[] {
      const year = this.currentYear
      const month = this.currentMonth
      const today = new Date()
      
      // First day of the month
      const firstDay = new Date(year, month, 1)
      const lastDay = new Date(year, month + 1, 0)
      
      // Start from the last Sunday before the first day
      const startDate = new Date(firstDay)
      startDate.setDate(startDate.getDate() - startDate.getDay())
      
      // End on the first Saturday after the last day
      const endDate = new Date(lastDay)
      endDate.setDate(endDate.getDate() + (6 - endDate.getDay()))
      
      const days: CalendarDay[] = []
      const currentDate = new Date(startDate)
      
      while (currentDate <= endDate) {
        const dateString = currentDate.toISOString().split('T')[0]
        const dayHolidays = this.activeHolidays.filter(holiday => holiday.date === dateString)
        
        days.push({
          date: dateString,
          dayNumber: currentDate.getDate(),
          dayName: this.weekdays[currentDate.getDay()],
          monthName: this.months[currentDate.getMonth()],
          year: currentDate.getFullYear(),
          isCurrentMonth: currentDate.getMonth() === month,
          isToday: dateString === today.toISOString().split('T')[0],
          isWeekend: currentDate.getDay() === 0 || currentDate.getDay() === 6,
          holidays: dayHolidays
        })
        
        currentDate.setDate(currentDate.getDate() + 1)
      }
      
      return days
    }
  },
  methods: {
    previousMonth() {
      if (this.currentMonth > 0) {
        this.currentMonth--
      }
      this.selectedDay = null
    },
    nextMonth() {
      if (this.currentMonth < 11) {
        this.currentMonth++
      }
      this.selectedDay = null
    },
    updateCalendar() {
      // Calendar will update automatically due to computed properties
    },
    changeView(viewId: string) {
      this.currentView = viewId
    },
    selectDay(day: CalendarDay) {
      this.selectedDay = day
    },
    closePanel() {
      this.selectedDay = null
    },
    addToCalendar(holiday: Holiday) {
      console.log('Adding to calendar:', holiday.name)
    },
    shareHoliday(holiday: Holiday) {
      console.log('Sharing holiday:', holiday.name)
    },
    addCustomEvent() {
      console.log('Adding custom event for:', this.selectedDay?.date)
    },
    exportCalendar(format: string) {
      console.log('Exporting calendar as:', format)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe - Production compatible */
.text-gradient-safe {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #703a95 !important;
    background: none !important;
  }
}

/* Calendar Controls */
.calendar-controls {
  @apply bg-white rounded-2xl p-6 border border-gray-200 shadow-sm;
}

.controls-grid {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-6;
}

/* Month Navigation */
.month-navigation {
  @apply flex items-center justify-center space-x-4;
}

.nav-btn {
  @apply w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 min-h-[44px];
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
}

.nav-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #5c2d72, #703a95) !important;
  transform: translateY(-1px);
}

.nav-btn:disabled {
  @apply opacity-50 cursor-not-allowed;
}

.current-month {
  @apply text-center;
}

.month-title {
  @apply text-xl font-bold text-gray-900;
}

/* Holiday Filters */
.holiday-filters {
  @apply space-y-3;
}

.filter-label {
  @apply text-sm font-semibold text-gray-700;
}

.filter-checkboxes {
  @apply space-y-2;
}

.checkbox-wrapper {
  @apply flex items-center space-x-2 cursor-pointer;
}

.holiday-checkbox {
  @apply w-4 h-4 rounded border-gray-300 focus:ring-purple-500;
}

.checkbox-label {
  @apply flex items-center space-x-2 text-sm font-medium;
}

.checkbox-indicator {
  @apply w-3 h-3 rounded-full;
}

.checkbox-indicator.federal {
  @apply bg-red-500;
}

.checkbox-indicator.state {
  @apply bg-blue-500;
}

.checkbox-indicator.religious {
  @apply bg-orange-500;
}

.checkbox-indicator.cultural {
  @apply bg-yellow-500;
}

.checkbox-indicator.international {
  @apply bg-green-500;
}

/* View Options */
.view-options {
  @apply space-y-3;
}

.view-label {
  @apply text-sm font-semibold text-gray-700;
}

.view-buttons {
  @apply flex space-x-2;
}

.view-btn {
  @apply px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 border border-gray-300 min-h-[44px] flex items-center;
  background: white;
  color: #6b7280;
}

.view-btn:hover {
  @apply border-purple-300 text-purple-700;
  background: #faf5ff;
}

.view-btn.active {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
  border-color: #703a95;
}

/* Calendar Widget */
.calendar-widget {
  @apply bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-8;
  display: grid;
  grid-template-columns: 2fr 1fr;
  min-height: 600px;
}

.calendar-container {
  @apply p-6;
}

.calendar-header {
  @apply mb-4;
}

.weekdays {
  @apply grid grid-cols-7 gap-1;
}

.weekday {
  @apply p-3 text-center text-sm font-semibold text-gray-600;
}

.calendar-grid {
  @apply grid grid-cols-7 gap-1;
}

.calendar-day {
  @apply relative p-2 min-h-[80px] border border-gray-100 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-50;
}

.calendar-day.other-month {
  @apply opacity-30;
}

.calendar-day.today {
  @apply bg-purple-50 border-purple-200;
}

.calendar-day.has-holiday {
  @apply bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200;
}

.calendar-day.weekend {
  @apply bg-gray-50;
}

.calendar-day:hover {
  @apply bg-purple-100 border-purple-300;
}

.day-number {
  @apply text-sm font-semibold text-gray-900 mb-1;
}

.holiday-indicators {
  @apply flex flex-wrap gap-1;
}

.holiday-dot {
  @apply w-2 h-2 rounded-full;
}

.holiday-dot.federal {
  @apply bg-red-500;
}

.holiday-dot.state {
  @apply bg-blue-500;
}

.holiday-dot.religious {
  @apply bg-orange-500;
}

.holiday-dot.cultural {
  @apply bg-yellow-500;
}

.holiday-dot.international {
  @apply bg-green-500;
}

.holiday-more {
  @apply text-xs text-gray-500 font-medium;
}

/* Holiday Details Panel */
.holiday-details-panel {
  @apply bg-gray-50 border-l border-gray-200 flex flex-col;
}

.panel-header {
  @apply flex items-center justify-between p-4 border-b border-gray-200 bg-white;
}

.panel-title {
  @apply text-lg font-bold text-gray-900;
}

.close-panel {
  @apply w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors min-h-[44px];
}

.panel-content {
  @apply flex-1 p-4 overflow-y-auto;
}

.panel-subtitle {
  @apply text-sm font-semibold text-purple-600 mb-4;
}

.holidays-list {
  @apply space-y-4;
}

.holiday-item {
  @apply bg-white rounded-lg p-4 border border-gray-200;
}

.holiday-info {
  @apply space-y-3;
}

.holiday-header {
  @apply flex items-start justify-between;
}

.holiday-name {
  @apply text-base font-bold text-gray-900;
}

.holiday-type-badge {
  @apply px-2 py-1 rounded text-xs font-semibold;
}

.holiday-type-badge.federal {
  @apply bg-red-100 text-red-800;
}

.holiday-type-badge.state {
  @apply bg-blue-100 text-blue-800;
}

.holiday-type-badge.religious {
  @apply bg-orange-100 text-orange-800;
}

.holiday-type-badge.cultural {
  @apply bg-yellow-100 text-yellow-800;
}

.holiday-type-badge.international {
  @apply bg-green-100 text-green-800;
}

.holiday-description {
  @apply text-sm text-gray-600;
}

.holiday-actions {
  @apply flex space-x-2;
}

.quick-action-btn {
  @apply flex-1 py-2 px-3 rounded-lg font-medium text-xs transition-all duration-300 min-h-[36px] flex items-center justify-center;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
}

.quick-action-btn:hover {
  background: linear-gradient(135deg, #5c2d72, #703a95) !important;
}

.quick-action-btn.secondary {
  background: transparent !important;
  color: #703a95 !important;
  border: 1px solid #703a95;
}

.quick-action-btn.secondary:hover {
  background: #703a95 !important;
  color: white !important;
}

.no-holidays {
  @apply text-center py-8;
}

.no-holidays-icon {
  @apply text-4xl text-gray-400 mb-4;
}

.no-holidays-text {
  @apply text-gray-600 mb-4;
}

.add-custom-btn {
  @apply px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 min-h-[44px] flex items-center justify-center mx-auto;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
}

/* Calendar Legend */
.calendar-legend {
  @apply bg-white rounded-2xl p-6 border border-gray-200 shadow-sm mb-8;
}

.legend-title {
  @apply text-lg font-bold text-gray-900 mb-4;
}

.legend-items {
  @apply grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4;
}

.legend-item {
  @apply flex items-center space-x-2;
}

.legend-color {
  @apply w-4 h-4 rounded-full;
}

.legend-color.federal {
  @apply bg-red-500;
}

.legend-color.state {
  @apply bg-blue-500;
}

.legend-color.religious {
  @apply bg-orange-500;
}

.legend-color.cultural {
  @apply bg-yellow-500;
}

.legend-color.international {
  @apply bg-green-500;
}

.legend-text {
  @apply text-sm font-medium text-gray-700;
}

/* Export Section */
.export-section {
  @apply mb-8;
}

.export-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200 shadow-sm;
}

.export-header {
  @apply text-center mb-6;
}

.export-title {
  @apply text-2xl font-bold text-gray-900 mb-2;
}

.export-description {
  @apply text-gray-600;
}

.export-options {
  @apply flex flex-wrap justify-center gap-4;
}

.export-btn {
  @apply px-6 py-3 rounded-lg font-semibold transition-all duration-300 min-h-[44px] flex items-center;
  background: white !important;
  color: #703a95 !important;
  border: 1px solid #703a95;
}

.export-btn:hover {
  background: #703a95 !important;
  color: white !important;
  transform: translateY(-1px);
}

.export-btn.primary {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
  border: none;
}

.export-btn.primary:hover {
  background: linear-gradient(135deg, #5c2d72, #703a95) !important;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .calendar-widget {
    grid-template-columns: 1fr;
  }
  
  .holiday-details-panel {
    border-l: none;
    border-t: 1px solid #e5e7eb;
  }
  
  .controls-grid {
    @apply grid-cols-1 gap-4;
  }
}

@media screen and (max-width: 768px) {
  .calendar-controls {
    @apply p-4;
  }
  
  .calendar-container {
    @apply p-4;
  }
  
  .calendar-day {
    min-height: 60px;
    @apply p-1;
  }
  
  .day-number {
    @apply text-xs;
  }
  
  .holiday-dot {
    @apply w-1.5 h-1.5;
  }
  
  .panel-content {
    @apply p-3;
  }
  
  .holiday-item {
    @apply p-3;
  }
  
  .export-options {
    @apply flex-col;
  }
  
  .export-btn {
    @apply w-full justify-center;
  }
  
  .legend-items {
    @apply grid-cols-1 gap-2;
  }
  
  .month-navigation {
    @apply space-x-2;
  }
  
  .month-title {
    @apply text-lg;
  }
}

@media screen and (max-width: 640px) {
  .weekday {
    @apply p-2 text-xs;
  }
  
  .calendar-grid {
    @apply gap-0.5;
  }
  
  .calendar-day {
    min-height: 50px;
  }
  
  .view-buttons {
    @apply flex-col space-x-0 space-y-2;
  }
  
  .view-btn {
    @apply w-full justify-center;
  }
  
  .filter-checkboxes {
    @apply grid grid-cols-1 gap-2;
  }
}
</style>