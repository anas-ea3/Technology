<template>
  <section class="federal-holidays py-16"
           style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            UAE Federal Holidays
            <span class="text-gradient-federal">2025</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Official federal holidays recognized by the UAE government. These holidays apply 
            to all public sector employees and most private sector organizations follow these dates for their 
            holiday policies as per UAE labor law.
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

        <!-- UAE Federal Holiday Guidelines -->
        <div class="mt-12 p-8 rounded-2xl border border-gray-200 bg-white">
          <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">
            UAE Federal Holiday Guidelines
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="guideline-item">
              <div class="guideline-icon compliance-icon">
                <font-awesome-icon :icon="['fas', 'gavel']" />
              </div>
              <div class="guideline-content">
                <h4 class="font-semibold text-gray-900 mb-2">UAE Labor Law Requirements</h4>
                <p class="text-gray-600 text-sm">
                  UAE Federal Law No. 8 of 1980 (UAE Labor Law) mandates that all employees are entitled to 
                  paid time off during official UAE federal holidays. Employers must comply with these requirements.
                </p>
              </div>
            </div>
            <div class="guideline-item">
              <div class="guideline-icon weekend-icon">
                <font-awesome-icon :icon="['fas', 'calendar-week']" />
              </div>
              <div class="guideline-content">
                <h4 class="font-semibold text-gray-900 mb-2">Weekend Holiday Rules</h4>
                <p class="text-gray-600 text-sm">
                  When a federal holiday falls on Friday or Saturday (UAE weekend), it is typically observed 
                  on the following Sunday or Monday, ensuring employees receive their entitled time off.
                </p>
              </div>
            </div>
            <div class="guideline-item">
              <div class="guideline-icon pay-icon">
                <font-awesome-icon :icon="['fas', 'money-bill-wave']" />
              </div>
              <div class="guideline-content">
                <h4 class="font-semibold text-gray-900 mb-2">Holiday Pay Requirements</h4>
                <p class="text-gray-600 text-sm">
                  Employees working on federal holidays are entitled to their regular pay plus additional 
                  compensation as mandated by UAE labor law, typically 50% extra or a substitute day off.
                </p>
              </div>
            </div>
            <div class="guideline-item">
              <div class="guideline-icon notice-icon">
                <font-awesome-icon :icon="['fas', 'bell']" />
              </div>
              <div class="guideline-content">
                <h4 class="font-semibold text-gray-900 mb-2">Advance Notice</h4>
                <p class="text-gray-600 text-sm">
                  UAE authorities typically announce holiday dates well in advance. Some religious holidays 
                  may have dates confirmed closer to the actual date based on lunar calendar observations.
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

interface Holiday {
  name: string
  month: string
  day: string
  year: string
  dayOfWeek: string
  description: string
  icon: string[]
  featured?: boolean
  observed?: string
}

export default Vue.extend({
  name: 'Federal2025Holidays',
  data() {
    return {
      federalHolidays: [
        {
          name: "New Year's Day",
          month: 'JAN',
          day: '01',
          year: '2025',
          dayOfWeek: 'Wednesday',
          description: 'Celebration of the beginning of the Gregorian calendar year.',
          icon: ['fas', 'calendar-alt'],
          featured: true
        },
        {
          name: 'Eid Al Fitr',
          month: 'MAR',
          day: '30',
          year: '2025',
          dayOfWeek: 'Sunday',
          description: 'Festival of breaking the fast, marking the end of Ramadan. Dates may vary based on lunar observations.',
          icon: ['fas', 'star-and-crescent'],
          featured: true
        },
        {
          name: 'Eid Al Fitr Holiday',
          month: 'MAR',
          day: '31',
          year: '2025',
          dayOfWeek: 'Monday',
          description: 'Extended celebration of Eid Al Fitr. Second day of the festival.',
          icon: ['fas', 'star-and-crescent']
        },
        {
          name: 'Arafat Day',
          month: 'JUN',
          day: '05',
          year: '2025',
          dayOfWeek: 'Thursday',
          description: 'Day of Arafat, the second day of the Hajj pilgrimage. Observed by Muslims worldwide.',
          icon: ['fas', 'mountain']
        },
        {
          name: 'Eid Al Adha',
          month: 'JUN',
          day: '06',
          year: '2025',
          dayOfWeek: 'Friday',
          description: 'Festival of Sacrifice, commemorating Abraham\'s willingness to sacrifice his son.',
          icon: ['fas', 'star-and-crescent'],
          featured: true
        },
        {
          name: 'Eid Al Adha Holiday',
          month: 'JUN',
          day: '07',
          year: '2025',
          dayOfWeek: 'Saturday',
          description: 'Extended celebration of Eid Al Adha. Second day of the festival.',
          icon: ['fas', 'star-and-crescent']
        },
        {
          name: 'Islamic New Year',
          month: 'JUN',
          day: '26',
          year: '2025',
          dayOfWeek: 'Thursday',
          description: 'First day of Muharram, marking the beginning of the Islamic lunar calendar year.',
          icon: ['fas', 'moon']
        },
        {
          name: 'Prophet Muhammad\'s Birthday',
          month: 'SEP',
          day: '05',
          year: '2025',
          dayOfWeek: 'Friday',
          description: 'Mawlid al-Nabi, celebrating the birth of Prophet Muhammad.',
          icon: ['fas', 'star-and-crescent']
        },
        {
          name: 'Commemoration Day',
          month: 'NOV',
          day: '30',
          year: '2025',
          dayOfWeek: 'Sunday',
          description: 'Honoring the sacrifices of UAE armed forces and martyrs who served the nation.',
          icon: ['fas', 'flag'],
          featured: true
        },
        {
          name: 'UAE National Day',
          month: 'DEC',
          day: '02',
          year: '2025',
          dayOfWeek: 'Tuesday',
          description: 'Commemoration of the formation of the United Arab Emirates in 1971.',
          icon: ['fas', 'flag'],
          featured: true
        },
        {
          name: 'UAE National Day Holiday',
          month: 'DEC',
          day: '03',
          year: '2025',
          dayOfWeek: 'Wednesday',
          description: 'Extended celebration of UAE National Day. Second day of the national celebration.',
          icon: ['fas', 'flag']
        }
      ] as Holiday[]
    }
  },
  computed: {
    federalHolidaysFirst(): Holiday[] {
      return this.federalHolidays.slice(0, Math.ceil(this.federalHolidays.length / 2))
    },
    federalHolidaysSecond(): Holiday[] {
      return this.federalHolidays.slice(Math.ceil(this.federalHolidays.length / 2))
    }
  }
})
</script>

<style lang="postcss" scoped>
.federal-holidays {
  position: relative;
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
  @apply bg-white rounded-2xl p-6 border border-gray-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.holiday-card.featured {
  border-color: #703a95;
  background: linear-gradient(135deg, rgba(112, 58, 149, 0.02), rgba(139, 92, 246, 0.02)) !important;
}

.holiday-card:hover {
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.holiday-date {
  @apply text-center p-4 rounded-xl min-w-[80px];
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white;
}

.holiday-card.featured .holiday-date {
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
}

.month {
  @apply text-xs font-bold opacity-90;
}

.day {
  @apply text-2xl font-bold leading-none my-1;
}

.year {
  @apply text-xs opacity-90;
}

.holiday-info {
  @apply flex-1;
}

.holiday-name {
  @apply text-xl font-bold text-gray-900 mb-2;
  color: #1f2937;
}

.holiday-card.featured .holiday-name {
  color: #703a95;
}

.holiday-description {
  @apply text-gray-600 text-sm leading-relaxed mb-3;
}

.holiday-meta {
  @apply flex items-center gap-4 text-xs;
}

.day-of-week {
  @apply font-medium text-gray-500;
}

.observed-note {
  @apply text-blue-600 font-medium;
}

.holiday-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-2xl;
  background: linear-gradient(135deg, #f3f4f6, #e5e7eb) !important;
  color: #703a95;
}

.holiday-card.featured .holiday-icon {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white;
}

/* Guidelines Section */
.guideline-item {
  @apply flex items-start gap-4;
}

.guideline-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0;
}

.compliance-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.weekend-icon {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.pay-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.notice-icon {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.guideline-content h4 {
  color: #374151;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .holiday-card {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }

  .holiday-date {
    min-width: auto;
    width: 100px;
    margin: 0 auto;
  }

  .holiday-meta {
    justify-content: center;
    flex-wrap: wrap;
  }

  .guideline-item {
    flex-direction: column;
    text-align: center;
  }

  .guideline-icon {
    margin: 0 auto;
  }
}
</style>