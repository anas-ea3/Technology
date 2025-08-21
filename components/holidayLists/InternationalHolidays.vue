<template>
  <section class="international-holidays py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            International
            <span class="text-gradient-international">Observances</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Global awareness days and international observances that promote important causes 
            and foster worldwide understanding in diverse workplace environments.
          </p>
        </div>

        <!-- Featured International Days -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div 
            v-for="(holiday, index) in featuredInternationalDays" 
            :key="index"
            class="international-card featured-card"
          >
            <div class="card-header-international">
              <div class="international-icon" :style="{ backgroundColor: holiday.color }">
                <font-awesome-icon :icon="holiday.icon" />
              </div>
              <div class="holiday-date-international">
                <span class="month-int">{{ holiday.month }}</span>
                <span class="day-int">{{ holiday.day }}</span>
              </div>
            </div>
            <div class="card-body-international">
              <h3 class="holiday-title-international">{{ holiday.name }}</h3>
              <p class="holiday-description-international">{{ holiday.description }}</p>
              <div class="holiday-theme" :style="{ backgroundColor: holiday.color + '20', color: holiday.color }">
                {{ holiday.theme }}
              </div>
              <div class="workplace-relevance">
                <span class="relevance-label">Workplace Relevance:</span>
                <span class="relevance-text">{{ holiday.workplaceRelevance }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Monthly International Days -->
        <div class="monthly-international-section">
          <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">
            International Days by Month
          </h3>
          
          <!-- Month Selector -->
          <div class="month-selector mb-8">
            <div class="month-tabs">
              <button 
                v-for="month in months" 
                :key="month.id"
                @click="selectedMonth = month.id"
                :class="['month-tab', { 'active': selectedMonth === month.id }]"
              >
                {{ month.name }}
              </button>
            </div>
          </div>

          <!-- Monthly Holidays Display -->
          <transition name="fade-slide" mode="out-in">
            <div :key="selectedMonth" class="monthly-holidays">
              <div class="month-header mb-6">
                <h4 class="text-2xl font-bold text-gray-900 text-center">
                  {{ getCurrentMonth().name }} 2023 - International Observances
                </h4>
              </div>
              
              <div class="holidays-grid">
                <div 
                  v-for="(holiday, index) in getCurrentMonth().holidays" 
                  :key="index"
                  class="monthly-holiday-item"
                >
                  <div class="holiday-date-small-int">
                    <span class="day-small-int">{{ holiday.day }}</span>
                  </div>
                  <div class="holiday-info-int">
                    <h5 class="holiday-name-small">{{ holiday.name }}</h5>
                    <p class="holiday-purpose">{{ holiday.purpose }}</p>
                  </div>
                  <div class="holiday-category" :style="{ backgroundColor: holiday.categoryColor }">
                    {{ holiday.category }}
                  </div>
                </div>
              </div>
            </div>
          </transition>
        </div>

        <!-- Global Awareness Categories -->
        <div class="mt-16">
          <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">
            Global Awareness Categories
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="awareness-category health-category">
              <div class="category-icon">
                <font-awesome-icon :icon="['fas', 'heartbeat']" />
              </div>
              <h4 class="category-name">Health & Wellness</h4>
              <p class="category-description">Mental health, disease awareness, and wellness promotion days.</p>
              <div class="category-examples">
                <span class="example">World Health Day</span>
                <span class="example">Mental Health Day</span>
              </div>
            </div>

            <div class="awareness-category environment-category">
              <div class="category-icon">
                <font-awesome-icon :icon="['fas', 'leaf']" />
              </div>
              <h4 class="category-name">Environment</h4>
              <p class="category-description">Climate action, sustainability, and environmental conservation.</p>
              <div class="category-examples">
                <span class="example">Earth Day</span>
                <span class="example">World Environment Day</span>
              </div>
            </div>

            <div class="awareness-category social-category">
              <div class="category-icon">
                <font-awesome-icon :icon="['fas', 'users']" />
              </div>
              <h4 class="category-name">Social Justice</h4>
              <p class="category-description">Human rights, equality, and social justice awareness.</p>
              <div class="category-examples">
                <span class="example">Human Rights Day</span>
                <span class="example">Women's Day</span>
              </div>
            </div>

            <div class="awareness-category education-category">
              <div class="category-icon">
                <font-awesome-icon :icon="['fas', 'graduation-cap']" />
              </div>
              <h4 class="category-name">Education</h4>
              <p class="category-description">Learning, literacy, and educational development initiatives.</p>
              <div class="category-examples">
                <span class="example">World Teachers' Day</span>
                <span class="example">Literacy Day</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Workplace Implementation Guide -->
        <div class="mt-16 p-8 rounded-2xl"
             style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%) !important;">
          <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">
            Implementing International Awareness in the Workplace
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="implementation-step">
              <div class="step-number">1</div>
              <div class="step-content">
                <h4 class="font-semibold text-gray-900 mb-2">Recognition & Communication</h4>
                <p class="text-gray-600 text-sm">
                  Acknowledge international days through internal communications, newsletters, 
                  and company-wide announcements to raise awareness.
                </p>
              </div>
            </div>
            <div class="implementation-step">
              <div class="step-number">2</div>
              <div class="step-content">
                <h4 class="font-semibold text-gray-900 mb-2">Educational Activities</h4>
                <p class="text-gray-600 text-sm">
                  Organize lunch-and-learns, workshops, or panel discussions related to 
                  specific international awareness days and their themes.
                </p>
              </div>
            </div>
            <div class="implementation-step">
              <div class="step-number">3</div>
              <div class="step-content">
                <h4 class="font-semibold text-gray-900 mb-2">Employee Engagement</h4>
                <p class="text-gray-600 text-sm">
                  Encourage employee participation through volunteer opportunities, 
                  fundraising activities, or awareness campaigns aligned with global causes.
                </p>
              </div>
            </div>
            <div class="implementation-step">
              <div class="step-number">4</div>
              <div class="step-content">
                <h4 class="font-semibold text-gray-900 mb-2">Policy Integration</h4>
                <p class="text-gray-600 text-sm">
                  Integrate awareness of global issues into company policies, sustainability 
                  initiatives, and diversity & inclusion programs.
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
  name: 'InternationalHolidays',
  data() {
    return {
      selectedMonth: 'march',
      featuredInternationalDays: [
        {
          name: "International Women's Day",
          month: 'MAR',
          day: '8',
          description: 'Celebrates women\'s achievements and advocates for gender equality.',
          theme: 'Gender Equality',
          workplaceRelevance: 'Promote diversity, inclusion, and equal opportunities',
          icon: ['fas', 'female'],
          color: '#8b5cf6'
        },
        {
          name: 'Earth Day',
          month: 'APR',
          day: '22',
          description: 'Raises awareness about environmental protection and climate action.',
          theme: 'Environmental Protection',
          workplaceRelevance: 'Implement sustainable practices and green initiatives',
          icon: ['fas', 'globe'],
          color: '#16a34a'
        },
        {
          name: 'World Mental Health Day',
          month: 'OCT',
          day: '10',
          description: 'Promotes mental health awareness and reduces stigma.',
          theme: 'Mental Health Awareness',
          workplaceRelevance: 'Support employee wellbeing and mental health resources',
          icon: ['fas', 'brain'],
          color: '#3b82f6'
        }
      ],
      months: [
        {
          id: 'march',
          name: 'March',
          holidays: [
            {
              day: '8',
              name: "International Women's Day",
              purpose: 'Gender equality and women\'s achievements',
              category: 'Social Justice',
              categoryColor: '#8b5cf6'
            },
            {
              day: '21',
              name: 'International Day for the Elimination of Racial Discrimination',
              purpose: 'Combat racism and promote tolerance',
              category: 'Human Rights',
              categoryColor: '#dc2626'
            },
            {
              day: '22',
              name: 'World Water Day',
              purpose: 'Water conservation and access',
              category: 'Environment',
              categoryColor: '#0ea5e9'
            }
          ]
        },
        {
          id: 'april',
          name: 'April',
          holidays: [
            {
              day: '7',
              name: 'World Health Day',
              purpose: 'Global health awareness and access',
              category: 'Health',
              categoryColor: '#ef4444'
            },
            {
              day: '22',
              name: 'Earth Day',
              purpose: 'Environmental protection and climate action',
              category: 'Environment',
              categoryColor: '#16a34a'
            },
            {
              day: '23',
              name: 'World Book Day',
              purpose: 'Promote reading and literacy',
              category: 'Education',
              categoryColor: '#f59e0b'
            }
          ]
        },
        {
          id: 'may',
          name: 'May',
          holidays: [
            {
              day: '1',
              name: 'International Workers\' Day',
              purpose: 'Labor rights and worker solidarity',
              category: 'Labor Rights',
              categoryColor: '#dc2626'
            },
            {
              day: '3',
              name: 'World Press Freedom Day',
              purpose: 'Freedom of expression and press',
              category: 'Human Rights',
              categoryColor: '#3b82f6'
            },
            {
              day: '17',
              name: 'International Day Against Homophobia',
              purpose: 'LGBTQ+ rights and acceptance',
              category: 'Social Justice',
              categoryColor: '#8b5cf6'
            }
          ]
        },
        {
          id: 'october',
          name: 'October',
          holidays: [
            {
              day: '5',
              name: 'World Teachers\' Day',
              purpose: 'Recognize educators and education quality',
              category: 'Education',
              categoryColor: '#f59e0b'
            },
            {
              day: '10',
              name: 'World Mental Health Day',
              purpose: 'Mental health awareness and support',
              category: 'Health',
              categoryColor: '#3b82f6'
            },
            {
              day: '24',
              name: 'UN Day',
              purpose: 'United Nations and global cooperation',
              category: 'Peace',
              categoryColor: '#0ea5e9'
            }
          ]
        }
      ]
    }
  },
  methods: {
    getCurrentMonth() {
      return this.months.find(month => month.id === this.selectedMonth) || this.months[0]
    }
  }
})
</script>

<style lang="postcss" scoped>
.international-holidays {
  position: relative;
  overflow: hidden;
}

.text-gradient-international {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-international {
    color: #703a95 !important;
    background: none !important;
  }
}

.international-card {
  @apply bg-white rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-300 transform hover:-translate-y-2;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.international-card:hover {
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.featured-card {
  @apply border-blue-200;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%) !important;
}

.card-header-international {
  @apply flex items-center justify-between p-6 pb-0;
}

.international-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl;
}

.holiday-date-international {
  @apply text-right;
}

.month-int {
  @apply block text-sm font-bold text-gray-600 uppercase tracking-wider;
}

.day-int {
  @apply block text-3xl font-bold text-gray-900;
}

.card-body-international {
  @apply p-6 pt-4;
}

.holiday-title-international {
  @apply text-xl font-bold text-gray-900 mb-3;
}

.holiday-description-international {
  @apply text-gray-600 mb-4;
}

.holiday-theme {
  @apply inline-block px-3 py-1 rounded-full text-sm font-medium mb-4;
}

.workplace-relevance {
  @apply border-t border-gray-100 pt-3;
}

.relevance-label {
  @apply text-sm font-semibold text-gray-700 block mb-1;
}

.relevance-text {
  @apply text-sm text-gray-600;
}

.month-selector {
  @apply flex justify-center;
}

.month-tabs {
  @apply flex flex-wrap bg-gray-50 p-2 rounded-2xl;
}

.month-tab {
  @apply px-6 py-3 mx-1 mb-2 rounded-xl font-medium transition-all duration-300;
  background: transparent;
  color: #6b7280;
}

.month-tab:hover {
  background: rgba(14, 165, 233, 0.1) !important;
  color: #0ea5e9;
}

.month-tab.active {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.3);
}

.fade-slide-enter-active, .fade-slide-leave-active {
  transition: all 0.4s ease;
}

.fade-slide-enter, .fade-slide-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.holidays-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4;
}

.monthly-holiday-item {
  @apply flex items-center p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-200 transition-all duration-300;
}

.holiday-date-small-int {
  @apply flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center mr-4;
  background: rgba(112, 58, 149, 0.1) !important;
}

.day-small-int {
  @apply text-lg font-bold;
  color: #703a95 !important;
}

.holiday-info-int {
  @apply flex-1;
}

.holiday-name-small {
  @apply text-sm font-semibold text-gray-900 mb-1;
}

.holiday-purpose {
  @apply text-xs text-gray-600;
}

.holiday-category {
  @apply px-2 py-1 rounded-full text-xs font-medium text-white;
}

.awareness-category {
  @apply p-6 bg-white rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-300 transform hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.awareness-category:hover {
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.category-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto;
}

.health-category .category-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626) !important;
}

.environment-category .category-icon {
  background: linear-gradient(135deg, #16a34a, #15803d) !important;
}

.social-category .category-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.education-category .category-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.category-name {
  @apply text-lg font-bold text-gray-900 text-center mb-3;
}

.category-description {
  @apply text-gray-600 text-sm text-center mb-4;
}

.category-examples {
  @apply flex flex-wrap justify-center gap-2;
}

.example {
  @apply bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs;
}

.implementation-step {
  @apply flex items-start space-x-4;
}

.step-number {
  @apply w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0;
}

.step-content h4 {
  margin-bottom: 0.5rem;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .card-header-international {
    @apply flex-col space-y-4 text-center;
  }

  .holiday-date-international {
    @apply text-center;
  }

  .month-tab {
    @apply px-4 py-2 text-sm;
  }

  .monthly-holiday-item {
    @apply flex-col text-center space-y-3 p-3;
  }

  .holiday-date-small-int {
    margin-right: 0;
    margin-bottom: 0.5rem;
  }

  .awareness-category {
    padding: 1.5rem;
  }

  .implementation-step {
    @apply flex-col text-center space-y-3;
  }

  .step-number {
    @apply mx-auto;
  }
}
</style>