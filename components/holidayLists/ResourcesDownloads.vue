<template>
  <section class="resources-downloads py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Resources &
            <span class="text-gradient-resources">Downloads</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Access comprehensive holiday management resources, templates, and tools 
            to streamline your HR processes and ensure compliance.
          </p>
        </div>

        <!-- Download Categories -->
        <div class="download-categories mb-16">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="download-card calendar-downloads">
              <div class="download-header">
                <div class="download-icon">
                  <font-awesome-icon :icon="['fas', 'calendar-alt']" />
                </div>
                <h3 class="download-title">Holiday Calendars</h3>
              </div>
              <p class="download-description">
                Comprehensive 2023 holiday calendars in multiple formats for easy integration.
              </p>
              <div class="download-items">
                <button class="download-btn pdf" @click="downloadFile('calendar', 'pdf')">
                  <font-awesome-icon :icon="['fas', 'file-pdf']" class="mr-2" />
                  PDF Calendar
                </button>
                <button class="download-btn excel" @click="downloadFile('calendar', 'excel')">
                  <font-awesome-icon :icon="['fas', 'file-excel']" class="mr-2" />
                  Excel Spreadsheet
                </button>
                <button class="download-btn csv" @click="downloadFile('calendar', 'csv')">
                  <font-awesome-icon :icon="['fas', 'file-csv']" class="mr-2" />
                  CSV Format
                </button>
              </div>
            </div>

            <div class="download-card policy-templates">
              <div class="download-header">
                <div class="download-icon">
                  <font-awesome-icon :icon="['fas', 'file-contract']" />
                </div>
                <h3 class="download-title">Policy Templates</h3>
              </div>
              <p class="download-description">
                Ready-to-use holiday policy templates for various organizational needs.
              </p>
              <div class="download-items">
                <button class="download-btn word" @click="downloadFile('policy', 'word')">
                  <font-awesome-icon :icon="['fas', 'file-word']" class="mr-2" />
                  Holiday Policy Template
                </button>
                <button class="download-btn word" @click="downloadFile('religious', 'word')">
                  <font-awesome-icon :icon="['fas', 'file-word']" class="mr-2" />
                  Religious Accommodation
                </button>
                <button class="download-btn word" @click="downloadFile('floating', 'word')">
                  <font-awesome-icon :icon="['fas', 'file-word']" class="mr-2" />
                  Floating Holiday Policy
                </button>
              </div>
            </div>

            <div class="download-card communication-tools">
              <div class="download-header">
                <div class="download-icon">
                  <font-awesome-icon :icon="['fas', 'bullhorn']" />
                </div>
                <h3 class="download-title">Communication Tools</h3>
              </div>
              <p class="download-description">
                Templates and guides for effective holiday communication with employees.
              </p>
              <div class="download-items">
                <button class="download-btn powerpoint" @click="downloadFile('announcement', 'ppt')">
                  <font-awesome-icon :icon="['fas', 'file-powerpoint']" class="mr-2" />
                  Announcement Template
                </button>
                <button class="download-btn word" @click="downloadFile('email', 'word')">
                  <font-awesome-icon :icon="['fas', 'envelope']" class="mr-2" />
                  Email Templates
                </button>
                <button class="download-btn pdf" @click="downloadFile('poster', 'pdf')">
                  <font-awesome-icon :icon="['fas', 'image']" class="mr-2" />
                  Holiday Posters
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Interactive Tools -->
        <div class="interactive-tools mb-16">
          <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">
            Interactive Planning Tools
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="tool-card holiday-calculator">
              <div class="tool-content">
                <div class="tool-header">
                  <div class="tool-icon">
                    <font-awesome-icon :icon="['fas', 'calculator']" />
                  </div>
                  <h4 class="tool-title">Holiday Pay Calculator</h4>
                </div>
                <p class="tool-description">
                  Calculate holiday pay obligations and overtime costs for accurate budget planning.
                </p>
                <div class="calculator-demo">
                  <div class="calc-input">
                    <label>Regular Hourly Rate:</label>
                    <input type="number" v-model="hourlyRate" placeholder="25.00" />
                  </div>
                  <div class="calc-input">
                    <label>Holiday Hours:</label>
                    <input type="number" v-model="holidayHours" placeholder="8" />
                  </div>
                  <div class="calc-result">
                    <span class="result-label">Holiday Pay:</span>
                    <span class="result-value">${{ calculateHolidayPay }}</span>
                  </div>
                </div>
              </div>
              <button class="tool-action-btn" @click="openCalculator">
                Open Full Calculator
              </button>
            </div>

            <div class="tool-card coverage-planner">
              <div class="tool-content">
                <div class="tool-header">
                  <div class="tool-icon">
                    <font-awesome-icon :icon="['fas', 'users-cog']" />
                  </div>
                  <h4 class="tool-title">Coverage Planning Worksheet</h4>
                </div>
                <p class="tool-description">
                  Plan employee coverage during holidays to maintain business operations.
                </p>
                <div class="coverage-preview">
                  <div class="coverage-item">
                    <span class="department">Sales Department</span>
                    <span class="coverage-status adequate">✓ Adequate Coverage</span>
                  </div>
                  <div class="coverage-item">
                    <span class="department">Customer Service</span>
                    <span class="coverage-status needs-attention">⚠ Needs Attention</span>
                  </div>
                  <div class="coverage-item">
                    <span class="department">Operations</span>
                    <span class="coverage-status adequate">✓ Adequate Coverage</span>
                  </div>
                </div>
              </div>
              <button class="tool-action-btn" @click="openPlanner">
                Open Planning Tool
              </button>
            </div>
          </div>
        </div>

        <!-- Quick Access Resources -->
        <div class="quick-access">
          <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">
            Quick Access Resources
          </h3>
          <div class="resource-grid">
            <a href="#" class="resource-link federal" @click.prevent="quickDownload('federal-guide')">
              <div class="resource-icon">
                <font-awesome-icon :icon="['fas', 'flag-usa']" />
              </div>
              <span class="resource-name">Federal Holiday Guide</span>
              <span class="resource-type">PDF Guide</span>
            </a>
            <a href="#" class="resource-link compliance" @click.prevent="quickDownload('compliance-checklist')">
              <div class="resource-icon">
                <font-awesome-icon :icon="['fas', 'clipboard-check']" />
              </div>
              <span class="resource-name">Compliance Checklist</span>
              <span class="resource-type">Interactive Tool</span>
            </a>
            <a href="#" class="resource-link budget" @click.prevent="quickDownload('budget-template')">
              <div class="resource-icon">
                <font-awesome-icon :icon="['fas', 'chart-pie']" />
              </div>
              <span class="resource-name">Budget Template</span>
              <span class="resource-type">Excel Template</span>
            </a>
            <a href="#" class="resource-link training" @click.prevent="quickDownload('training-materials')">
              <div class="resource-icon">
                <font-awesome-icon :icon="['fas', 'graduation-cap']" />
              </div>
              <span class="resource-name">Training Materials</span>
              <span class="resource-type">PowerPoint Pack</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'ResourcesDownloads',
  data() {
    return {
      hourlyRate: 25,
      holidayHours: 8
    }
  },
  computed: {
    calculateHolidayPay(): string {
      return (this.hourlyRate * this.holidayHours).toFixed(2)
    }
  },
  methods: {
    downloadFile(type: string, format: string) {
      console.log(`Downloading ${type} in ${format} format`)
    },
    openCalculator() {
      console.log('Opening full holiday pay calculator')
    },
    openPlanner() {
      console.log('Opening coverage planning tool')
    },
    quickDownload(resource: string) {
      console.log(`Quick downloading ${resource}`)
    }
  }
})
</script>

<style lang="postcss" scoped>
.text-gradient-resources {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-resources {
    color: #703a95 !important;
    background: none !important;
  }
}

.download-card {
  @apply bg-white p-6 rounded-2xl border border-gray-200 hover:border-orange-200 transition-all duration-300;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.download-card:hover {
  box-shadow: 0 15px 35px rgba(245, 158, 11, 0.1);
  transform: translateY(-2px);
}

.download-header {
  @apply text-center mb-4;
}

.download-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-3 mx-auto;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.download-title {
  @apply text-xl font-bold text-gray-900;
}

.download-description {
  @apply text-gray-600 mb-6 text-center;
}

.download-items {
  @apply space-y-3;
}

.download-btn {
  @apply w-full flex items-center justify-center px-4 py-3 rounded-lg font-medium transition-all duration-300 text-sm;
}

.download-btn.pdf {
  @apply bg-red-100 text-red-700 hover:bg-red-200;
}

.download-btn.excel {
  @apply bg-green-100 text-green-700 hover:bg-green-200;
}

.download-btn.csv {
  @apply bg-blue-100 text-blue-700 hover:bg-blue-200;
}

.download-btn.word {
  @apply bg-blue-100 text-blue-700 hover:bg-blue-200;
}

.download-btn.powerpoint {
  @apply bg-orange-100 text-orange-700 hover:bg-orange-200;
}

.tool-card {
  @apply bg-white p-6 rounded-2xl border border-gray-200;
  @apply flex flex-col;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  min-height: 400px;
}

.tool-header {
  @apply flex items-center mb-4;
}

.tool-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-xl mr-4;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.tool-title {
  @apply text-lg font-bold text-gray-900;
}

.tool-description {
  @apply text-gray-600 mb-6;
}

.tool-content {
  @apply flex-1 flex flex-col;
}

.calculator-demo {
  @apply space-y-4 mb-6;
}

.calc-input {
  @apply flex justify-between items-center;
}

.calc-input label {
  @apply text-sm font-medium text-gray-700;
}

.calc-input input {
  @apply w-24 px-3 py-1 border border-gray-300 rounded text-sm;
}

.calc-result {
  @apply flex justify-between items-center p-3 bg-blue-50 rounded-lg;
}

.result-label {
  @apply font-medium text-blue-900;
}

.result-value {
  @apply text-xl font-bold text-blue-600;
}

.coverage-preview {
  @apply space-y-3 mb-6;
}

.coverage-item {
  @apply flex justify-between items-center p-3 bg-gray-50 rounded-lg;
}

.department {
  @apply font-medium text-gray-900;
}

.coverage-status.adequate {
  @apply text-green-600 text-sm;
}

.coverage-status.needs-attention {
  @apply text-orange-600 text-sm;
}

.tool-action-btn {
  @apply w-full px-4 py-2 rounded-lg font-medium transition-all duration-300 mt-auto;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
}

.tool-action-btn:hover {
  background: linear-gradient(135deg, #5c2d72, #703a95) !important;
}

.resource-grid {
  @apply grid grid-cols-2 md:grid-cols-4 gap-6;
}

.resource-link {
  @apply flex flex-col items-center p-4 bg-white rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-300 text-center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.resource-link:hover {
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.resource-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-xl mb-3;
}

.resource-link.federal .resource-icon {
  background: #dc2626 !important;
}

.resource-link.compliance .resource-icon {
  background: #16a34a !important;
}

.resource-link.budget .resource-icon {
  background: #f59e0b !important;
}

.resource-link.training .resource-icon {
  background: #8b5cf6 !important;
}

.resource-name {
  @apply font-semibold text-gray-900 text-sm mb-1;
}

.resource-type {
  @apply text-xs text-gray-500;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .download-card, .tool-card {
    padding: 1.5rem;
  }

  .download-icon, .tool-icon {
    @apply w-12 h-12 text-xl;
  }

  .resource-grid {
    @apply grid-cols-1 gap-4;
  }

  .resource-link {
    @apply flex-row text-left space-x-4;
  }

  .resource-icon {
    @apply mb-0;
  }
}
</style>