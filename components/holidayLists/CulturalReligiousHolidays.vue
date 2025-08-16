<template>
  <section class="cultural-religious-holidays py-16"
           style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Cultural & Religious
            <span class="text-gradient-cultural">Holidays 2023</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Celebrating diversity in the workplace through recognition of major cultural and religious 
            observances. Understanding these holidays helps create an inclusive environment for all employees.
          </p>
        </div>

        <!-- Religion Filter Tabs -->
        <div class="flex flex-wrap justify-center mb-12 bg-white p-2 rounded-2xl shadow-sm">
          <button 
            v-for="religion in religions" 
            :key="religion.id"
            @click="selectedReligion = religion.id"
            :class="['religion-tab', { 'active': selectedReligion === religion.id }]"
          >
            <span class="religion-icon" :style="{ backgroundColor: religion.color }">
              <font-awesome-icon :icon="religion.icon" />
            </span>
            {{ religion.name }}
          </button>
        </div>

        <!-- Religious Holidays Display -->
        <div class="religious-holidays-container">
          <transition name="slide-fade" mode="out-in">
            <div :key="selectedReligion" class="religious-content">
              <div class="religion-header mb-8 text-center p-6 rounded-2xl bg-white shadow-sm">
                <div class="religion-symbol mb-4">
                  <div class="symbol-circle" :style="{ backgroundColor: getCurrentReligion().color }">
                    <font-awesome-icon :icon="getCurrentReligion().icon" class="text-white text-3xl" />
                  </div>
                </div>
                <h3 class="text-3xl font-bold text-gray-900 mb-4">
                  {{ getCurrentReligion().name }} Holidays
                </h3>
                <p class="text-gray-600 max-w-2xl mx-auto">
                  {{ getCurrentReligion().description }}
                </p>
              </div>

              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div 
                  v-for="(holiday, index) in getCurrentReligion().holidays" 
                  :key="index"
                  class="cultural-holiday-card"
                  :class="{ 'major-holiday': holiday.major }"
                >
                  <div class="card-accent" :style="{ backgroundColor: getCurrentReligion().color }"></div>
                  <div class="card-content">
                    <div class="holiday-header">
                      <div class="holiday-date-cultural">
                        <div class="date-info">
                          <span class="month-cultural">{{ holiday.month }}</span>
                          <span class="day-cultural">{{ holiday.day }}</span>
                          <span class="duration" v-if="holiday.duration">{{ holiday.duration }}</span>
                        </div>
                      </div>
                      <div class="holiday-icon-cultural" :style="{ backgroundColor: getCurrentReligion().color }">
                        <font-awesome-icon :icon="holiday.icon" />
                      </div>
                    </div>
                    <div class="holiday-details">
                      <h4 class="holiday-name-cultural">{{ holiday.name }}</h4>
                      <p class="holiday-description-cultural">{{ holiday.description }}</p>
                      <div class="holiday-significance">
                        <span class="significance-label">Significance:</span>
                        <span class="significance-text">{{ holiday.significance }}</span>
                      </div>
                      <div class="holiday-observance" v-if="holiday.observance">
                        <span class="observance-label">Observance:</span>
                        <span class="observance-text">{{ holiday.observance }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </transition>
        </div>

        <!-- Cultural Celebrations Section -->
        <div class="mt-16">
          <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">
            Other Cultural Celebrations
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="cultural-celebration-card lunar-new-year">
              <div class="celebration-icon">
                <font-awesome-icon :icon="['fas', 'dragon']" />
              </div>
              <h4 class="celebration-name">Lunar New Year</h4>
              <p class="celebration-date">January 22, 2023</p>
              <p class="celebration-description">
                Celebrates the beginning of the lunar calendar, observed by many Asian cultures.
              </p>
            </div>

            <div class="cultural-celebration-card cinco-mayo">
              <div class="celebration-icon">
                <font-awesome-icon :icon="['fas', 'pepper-hot']" />
              </div>
              <h4 class="celebration-name">Cinco de Mayo</h4>
              <p class="celebration-date">May 5, 2023</p>
              <p class="celebration-description">
                Commemorates Mexican heritage and the Battle of Puebla victory.
              </p>
            </div>

            <div class="cultural-celebration-card indigenous-day">
              <div class="celebration-icon">
                <font-awesome-icon :icon="['fas', 'feather-alt']" />
              </div>
              <h4 class="celebration-name">Indigenous Peoples' Day</h4>
              <p class="celebration-date">October 9, 2023</p>
              <p class="celebration-description">
                Honors Native American history, culture, and contributions.
              </p>
            </div>
          </div>
        </div>

        <!-- Workplace Inclusion Tips -->
        <div class="mt-16 p-8 rounded-2xl bg-white border border-gray-200">
          <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">
            Building an Inclusive Holiday Policy
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="inclusion-tip">
              <div class="tip-icon flexible-policies">
                <font-awesome-icon :icon="['fas', 'calendar-plus']" />
              </div>
              <div class="tip-content">
                <h4 class="font-semibold text-gray-900 mb-2">Flexible Holiday Policies</h4>
                <p class="text-gray-600 text-sm">
                  Allow employees to use personal days for religious or cultural observances 
                  that may not be official company holidays.
                </p>
              </div>
            </div>
            <div class="inclusion-tip">
              <div class="tip-icon education-awareness">
                <font-awesome-icon :icon="['fas', 'book-open']" />
              </div>
              <div class="tip-content">
                <h4 class="font-semibold text-gray-900 mb-2">Cultural Education</h4>
                <p class="text-gray-600 text-sm">
                  Share information about different cultural holidays to promote understanding 
                  and appreciation among team members.
                </p>
              </div>
            </div>
            <div class="inclusion-tip">
              <div class="tip-icon accommodation">
                <font-awesome-icon :icon="['fas', 'hands-helping']" />
              </div>
              <div class="tip-content">
                <h4 class="font-semibold text-gray-900 mb-2">Reasonable Accommodations</h4>
                <p class="text-gray-600 text-sm">
                  Provide prayer spaces, dietary accommodations, and flexible scheduling 
                  for religious observances when possible.
                </p>
              </div>
            </div>
            <div class="inclusion-tip">
              <div class="tip-icon equal-treatment">
                <font-awesome-icon :icon="['fas', 'balance-scale']" />
              </div>
              <div class="tip-content">
                <h4 class="font-semibold text-gray-900 mb-2">Equal Treatment</h4>
                <p class="text-gray-600 text-sm">
                  Ensure all religious and cultural celebrations are treated with equal 
                  respect and consideration in company policies.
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
  name: 'CulturalReligiousHolidays',
  data() {
    return {
      selectedReligion: 'christian',
      religions: [
        {
          id: 'christian',
          name: 'Christian',
          icon: ['fas', 'cross'],
          color: '#dc2626',
          description: 'Major Christian holidays celebrated worldwide, commemorating key events in the Christian faith.',
          holidays: [
            {
              name: 'Good Friday',
              month: 'APR',
              day: '7',
              description: 'Commemorates the crucifixion of Jesus Christ.',
              significance: 'Solemn day of reflection and prayer before Easter.',
              observance: 'Church services, fasting, prayer',
              icon: ['fas', 'cross'],
              major: true
            },
            {
              name: 'Easter Sunday',
              month: 'APR',
              day: '9',
              description: 'Celebrates the resurrection of Jesus Christ.',
              significance: 'Most important holiday in Christianity.',
              observance: 'Church services, family gatherings, Easter egg hunts',
              icon: ['fas', 'egg'],
              major: true
            },
            {
              name: 'Christmas Eve',
              month: 'DEC',
              day: '24',
              description: 'The evening before Christmas Day.',
              significance: 'Preparation and anticipation for Christmas.',
              observance: 'Church services, family traditions, gift exchange',
              icon: ['fas', 'star'],
              major: false
            }
          ]
        },
        {
          id: 'jewish',
          name: 'Jewish',
          icon: ['fas', 'star-of-david'],
          color: '#2563eb',
          description: 'Jewish holidays following the Hebrew calendar, marking important religious and historical events.',
          holidays: [
            {
              name: 'Passover',
              month: 'APR',
              day: '5-13',
              duration: '8 days',
              description: 'Commemorates the Exodus from Egypt.',
              significance: 'Celebrates freedom from slavery and divine redemption.',
              observance: 'Seder meals, unleavened bread, family gatherings',
              icon: ['fas', 'wine-glass'],
              major: true
            },
            {
              name: 'Rosh Hashanah',
              month: 'SEP',
              day: '15-17',
              duration: '2 days',
              description: 'Jewish New Year celebration.',
              significance: 'Beginning of the High Holy Days, time for reflection.',
              observance: 'Synagogue services, honey and apples, shofar blowing',
              icon: ['fas', 'horn'],
              major: true
            },
            {
              name: 'Yom Kippur',
              month: 'SEP',
              day: '24-25',
              description: 'Day of Atonement, holiest day in Judaism.',
              significance: 'Repentance, prayer, and fasting for forgiveness.',
              observance: 'Fasting, synagogue services, prayer',
              icon: ['fas', 'praying-hands'],
              major: true
            },
            {
              name: 'Hanukkah',
              month: 'DEC',
              day: '7-15',
              duration: '8 days',
              description: 'Festival of Lights commemorating temple rededication.',
              significance: 'Miracle of oil lasting eight days.',
              observance: 'Lighting menorah, gifts, traditional foods',
              icon: ['fas', 'menorah'],
              major: false
            }
          ]
        },
        {
          id: 'islamic',
          name: 'Islamic',
          icon: ['fas', 'moon'],
          color: '#16a34a',
          description: 'Islamic holidays following the lunar calendar, celebrating important events in Islamic history.',
          holidays: [
            {
              name: 'Eid al-Fitr',
              month: 'APR',
              day: '21-22',
              duration: '1-3 days',
              description: 'Celebrates the end of Ramadan fasting.',
              significance: 'Joy, gratitude, and community celebration.',
              observance: 'Prayer, feasting, charity, family gatherings',
              icon: ['fas', 'moon'],
              major: true
            },
            {
              name: 'Eid al-Adha',
              month: 'JUN',
              day: '28-29',
              duration: '2-4 days',
              description: 'Festival of Sacrifice during Hajj pilgrimage.',
              significance: 'Commemorates Abraham\'s willingness to sacrifice.',
              observance: 'Prayer, animal sacrifice, charity, pilgrimage',
              icon: ['fas', 'kaaba'],
              major: true
            },
            {
              name: 'Islamic New Year',
              month: 'JUL',
              day: '19',
              description: 'Beginning of the Islamic calendar year.',
              significance: 'Marks Prophet Muhammad\'s migration to Medina.',
              observance: 'Reflection, prayer, historical remembrance',
              icon: ['fas', 'calendar-alt'],
              major: false
            }
          ]
        },
        {
          id: 'hindu',
          name: 'Hindu',
          icon: ['fas', 'om'],
          color: '#f59e0b',
          description: 'Hindu festivals celebrating various deities, seasons, and spiritual traditions.',
          holidays: [
            {
              name: 'Holi',
              month: 'MAR',
              day: '8',
              description: 'Festival of Colors celebrating spring.',
              significance: 'Victory of good over evil, love and forgiveness.',
              observance: 'Colored powders, water fights, festivities',
              icon: ['fas', 'palette'],
              major: true
            },
            {
              name: 'Dussehra',
              month: 'OCT',
              day: '24',
              description: 'Celebrates victory of good over evil.',
              significance: 'Commemorates Rama\'s victory over Ravana.',
              observance: 'Dramatic performances, effigy burning, celebrations',
              icon: ['fas', 'bow-arrow'],
              major: true
            },
            {
              name: 'Diwali',
              month: 'NOV',
              day: '12',
              description: 'Festival of Lights, one of the most important Hindu holidays.',
              significance: 'Celebrates light triumphing over darkness.',
              observance: 'Oil lamps, fireworks, sweets, family gatherings',
              icon: ['fas', 'candle'],
              major: true
            }
          ]
        }
      ]
    }
  },
  methods: {
    getCurrentReligion() {
      return this.religions.find(religion => religion.id === this.selectedReligion) || this.religions[0]
    }
  }
})
</script>

<style lang="postcss" scoped>
.cultural-religious-holidays {
  position: relative;
  overflow: hidden;
}

.text-gradient-cultural {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-cultural {
    color: #703a95 !important;
    background: none !important;
  }
}

.religion-tab {
  @apply flex items-center px-6 py-3 mx-1 mb-2 rounded-xl font-medium transition-all duration-300 border border-transparent;
  background: transparent;
  color: #6b7280;
}

.religion-tab:hover {
  background: rgba(249, 250, 251, 0.8) !important;
  transform: translateY(-1px);
}

.religion-tab.active {
  background: white !important;
  color: #374151 !important;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.religion-icon {
  @apply w-8 h-8 rounded-full flex items-center justify-center text-white text-sm mr-3;
}

.religious-holidays-container {
  min-height: 500px;
}

.slide-fade-enter-active, .slide-fade-leave-active {
  transition: all 0.4s ease;
}

.slide-fade-enter, .slide-fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.religion-symbol {
  @apply flex justify-center;
}

.symbol-circle {
  @apply w-20 h-20 rounded-full flex items-center justify-center;
}

.cultural-holiday-card {
  @apply bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  position: relative;
}

.cultural-holiday-card.major-holiday {
  border: 2px solid #703a95;
}

.card-accent {
  @apply absolute top-0 left-0 w-full h-1;
}

.card-content {
  @apply p-6;
}

.holiday-header {
  @apply flex items-center justify-between mb-4;
}

.holiday-date-cultural {
  @apply flex flex-col;
}

.date-info {
  @apply flex flex-col items-center p-3 rounded-xl bg-gray-50 min-w-[70px];
}

.month-cultural {
  @apply text-xs font-bold uppercase tracking-wider text-gray-600;
}

.day-cultural {
  @apply text-lg font-bold text-gray-900;
}

.duration {
  @apply text-xs text-gray-500 mt-1;
}

.holiday-icon-cultural {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-xl;
}

.holiday-name-cultural {
  @apply text-xl font-bold text-gray-900 mb-3;
}

.holiday-description-cultural {
  @apply text-gray-600 mb-4;
}

.holiday-significance, .holiday-observance {
  @apply mb-3;
}

.significance-label, .observance-label {
  @apply text-sm font-semibold text-gray-700 block mb-1;
}

.significance-text, .observance-text {
  @apply text-sm text-gray-600;
}

.cultural-celebration-card {
  @apply p-6 bg-white rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-300 transform hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.cultural-celebration-card:hover {
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.celebration-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto;
}

.lunar-new-year .celebration-icon {
  background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
}

.cinco-mayo .celebration-icon {
  background: linear-gradient(135deg, #16a34a, #15803d) !important;
}

.indigenous-day .celebration-icon {
  background: linear-gradient(135deg, #a16207, #92400e) !important;
}

.celebration-name {
  @apply text-lg font-bold text-gray-900 text-center mb-2;
}

.celebration-date {
  @apply text-sm font-medium text-center mb-3;
}

.lunar-new-year .celebration-date {
  color: #dc2626 !important;
}

.cinco-mayo .celebration-date {
  color: #16a34a !important;
}

.indigenous-day .celebration-date {
  color: #a16207 !important;
}

.celebration-description {
  @apply text-gray-600 text-sm text-center;
}

.inclusion-tip {
  @apply flex items-start space-x-4;
}

.tip-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0;
}

.flexible-policies {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.education-awareness {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.accommodation {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.equal-treatment {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.tip-content h4 {
  margin-bottom: 0.5rem;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .religion-tab {
    @apply px-4 py-2 text-sm;
  }

  .religion-icon {
    @apply w-6 h-6 text-xs mr-2;
  }

  .cultural-holiday-card {
    padding: 1.5rem;
  }

  .holiday-header {
    @apply flex-col items-start space-y-3;
  }

  .holiday-date-cultural {
    @apply flex-row space-x-2;
  }

  .date-info {
    @apply flex-row space-x-2 p-2;
    min-width: auto;
  }

  .cultural-celebration-card {
    padding: 1.5rem;
  }

  .inclusion-tip {
    @apply flex-col text-center space-y-3;
  }
}
</style>