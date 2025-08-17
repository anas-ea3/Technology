<template>
  <div class="templates-page">
    <!-- Templates Hero Section with integrated navbar -->
    <TemplatesBanner @scroll-to-templates="scrollToTemplates" />

    <!-- Quick Search & Filter Bar -->
    <TemplatesSearchFilter 
      @search="handleSearch"
      @filter="handleFilter"
      @sort="handleSort"
    />

    <!-- Template Categories Grid -->
    <TemplatesCategories @browse-category="browseCategory" />

    <!-- Featured Templates Section -->
    <TemplatesFeatured 
      @open-preview="openTemplatePreview"
      @preview-template="previewTemplate"
      @download-template="downloadTemplate"
    />

    <!-- Stats/Metrics Bar -->
    <TemplatesStats />

    <!-- Template Preview Modal -->
    <TemplatesPreviewModal 
      :is-visible="showPreviewModal"
      :template="selectedTemplate"
      @close="closePreviewModal"
      @download="downloadTemplate"
    />
    
    <!-- Footer -->
    <Footer />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Footer from '~/components/Footer.vue'
import TemplatesBanner from '~/components/templates/TemplatesBanner.vue'
import TemplatesSearchFilter from '~/components/templates/TemplatesSearchFilter.vue'
import TemplatesCategories from '~/components/templates/TemplatesCategories.vue'
import TemplatesFeatured from '~/components/templates/TemplatesFeatured.vue'
import TemplatesStats from '~/components/templates/TemplatesStats.vue'
import TemplatesPreviewModal from '~/components/templates/TemplatesPreviewModal.vue'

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
  name: 'TemplatesPage',
  layout: 'default',
  components: {
    Footer,
    TemplatesBanner,
    TemplatesSearchFilter,
    TemplatesCategories,
    TemplatesFeatured,
    TemplatesStats,
    TemplatesPreviewModal
  },
  head() {
    return {
      title: 'HR Templates & Documents | RadixHR - Professional HR Forms',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Download professional HR templates and documents. Job descriptions, performance reviews, leave forms, and more. All UAE labor law compliant and ready to use.'
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'HR templates, job description template, performance review form, leave application, offer letter template, UAE labor law, HR documents, employment forms'
        },
        {
          property: 'og:title',
          content: 'HR Templates & Documents | RadixHR'
        },
        {
          property: 'og:description',
          content: 'Professional HR templates and forms compliant with UAE labor laws. Download job descriptions, performance reviews, and more.'
        },
        {
          property: 'og:type',
          content: 'website'
        }
      ]
    }
  },
  data() {
    return {
      showPreviewModal: false,
      selectedTemplate: null as Template | null
    }
  },
  methods: {
    scrollToTemplates() {
      const element = document.getElementById('templates')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    },
    
    handleSearch(query: string) {
      console.log('Searching for:', query)
    },
    
    handleFilter(filters: { category: string; format: string }) {
      console.log('Filtering by:', filters)
    },
    
    handleSort(sortBy: string) {
      console.log('Sorting by:', sortBy)
    },
    
    browseCategory(category: string) {
      console.log('Browsing category:', category)
    },
    
    openTemplatePreview(template: Template) {
      this.selectedTemplate = template
      this.showPreviewModal = true
    },
    
    previewTemplate(template: Template) {
      this.openTemplatePreview(template)
    },
    
    downloadTemplate(template?: Template) {
      const templateToDownload = template || this.selectedTemplate
      console.log('Downloading template:', templateToDownload?.name)
      if (this.showPreviewModal) {
        this.closePreviewModal()
      }
    },
    
    closePreviewModal() {
      this.showPreviewModal = false
      this.selectedTemplate = null
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Main templates page styles - components handle their own styling */
.templates-page {
  /* Any global page styles if needed */
}
</style>