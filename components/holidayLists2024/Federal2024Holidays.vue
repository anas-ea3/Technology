<template>
  <section class="federal-holidays-section py-16 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <div class="inline-block mb-4">
            <span class="bg-red-100 text-red-800 px-6 py-2 rounded-full text-sm font-semibold flex items-center">
              <font-awesome-icon :icon="['fas', 'flag-usa']" class="mr-2" />
              Official Federal Holidays 2024
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            United States
            <span class="text-gradient-safe">Federal Holidays</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Complete list of the 11 official federal holidays observed by U.S. government offices, 
            banks, and many businesses throughout 2024. Plan your workforce scheduling around these nationally recognized dates.
          </p>
        </div>

        <!-- Federal Holidays List -->
        <div class="holidays-grid">
          <div v-for="holiday in federalHolidays" :key="holiday.id" class="holiday-card federal-card">
            <div class="holiday-date-badge">
              <div class="date-month">{{ holiday.month }}</div>
              <div class="date-day">{{ holiday.day }}</div>
              <div class="date-year">{{ holiday.year }}</div>
            </div>
            
            <div class="holiday-content">
              <div class="holiday-header">
                <h3 class="holiday-title">{{ holiday.name }}</h3>
                <div class="holiday-day-of-week">{{ holiday.dayOfWeek }}</div>
              </div>
              
              <p class="holiday-description">{{ holiday.description }}</p>
              
              <div class="holiday-details">
                <div class="detail-item">
                  <font-awesome-icon :icon="['fas', 'calendar-check']" class="detail-icon" />
                  <span class="detail-text">{{ holiday.observance }}</span>
                </div>
                <div class="detail-item">
                  <font-awesome-icon :icon="['fas', 'building']" class="detail-icon" />
                  <span class="detail-text">{{ holiday.closure }}</span>
                </div>
                <div v-if="holiday.note" class="detail-item">
                  <font-awesome-icon :icon="['fas', 'info-circle']" class="detail-icon" />
                  <span class="detail-text">{{ holiday.note }}</span>
                </div>
              </div>
            </div>
            
            <div class="holiday-actions">
              <button class="action-btn" @click="addToCalendar(holiday)">
                <font-awesome-icon :icon="['fas', 'calendar-plus']" />
                Add to Calendar
              </button>
              <button class="action-btn secondary" @click="shareHoliday(holiday)">
                <font-awesome-icon :icon="['fas', 'share']" />
                Share
              </button>
            </div>
          </div>
        </div>

        <!-- Federal Holiday Summary -->
        <div class="federal-summary">
          <div class="summary-card">
            <div class="summary-header">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">
                Federal Holiday Planning Tips
              </h3>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="tip-item">
                <div class="tip-icon">
                  <font-awesome-icon :icon="['fas', 'calendar-week']" />
                </div>
                <div class="tip-content">
                  <h4 class="tip-title">Long Weekend Planning</h4>
                  <p class="tip-description">
                    Several federal holidays create long weekends in 2024. Plan workforce coverage and consider employee travel needs.
                  </p>
                </div>
              </div>
              
              <div class="tip-item">
                <div class="tip-icon">
                  <font-awesome-icon :icon="['fas', 'money-bill-wave']" />
                </div>
                <div class="tip-content">
                  <h4 class="tip-title">Pay & Benefits</h4>
                  <p class="tip-description">
                    Review your company's holiday pay policies. Federal employees receive premium pay for working on federal holidays.
                  </p>
                </div>
              </div>
              
              <div class="tip-item">
                <div class="tip-icon">
                  <font-awesome-icon :icon="['fas', 'handshake']" />
                </div>
                <div class="tip-content">
                  <h4 class="tip-title">Client Communication</h4>
                  <p class="tip-description">
                    Inform clients and partners about office closures well in advance to maintain professional relationships.
                  </p>
                </div>
              </div>
              
              <div class="tip-item">
                <div class="tip-icon">
                  <font-awesome-icon :icon="['fas', 'users-gear']" />
                </div>
                <div class="tip-content">
                  <h4 class="tip-title">Team Coverage</h4>
                  <p class="tip-description">
                    Plan essential service coverage and emergency contacts for operations that must continue during holidays.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Download Section -->
        <div class="download-section">
          <div class="download-card">
            <div class="download-content">
              <h3 class="download-title">Download Federal Holiday Calendar</h3>
              <p class="download-description">
                Get the complete 2024 federal holiday calendar in your preferred format for easy integration with your HR systems.
              </p>
            </div>
            <div class="download-buttons">
              <button class="download-btn primary" @click="downloadCalendar('pdf')">
                <font-awesome-icon :icon="['fas', 'file-pdf']" class="mr-2" />
                Download PDF
              </button>
              <button class="download-btn" @click="downloadCalendar('ics')">
                <font-awesome-icon :icon="['fas', 'calendar']" class="mr-2" />
                Calendar File (.ics)
              </button>
              <button class="download-btn" @click="downloadCalendar('csv')">
                <font-awesome-icon :icon="['fas', 'file-csv']" class="mr-2" />
                Excel/CSV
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

interface FederalHoliday {
  id: string
  name: string
  month: string
  day: string
  year: string
  dayOfWeek: string
  description: string
  observance: string
  closure: string
  note?: string
  date: string
}

export default Vue.extend({
  name: 'Federal2024Holidays',
  data() {
    return {
      federalHolidays: [
        {
          id: 'new-years-day',
          name: "New Year's Day",
          month: 'JAN',
          day: '01',
          year: '2024',
          dayOfWeek: 'Monday',
          description: 'The first day of the Gregorian calendar year, celebrating the beginning of 2024.',
          observance: 'Monday, January 1, 2024',
          closure: 'Federal offices closed',
          date: '2024-01-01'
        },
        {
          id: 'mlk-day',
          name: 'Martin Luther King Jr. Day',
          month: 'JAN',
          day: '15',
          year: '2024',
          dayOfWeek: 'Monday',
          description: 'Honoring the civil rights leader and his contributions to equality and justice.',
          observance: 'Third Monday in January',
          closure: 'Federal offices closed',
          note: 'Day of Service encouraged',
          date: '2024-01-15'
        },
        {
          id: 'presidents-day',
          name: "Presidents' Day",
          month: 'FEB',
          day: '19',
          year: '2024',
          dayOfWeek: 'Monday',
          description: 'Celebrating the birthdays of George Washington and Abraham Lincoln.',
          observance: 'Third Monday in February',
          closure: 'Federal offices closed',
          date: '2024-02-19'
        },
        {
          id: 'memorial-day',
          name: 'Memorial Day',
          month: 'MAY',
          day: '27',
          year: '2024',
          dayOfWeek: 'Monday',
          description: 'Honoring military personnel who died while serving in the United States Armed Forces.',
          observance: 'Last Monday in May',
          closure: 'Federal offices closed',
          note: 'Unofficial start of summer',
          date: '2024-05-27'
        },
        {
          id: 'juneteenth',
          name: 'Juneteenth',
          month: 'JUN',
          day: '19',
          year: '2024',
          dayOfWeek: 'Wednesday',
          description: 'Commemorating the end of slavery in the United States.',
          observance: 'June 19th annually',
          closure: 'Federal offices closed',
          note: 'Newest federal holiday (2021)',
          date: '2024-06-19'
        },
        {
          id: 'independence-day',
          name: 'Independence Day',
          month: 'JUL',
          day: '04',
          year: '2024',
          dayOfWeek: 'Thursday',
          description: 'Celebrating the Declaration of Independence and the founding of the United States.',
          observance: 'July 4th annually',
          closure: 'Federal offices closed',
          date: '2024-07-04'
        },
        {
          id: 'labor-day',
          name: 'Labor Day',
          month: 'SEP',
          day: '02',
          year: '2024',
          dayOfWeek: 'Monday',
          description: 'Celebrating the contributions and achievements of American workers.',
          observance: 'First Monday in September',
          closure: 'Federal offices closed',
          note: 'Unofficial end of summer',
          date: '2024-09-02'
        },
        {
          id: 'columbus-day',
          name: 'Columbus Day',
          month: 'OCT',
          day: '14',
          year: '2024',
          dayOfWeek: 'Monday',
          description: 'Commemorating Christopher Columbus\'s arrival in the Americas.',
          observance: 'Second Monday in October',
          closure: 'Federal offices closed',
          note: 'Also Indigenous Peoples\' Day',
          date: '2024-10-14'
        },
        {
          id: 'veterans-day',
          name: 'Veterans Day',
          month: 'NOV',
          day: '11',
          year: '2024',
          dayOfWeek: 'Monday',
          description: 'Honoring all military veterans who served in the United States Armed Forces.',
          observance: 'November 11th annually',
          closure: 'Federal offices closed',
          note: 'Observed on Monday due to weekend',
          date: '2024-11-11'
        },
        {
          id: 'thanksgiving',
          name: 'Thanksgiving Day',
          month: 'NOV',
          day: '28',
          year: '2024',
          dayOfWeek: 'Thursday',
          description: 'A day of gratitude and family gathering, traditionally with a feast.',
          observance: 'Fourth Thursday in November',
          closure: 'Federal offices closed',
          date: '2024-11-28'
        },
        {
          id: 'christmas',
          name: 'Christmas Day',
          month: 'DEC',
          day: '25',
          year: '2024',
          dayOfWeek: 'Wednesday',
          description: 'Celebrating the birth of Jesus Christ in the Christian tradition.',
          observance: 'December 25th annually',
          closure: 'Federal offices closed',
          date: '2024-12-25'
        }
      ] as FederalHoliday[]
    }
  },
  methods: {
    addToCalendar(holiday: FederalHoliday) {
      console.log('Adding to calendar:', holiday.name)
      // Calendar integration logic would go here
    },
    shareHoliday(holiday: FederalHoliday) {
      console.log('Sharing holiday:', holiday.name)
      // Social sharing logic would go here
    },
    downloadCalendar(format: string) {
      console.log('Downloading calendar in format:', format)
      // Download logic would go here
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

/* Holidays Grid */
.holidays-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16;
}

/* Holiday Cards */
.holiday-card {
  @apply bg-white rounded-2xl overflow-hidden border transition-all duration-300 hover:shadow-lg flex flex-col;
  min-height: 400px;
}

.federal-card {
  @apply border-red-200 hover:border-red-300;
}

.federal-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 15px 35px rgba(220, 38, 38, 0.1);
}

/* Holiday Date Badge */
.holiday-date-badge {
  @apply text-center text-white p-4;
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
}

.date-month {
  @apply text-sm font-bold opacity-90;
}

.date-day {
  @apply text-3xl font-bold;
}

.date-year {
  @apply text-sm opacity-90;
}

/* Holiday Content */
.holiday-content {
  @apply p-6 flex-1;
}

.holiday-header {
  @apply mb-4;
}

.holiday-title {
  @apply text-xl font-bold text-gray-900 mb-1;
}

.holiday-day-of-week {
  @apply text-sm text-red-600 font-semibold;
}

.holiday-description {
  @apply text-gray-600 mb-4 leading-relaxed;
}

/* Holiday Details */
.holiday-details {
  @apply space-y-2 mb-4;
}

.detail-item {
  @apply flex items-start space-x-2;
}

.detail-icon {
  @apply text-red-500 mt-0.5 flex-shrink-0;
}

.detail-text {
  @apply text-sm text-gray-700;
}

/* Holiday Actions */
.holiday-actions {
  @apply px-6 pb-6 flex space-x-2 mt-auto;
}

.action-btn {
  @apply flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all duration-300 min-h-[44px] flex items-center justify-center;
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
  color: white !important;
}

.action-btn:hover {
  background: linear-gradient(135deg, #b91c1c, #dc2626) !important;
  transform: translateY(-1px);
}

.action-btn.secondary {
  background: transparent !important;
  color: #dc2626 !important;
  border: 1px solid #dc2626;
}

.action-btn.secondary:hover {
  background: #dc2626 !important;
  color: white !important;
}

/* Federal Summary */
.federal-summary {
  @apply mb-16;
}

.summary-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200;
}

.tip-item {
  @apply flex space-x-4;
}

.tip-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0;
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
}

.tip-content {
  @apply flex-1;
}

.tip-title {
  @apply text-lg font-bold text-gray-900 mb-2;
}

.tip-description {
  @apply text-gray-600 leading-relaxed;
}

/* Download Section */
.download-section {
  @apply mb-8;
}

.download-card {
  @apply bg-gradient-to-r from-red-50 to-red-100 rounded-2xl p-8 flex flex-col lg:flex-row items-center justify-between;
}

.download-content {
  @apply mb-6 lg:mb-0 lg:mr-8 text-center lg:text-left;
}

.download-title {
  @apply text-2xl font-bold text-gray-900 mb-2;
}

.download-description {
  @apply text-gray-600 max-w-md;
}

.download-buttons {
  @apply flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3;
}

.download-btn {
  @apply px-6 py-3 rounded-lg font-semibold transition-all duration-300 min-h-[44px] flex items-center justify-center;
  background: white !important;
  color: #dc2626 !important;
  border: 1px solid #dc2626;
}

.download-btn:hover {
  background: #dc2626 !important;
  color: white !important;
  transform: translateY(-1px);
}

.download-btn.primary {
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
  color: white !important;
  border: none;
}

.download-btn.primary:hover {
  background: linear-gradient(135deg, #b91c1c, #dc2626) !important;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .holidays-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
}

@media screen and (max-width: 768px) {
  .holidays-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .holiday-card {
    min-height: auto;
  }
  
  .holiday-content {
    @apply p-4;
  }
  
  .holiday-actions {
    @apply px-4 pb-4 flex-col space-x-0 space-y-2;
  }
  
  .action-btn {
    @apply w-full;
  }
  
  .summary-card {
    @apply p-6;
  }
  
  .tip-item {
    @apply flex-col space-x-0 space-y-3 mb-6;
  }
  
  .tip-icon {
    @apply mx-auto;
  }
  
  .tip-content {
    @apply text-center;
  }
  
  .download-card {
    @apply p-6;
  }
  
  .download-buttons {
    @apply flex-col space-y-2 w-full;
  }
  
  .download-btn {
    @apply w-full;
  }
}
</style>