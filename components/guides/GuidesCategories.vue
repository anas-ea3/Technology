<template>
  <div class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Browse by Category</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Explore our comprehensive collection of guides organized by HR focus areas
        </p>
      </div>

      <!-- Category Tabs -->
      <div class="category-tabs-container mb-12">
        <div class="category-tabs flex flex-wrap justify-center gap-4">
          <button
            v-for="(category, index) in categories"
            :key="category.id"
            :class="[
              'category-tab px-6 py-3 rounded-full font-semibold transition-all duration-300',
              activeCategory === index
                ? 'active'
                : 'inactive'
            ]"
            @click="setActiveCategory(index)"
          >
            <font-awesome-icon :icon="category.icon" class="mr-2" />
            {{ category.name }}
          </button>
        </div>
      </div>

      <!-- Category Content -->
      <div class="category-content">
        <div
          v-for="(category, index) in categories"
          :key="category.id"
          :class="[
            'category-panel transition-all duration-500',
            activeCategory === index ? 'active' : 'hidden'
          ]"
        >
          <!-- Category Header -->
          <div class="category-header mb-8 p-6 rounded-xl"
               :style="`background: ${category.gradient} !important;`">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <div class="category-icon-large mr-4">
                  <font-awesome-icon :icon="category.icon" class="text-white text-3xl" />
                </div>
                <div>
                  <h3 class="text-2xl font-bold text-white mb-2">{{ category.name }}</h3>
                  <p class="text-white/90">{{ category.description }}</p>
                </div>
              </div>
              <div class="category-stats text-white text-center">
                <div class="text-2xl font-bold">{{ category.guides.length }}</div>
                <div class="text-sm">Guides</div>
              </div>
            </div>
          </div>

          <!-- Guides Grid -->
          <div class="guides-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="guide in category.guides"
              :key="guide.id"
              class="guide-card group bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div class="guide-card-header mb-4">
                <div class="flex items-center justify-between mb-3">
                  <div class="guide-difficulty"
                       :class="getDifficultyClass(guide.difficulty)">
                    {{ guide.difficulty }}
                  </div>
                  <div class="guide-time text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                    {{ guide.readTime }}
                  </div>
                </div>
                <h4 class="guide-title text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {{ guide.title }}
                </h4>
                <p class="guide-description text-gray-600 text-sm leading-relaxed">
                  {{ guide.description }}
                </p>
              </div>

              <div class="guide-card-footer">
                <div class="guide-features mb-4">
                  <div
                    v-for="feature in guide.features"
                    :key="feature"
                    class="feature-tag"
                  >
                    {{ feature }}
                  </div>
                </div>
                
                <div class="guide-meta flex items-center justify-between mb-4">
                  <div class="guide-rating flex items-center">
                    <div class="flex text-yellow-400 mr-2">
                      <font-awesome-icon
                        v-for="star in 5"
                        :key="star"
                        :icon="['fas', 'star']"
                        :class="star <= guide.rating ? 'text-yellow-400' : 'text-gray-300'"
                        class="text-xs"
                      />
                    </div>
                    <span class="text-sm text-gray-600">({{ guide.reviews }})</span>
                  </div>
                  <div class="guide-updated text-xs text-gray-500">
                    Updated {{ guide.updated }}
                  </div>
                </div>

                <button class="guide-read-btn w-full py-2 px-4 rounded-lg font-medium transition-all duration-300"
                        :style="`background: ${category.gradient} !important; color: white;`">
                  Read Guide
                  <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuidesCategories',
  data() {
    return {
      activeCategory: 0,
      categories: [
        {
          id: 'recruitment',
          name: 'Recruitment',
          icon: ['fas', 'user-plus'],
          description: 'Attract, screen, and hire the best talent for your organization',
          gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          guides: [
            {
              id: 1,
              title: 'Job Posting Best Practices',
              description: 'Learn how to write compelling job descriptions that attract quality candidates',
              difficulty: 'Beginner',
              readTime: '8 min',
              rating: 5,
              reviews: 124,
              updated: '2 days ago',
              features: ['Templates', 'Examples', 'Legal Tips']
            },
            {
              id: 2,
              title: 'Interview Process Setup',
              description: 'Structure effective interviews that reveal the best candidates',
              difficulty: 'Intermediate',
              readTime: '15 min',
              rating: 4,
              reviews: 89,
              updated: '1 week ago',
              features: ['Question Bank', 'Scoring Rubric', 'Video Guide']
            },
            {
              id: 3,
              title: 'Background Check Guide',
              description: 'Navigate background checks while staying compliant and efficient',
              difficulty: 'Advanced',
              readTime: '12 min',
              rating: 5,
              reviews: 67,
              updated: '3 days ago',
              features: ['Legal Framework', 'Vendor Selection', 'Process Flow']
            }
          ]
        },
        {
          id: 'employee-management',
          name: 'Employee Management',
          icon: ['fas', 'users'],
          description: 'Manage your workforce effectively from onboarding to offboarding',
          gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          guides: [
            {
              id: 4,
              title: 'Employee Onboarding Checklist',
              description: 'Complete checklist to ensure smooth onboarding for new hires',
              difficulty: 'Beginner',
              readTime: '10 min',
              rating: 5,
              reviews: 234,
              updated: '1 day ago',
              features: ['Checklist', 'Templates', 'Timeline']
            },
            {
              id: 5,
              title: 'Managing Remote Teams',
              description: 'Strategies for effectively managing distributed teams',
              difficulty: 'Intermediate',
              readTime: '18 min',
              rating: 4,
              reviews: 156,
              updated: '5 days ago',
              features: ['Best Practices', 'Tools', 'Communication']
            },
            {
              id: 6,
              title: 'Employee Development Plans',
              description: 'Create development plans that drive growth and retention',
              difficulty: 'Advanced',
              readTime: '22 min',
              rating: 5,
              reviews: 98,
              updated: '1 week ago',
              features: ['Framework', 'Templates', 'Tracking']
            }
          ]
        },
        {
          id: 'payroll',
          name: 'Payroll',
          icon: ['fas', 'dollar-sign'],
          description: 'Streamline payroll processes and ensure accurate compensation',
          gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
          guides: [
            {
              id: 7,
              title: 'Payroll Setup Guide',
              description: 'Step-by-step guide to setting up your payroll system',
              difficulty: 'Beginner',
              readTime: '20 min',
              rating: 5,
              reviews: 187,
              updated: '2 days ago',
              features: ['Setup Steps', 'Compliance', 'Testing']
            },
            {
              id: 8,
              title: 'Benefits Administration',
              description: 'Manage employee benefits efficiently and accurately',
              difficulty: 'Intermediate',
              readTime: '16 min',
              rating: 4,
              reviews: 142,
              updated: '4 days ago',
              features: ['Benefits Types', 'Enrollment', 'Reporting']
            },
            {
              id: 9,
              title: 'Tax Compliance',
              description: 'Navigate payroll tax requirements and avoid penalties',
              difficulty: 'Advanced',
              readTime: '25 min',
              rating: 5,
              reviews: 73,
              updated: '6 days ago',
              features: ['Tax Rules', 'Deadlines', 'Documentation']
            }
          ]
        },
        {
          id: 'performance',
          name: 'Performance',
          icon: ['fas', 'chart-line'],
          description: 'Drive performance and development through effective management',
          gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
          guides: [
            {
              id: 10,
              title: 'Goal Setting Framework',
              description: 'Implement SMART goals that drive performance and engagement',
              difficulty: 'Beginner',
              readTime: '12 min',
              rating: 5,
              reviews: 203,
              updated: '3 days ago',
              features: ['SMART Method', 'Templates', 'Tracking']
            },
            {
              id: 11,
              title: 'Performance Review Process',
              description: 'Conduct meaningful reviews that motivate and develop talent',
              difficulty: 'Intermediate',
              readTime: '19 min',
              rating: 4,
              reviews: 167,
              updated: '1 week ago',
              features: ['Review Types', 'Questions', 'Follow-up']
            },
            {
              id: 12,
              title: 'Managing Underperformance',
              description: 'Address performance issues with confidence and compassion',
              difficulty: 'Advanced',
              readTime: '17 min',
              rating: 5,
              reviews: 91,
              updated: '5 days ago',
              features: ['Documentation', 'PIPs', 'Legal Considerations']
            }
          ]
        },
        {
          id: 'compliance',
          name: 'Compliance',
          icon: ['fas', 'shield-alt'],
          description: 'Stay compliant with labor laws and regulations',
          gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
          guides: [
            {
              id: 13,
              title: 'Labor Law Basics',
              description: 'Understanding fundamental labor laws every HR professional should know',
              difficulty: 'Beginner',
              readTime: '14 min',
              rating: 5,
              reviews: 178,
              updated: '2 days ago',
              features: ['Key Laws', 'Requirements', 'Penalties']
            },
            {
              id: 14,
              title: 'Documentation Best Practices',
              description: 'Maintain proper documentation to protect your organization',
              difficulty: 'Intermediate',
              readTime: '16 min',
              rating: 4,
              reviews: 134,
              updated: '4 days ago',
              features: ['Document Types', 'Retention', 'Access']
            },
            {
              id: 15,
              title: 'Audit Preparation',
              description: 'Prepare for HR audits with confidence and thoroughness',
              difficulty: 'Advanced',
              readTime: '21 min',
              rating: 5,
              reviews: 86,
              updated: '1 week ago',
              features: ['Audit Types', 'Preparation', 'Response']
            }
          ]
        }
      ]
    }
  },
  methods: {
    setActiveCategory(index: number) {
      this.activeCategory = index
    },
    getDifficultyClass(difficulty: string) {
      switch (difficulty) {
        case 'Beginner':
          return 'difficulty-beginner'
        case 'Intermediate':
          return 'difficulty-intermediate'
        case 'Advanced':
          return 'difficulty-advanced'
        default:
          return 'difficulty-beginner'
      }
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Category Tabs */
.category-tabs-container {
  @apply overflow-x-auto;
}

.category-tabs {
  @apply min-w-max mx-auto;
}

.category-tab {
  @apply transition-all duration-300 cursor-pointer whitespace-nowrap;
}

.category-tab.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  color: white !important;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

.category-tab.inactive {
  @apply bg-gray-100 text-gray-600 hover:bg-gray-200;
}

/* Category Panels */
.category-panel {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.5s ease;
}

.category-panel.active {
  opacity: 1;
  transform: translateY(0);
}

.category-panel.hidden {
  @apply absolute invisible;
}

/* Category Header */
.category-header {
  @apply transition-all duration-300;
}

.category-icon-large {
  @apply w-16 h-16 rounded-xl flex items-center justify-center;
  background: rgba(255, 255, 255, 0.2);
}

/* Guide Cards */
.guide-card {
  @apply transition-all duration-300;
}

.guide-card:hover {
  transform: translateY(-4px);
}

.guide-difficulty {
  @apply px-2 py-1 rounded-full text-xs font-semibold;
}

.difficulty-beginner {
  @apply bg-green-100 text-green-800;
}

.difficulty-intermediate {
  @apply bg-yellow-100 text-yellow-800;
}

.difficulty-advanced {
  @apply bg-red-100 text-red-800;
}

.guide-features {
  @apply flex flex-wrap gap-2;
}

.feature-tag {
  @apply px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full;
}

.guide-read-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .category-tabs {
    @apply flex-col w-full;
  }

  .category-tab {
    @apply w-full text-center;
  }

  .category-header {
    @apply flex-col text-center;
  }

  .category-header .flex {
    @apply flex-col;
  }

  .category-icon-large {
    @apply mx-auto mb-4;
  }

  .category-stats {
    @apply mt-4;
  }

  .guide-meta {
    @apply flex-col gap-2;
  }
}
</style>