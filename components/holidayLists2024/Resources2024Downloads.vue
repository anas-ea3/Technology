<template>
  <section class="resources-downloads-section py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <div class="inline-block mb-4">
            <span class="bg-emerald-100 text-emerald-800 px-6 py-2 rounded-full text-sm font-semibold flex items-center">
              <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
              Free Resources & Downloads
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Professional
            <span class="text-gradient-safe">Holiday Resources</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Access our comprehensive library of professional holiday management resources. 
            Download templates, guides, and tools to streamline your HR processes and ensure compliance.
          </p>
        </div>

        <!-- Resource Categories Filter -->
        <div class="filter-section mb-8">
          <div class="filter-container">
            <label class="filter-label">Browse by Category:</label>
            <div class="category-filters">
              <button 
                v-for="category in resourceCategories" 
                :key="category.id"
                :class="['filter-btn', { active: selectedCategory === category.id }]"
                @click="filterByCategory(category.id)"
              >
                <font-awesome-icon :icon="category.icon" class="mr-2" />
                {{ category.name }}
                <span class="category-count">({{ getCategoryCount(category.id) }})</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Resources Grid -->
        <div class="resources-grid mb-16">
          <div v-for="resource in filteredResources" :key="resource.id" class="resource-card">
            <div class="resource-header">
              <div class="resource-icon" :class="resource.type">
                <font-awesome-icon :icon="getResourceIcon(resource.type)" />
              </div>
              <div class="resource-badges">
                <span class="resource-type-badge" :class="resource.type">
                  {{ resource.typeName }}
                </span>
                <span v-if="resource.isPremium" class="premium-badge">
                  <font-awesome-icon :icon="['fas', 'star']" class="mr-1" />
                  Premium
                </span>
              </div>
            </div>

            <div class="resource-content">
              <h3 class="resource-title">{{ resource.title }}</h3>
              <p class="resource-description">{{ resource.description }}</p>

              <div class="resource-details">
                <div class="detail-item">
                  <font-awesome-icon :icon="['fas', 'file-alt']" class="detail-icon" />
                  <span class="detail-text">{{ resource.format }}</span>
                </div>
                <div class="detail-item">
                  <font-awesome-icon :icon="['fas', 'hdd']" class="detail-icon" />
                  <span class="detail-text">{{ resource.size }}</span>
                </div>
                <div class="detail-item">
                  <font-awesome-icon :icon="['fas', 'download']" class="detail-icon" />
                  <span class="detail-text">{{ resource.downloads }} downloads</span>
                </div>
                <div class="detail-item">
                  <font-awesome-icon :icon="['fas', 'star']" class="detail-icon" />
                  <span class="detail-text">{{ resource.rating }}/5 rating</span>
                </div>
              </div>

              <div class="resource-features">
                <h4 class="features-title">What's Included:</h4>
                <ul class="features-list">
                  <li v-for="feature in resource.features" :key="feature">
                    <font-awesome-icon :icon="['fas', 'check']" class="feature-check" />
                    {{ feature }}
                  </li>
                </ul>
              </div>
            </div>

            <div class="resource-actions">
              <button 
                v-if="!resource.isPremium" 
                class="download-btn primary" 
                @click="downloadResource(resource)"
              >
                <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
                Download Free
              </button>
              <button 
                v-else 
                class="download-btn premium" 
                @click="upgradeToPremium(resource)"
              >
                <font-awesome-icon :icon="['fas', 'crown']" class="mr-2" />
                Get Premium Access
              </button>
              <button class="preview-btn" @click="previewResource(resource)">
                <font-awesome-icon :icon="['fas', 'eye']" class="mr-2" />
                Preview
              </button>
            </div>
          </div>
        </div>

        <!-- Resource Collections -->
        <div class="collections-section mb-16">
          <div class="collections-header">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">
              Curated Resource Collections
            </h3>
            <p class="text-gray-600 mb-8">
              Pre-packaged bundles of resources for specific use cases and industries.
            </p>
          </div>

          <div class="collections-grid">
            <div v-for="collection in resourceCollections" :key="collection.id" class="collection-card">
              <div class="collection-header">
                <div class="collection-icon">
                  <font-awesome-icon :icon="collection.icon" />
                </div>
                <div class="collection-meta">
                  <h4 class="collection-title">{{ collection.title }}</h4>
                  <div class="collection-info">
                    <span class="collection-count">{{ collection.resourceCount }} resources</span>
                    <span class="collection-size">{{ collection.totalSize }}</span>
                  </div>
                </div>
              </div>

              <p class="collection-description">{{ collection.description }}</p>

              <div class="collection-contents">
                <h5 class="contents-title">Collection Includes:</h5>
                <div class="contents-list">
                  <div v-for="item in collection.contents" :key="item" class="content-item">
                    <font-awesome-icon :icon="['fas', 'file']" class="content-icon" />
                    {{ item }}
                  </div>
                </div>
              </div>

              <div class="collection-actions">
                <button class="collection-download-btn" @click="downloadCollection(collection)">
                  <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
                  Download Collection
                </button>
                <div class="collection-price">
                  <span v-if="collection.price === 0" class="price-free">Free</span>
                  <span v-else class="price-paid">${{ collection.price }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Custom Resource Builder -->
        <div class="builder-section mb-16">
          <div class="builder-card">
            <div class="builder-header">
              <div class="builder-icon">
                <font-awesome-icon :icon="['fas', 'tools']" />
              </div>
              <div class="builder-content">
                <h3 class="text-2xl font-bold text-gray-900 mb-2">
                  Custom Holiday Resource Builder
                </h3>
                <p class="text-gray-600">
                  Create personalized holiday calendars and policies tailored to your organization's specific needs.
                </p>
              </div>
            </div>

            <div class="builder-features">
              <div class="builder-feature">
                <font-awesome-icon :icon="['fas', 'calendar-alt']" class="feature-icon" />
                <div class="feature-content">
                  <h4 class="feature-title">Custom Calendar Generator</h4>
                  <p class="feature-description">Generate personalized holiday calendars with your selected observances and company-specific dates.</p>
                </div>
              </div>

              <div class="builder-feature">
                <font-awesome-icon :icon="['fas', 'file-contract']" class="feature-icon" />
                <div class="feature-content">
                  <h4 class="feature-title">Policy Template Builder</h4>
                  <p class="feature-description">Create customized holiday policies based on your industry, location, and company culture.</p>
                </div>
              </div>

              <div class="builder-feature">
                <font-awesome-icon :icon="['fas', 'chart-pie']" class="feature-icon" />
                <div class="feature-content">
                  <h4 class="feature-title">Analytics Dashboard</h4>
                  <p class="feature-description">Generate reports and insights about your holiday planning and employee satisfaction metrics.</p>
                </div>
              </div>
            </div>

            <div class="builder-cta">
              <button class="builder-btn" @click="openBuilder">
                <font-awesome-icon :icon="['fas', 'magic']" class="mr-2" />
                Launch Resource Builder
              </button>
              <p class="builder-note">No registration required for basic features</p>
            </div>
          </div>
        </div>

        <!-- Newsletter Signup -->
        <div class="newsletter-section">
          <div class="newsletter-card">
            <div class="newsletter-content">
              <h3 class="newsletter-title">Stay Updated with New Resources</h3>
              <p class="newsletter-description">
                Get notified when we release new templates, guides, and tools. Join 50,000+ HR professionals.
              </p>
            </div>

            <div class="newsletter-form">
              <div class="form-row">
                <input 
                  type="email" 
                  v-model="newsletterEmail"
                  class="newsletter-input"
                  placeholder="Enter your email address"
                />
                <button class="newsletter-btn" @click="subscribeNewsletter">
                  <font-awesome-icon :icon="['fas', 'paper-plane']" class="mr-2" />
                  Subscribe
                </button>
              </div>
              <div class="newsletter-benefits">
                <div class="benefit">
                  <font-awesome-icon :icon="['fas', 'check']" class="benefit-icon" />
                  Monthly new resources
                </div>
                <div class="benefit">
                  <font-awesome-icon :icon="['fas', 'check']" class="benefit-icon" />
                  Exclusive templates
                </div>
                <div class="benefit">
                  <font-awesome-icon :icon="['fas', 'check']" class="benefit-icon" />
                  Industry insights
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

interface Resource {
  id: string
  title: string
  description: string
  category: string
  type: string
  typeName: string
  format: string
  size: string
  downloads: number
  rating: number
  features: string[]
  isPremium: boolean
}

interface ResourceCategory {
  id: string
  name: string
  icon: string[]
}

interface ResourceCollection {
  id: string
  title: string
  description: string
  icon: string[]
  resourceCount: number
  totalSize: string
  contents: string[]
  price: number
}

export default Vue.extend({
  name: 'Resources2024Downloads',
  data() {
    return {
      selectedCategory: 'all',
      newsletterEmail: '',
      resourceCategories: [
        { id: 'all', name: 'All Resources', icon: ['fas', 'th-large'] },
        { id: 'calendars', name: 'Calendars', icon: ['fas', 'calendar'] },
        { id: 'policies', name: 'Policies', icon: ['fas', 'file-contract'] },
        { id: 'templates', name: 'Templates', icon: ['fas', 'file-alt'] },
        { id: 'guides', name: 'Guides', icon: ['fas', 'book'] },
        { id: 'checklists', name: 'Checklists', icon: ['fas', 'tasks'] },
        { id: 'analytics', name: 'Analytics', icon: ['fas', 'chart-bar'] }
      ] as ResourceCategory[],
      resources: [
        {
          id: 'comprehensive-calendar-2024',
          title: '2024 Comprehensive Holiday Calendar',
          description: 'Complete holiday calendar including federal, state, religious, and cultural observances.',
          category: 'calendars',
          type: 'pdf',
          typeName: 'PDF Document',
          format: 'PDF, Excel, CSV',
          size: '2.3 MB',
          downloads: 15420,
          rating: 4.8,
          features: [
            'All 2024 federal holidays',
            'State and regional observances',
            'Religious and cultural celebrations',
            'Printable wall calendar format',
            'Excel version for customization'
          ],
          isPremium: false
        },
        {
          id: 'holiday-policy-template',
          title: 'Inclusive Holiday Policy Template',
          description: 'Comprehensive policy template promoting inclusivity and compliance across diverse workforces.',
          category: 'policies',
          type: 'document',
          typeName: 'Word Document',
          format: 'Word, PDF',
          size: '1.8 MB',
          downloads: 8930,
          rating: 4.7,
          features: [
            'Legal compliance guidelines',
            'Inclusive language framework',
            'Flexible time-off options',
            'Cultural accommodation policies',
            'Implementation checklist'
          ],
          isPremium: false
        },
        {
          id: 'workforce-planning-toolkit',
          title: 'Holiday Workforce Planning Toolkit',
          description: 'Advanced planning tools for optimizing staffing during holiday periods.',
          category: 'templates',
          type: 'spreadsheet',
          typeName: 'Excel Toolkit',
          format: 'Excel with macros',
          size: '3.1 MB',
          downloads: 5670,
          rating: 4.9,
          features: [
            'Automated staffing calculations',
            'Coverage gap analysis',
            'Budget planning tools',
            'Employee request tracking',
            'Overtime prediction models'
          ],
          isPremium: true
        },
        {
          id: 'manager-guide-2024',
          title: 'Manager\'s Guide to Holiday Management',
          description: 'Complete guide for managers handling holiday requests and team scheduling.',
          category: 'guides',
          type: 'guide',
          typeName: 'Digital Guide',
          format: 'PDF, Interactive',
          size: '4.2 MB',
          downloads: 12340,
          rating: 4.6,
          features: [
            'Best practices framework',
            'Conflict resolution strategies',
            'Communication templates',
            'Legal compliance guide',
            'Case study examples'
          ],
          isPremium: false
        },
        {
          id: 'compliance-checklist',
          title: 'Holiday Compliance Checklist',
          description: 'Comprehensive checklist ensuring legal compliance across multiple jurisdictions.',
          category: 'checklists',
          type: 'checklist',
          typeName: 'Interactive Checklist',
          format: 'PDF, Web app',
          size: '1.2 MB',
          downloads: 7890,
          rating: 4.5,
          features: [
            'Federal law requirements',
            'State-specific regulations',
            'Union agreement considerations',
            'Documentation requirements',
            'Audit preparation guide'
          ],
          isPremium: false
        },
        {
          id: 'analytics-dashboard',
          title: 'Holiday Analytics Dashboard',
          description: 'Advanced analytics tools for measuring holiday management effectiveness.',
          category: 'analytics',
          type: 'dashboard',
          typeName: 'Excel Dashboard',
          format: 'Excel with VBA',
          size: '2.7 MB',
          downloads: 3210,
          rating: 4.8,
          features: [
            'Real-time metrics tracking',
            'Employee satisfaction analysis',
            'Cost impact visualization',
            'Trend analysis tools',
            'Automated reporting'
          ],
          isPremium: true
        }
      ] as Resource[],
      resourceCollections: [
        {
          id: 'starter-bundle',
          title: 'Holiday Management Starter Bundle',
          description: 'Essential resources for organizations new to structured holiday management.',
          icon: ['fas', 'rocket'],
          resourceCount: 5,
          totalSize: '8.5 MB',
          contents: [
            '2024 Holiday Calendar',
            'Basic Policy Template',
            'Manager Quick Guide',
            'Employee Communication Templates',
            'Implementation Checklist'
          ],
          price: 0
        },
        {
          id: 'enterprise-suite',
          title: 'Enterprise Holiday Management Suite',
          description: 'Complete toolkit for large organizations with complex holiday management needs.',
          icon: ['fas', 'building'],
          resourceCount: 12,
          totalSize: '25.3 MB',
          contents: [
            'Advanced Planning Toolkit',
            'Multi-location Policy Framework',
            'Analytics Dashboard',
            'Compliance Audit Tools',
            'Training Materials Package'
          ],
          price: 149
        },
        {
          id: 'small-business-pack',
          title: 'Small Business Holiday Pack',
          description: 'Tailored resources for small businesses with limited HR resources.',
          icon: ['fas', 'store'],
          resourceCount: 7,
          totalSize: '12.8 MB',
          contents: [
            'Simple Holiday Calendar',
            'Basic Policy Template',
            'Quick Setup Guide',
            'Cost Calculator',
            'Legal Compliance Checklist'
          ],
          price: 29
        }
      ] as ResourceCollection[]
    }
  },
  computed: {
    filteredResources(): Resource[] {
      if (this.selectedCategory === 'all') {
        return this.resources
      }
      return this.resources.filter(resource => resource.category === this.selectedCategory)
    }
  },
  methods: {
    filterByCategory(categoryId: string) {
      this.selectedCategory = categoryId
    },
    getCategoryCount(categoryId: string): number {
      if (categoryId === 'all') {
        return this.resources.length
      }
      return this.resources.filter(resource => resource.category === categoryId).length
    },
    getResourceIcon(type: string): string[] {
      const iconMap: Record<string, string[]> = {
        'pdf': ['fas', 'file-pdf'],
        'document': ['fas', 'file-word'],
        'spreadsheet': ['fas', 'file-excel'],
        'guide': ['fas', 'book'],
        'checklist': ['fas', 'tasks'],
        'dashboard': ['fas', 'chart-bar']
      }
      return iconMap[type] || ['fas', 'file']
    },
    downloadResource(resource: Resource) {
      console.log('Downloading resource:', resource.title)
      // Implement download logic
    },
    upgradeToPremium(resource: Resource) {
      console.log('Upgrading to premium for:', resource.title)
      // Implement premium upgrade logic
    },
    previewResource(resource: Resource) {
      console.log('Previewing resource:', resource.title)
      // Implement preview logic
    },
    downloadCollection(collection: ResourceCollection) {
      console.log('Downloading collection:', collection.title)
      // Implement collection download logic
    },
    openBuilder() {
      console.log('Opening resource builder')
      // Implement builder logic
    },
    subscribeNewsletter() {
      if (this.newsletterEmail) {
        console.log('Subscribing email:', this.newsletterEmail)
        // Implement newsletter subscription logic
        this.newsletterEmail = ''
      }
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
  @apply bg-white rounded-2xl p-6 border border-gray-200 shadow-sm max-w-5xl w-full;
}

.filter-label {
  @apply text-sm font-semibold text-gray-700 mb-3 block text-center;
}

.category-filters {
  @apply flex flex-wrap justify-center gap-2;
}

.filter-btn {
  @apply px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 border border-gray-300 min-h-[44px] flex items-center;
  background: white;
  color: #6b7280;
}

.filter-btn:hover {
  @apply border-emerald-300 text-emerald-700;
  background: #ecfdf5;
}

.filter-btn.active {
  background: linear-gradient(135deg, #10b981, #34d399) !important;
  color: white !important;
  border-color: #10b981;
}

.category-count {
  @apply ml-1 text-xs opacity-75;
}

/* Resources Grid */
.resources-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6;
}

.resource-card {
  @apply bg-white rounded-2xl border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-lg overflow-hidden;
  @apply flex flex-col;
  min-height: 500px;
}

.resource-card:hover {
  transform: translateY(-2px);
}

.resource-header {
  @apply p-6 pb-4 flex items-start justify-between;
}

.resource-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white;
}

.resource-icon.pdf {
  @apply bg-red-500;
}

.resource-icon.document {
  @apply bg-blue-500;
}

.resource-icon.spreadsheet {
  @apply bg-green-500;
}

.resource-icon.guide {
  @apply bg-purple-500;
}

.resource-icon.checklist {
  @apply bg-orange-500;
}

.resource-icon.dashboard {
  @apply bg-indigo-500;
}

.resource-badges {
  @apply flex flex-col space-y-1;
}

.resource-type-badge {
  @apply px-2 py-1 rounded text-xs font-semibold text-right;
}

.resource-type-badge.pdf {
  @apply bg-red-100 text-red-800;
}

.resource-type-badge.document {
  @apply bg-blue-100 text-blue-800;
}

.resource-type-badge.spreadsheet {
  @apply bg-green-100 text-green-800;
}

.resource-type-badge.guide {
  @apply bg-purple-100 text-purple-800;
}

.resource-type-badge.checklist {
  @apply bg-orange-100 text-orange-800;
}

.resource-type-badge.dashboard {
  @apply bg-indigo-100 text-indigo-800;
}

.premium-badge {
  @apply bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-semibold;
}

.resource-content {
  @apply px-6 pb-4 flex-1 flex flex-col;
}

.resource-title {
  @apply text-xl font-bold text-gray-900 mb-3;
}

.resource-description {
  @apply text-gray-600 mb-4;
}

.resource-details {
  @apply grid grid-cols-2 gap-2 mb-4 p-3 bg-gray-50 rounded-lg;
}

.detail-item {
  @apply flex items-center space-x-2;
}

.detail-icon {
  @apply text-emerald-500 text-xs;
}

.detail-text {
  @apply text-xs text-gray-600;
}

.resource-features {
  @apply mb-4;
}

.features-title {
  @apply text-sm font-semibold text-gray-900 mb-2;
}

.features-list {
  @apply space-y-1;
}

.features-list li {
  @apply flex items-start space-x-2 text-sm text-gray-600;
}

.feature-check {
  @apply text-emerald-500 flex-shrink-0 mt-0.5;
}

.resource-actions {
  @apply px-6 pb-6 flex space-x-2 mt-auto;
}

.download-btn {
  @apply flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all duration-300 min-h-[44px] flex items-center justify-center;
}

.download-btn.primary {
  background: linear-gradient(135deg, #10b981, #34d399) !important;
  color: white !important;
}

.download-btn.primary:hover {
  background: linear-gradient(135deg, #059669, #10b981) !important;
  transform: translateY(-1px);
}

.download-btn.premium {
  background: linear-gradient(135deg, #f59e0b, #fbbf24) !important;
  color: white !important;
}

.download-btn.premium:hover {
  background: linear-gradient(135deg, #d97706, #f59e0b) !important;
  transform: translateY(-1px);
}

.preview-btn {
  @apply px-3 py-2 rounded-lg font-medium text-sm transition-all duration-300 border border-emerald-300 text-emerald-700 hover:bg-emerald-50 min-h-[44px] flex items-center justify-center;
}

/* Collections Section */
.collections-grid {
  @apply grid grid-cols-1 md:grid-cols-3 gap-6;
}

.collection-card {
  @apply bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-200 flex flex-col;
}

.collection-header {
  @apply flex items-start space-x-4 mb-4;
}

.collection-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white;
  background: linear-gradient(135deg, #10b981, #34d399) !important;
}

.collection-title {
  @apply text-lg font-bold text-gray-900 mb-1;
}

.collection-info {
  @apply flex space-x-3 text-sm text-emerald-600;
}

.collection-description {
  @apply text-gray-600 mb-4;
}

.collection-contents {
  @apply mb-6;
}

.contents-title {
  @apply text-sm font-semibold text-gray-900 mb-2;
}

.contents-list {
  @apply space-y-1;
}

.content-item {
  @apply flex items-center space-x-2 text-sm text-gray-600;
}

.content-icon {
  @apply text-emerald-500 flex-shrink-0;
}

.collection-actions {
  @apply flex items-center justify-between mt-auto;
}

.collection-download-btn {
  @apply px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 min-h-[44px] flex items-center;
  background: linear-gradient(135deg, #10b981, #34d399) !important;
  color: white !important;
}

.collection-download-btn:hover {
  background: linear-gradient(135deg, #059669, #10b981) !important;
  transform: translateY(-1px);
}

.collection-price {
  @apply text-right;
}

.price-free {
  @apply text-lg font-bold text-emerald-600;
}

.price-paid {
  @apply text-lg font-bold text-gray-900;
}

/* Builder Section */
.builder-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200 shadow-sm;
}

.builder-header {
  @apply flex items-center space-x-4 mb-8;
}

.builder-icon {
  @apply w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl;
  background: linear-gradient(135deg, #10b981, #34d399) !important;
}

.builder-features {
  @apply grid grid-cols-1 md:grid-cols-3 gap-6 mb-8;
}

.builder-feature {
  @apply text-center;
}

.feature-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white mx-auto mb-4;
  background: linear-gradient(135deg, #10b981, #34d399) !important;
}

.feature-title {
  @apply text-lg font-bold text-gray-900 mb-2;
}

.feature-description {
  @apply text-gray-600;
}

.builder-cta {
  @apply text-center;
}

.builder-btn {
  @apply px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 min-h-[44px] flex items-center justify-center mx-auto mb-2;
  background: linear-gradient(135deg, #10b981, #34d399) !important;
  color: white !important;
}

.builder-btn:hover {
  background: linear-gradient(135deg, #059669, #10b981) !important;
  transform: translateY(-1px);
}

.builder-note {
  @apply text-sm text-gray-500;
}

/* Newsletter Section */
.newsletter-card {
  @apply bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-8 border border-emerald-200 flex flex-col lg:flex-row items-center;
}

.newsletter-content {
  @apply mb-6 lg:mb-0 lg:mr-8 text-center lg:text-left flex-1;
}

.newsletter-title {
  @apply text-2xl font-bold text-gray-900 mb-2;
}

.newsletter-description {
  @apply text-gray-600;
}

.newsletter-form {
  @apply flex-shrink-0;
}

.form-row {
  @apply flex space-x-3 mb-3;
}

.newsletter-input {
  @apply px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 min-h-[44px] w-64;
}

.newsletter-btn {
  @apply px-6 py-3 rounded-lg font-semibold transition-all duration-300 min-h-[44px] flex items-center;
  background: linear-gradient(135deg, #10b981, #34d399) !important;
  color: white !important;
}

.newsletter-btn:hover {
  background: linear-gradient(135deg, #059669, #10b981) !important;
  transform: translateY(-1px);
}

.newsletter-benefits {
  @apply flex space-x-4 text-sm text-gray-600;
}

.benefit {
  @apply flex items-center space-x-1;
}

.benefit-icon {
  @apply text-emerald-500;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .resources-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-4;
  }
  
  .collections-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-4;
  }
  
  .builder-features {
    @apply grid-cols-1 md:grid-cols-2 gap-4;
  }
}

@media screen and (max-width: 768px) {
  .resources-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .collections-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .builder-features {
    @apply grid-cols-1 gap-4;
  }
  
  .resource-card {
    @apply min-h-0;
  }
  
  .resource-content {
    @apply px-4;
  }
  
  .resource-header {
    @apply px-4;
  }
  
  .resource-actions {
    @apply px-4 pb-4 flex-col space-x-0 space-y-2;
  }
  
  .download-btn, .preview-btn {
    @apply w-full;
  }
  
  .newsletter-card {
    @apply flex-col p-6;
  }
  
  .form-row {
    @apply flex-col space-x-0 space-y-3;
  }
  
  .newsletter-input {
    @apply w-full;
  }
  
  .newsletter-benefits {
    @apply flex-col space-x-0 space-y-2;
  }
  
  .collection-card {
    @apply p-4;
  }
  
  .collection-actions {
    @apply flex-col space-y-3;
  }
  
  .collection-download-btn {
    @apply w-full justify-center;
  }
  
  .builder-card {
    @apply p-6;
  }
  
  .builder-header {
    @apply flex-col text-center space-x-0 space-y-4;
  }
  
  .category-filters {
    @apply grid grid-cols-2 gap-2;
  }
  
  .filter-btn {
    @apply text-xs px-3 py-2;
  }
}

@media screen and (max-width: 640px) {
  .category-filters {
    @apply grid-cols-1;
  }
  
  .filter-btn {
    @apply w-full justify-center;
  }
  
  .resource-details {
    @apply grid-cols-1 gap-1;
  }
  
  .collection-header {
    @apply flex-col space-x-0 space-y-3 text-center;
  }
  
  .collection-info {
    @apply justify-center;
  }
}
</style>