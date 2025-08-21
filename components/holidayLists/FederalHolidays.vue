<template>
  <section class="federal-holidays py-16"
           style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Federal Holidays
            <span class="text-gradient-federal">2023</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Official federal holidays recognized by the U.S. government. These holidays typically apply 
            to federal employees and many private sector organizations follow these dates for their 
            holiday policies.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Left Column -->
          <div class="space-y-6">
            <div 
              v-for="(holiday, index) in federalHolidaysFirst" 
              :key="index"
              class="holiday-card"
              :class="{ 'featured': holiday.featured }"
            >
              <div class="holiday-date">
                <div class="month">{{ holiday.month }}</div>
                <div class="day">{{ holiday.day }}</div>
                <div class="year">{{ holiday.year }}</div>
              </div>
              <div class="holiday-info">
                <h3 class="holiday-name">{{ holiday.name }}</h3>
                <p class="holiday-description">{{ holiday.description }}</p>
                <div class="holiday-meta">
                  <span class="day-of-week">{{ holiday.dayOfWeek }}</span>
                  <span v-if="holiday.observed" class="observed-note">
                    Observed: {{ holiday.observed }}
                  </span>
                </div>
              </div>
              <div class="holiday-icon">
                <font-awesome-icon :icon="holiday.icon" />
              </div>
            </div>
          </div>

          <!-- Right Column -->
          <div class="space-y-6">
            <div 
              v-for="(holiday, index) in federalHolidaysSecond" 
              :key="index"
              class="holiday-card"
              :class="{ 'featured': holiday.featured }"
            >
              <div class="holiday-date">
                <div class="month">{{ holiday.month }}</div>
                <div class="day">{{ holiday.day }}</div>
                <div class="year">{{ holiday.year }}</div>
              </div>
              <div class="holiday-info">
                <h3 class="holiday-name">{{ holiday.name }}</h3>
                <p class="holiday-description">{{ holiday.description }}</p>
                <div class="holiday-meta">
                  <span class="day-of-week">{{ holiday.dayOfWeek }}</span>
                  <span v-if="holiday.observed" class="observed-note">
                    Observed: {{ holiday.observed }}
                  </span>
                </div>
              </div>
              <div class="holiday-icon">
                <font-awesome-icon :icon="holiday.icon" />
              </div>
            </div>
          </div>
        </div>

        <!-- Federal Holiday Guidelines -->
        <div class="mt-12 p-8 rounded-2xl border border-gray-200 bg-white">
          <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">
            Federal Holiday Guidelines
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="guideline-item">
              <div class="guideline-icon compliance-icon">
                <font-awesome-icon :icon="['fas', 'gavel']" />
              </div>
              <div class="guideline-content">
                <h4 class="font-semibold text-gray-900 mb-2">Legal Requirements</h4>
                <p class="text-gray-600 text-sm">
                  Federal law does not require private employers to provide paid time off for federal holidays,
                  but many companies choose to follow federal holiday schedules.
                </p>
              </div>
            </div>
            <div class="guideline-item">
              <div class="guideline-icon weekend-icon">
                <font-awesome-icon :icon="['fas', 'calendar-week']" />
              </div>
              <div class="guideline-content">
                <h4 class="font-semibold text-gray-900 mb-2">Weekend Observance</h4>
                <p class="text-gray-600 text-sm">
                  When a federal holiday falls on Saturday, it's typically observed on Friday.
                  When it falls on Sunday, it's observed on Monday.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'FederalHolidays',
  data() {
    return {
      federalHolidaysFirst: [
        {
          name: "New Year's Day",
          month: 'JAN',
          day: '1',
          year: '2023',
          dayOfWeek: 'Sunday',
          observed: 'Monday, January 2',
          description: 'Celebrates the beginning of the new calendar year.',
          icon: ['fas', 'champagne-glasses'],
          featured: true
        },
        {
          name: "Martin Luther King Jr. Day",
          month: 'JAN',
          day: '16',
          year: '2023',
          dayOfWeek: 'Monday',
          description: 'Honors the civil rights leader Dr. Martin Luther King Jr.',
          icon: ['fas', 'dove'],
          featured: false
        },
        {
          name: "Presidents' Day",
          month: 'FEB',
          day: '20',
          year: '2023',
          dayOfWeek: 'Monday',
          description: 'Honors all U.S. presidents, particularly Washington and Lincoln.',
          icon: ['fas', 'landmark'],
          featured: false
        },
        {
          name: "Memorial Day",
          month: 'MAY',
          day: '29',
          year: '2023',
          dayOfWeek: 'Monday',
          description: 'Honors military personnel who died in service to the country.',
          icon: ['fas', 'flag-usa'],
          featured: true
        },
        {
          name: "Juneteenth",
          month: 'JUN',
          day: '19',
          year: '2023',
          dayOfWeek: 'Monday',
          description: 'Commemorates the end of slavery in the United States.',
          icon: ['fas', 'hands-holding-heart'],
          featured: false
        },
        {
          name: "Independence Day",
          month: 'JUL',
          day: '4',
          year: '2023',
          dayOfWeek: 'Tuesday',
          description: 'Celebrates the adoption of the Declaration of Independence.',
          icon: ['fas', 'flag'],
          featured: true
        }
      ],
      federalHolidaysSecond: [
        {
          name: "Labor Day",
          month: 'SEP',
          day: '4',
          year: '2023',
          dayOfWeek: 'Monday',
          description: 'Honors the American labor movement and workers.',
          icon: ['fas', 'hard-hat'],
          featured: false
        },
        {
          name: "Columbus Day",
          month: 'OCT',
          day: '9',
          year: '2023',
          dayOfWeek: 'Monday',
          description: 'Commemorates Christopher Columbus\' arrival in the Americas.',
          icon: ['fas', 'ship'],
          featured: false
        },
        {
          name: "Veterans Day",
          month: 'NOV',
          day: '11',
          year: '2023',
          dayOfWeek: 'Saturday',
          observed: 'Friday, November 10',
          description: 'Honors military veterans who served in the U.S. Armed Forces.',
          icon: ['fas', 'medal'],
          featured: true
        },
        {
          name: "Thanksgiving Day",
          month: 'NOV',
          day: '23',
          year: '2023',
          dayOfWeek: 'Thursday',
          description: 'Traditional harvest festival and day of gratitude.',
          icon: ['fas', 'turkey'],
          featured: true
        },
        {
          name: "Christmas Day",
          month: 'DEC',
          day: '25',
          year: '2023',
          dayOfWeek: 'Monday',
          description: 'Celebrates the birth of Jesus Christ.',
          icon: ['fas', 'tree'],
          featured: true
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
.federal-holidays {
  position: relative;
  overflow: hidden;
}

.text-gradient-federal {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-federal {
    color: #703a95 !important;
    background: none !important;
  }
}

.holiday-card {
  @apply flex items-center p-6 bg-white rounded-2xl border border-gray-100 hover:border-gray-200 transition-all duration-300 transform hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.holiday-card:hover {
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.holiday-card.featured {
  border-color: #703a95;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;
}

.holiday-date {
  @apply flex-shrink-0 text-center mr-6 p-4 rounded-xl;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white;
  min-width: 80px;
}

.holiday-card.featured .holiday-date {
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
}

.month {
  @apply text-xs font-bold uppercase tracking-wider;
}

.day {
  @apply text-2xl font-bold;
}

.year {
  @apply text-xs opacity-90;
}

.holiday-info {
  @apply flex-1;
}

.holiday-name {
  @apply text-xl font-bold text-gray-900 mb-2;
}

.holiday-description {
  @apply text-gray-600 text-sm leading-relaxed mb-3;
}

.holiday-meta {
  @apply flex flex-wrap items-center gap-4 text-xs;
}

.day-of-week {
  @apply px-3 py-1 rounded-full font-medium;
  background: rgba(112, 58, 149, 0.1) !important;
  color: #703a95 !important;
}

.observed-note {
  @apply bg-orange-100 text-orange-800 px-3 py-1 rounded-full font-medium;
}

.holiday-icon {
  @apply flex-shrink-0 ml-4 w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 text-xl;
}

.holiday-card.featured .holiday-icon {
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
  color: white;
}

.guideline-item {
  @apply flex items-start space-x-4;
}

.guideline-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0;
}

.compliance-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.weekend-icon {
  background: linear-gradient(135deg, #22c55e, #16a34a) !important;
}

.guideline-content h4 {
  margin-bottom: 0.5rem;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .holiday-card {
    @apply flex-col text-center space-y-4;
    padding: 1.5rem;
  }

  .holiday-date {
    margin-right: 0;
    margin-bottom: 1rem;
  }

  .holiday-icon {
    margin-left: 0;
    margin-top: 1rem;
  }

  .holiday-meta {
    @apply justify-center;
  }

  .guideline-item {
    @apply flex-col text-center space-y-3;
  }
}
</style>