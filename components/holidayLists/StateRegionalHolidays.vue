<template>
  <section class="state-regional-holidays py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            State & Regional
            <span class="text-gradient-regional">Holidays</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Regional holidays vary by state and locality. These observances reflect local history, 
            culture, and traditions that are important to specific communities across the United States.
          </p>
        </div>

        <!-- Filter Tabs -->
        <div class="flex flex-wrap justify-center mb-12 bg-gray-50 p-2 rounded-2xl">
          <button 
            v-for="region in regions" 
            :key="region.id"
            @click="selectedRegion = region.id"
            :class="['filter-tab', { 'active': selectedRegion === region.id }]"
          >
            <font-awesome-icon :icon="region.icon" class="mr-2" />
            {{ region.name }}
          </button>
        </div>

        <!-- Regional Holidays Display -->
        <div class="regional-holidays-container">
          <transition name="fade" mode="out-in">
            <div :key="selectedRegion" class="regional-content">
              <div class="region-header mb-8 text-center">
                <h3 class="text-3xl font-bold text-gray-900 mb-4">
                  {{ getCurrentRegion().name }} Region Holidays
                </h3>
                <p class="text-gray-600 max-w-2xl mx-auto">
                  {{ getCurrentRegion().description }}
                </p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div 
                  v-for="(holiday, index) in getCurrentRegion().holidays" 
                  :key="index"
                  class="regional-holiday-card"
                >
                  <div class="card-header">
                    <div class="holiday-date-small">
                      <span class="month-small">{{ holiday.month }}</span>
                      <span class="day-small">{{ holiday.day }}</span>
                    </div>
                    <div class="holiday-icon-small">
                      <font-awesome-icon :icon="holiday.icon" />
                    </div>
                  </div>
                  <div class="card-body">
                    <h4 class="holiday-title">{{ holiday.name }}</h4>
                    <p class="holiday-description-small">{{ holiday.description }}</p>
                    <div class="holiday-states">
                      <span 
                        v-for="state in holiday.states" 
                        :key="state"
                        class="state-badge"
                      >
                        {{ state }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </transition>
        </div>

        <!-- State-Specific Holidays Section -->
        <div class="mt-16">
          <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">
            Notable State-Specific Holidays
          </h3>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="state-highlight-card texas-card">
              <div class="state-flag">
                <div class="state-name">Texas</div>
              </div>
              <div class="state-holidays">
                <h4 class="text-xl font-bold text-gray-900 mb-4">Texas State Holidays</h4>
                <div class="holiday-list">
                  <div class="holiday-item">
                    <span class="date">Jan 19</span>
                    <span class="name">Confederate Heroes Day</span>
                  </div>
                  <div class="holiday-item">
                    <span class="date">Mar 2</span>
                    <span class="name">Texas Independence Day</span>
                  </div>
                  <div class="holiday-item">
                    <span class="date">Apr 21</span>
                    <span class="name">San Jacinto Day</span>
                  </div>
                  <div class="holiday-item">
                    <span class="date">Aug 27</span>
                    <span class="name">Lyndon B. Johnson Day</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="state-highlight-card california-card">
              <div class="state-flag">
                <div class="state-name">California</div>
              </div>
              <div class="state-holidays">
                <h4 class="text-xl font-bold text-gray-900 mb-4">California State Holidays</h4>
                <div class="holiday-list">
                  <div class="holiday-item">
                    <span class="date">Mar 31</span>
                    <span class="name">César Chávez Day</span>
                  </div>
                  <div class="holiday-item">
                    <span class="date">May 22</span>
                    <span class="name">Harvey Milk Day</span>
                  </div>
                  <div class="holiday-item">
                    <span class="date">Sep 9</span>
                    <span class="name">Admission Day</span>
                  </div>
                  <div class="holiday-item">
                    <span class="date">Nov 24</span>
                    <span class="name">Native American Heritage Day</span>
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

export default Vue.extend({
  name: 'StateRegionalHolidays',
  data() {
    return {
      selectedRegion: 'northeast',
      regions: [
        {
          id: 'northeast',
          name: 'Northeast',
          icon: ['fas', 'mountain'],
          description: 'New England and Mid-Atlantic states with rich colonial history and diverse cultural celebrations.',
          holidays: [
            {
              name: 'Patriots\' Day',
              month: 'APR',
              day: '17',
              description: 'Commemorates the battles of Lexington and Concord.',
              states: ['MA', 'ME'],
              icon: ['fas', 'flag-usa']
            },
            {
              name: 'Evacuation Day',
              month: 'MAR',
              day: '17',
              description: 'Celebrates the evacuation of British forces from Boston.',
              states: ['MA'],
              icon: ['fas', 'ship']
            },
            {
              name: 'Election Day',
              month: 'NOV',
              day: '7',
              description: 'State holiday for general elections.',
              states: ['NY', 'NJ'],
              icon: ['fas', 'vote-yea']
            },
            {
              name: 'Casimir Pulaski Day',
              month: 'MAR',
              day: '6',
              description: 'Honors Polish-American Revolutionary War hero.',
              states: ['IL'],
              icon: ['fas', 'medal']
            }
          ]
        },
        {
          id: 'southeast',
          name: 'Southeast',
          icon: ['fas', 'palm-tree'],
          description: 'Southern states with unique traditions and historical commemorations.',
          holidays: [
            {
              name: 'Robert E. Lee Day',
              month: 'JAN',
              day: '16',
              description: 'Honors Confederate General Robert E. Lee.',
              states: ['AL', 'MS'],
              icon: ['fas', 'star']
            },
            {
              name: 'Mardi Gras',
              month: 'FEB',
              day: '21',
              description: 'Traditional carnival celebration before Lent.',
              states: ['LA', 'AL'],
              icon: ['fas', 'mask']
            },
            {
              name: 'Jefferson Davis Birthday',
              month: 'JUN',
              day: '3',
              description: 'Commemorates the Confederate President.',
              states: ['AL', 'FL'],
              icon: ['fas', 'birthday-cake']
            },
            {
              name: 'Susan B. Anthony Day',
              month: 'FEB',
              day: '15',
              description: 'Honors women\'s suffrage leader.',
              states: ['FL'],
              icon: ['fas', 'female']
            }
          ]
        },
        {
          id: 'midwest',
          name: 'Midwest',
          icon: ['fas', 'tractor'],
          description: 'Great Lakes and Plains states celebrating agricultural heritage and local history.',
          holidays: [
            {
              name: 'Casimir Pulaski Day',
              month: 'MAR',
              day: '6',
              description: 'Honors Polish-American Revolutionary War hero.',
              states: ['IL'],
              icon: ['fas', 'medal']
            },
            {
              name: 'Lincoln\'s Birthday',
              month: 'FEB',
              day: '12',
              description: 'Celebrates President Abraham Lincoln.',
              states: ['IL', 'IN'],
              icon: ['fas', 'top-hat']
            },
            {
              name: 'Truman Day',
              month: 'MAY',
              day: '8',
              description: 'Honors President Harry S. Truman.',
              states: ['MO'],
              icon: ['fas', 'gavel']
            },
            {
              name: 'Admission Day',
              month: 'AUG',
              day: '10',
              description: 'Celebrates statehood anniversary.',
              states: ['MO'],
              icon: ['fas', 'flag']
            }
          ]
        },
        {
          id: 'southwest',
          name: 'Southwest',
          icon: ['fas', 'cactus'],
          description: 'Desert states with Hispanic heritage and Native American traditions.',
          holidays: [
            {
              name: 'César Chávez Day',
              month: 'MAR',
              day: '31',
              description: 'Honors civil rights and labor leader.',
              states: ['CA', 'TX', 'AZ'],
              icon: ['fas', 'fist-raised']
            },
            {
              name: 'Cinco de Mayo',
              month: 'MAY',
              day: '5',
              description: 'Celebrates Mexican heritage and culture.',
              states: ['TX', 'CA'],
              icon: ['fas', 'guitar']
            },
            {
              name: 'Nevada Day',
              month: 'OCT',
              day: '31',
              description: 'Celebrates Nevada statehood.',
              states: ['NV'],
              icon: ['fas', 'star']
            },
            {
              name: 'Pioneer Day',
              month: 'JUL',
              day: '24',
              description: 'Commemorates Mormon pioneers\' arrival.',
              states: ['UT'],
              icon: ['fas', 'mountain']
            }
          ]
        },
        {
          id: 'westcoast',
          name: 'West Coast',
          icon: ['fas', 'water'],
          description: 'Pacific states known for progressive holidays and environmental awareness.',
          holidays: [
            {
              name: 'Harvey Milk Day',
              month: 'MAY',
              day: '22',
              description: 'Honors LGBTQ+ rights activist.',
              states: ['CA'],
              icon: ['fas', 'rainbow']
            },
            {
              name: 'Alaska Day',
              month: 'OCT',
              day: '18',
              description: 'Commemorates Alaska\'s transfer from Russia.',
              states: ['AK'],
              icon: ['fas', 'snowflake']
            },
            {
              name: 'Kamehameha Day',
              month: 'JUN',
              day: '11',
              description: 'Honors Hawaiian King Kamehameha I.',
              states: ['HI'],
              icon: ['fas', 'crown']
            },
            {
              name: 'Seward\'s Day',
              month: 'MAR',
              day: '27',
              description: 'Commemorates the purchase of Alaska.',
              states: ['AK'],
              icon: ['fas', 'handshake']
            }
          ]
        }
      ]
    }
  },
  methods: {
    getCurrentRegion() {
      return this.regions.find(region => region.id === this.selectedRegion) || this.regions[0]
    }
  }
})
</script>

<style lang="postcss" scoped>
.state-regional-holidays {
  position: relative;
  overflow: hidden;
}

.text-gradient-regional {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-regional {
    color: #703a95 !important;
    background: none !important;
  }
}

.filter-tab {
  @apply px-6 py-3 mx-1 mb-2 rounded-xl font-medium transition-all duration-300 border border-transparent;
  background: transparent;
  color: #6b7280;
}

.filter-tab:hover {
  background: rgba(139, 92, 246, 0.1) !important;
  color: #8b5cf6;
}

.filter-tab.active {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
  border-color: transparent;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.3);
}

.regional-holidays-container {
  min-height: 400px;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter, .fade-leave-to {
  opacity: 0;
}

.regional-holiday-card {
  @apply bg-white border border-gray-200 rounded-2xl p-6 hover:border-purple-200 transition-all duration-300 transform hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.regional-holiday-card:hover {
  box-shadow: 0 15px 35px rgba(139, 92, 246, 0.1);
}

.card-header {
  @apply flex items-center justify-between mb-4;
}

.holiday-date-small {
  @apply flex flex-col items-center p-3 rounded-xl text-white text-center;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  min-width: 60px;
}

.month-small {
  @apply text-xs font-bold uppercase tracking-wider;
}

.day-small {
  @apply text-lg font-bold;
}

.holiday-icon-small {
  @apply w-10 h-10 rounded-full flex items-center justify-center;
  background: rgba(112, 58, 149, 0.1) !important;
  color: #703a95 !important;
}

.holiday-title {
  @apply text-lg font-bold text-gray-900 mb-2;
}

.holiday-description-small {
  @apply text-gray-600 text-sm mb-4;
}

.holiday-states {
  @apply flex flex-wrap gap-2;
}

.state-badge {
  @apply bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium;
}

.state-highlight-card {
  @apply p-6 rounded-2xl border border-gray-200 bg-white;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.texas-card {
  border-color: #dc2626;
  background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%) !important;
}

.california-card {
  border-color: #2563eb;
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%) !important;
}

.state-flag {
  @apply text-center mb-6;
}

.state-name {
  @apply text-2xl font-bold;
}

.texas-card .state-name {
  color: #dc2626 !important;
}

.california-card .state-name {
  color: #2563eb !important;
}

.holiday-list {
  @apply space-y-3;
}

.holiday-item {
  @apply flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100;
}

.holiday-item .date {
  @apply font-bold text-sm;
}

.holiday-item .name {
  @apply text-gray-700 text-sm;
}

.texas-card .holiday-item .date {
  color: #dc2626 !important;
}

.california-card .holiday-item .date {
  color: #2563eb !important;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .filter-tab {
    @apply px-4 py-2 text-sm;
  }

  .regional-holiday-card {
    padding: 1.5rem;
  }

  .card-header {
    @apply flex-col items-start space-y-3;
  }

  .holiday-date-small {
    @apply flex-row space-x-2;
    min-width: auto;
  }

  .state-highlight-card {
    padding: 1.5rem;
  }

  .holiday-item {
    @apply flex-col items-start space-y-1;
  }
}
</style>