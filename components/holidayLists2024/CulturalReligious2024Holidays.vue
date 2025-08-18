<template>
  <section class="cultural-holidays-section py-16 bg-gradient-to-br from-orange-50 to-amber-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <div class="inline-block mb-4">
            <span class="bg-orange-100 text-orange-800 px-6 py-2 rounded-full text-sm font-semibold flex items-center">
              <font-awesome-icon :icon="['fas', 'hands-praying']" class="mr-2" />
              Cultural & Religious Celebrations 2024
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Diverse Cultural &
            <span class="text-gradient-safe">Religious Holidays</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Embrace workplace diversity with comprehensive coverage of cultural and religious celebrations. 
            Foster inclusivity and respect for all employees' traditions and observances throughout 2024.
          </p>
        </div>

        <!-- Religion Filter -->
        <div class="filter-section mb-8">
          <div class="filter-container">
            <label class="filter-label">Filter by Tradition:</label>
            <div class="religion-filters">
              <button 
                v-for="religion in religions" 
                :key="religion.id"
                :class="['filter-btn', { active: selectedReligion === religion.id }]"
                @click="filterByReligion(religion.id)"
              >
                <font-awesome-icon :icon="religion.icon" class="mr-2" />
                {{ religion.name }}
              </button>
            </div>
          </div>
        </div>

        <!-- Cultural Holidays Grid -->
        <div class="holidays-grid">
          <div v-for="holiday in filteredCulturalHolidays" :key="holiday.id" class="holiday-card cultural-card">
            <div class="holiday-date-badge" :class="holiday.tradition">
              <div class="date-month">{{ holiday.month }}</div>
              <div class="date-day">{{ holiday.day }}</div>
              <div class="date-year">{{ holiday.year }}</div>
            </div>
            
            <div class="holiday-content">
              <div class="holiday-header">
                <h3 class="holiday-title">{{ holiday.name }}</h3>
                <div class="holiday-traditions">
                  <span class="tradition-badge" :class="holiday.tradition">
                    {{ holiday.traditionName }}
                  </span>
                </div>
              </div>
              
              <p class="holiday-description">{{ holiday.description }}</p>
              
              <div class="holiday-details">
                <div class="detail-item">
                  <font-awesome-icon :icon="['fas', 'calendar-check']" class="detail-icon" />
                  <span class="detail-text">{{ holiday.observance }}</span>
                </div>
                <div class="detail-item">
                  <font-awesome-icon :icon="['fas', 'users']" class="detail-icon" />
                  <span class="detail-text">{{ holiday.participants }}</span>
                </div>
                <div v-if="holiday.workplaceNote" class="detail-item">
                  <font-awesome-icon :icon="['fas', 'briefcase']" class="detail-icon" />
                  <span class="detail-text">{{ holiday.workplaceNote }}</span>
                </div>
              </div>
            </div>
            
            <div class="holiday-actions">
              <button class="action-btn" @click="addToCalendar(holiday)">
                <font-awesome-icon :icon="['fas', 'calendar-plus']" />
                Add to Calendar
              </button>
              <button class="action-btn secondary" @click="learnMore(holiday)">
                <font-awesome-icon :icon="['fas', 'book-open']" />
                Learn More
              </button>
            </div>
          </div>
        </div>

        <!-- Inclusion Guidelines -->
        <div class="inclusion-section">
          <div class="inclusion-card">
            <div class="inclusion-header">
              <h3 class="text-2xl font-bold text-gray-900 mb-6">
                Building an Inclusive Workplace Calendar
              </h3>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div class="guideline-item">
                <div class="guideline-icon">
                  <font-awesome-icon :icon="['fas', 'heart']" />
                </div>
                <div class="guideline-content">
                  <h4 class="guideline-title">Respect & Recognition</h4>
                  <p class="guideline-description">
                    Acknowledge diverse religious and cultural observances to show respect for all employees' backgrounds and beliefs.
                  </p>
                </div>
              </div>
              
              <div class="guideline-item">
                <div class="guideline-icon">
                  <font-awesome-icon :icon="['fas', 'calendar-alt']" />
                </div>
                <div class="guideline-content">
                  <h4 class="guideline-title">Flexible Scheduling</h4>
                  <p class="guideline-description">
                    Offer flexible time-off options and consider floating holidays that employees can use for their personal observances.
                  </p>
                </div>
              </div>
              
              <div class="guideline-item">
                <div class="guideline-icon">
                  <font-awesome-icon :icon="['fas', 'comments']" />
                </div>
                <div class="guideline-content">
                  <h4 class="guideline-title">Open Communication</h4>
                  <p class="guideline-description">
                    Encourage employees to share their cultural holidays and create an environment where everyone feels comfortable discussing their traditions.
                  </p>
                </div>
              </div>
              
              <div class="guideline-item">
                <div class="guideline-icon">
                  <font-awesome-icon :icon="['fas', 'balance-scale']" />
                </div>
                <div class="guideline-content">
                  <h4 class="guideline-title">Equal Treatment</h4>
                  <p class="guideline-description">
                    Ensure fair and consistent policies for all religious and cultural observances, avoiding favoritism toward any particular tradition.
                  </p>
                </div>
              </div>
              
              <div class="guideline-item">
                <div class="guideline-icon">
                  <font-awesome-icon :icon="['fas', 'graduation-cap']" />
                </div>
                <div class="guideline-content">
                  <h4 class="guideline-title">Cultural Education</h4>
                  <p class="guideline-description">
                    Provide optional educational resources about different cultures and traditions to promote understanding and appreciation.
                  </p>
                </div>
              </div>
              
              <div class="guideline-item">
                <div class="guideline-icon">
                  <font-awesome-icon :icon="['fas', 'handshake']" />
                </div>
                <div class="guideline-content">
                  <h4 class="guideline-title">Accommodation Policies</h4>
                  <p class="guideline-description">
                    Develop clear policies for religious accommodations including prayer time, dietary needs, and dress code considerations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Monthly Cultural Calendar -->
        <div class="monthly-calendar-section">
          <div class="calendar-card">
            <div class="calendar-header">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">
                2024 Cultural Calendar Overview
              </h3>
              <p class="text-gray-600 mb-6">
                Quick reference for major cultural and religious observances throughout the year.
              </p>
            </div>
            
            <div class="calendar-grid">
              <div v-for="month in monthlyHighlights" :key="month.id" class="month-card">
                <div class="month-header">
                  <h4 class="month-name">{{ month.name }}</h4>
                  <div class="month-count">{{ month.holidays.length }} celebrations</div>
                </div>
                <div class="month-holidays">
                  <div v-for="holiday in month.holidays.slice(0, 3)" :key="holiday" class="month-holiday">
                    {{ holiday }}
                  </div>
                  <div v-if="month.holidays.length > 3" class="month-more">
                    +{{ month.holidays.length - 3 }} more
                  </div>
                </div>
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

interface CulturalHoliday {
  id: string
  name: string
  month: string
  day: string
  year: string
  tradition: string
  traditionName: string
  description: string
  observance: string
  participants: string
  workplaceNote?: string
  date: string
}

interface Religion {
  id: string
  name: string
  icon: string[]
}

interface MonthlyHighlight {
  id: string
  name: string
  holidays: string[]
}

export default Vue.extend({
  name: 'CulturalReligious2024Holidays',
  data() {
    return {
      selectedReligion: 'all',
      religions: [
        { id: 'all', name: 'All Traditions', icon: ['fas', 'globe'] },
        { id: 'christian', name: 'Christian', icon: ['fas', 'cross'] },
        { id: 'jewish', name: 'Jewish', icon: ['fas', 'star-of-david'] },
        { id: 'islamic', name: 'Islamic', icon: ['fas', 'moon'] },
        { id: 'hindu', name: 'Hindu', icon: ['fas', 'om'] },
        { id: 'buddhist', name: 'Buddhist', icon: ['fas', 'dharmachakra'] },
        { id: 'cultural', name: 'Cultural', icon: ['fas', 'flag'] }
      ] as Religion[],
      culturalHolidays: [
        {
          id: 'epiphany',
          name: 'Epiphany',
          month: 'JAN',
          day: '06',
          year: '2024',
          tradition: 'christian',
          traditionName: 'Christian',
          description: 'Commemorating the visit of the Magi to baby Jesus.',
          observance: 'January 6th annually',
          participants: 'Eastern Orthodox and some Western Christians',
          workplaceNote: 'Some employees may request time off',
          date: '2024-01-06'
        },
        {
          id: 'chinese-new-year',
          name: 'Chinese New Year',
          month: 'FEB',
          day: '10',
          year: '2024',
          tradition: 'cultural',
          traditionName: 'Chinese Culture',
          description: 'Celebrating the beginning of the lunar new year - Year of the Dragon.',
          observance: 'New moon between January 21 and February 20',
          participants: 'Chinese communities and East Asian cultures',
          workplaceNote: 'Major celebration for Asian employees',
          date: '2024-02-10'
        },
        {
          id: 'purim',
          name: 'Purim',
          month: 'MAR',
          day: '24',
          year: '2024',
          tradition: 'jewish',
          traditionName: 'Jewish',
          description: 'Celebrating the salvation of Jewish people in ancient Persia.',
          observance: '14th day of Adar (Hebrew calendar)',
          participants: 'Jewish communities worldwide',
          workplaceNote: 'Joyful celebration with costumes and festivities',
          date: '2024-03-24'
        },
        {
          id: 'holi',
          name: 'Holi',
          month: 'MAR',
          day: '25',
          year: '2024',
          tradition: 'hindu',
          traditionName: 'Hindu',
          description: 'Festival of colors celebrating spring and the triumph of good over evil.',
          observance: 'Full moon in Hindu month of Phalguna',
          participants: 'Hindu communities and cultural participants',
          workplaceNote: 'Vibrant celebration involving colored powders',
          date: '2024-03-25'
        },
        {
          id: 'ramadan-start',
          name: 'Ramadan Begins',
          month: 'MAR',
          day: '11',
          year: '2024',
          tradition: 'islamic',
          traditionName: 'Islamic',
          description: 'Beginning of the holy month of fasting and spiritual reflection.',
          observance: '9th month of Islamic lunar calendar',
          participants: 'Muslim communities worldwide',
          workplaceNote: 'Fasting from sunrise to sunset for 30 days',
          date: '2024-03-11'
        },
        {
          id: 'passover',
          name: 'Passover',
          month: 'APR',
          day: '23',
          year: '2024',
          tradition: 'jewish',
          traditionName: 'Jewish',
          description: 'Commemorating the liberation of Israelites from slavery in Egypt.',
          observance: '15th day of Nisan (Hebrew calendar)',
          participants: 'Jewish communities worldwide',
          workplaceNote: '8-day celebration with dietary restrictions',
          date: '2024-04-23'
        },
        {
          id: 'eid-al-fitr',
          name: 'Eid al-Fitr',
          month: 'APR',
          day: '10',
          year: '2024',
          tradition: 'islamic',
          traditionName: 'Islamic',
          description: 'Celebrating the end of Ramadan fasting month.',
          observance: '1st day of Shawwal (Islamic calendar)',
          participants: 'Muslim communities worldwide',
          workplaceNote: 'Major celebration with prayers and feasting',
          date: '2024-04-10'
        },
        {
          id: 'vesak-day',
          name: 'Vesak Day',
          month: 'MAY',
          day: '23',
          year: '2024',
          tradition: 'buddhist',
          traditionName: 'Buddhist',
          description: 'Celebrating the birth, enlightenment, and death of Buddha.',
          observance: 'Full moon in May (varies by tradition)',
          participants: 'Buddhist communities worldwide',
          workplaceNote: 'Day of meditation and charitable acts',
          date: '2024-05-23'
        },
        {
          id: 'eid-al-adha',
          name: 'Eid al-Adha',
          month: 'JUN',
          day: '17',
          year: '2024',
          tradition: 'islamic',
          traditionName: 'Islamic',
          description: 'Festival of Sacrifice commemorating Abraham\'s willingness to sacrifice his son.',
          observance: '10th day of Dhul Hijjah (Islamic calendar)',
          participants: 'Muslim communities worldwide',
          workplaceNote: 'Major Islamic holiday with 2-4 day celebration',
          date: '2024-06-17'
        },
        {
          id: 'rosh-hashanah',
          name: 'Rosh Hashanah',
          month: 'SEP',
          day: '16',
          year: '2024',
          tradition: 'jewish',
          traditionName: 'Jewish',
          description: 'Jewish New Year marking the beginning of the High Holy Days.',
          observance: '1st day of Tishrei (Hebrew calendar)',
          participants: 'Jewish communities worldwide',
          workplaceNote: '2-day celebration with synagogue services',
          date: '2024-09-16'
        },
        {
          id: 'yom-kippur',
          name: 'Yom Kippur',
          month: 'SEP',
          day: '25',
          year: '2024',
          tradition: 'jewish',
          traditionName: 'Jewish',
          description: 'Day of Atonement, the holiest day in Judaism.',
          observance: '10th day of Tishrei (Hebrew calendar)',
          participants: 'Jewish communities worldwide',
          workplaceNote: '25-hour fast and day of prayer',
          date: '2024-09-25'
        },
        {
          id: 'diwali',
          name: 'Diwali',
          month: 'NOV',
          day: '01',
          year: '2024',
          tradition: 'hindu',
          traditionName: 'Hindu',
          description: 'Festival of Lights celebrating the triumph of light over darkness.',
          observance: 'New moon night between October and November',
          participants: 'Hindu, Sikh, and Jain communities',
          workplaceNote: '5-day celebration with lights and fireworks',
          date: '2024-11-01'
        }
      ] as CulturalHoliday[],
      monthlyHighlights: [
        {
          id: 'january',
          name: 'January',
          holidays: ['Epiphany', 'Makar Sankranti', 'Tu BiShvat']
        },
        {
          id: 'february',
          name: 'February',
          holidays: ['Chinese New Year', 'Maha Shivratri', 'Nirvana Day']
        },
        {
          id: 'march',
          name: 'March',
          holidays: ['Holi', 'Purim', 'Ramadan Begins', 'Nowruz']
        },
        {
          id: 'april',
          name: 'April',
          holidays: ['Eid al-Fitr', 'Passover', 'Palm Sunday', 'Easter']
        },
        {
          id: 'may',
          name: 'May',
          holidays: ['Vesak Day', 'Lag BaOmer', 'Ascension Day']
        },
        {
          id: 'june',
          name: 'June',
          holidays: ['Eid al-Adha', 'Dragon Boat Festival', 'Pentecost']
        },
        {
          id: 'july',
          name: 'July',
          holidays: ['Guru Purnima', 'Ashura', 'Dharma Day']
        },
        {
          id: 'august',
          name: 'August',
          holidays: ['Krishna Janmashtami', 'Assumption Day', 'Raksha Bandhan']
        },
        {
          id: 'september',
          name: 'September',
          holidays: ['Rosh Hashanah', 'Yom Kippur', 'Ganesh Chaturthi']
        },
        {
          id: 'october',
          name: 'October',
          holidays: ['Sukkot', 'Dussehra', 'Karva Chauth']
        },
        {
          id: 'november',
          name: 'November',
          holidays: ['Diwali', 'Guru Nanak Jayanti', 'Bhai Dooj']
        },
        {
          id: 'december',
          name: 'December',
          holidays: ['Hanukkah', 'Christmas', 'Kwanzaa', 'Boxing Day']
        }
      ] as MonthlyHighlight[]
    }
  },
  computed: {
    filteredCulturalHolidays(): CulturalHoliday[] {
      if (this.selectedReligion === 'all') {
        return this.culturalHolidays
      }
      return this.culturalHolidays.filter(holiday => holiday.tradition === this.selectedReligion)
    }
  },
  methods: {
    filterByReligion(religionId: string) {
      this.selectedReligion = religionId
    },
    addToCalendar(holiday: CulturalHoliday) {
      console.log('Adding to calendar:', holiday.name)
    },
    learnMore(holiday: CulturalHoliday) {
      console.log('Learning more about:', holiday.name)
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

/* Filter Section */
.filter-section {
  @apply flex justify-center mb-8;
}

.filter-container {
  @apply bg-white rounded-2xl p-6 border border-gray-200 shadow-sm max-w-4xl w-full;
}

.filter-label {
  @apply text-sm font-semibold text-gray-700 mb-3 block text-center;
}

.religion-filters {
  @apply flex flex-wrap justify-center gap-2;
}

.filter-btn {
  @apply px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 border border-gray-300 min-h-[44px] flex items-center;
  background: white;
  color: #6b7280;
}

.filter-btn:hover {
  @apply border-orange-300 text-orange-700;
  background: #fef3e2;
}

.filter-btn.active {
  background: linear-gradient(135deg, #f59e0b, #fbbf24) !important;
  color: white !important;
  border-color: #f59e0b;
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

.cultural-card {
  @apply border-orange-200 hover:border-orange-300;
}

.cultural-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 15px 35px rgba(245, 158, 11, 0.1);
}

/* Holiday Date Badge */
.holiday-date-badge {
  @apply text-center text-white p-4;
}

.holiday-date-badge.christian {
  background: linear-gradient(135deg, #7c3aed, #a855f7) !important;
}

.holiday-date-badge.jewish {
  background: linear-gradient(135deg, #2563eb, #3b82f6) !important;
}

.holiday-date-badge.islamic {
  background: linear-gradient(135deg, #059669, #10b981) !important;
}

.holiday-date-badge.hindu {
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
}

.holiday-date-badge.buddhist {
  background: linear-gradient(135deg, #d97706, #f59e0b) !important;
}

.holiday-date-badge.cultural {
  background: linear-gradient(135deg, #7c2d12, #ea580c) !important;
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
  @apply text-xl font-bold text-gray-900 mb-2;
}

.holiday-traditions {
  @apply flex flex-wrap gap-1 mb-2;
}

.tradition-badge {
  @apply px-2 py-1 rounded text-xs font-semibold;
}

.tradition-badge.christian {
  @apply bg-purple-100 text-purple-800;
}

.tradition-badge.jewish {
  @apply bg-blue-100 text-blue-800;
}

.tradition-badge.islamic {
  @apply bg-green-100 text-green-800;
}

.tradition-badge.hindu {
  @apply bg-red-100 text-red-800;
}

.tradition-badge.buddhist {
  @apply bg-orange-100 text-orange-800;
}

.tradition-badge.cultural {
  @apply bg-yellow-100 text-yellow-800;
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
  @apply text-orange-500 mt-0.5 flex-shrink-0;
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
  background: linear-gradient(135deg, #f59e0b, #fbbf24) !important;
  color: white !important;
}

.action-btn:hover {
  background: linear-gradient(135deg, #d97706, #f59e0b) !important;
  transform: translateY(-1px);
}

.action-btn.secondary {
  background: transparent !important;
  color: #f59e0b !important;
  border: 1px solid #f59e0b;
}

.action-btn.secondary:hover {
  background: #f59e0b !important;
  color: white !important;
}

/* Inclusion Section */
.inclusion-section {
  @apply mb-16;
}

.inclusion-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200;
}

.guideline-item {
  @apply bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border border-orange-100;
}

.guideline-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4;
  background: linear-gradient(135deg, #f59e0b, #fbbf24) !important;
}

.guideline-title {
  @apply text-lg font-bold text-gray-900 mb-3;
}

.guideline-description {
  @apply text-gray-600 leading-relaxed;
}

/* Monthly Calendar */
.monthly-calendar-section {
  @apply mb-8;
}

.calendar-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200;
}

.calendar-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4;
}

.month-card {
  @apply bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-4 border border-orange-100;
}

.month-header {
  @apply flex justify-between items-center mb-3 pb-2 border-b border-orange-200;
}

.month-name {
  @apply font-bold text-gray-900;
}

.month-count {
  @apply text-xs text-orange-600 font-semibold;
}

.month-holidays {
  @apply space-y-1;
}

.month-holiday {
  @apply text-sm text-gray-700;
}

.month-more {
  @apply text-xs text-orange-600 font-semibold italic;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .holidays-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
  
  .calendar-grid {
    @apply grid-cols-1 md:grid-cols-2 lg:grid-cols-3;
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
  
  .inclusion-card {
    @apply p-6;
  }
  
  .guideline-item {
    @apply p-4 mb-4;
  }
  
  .calendar-card {
    @apply p-6;
  }
  
  .calendar-grid {
    @apply grid-cols-1 gap-3;
  }
  
  .religion-filters {
    @apply grid grid-cols-2 gap-2;
  }
  
  .filter-btn {
    @apply text-xs px-3 py-2;
  }
}

@media screen and (max-width: 640px) {
  .religion-filters {
    @apply grid-cols-1;
  }
  
  .filter-btn {
    @apply w-full justify-center;
  }
}
</style>