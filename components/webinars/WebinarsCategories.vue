<template>
  <div class="webinar-categories-section py-20 bg-white" id="webinars">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100 to-blue-100 text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'layer-group']"
              class="mr-2 text-purple-600"
            />
            <span class="font-semibold">Training Categories</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Choose Your
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Learning Path
          </span>
          Today
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Explore our comprehensive webinar categories designed to advance your HR expertise 
          and keep you ahead of industry trends and regulations.
        </p>
      </div>

      <!-- Categories Grid -->
      <div class="categories-grid">
        <!-- HR Fundamentals Category -->
        <div
          class="category-card fundamentals-category"
          @mouseenter="setActiveCategory('fundamentals')"
          :class="{ active: activeCategory === 'fundamentals' }"
        >
          <div class="category-header">
            <div class="category-icon fundamentals-icon">
              <font-awesome-icon :icon="['fas', 'graduation-cap']" />
            </div>
            <div class="webinar-count">
              <span class="count-number">{{ categories.fundamentals.count }}</span>
              <span class="count-label">Sessions</span>
            </div>
          </div>

          <h3 class="category-title">HR Fundamentals</h3>
          <p class="category-description">
            Essential HR practices and core principles for new professionals entering the field.
          </p>

          <div class="category-webinars">
            <div class="webinar-list-item" v-for="webinar in categories.fundamentals.webinars" :key="webinar">
              <font-awesome-icon :icon="['fas', 'play-circle']" class="list-play-icon" />
              <span>{{ webinar }}</span>
            </div>
          </div>

          <button class="category-btn" @click="browseCategory('fundamentals')">
            View Webinars
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </button>
        </div>

        <!-- Compliance & Legal Category -->
        <div
          class="category-card compliance-category"
          @mouseenter="setActiveCategory('compliance')"
          :class="{ active: activeCategory === 'compliance' }"
        >
          <div class="category-header">
            <div class="category-icon compliance-icon">
              <font-awesome-icon :icon="['fas', 'shield-alt']" />
            </div>
            <div class="webinar-count">
              <span class="count-number">{{ categories.compliance.count }}</span>
              <span class="count-label">Sessions</span>
            </div>
          </div>

          <h3 class="category-title">Compliance & Legal</h3>
          <p class="category-description">
            Employment law updates, regulatory compliance, and legal best practices for UAE market.
          </p>

          <div class="category-webinars">
            <div class="webinar-list-item" v-for="webinar in categories.compliance.webinars" :key="webinar">
              <font-awesome-icon :icon="['fas', 'play-circle']" class="list-play-icon" />
              <span>{{ webinar }}</span>
            </div>
          </div>

          <button class="category-btn" @click="browseCategory('compliance')">
            View Webinars
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </button>
        </div>

        <!-- Leadership Development Category -->
        <div
          class="category-card leadership-category"
          @mouseenter="setActiveCategory('leadership')"
          :class="{ active: activeCategory === 'leadership' }"
        >
          <div class="category-header">
            <div class="category-icon leadership-icon">
              <font-awesome-icon :icon="['fas', 'users-cog']" />
            </div>
            <div class="webinar-count">
              <span class="count-number">{{ categories.leadership.count }}</span>
              <span class="count-label">Sessions</span>
            </div>
          </div>

          <h3 class="category-title">Leadership Development</h3>
          <p class="category-description">
            Management skills, team building strategies, and executive leadership techniques.
          </p>

          <div class="category-webinars">
            <div class="webinar-list-item" v-for="webinar in categories.leadership.webinars" :key="webinar">
              <font-awesome-icon :icon="['fas', 'play-circle']" class="list-play-icon" />
              <span>{{ webinar }}</span>
            </div>
          </div>

          <button class="category-btn" @click="browseCategory('leadership')">
            View Webinars
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </button>
        </div>

        <!-- Technology & Innovation Category -->
        <div
          class="category-card technology-category"
          @mouseenter="setActiveCategory('technology')"
          :class="{ active: activeCategory === 'technology' }"
        >
          <div class="category-header">
            <div class="category-icon technology-icon">
              <font-awesome-icon :icon="['fas', 'laptop-code']" />
            </div>
            <div class="webinar-count">
              <span class="count-number">{{ categories.technology.count }}</span>
              <span class="count-label">Sessions</span>
            </div>
          </div>

          <h3 class="category-title">Technology & Innovation</h3>
          <p class="category-description">
            HR tech trends, digital transformation, and automation tools for modern workplaces.
          </p>

          <div class="category-webinars">
            <div class="webinar-list-item" v-for="webinar in categories.technology.webinars" :key="webinar">
              <font-awesome-icon :icon="['fas', 'play-circle']" class="list-play-icon" />
              <span>{{ webinar }}</span>
            </div>
          </div>

          <button class="category-btn" @click="browseCategory('technology')">
            View Webinars
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface Category {
  count: number
  webinars: string[]
}

export default Vue.extend({
  name: 'WebinarsCategories',
  data() {
    return {
      activeCategory: 'fundamentals',
      
      categories: {
        fundamentals: {
          count: 28,
          webinars: [
            'Introduction to HR Principles',
            'Employee Onboarding Best Practices',
            'Performance Management Basics',
            'Recruitment & Selection Strategies',
            'HR Policies & Procedures'
          ]
        },
        compliance: {
          count: 22,
          webinars: [
            'UAE Employment Law Updates',
            'Labor Law Compliance 2024',
            'Workplace Safety Regulations',
            'GDPR for HR Professionals',
            'Termination & Severance Guidelines'
          ]
        },
        leadership: {
          count: 31,
          webinars: [
            'Building High-Performance Teams',
            'Effective Communication Skills',
            'Conflict Resolution Strategies',
            'Executive Leadership Excellence',
            'Change Management Techniques'
          ]
        },
        technology: {
          count: 19,
          webinars: [
            'HR Analytics & Data-Driven Decisions',
            'AI in Recruitment & Selection',
            'Digital Employee Experience',
            'HR Automation Tools',
            'Future of Work Technologies'
          ]
        }
      } as Record<string, Category>,
      
      categoryRotationInterval: null as NodeJS.Timeout | null
    }
  },
  mounted() {
    this.startCategoryRotation()
  },
  beforeDestroy() {
    this.stopCategoryRotation()
  },
  methods: {
    setActiveCategory(category: string) {
      this.activeCategory = category
    },
    
    browseCategory(category: string) {
      this.$emit('browse-category', category)
    },
    
    startCategoryRotation() {
      const categories = ['fundamentals', 'compliance', 'leadership', 'technology']
      let currentIndex = 0
      this.categoryRotationInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % categories.length
        this.activeCategory = categories[currentIndex]
      }, 6000)
    },
    
    stopCategoryRotation() {
      if (this.categoryRotationInterval) {
        clearInterval(this.categoryRotationInterval)
        this.categoryRotationInterval = null
      }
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

/* Webinar Categories Grid */
.categories-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-8;
}

.category-card {
  @apply p-8 rounded-3xl border transition-all duration-500 cursor-pointer relative overflow-hidden;
  background: linear-gradient(135deg, #ffffff 0%, #fafbfc 100%);
  border-color: rgba(139, 92, 246, 0.1);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}

.category-card::before {
  content: '';
  @apply absolute inset-0 opacity-0 transition-opacity duration-500;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.05),
    rgba(59, 130, 246, 0.05)
  );
}

.category-card:hover,
.category-card.active {
  transform: translateY(-8px);
  box-shadow: 0 20px 50px rgba(139, 92, 246, 0.15);
  border-color: rgba(139, 92, 246, 0.3);
}

.category-card:hover::before,
.category-card.active::before {
  opacity: 1;
}

.category-header {
  @apply flex items-center justify-between mb-6;
}

.category-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.fundamentals-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.compliance-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.leadership-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.technology-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.webinar-count {
  @apply text-center;
}

.count-number {
  @apply block text-2xl font-bold text-purple-600;
}

.count-label {
  @apply text-sm text-gray-600;
}

.category-title {
  @apply text-2xl font-bold text-gray-800 mb-4;
}

.category-description {
  @apply text-gray-600 leading-relaxed mb-6;
}

.category-webinars {
  @apply space-y-3 mb-8;
}

.webinar-list-item {
  @apply flex items-center space-x-3 text-gray-700;
}

.list-play-icon {
  @apply text-blue-500;
}

.category-btn {
  @apply w-full px-6 py-3 text-white rounded-xl;
  @apply font-semibold transition-all duration-300 transform hover:scale-105;
  @apply flex items-center justify-center;
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.3);
}

.category-btn:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.5);
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .categories-grid {
    @apply grid-cols-1;
  }
}

@media screen and (max-width: 480px) {
  .category-card {
    @apply p-6;
  }
}
</style>