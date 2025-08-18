<template>
  <div class="template-categories-section py-20 bg-white" id="templates">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100 to-blue-100 text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'folder-open']"
              class="mr-2 text-purple-600"
            />
            <span class="font-semibold">Template Categories</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Choose from
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Professional
          </span>
          HR Templates
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Streamline your HR processes with our comprehensive collection of 
          professional templates, all compliant with UAE labor laws and industry standards.
        </p>
      </div>

      <!-- Categories Grid -->
      <div class="categories-grid">
        <!-- Recruitment & Hiring Category -->
        <div
          class="category-card recruitment-category"
          @mouseenter="setActiveCategory('recruitment')"
          :class="{ active: activeCategory === 'recruitment' }"
        >
          <div class="category-header">
            <div class="category-icon recruitment-icon">
              <font-awesome-icon :icon="['fas', 'briefcase']" />
            </div>
            <div class="template-count">
              <span class="count-number">{{ categories.recruitment.count }}</span>
              <span class="count-label">Templates</span>
            </div>
          </div>

          <h3 class="category-title">Recruitment & Hiring</h3>
          <p class="category-description">
            Complete hiring process templates from job postings to offer letters.
          </p>

          <div class="category-templates">
            <div class="template-list-item" v-for="template in categories.recruitment.templates" :key="template">
              <font-awesome-icon :icon="['fas', 'check']" class="list-check-icon" />
              <span>{{ template }}</span>
            </div>
          </div>

          <button class="category-btn" @click="browseCategory('recruitment')">
            Browse Templates
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </button>
        </div>

        <!-- Employee Management Category -->
        <div
          class="category-card management-category"
          @mouseenter="setActiveCategory('management')"
          :class="{ active: activeCategory === 'management' }"
        >
          <div class="category-header">
            <div class="category-icon management-icon">
              <font-awesome-icon :icon="['fas', 'users-gear']" />
            </div>
            <div class="template-count">
              <span class="count-number">{{ categories.management.count }}</span>
              <span class="count-label">Templates</span>
            </div>
          </div>

          <h3 class="category-title">Employee Management</h3>
          <p class="category-description">
            Performance reviews, disciplinary forms, and policy templates.
          </p>

          <div class="category-templates">
            <div class="template-list-item" v-for="template in categories.management.templates" :key="template">
              <font-awesome-icon :icon="['fas', 'check']" class="list-check-icon" />
              <span>{{ template }}</span>
            </div>
          </div>

          <button class="category-btn" @click="browseCategory('management')">
            Browse Templates
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </button>
        </div>

        <!-- Payroll & Benefits Category -->
        <div
          class="category-card payroll-category"
          @mouseenter="setActiveCategory('payroll')"
          :class="{ active: activeCategory === 'payroll' }"
        >
          <div class="category-header">
            <div class="category-icon payroll-icon">
              <font-awesome-icon :icon="['fas', 'money-check-dollar']" />
            </div>
            <div class="template-count">
              <span class="count-number">{{ categories.payroll.count }}</span>
              <span class="count-label">Templates</span>
            </div>
          </div>

          <h3 class="category-title">Payroll & Benefits</h3>
          <p class="category-description">
            Timesheets, expense forms, and benefits enrollment documents.
          </p>

          <div class="category-templates">
            <div class="template-list-item" v-for="template in categories.payroll.templates" :key="template">
              <font-awesome-icon :icon="['fas', 'check']" class="list-check-icon" />
              <span>{{ template }}</span>
            </div>
          </div>

          <button class="category-btn" @click="browseCategory('payroll')">
            Browse Templates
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
            <div class="template-count">
              <span class="count-number">{{ categories.compliance.count }}</span>
              <span class="count-label">Templates</span>
            </div>
          </div>

          <h3 class="category-title">Compliance & Legal</h3>
          <p class="category-description">
            UAE labor law forms, safety checklists, and termination documents.
          </p>

          <div class="category-templates">
            <div class="template-list-item" v-for="template in categories.compliance.templates" :key="template">
              <font-awesome-icon :icon="['fas', 'check']" class="list-check-icon" />
              <span>{{ template }}</span>
            </div>
          </div>

          <button class="category-btn" @click="browseCategory('compliance')">
            Browse Templates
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
  templates: string[]
}

export default Vue.extend({
  name: 'TemplatesCategories',
  data() {
    return {
      activeCategory: 'recruitment',
      
      categories: {
        recruitment: {
          count: 45,
          templates: [
            'Job Description Templates',
            'Interview Evaluation Forms',
            'Offer Letter Templates',
            'Reference Check Forms',
            'Candidate Assessment Sheets'
          ]
        },
        management: {
          count: 38,
          templates: [
            'Performance Review Forms',
            'Disciplinary Action Forms',
            'Employee Handbook Templates',
            'Goal Setting Worksheets',
            'Training Record Templates'
          ]
        },
        payroll: {
          count: 32,
          templates: [
            'Timesheet Templates',
            'Expense Report Forms',
            'Benefits Enrollment Forms',
            'Salary Certificate Templates',
            'Payslip Templates'
          ]
        },
        compliance: {
          count: 35,
          templates: [
            'Employment Contract Templates',
            'Safety Checklist Forms',
            'Termination Documents',
            'NOC Letter Templates',
            'Visa Application Forms'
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
      const categories = ['recruitment', 'management', 'payroll', 'compliance']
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

/* Template Categories Grid */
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

.recruitment-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.management-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.payroll-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.compliance-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.template-count {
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

.category-templates {
  @apply space-y-3 mb-8;
}

.template-list-item {
  @apply flex items-center space-x-3 text-gray-700;
}

.list-check-icon {
  @apply text-green-500;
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