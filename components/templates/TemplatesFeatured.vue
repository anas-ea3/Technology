<template>
  <div class="featured-templates-section py-20" style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-white/80 backdrop-blur-sm text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'star']"
              class="mr-2 text-purple-600"
            />
            <span class="font-semibold">Featured Templates</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Most
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Popular
          </span>
          Templates
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Our most downloaded and highly-rated HR templates, trusted by over 500+ companies.
        </p>
      </div>

      <!-- Featured Templates Grid -->
      <div class="featured-templates-grid">
        <div
          class="template-card"
          v-for="template in featuredTemplates"
          :key="template.id"
          @click="openTemplatePreview(template)"
        >
          <div class="template-card-header">
            <div class="template-thumbnail">
              <div class="thumbnail-icon" :class="template.iconClass">
                <font-awesome-icon :icon="template.icon" />
              </div>
            </div>
            <div class="template-rating">
              <div class="stars">
                <font-awesome-icon
                  :icon="['fas', 'star']"
                  v-for="star in 5"
                  :key="star"
                  class="star"
                  :class="{ active: star <= template.rating }"
                />
              </div>
              <span class="rating-count">({{ template.ratingCount }})</span>
            </div>
          </div>

          <div class="template-card-content">
            <h4 class="template-card-title">{{ template.name }}</h4>
            <p class="template-card-description">{{ template.description }}</p>
            
            <div class="template-meta">
              <div class="template-category">
                <font-awesome-icon :icon="['fas', 'tag']" />
                <span>{{ template.category }}</span>
              </div>
              <div class="template-downloads">
                <font-awesome-icon :icon="['fas', 'download']" />
                <span>{{ template.downloads }}</span>
              </div>
            </div>

            <div class="template-formats">
              <span
                class="format-badge"
                v-for="format in template.formats"
                :key="format"
                :class="format.toLowerCase()"
              >
                {{ format }}
              </span>
            </div>
          </div>

          <div class="template-card-actions">
            <button class="template-btn preview-btn" @click.stop="previewTemplate(template)">
              <font-awesome-icon :icon="['fas', 'eye']" />
              Preview
            </button>
            <button class="template-btn download-btn" @click.stop="downloadTemplate(template)">
              <font-awesome-icon :icon="['fas', 'download']" />
              Download
            </button>
          </div>

          <div class="template-card-overlay">
            <div class="overlay-content">
              <button class="overlay-btn" @click.stop="previewTemplate(template)">
                <font-awesome-icon :icon="['fas', 'eye']" />
                Quick Preview
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface Template {
  id: number
  name: string
  description: string
  category: string
  downloads: string
  rating: number
  ratingCount: number
  formats: string[]
  icon: string[]
  iconClass: string
  lastUpdated: string
  features: string[]
}

export default Vue.extend({
  name: 'TemplatesFeatured',
  data() {
    return {
      featuredTemplates: [
        {
          id: 1,
          name: 'Job Description Template',
          description: 'Comprehensive job posting template with role requirements, qualifications, and company details.',
          category: 'Recruitment',
          downloads: '2.5K',
          rating: 5,
          ratingCount: 156,
          formats: ['PDF', 'DOC'],
          icon: ['fas', 'briefcase'],
          iconClass: 'recruitment-template',
          lastUpdated: 'Nov 2024',
          features: [
            'UAE labor law compliant',
            'Customizable sections',
            'Professional formatting',
            'Multiple format options'
          ]
        },
        {
          id: 2,
          name: 'Employee Performance Review',
          description: 'Annual performance evaluation form with goal tracking and development planning sections.',
          category: 'Management',
          downloads: '1.8K',
          rating: 5,
          ratingCount: 98,
          formats: ['PDF', 'XLS'],
          icon: ['fas', 'chart-line'],
          iconClass: 'management-template',
          lastUpdated: 'Oct 2024',
          features: [
            '360-degree feedback',
            'Goal setting framework',
            'Development planning',
            'Rating scales included'
          ]
        },
        {
          id: 3,
          name: 'Leave Application Form',
          description: 'Professional leave request form with approval workflow and UAE holiday calendar integration.',
          category: 'Management',
          downloads: '1.2K',
          rating: 4,
          ratingCount: 67,
          formats: ['PDF', 'DOC'],
          icon: ['fas', 'calendar-days'],
          iconClass: 'leave-template',
          lastUpdated: 'Nov 2024',
          features: [
            'UAE holiday integration',
            'Approval workflow',
            'Leave balance tracking',
            'Manager notification'
          ]
        },
        {
          id: 4,
          name: 'Employment Offer Letter',
          description: 'Legal offer letter template with terms, conditions, and UAE labor law compliance.',
          category: 'Recruitment',
          downloads: '1.5K',
          rating: 5,
          ratingCount: 112,
          formats: ['PDF', 'DOC'],
          icon: ['fas', 'handshake'],
          iconClass: 'offer-template',
          lastUpdated: 'Nov 2024',
          features: [
            'Legal compliance',
            'Customizable terms',
            'Professional layout',
            'Digital signature ready'
          ]
        },
        {
          id: 5,
          name: 'Employee Timesheet',
          description: 'Weekly timesheet template with overtime calculation and project tracking capabilities.',
          category: 'Payroll',
          downloads: '980',
          rating: 4,
          ratingCount: 43,
          formats: ['XLS', 'PDF'],
          icon: ['fas', 'clock'],
          iconClass: 'timesheet-template',
          lastUpdated: 'Oct 2024',
          features: [
            'Automatic calculations',
            'Project tracking',
            'Overtime management',
            'Weekly/monthly views'
          ]
        },
        {
          id: 6,
          name: 'Employment Contract',
          description: 'Comprehensive employment contract template compliant with UAE Federal Law No. 33 of 2021.',
          category: 'Compliance',
          downloads: '1.1K',
          rating: 5,
          ratingCount: 78,
          formats: ['PDF', 'DOC'],
          icon: ['fas', 'file-contract'],
          iconClass: 'contract-template',
          lastUpdated: 'Nov 2024',
          features: [
            'UAE law compliant',
            'Multiple contract types',
            'Probation period clauses',
            'Termination procedures'
          ]
        }
      ] as Template[]
    }
  },
  methods: {
    openTemplatePreview(template: Template) {
      this.$emit('open-preview', template)
    },
    
    previewTemplate(template: Template) {
      this.$emit('preview-template', template)
    },
    
    downloadTemplate(template: Template) {
      this.$emit('download-template', template)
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

/* Featured Templates Section */
.featured-templates-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8;
}

.template-card {
  @apply bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden;
  @apply transition-all duration-300 cursor-pointer relative;
}

.template-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.template-card-header {
  @apply p-6 pb-0;
}

.template-thumbnail {
  @apply w-full h-32 rounded-lg mb-4 flex items-center justify-center;
  background: linear-gradient(135deg, #f8fafc, #e2e8f0);
}

.thumbnail-icon {
  @apply w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl;
}

.recruitment-template {
  background: linear-gradient(135deg, #10b981, #059669);
}

.management-template {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.leave-template {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.offer-template {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.timesheet-template {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.contract-template {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.template-rating {
  @apply flex items-center justify-between;
}

.stars {
  @apply flex space-x-1;
}

.star {
  @apply text-gray-300 text-sm;
}

.star.active {
  @apply text-yellow-400;
}

.rating-count {
  @apply text-sm text-gray-500;
}

.template-card-content {
  @apply p-6;
}

.template-card-title {
  @apply text-xl font-bold text-gray-800 mb-3;
}

.template-card-description {
  @apply text-gray-600 leading-relaxed mb-4;
}

.template-meta {
  @apply flex items-center justify-between mb-4 text-sm text-gray-500;
}

.template-category,
.template-downloads {
  @apply flex items-center space-x-1;
}

.template-formats {
  @apply flex space-x-2;
}

.format-badge {
  @apply px-2 py-1 rounded text-xs font-medium;
}

.format-badge.pdf {
  @apply bg-red-500/20 text-red-300;
}

.format-badge.doc {
  @apply bg-blue-500/20 text-blue-300;
}

.format-badge.xls {
  @apply bg-green-500/20 text-green-300;
}

.template-card-actions {
  @apply flex space-x-3 p-6 pt-0;
}

.template-btn {
  @apply flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-300;
  @apply flex items-center justify-center space-x-2;
}

.preview-btn {
  @apply bg-gray-100 text-gray-700 hover:bg-gray-200;
}

.download-btn {
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
  color: white !important;
  transform: scale(1);
  transition: all 0.3s ease;
}

.download-btn:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
  transform: scale(1.05);
}

.template-card-overlay {
  @apply absolute inset-0 bg-black/80 opacity-0 transition-opacity duration-300;
  @apply flex items-center justify-center;
}

.template-card:hover .template-card-overlay {
  opacity: 1;
}

.overlay-content {
  @apply text-center;
}

.overlay-btn {
  @apply px-6 py-3 bg-white text-gray-800 rounded-lg font-semibold;
  @apply flex items-center space-x-2 transition-transform hover:scale-105;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .featured-templates-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
}

@media screen and (max-width: 768px) {
  .featured-templates-grid {
    @apply grid-cols-1;
  }
  
  .template-card-header {
    @apply p-4;
  }
  
  .template-card-content {
    @apply p-4;
  }
  
  .template-card-actions {
    @apply p-4 pt-0;
  }
}
</style>