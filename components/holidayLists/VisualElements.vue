<template>
  <section class="visual-elements py-16"
           style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            2023 Holiday
            <span class="text-gradient-visual">Calendar View</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Visualize your year with our comprehensive 2023 holiday calendar. 
            Perfect for planning ahead and ensuring your organization is prepared for all major holidays.
          </p>
        </div>

        <!-- Main Calendar Display -->
        <div class="calendar-showcase mb-16">
          <div class="calendar-container">
            <div class="calendar-header">
              <div class="calendar-title">
                <h3 class="text-2xl font-bold text-gray-900">Complete 2023 Holiday Calendar</h3>
                <p class="text-gray-600">Federal, State, Cultural & International Holidays</p>
              </div>
              <div class="calendar-actions">
                <button class="action-btn view-btn" @click="toggleView">
                  <font-awesome-icon :icon="['fas', 'eye']" class="mr-2" />
                  {{ currentView === 'year' ? 'Month View' : 'Year View' }}
                </button>
                <button class="action-btn download-btn" @click="downloadCalendar">
                  <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
                  Download PDF
                </button>
              </div>
            </div>
            
            <!-- Calendar Image Display -->
            <div class="calendar-image-wrapper">
              <div class="calendar-image-container">
                <img
                  src="~/assets/images/2023Calendar-IMG1.png"
                  alt="2023 Holiday Calendar - Complete Overview"
                  class="calendar-image"
                  loading="lazy"
                />
                <div class="calendar-overlay">
                  <div class="overlay-content">
                    <div class="zoom-controls">
                      <button class="zoom-btn" @click="zoomIn">
                        <font-awesome-icon :icon="['fas', 'search-plus']" />
                      </button>
                      <button class="zoom-btn" @click="zoomOut">
                        <font-awesome-icon :icon="['fas', 'search-minus']" />
                      </button>
                      <button class="zoom-btn" @click="resetZoom">
                        <font-awesome-icon :icon="['fas', 'expand-arrows-alt']" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Calendar Legend -->
              <div class="calendar-legend">
                <h4 class="legend-title">Holiday Categories</h4>
                <div class="legend-items">
                  <div class="legend-item">
                    <div class="legend-color federal-color"></div>
                    <span class="legend-label">Federal Holidays</span>
                  </div>
                  <div class="legend-item">
                    <div class="legend-color state-color"></div>
                    <span class="legend-label">State & Regional</span>
                  </div>
                  <div class="legend-item">
                    <div class="legend-color cultural-color"></div>
                    <span class="legend-label">Cultural & Religious</span>
                  </div>
                  <div class="legend-item">
                    <div class="legend-color international-color"></div>
                    <span class="legend-label">International Days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Holiday Statistics -->
        <div class="holiday-statistics mb-16">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div class="stat-card federal-stat">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'flag-usa']" />
              </div>
              <div class="stat-number">11</div>
              <div class="stat-label">Federal Holidays</div>
            </div>
            <div class="stat-card state-stat">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'map-marked-alt']" />
              </div>
              <div class="stat-number">25+</div>
              <div class="stat-label">State Holidays</div>
            </div>
            <div class="stat-card cultural-stat">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'globe-americas']" />
              </div>
              <div class="stat-number">40+</div>
              <div class="stat-label">Cultural Celebrations</div>
            </div>
            <div class="stat-card international-stat">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'hands-helping']" />
              </div>
              <div class="stat-number">100+</div>
              <div class="stat-label">International Days</div>
            </div>
          </div>
        </div>

        <!-- Interactive Calendar Features -->
        <div class="interactive-features">
          <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">
            Interactive Calendar Features
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="feature-card filter-feature">
              <div class="feature-icon">
                <font-awesome-icon :icon="['fas', 'filter']" />
              </div>
              <h4 class="feature-title">Smart Filtering</h4>
              <p class="feature-description">
                Filter holidays by type, region, or religion to customize your calendar view
                according to your organization's needs.
              </p>
              <div class="feature-demo">
                <button class="demo-btn active" @click="setFilter('all')">All Holidays</button>
                <button class="demo-btn" @click="setFilter('federal')">Federal Only</button>
                <button class="demo-btn" @click="setFilter('cultural')">Cultural</button>
              </div>
            </div>

            <div class="feature-card export-feature">
              <div class="feature-icon">
                <font-awesome-icon :icon="['fas', 'file-export']" />
              </div>
              <h4 class="feature-title">Multiple Formats</h4>
              <p class="feature-description">
                Export your customized holiday calendar in various formats including PDF, 
                Excel, Google Calendar, and Outlook.
              </p>
              <div class="export-options">
                <span class="export-option pdf">PDF</span>
                <span class="export-option excel">Excel</span>
                <span class="export-option google">Google</span>
                <span class="export-option outlook">Outlook</span>
              </div>
            </div>

            <div class="feature-card integration-feature">
              <div class="feature-icon">
                <font-awesome-icon :icon="['fas', 'link']" />
              </div>
              <h4 class="feature-title">HRIS Integration</h4>
              <p class="feature-description">
                Seamlessly integrate with RadixHR and other HR systems for automated 
                holiday planning and employee scheduling.
              </p>
              <div class="integration-logos">
                <div class="integration-item radix">RadixHR</div>
                <div class="integration-item workday">Workday</div>
                <div class="integration-item bamboo">BambooHR</div>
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
  name: 'VisualElements',
  data() {
    return {
      currentView: 'year',
      currentFilter: 'all',
      zoomLevel: 1
    }
  },
  methods: {
    toggleView() {
      this.currentView = this.currentView === 'year' ? 'month' : 'year'
    },
    downloadCalendar() {
      // Implement calendar download functionality
      console.log('Downloading calendar...')
      // This would trigger an actual download in production
    },
    zoomIn() {
      if (this.zoomLevel < 2) {
        this.zoomLevel += 0.2
        this.applyZoom()
      }
    },
    zoomOut() {
      if (this.zoomLevel > 0.5) {
        this.zoomLevel -= 0.2
        this.applyZoom()
      }
    },
    resetZoom() {
      this.zoomLevel = 1
      this.applyZoom()
    },
    applyZoom() {
      const image = document.querySelector('.calendar-image') as HTMLElement
      if (image) {
        image.style.transform = `scale(${this.zoomLevel})`
      }
    },
    setFilter(filter: string, event?: Event) {
      this.currentFilter = filter
      // Update active state for demo buttons
      document.querySelectorAll('.demo-btn').forEach(btn => btn.classList.remove('active'))
      const target = event?.target as HTMLElement
      target?.classList.add('active')
    }
  }
})
</script>

<style lang="postcss" scoped>
.visual-elements {
  position: relative;
  overflow: hidden;
}

.text-gradient-visual {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-visual {
    color: #703a95 !important;
    background: none !important;
  }
}

.calendar-showcase {
  @apply relative;
}

.calendar-container {
  @apply bg-white rounded-3xl shadow-2xl overflow-hidden;
  border: 1px solid rgba(59, 130, 246, 0.1);
}

.calendar-header {
  @apply flex items-center justify-between p-6 border-b border-gray-200;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%) !important;
}

.calendar-title h3 {
  @apply mb-1;
}

.calendar-actions {
  @apply flex items-center space-x-3;
}

.action-btn {
  @apply px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105;
}

.view-btn {
  @apply bg-gray-100 text-gray-700 hover:bg-gray-200;
}

.download-btn {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.3);
}

.download-btn:hover {
  background: linear-gradient(135deg, #5c2d72, #703a95) !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.4);
}

.calendar-image-wrapper {
  @apply relative;
}

.calendar-image-container {
  @apply relative overflow-hidden bg-gray-50;
  height: 600px;
}

.calendar-image {
  @apply w-full h-full object-contain transition-transform duration-300;
  cursor: zoom-in;
}

.calendar-overlay {
  @apply absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all duration-300;
  pointer-events: none;
}

.calendar-overlay:hover {
  pointer-events: auto;
}

.overlay-content {
  @apply absolute inset-0 flex items-start justify-end p-4;
}

.zoom-controls {
  @apply flex flex-col space-y-2 opacity-0 hover:opacity-100 transition-opacity duration-300;
}

.calendar-overlay:hover .zoom-controls {
  opacity: 1;
}

.zoom-btn {
  @apply w-10 h-10 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-lg flex items-center justify-center text-gray-700 hover:text-blue-600 transition-all duration-300 shadow-lg;
}

.calendar-legend {
  @apply p-6 border-t border-gray-200;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%) !important;
}

.legend-title {
  @apply text-lg font-semibold text-gray-900 mb-4;
}

.legend-items {
  @apply grid grid-cols-2 md:grid-cols-4 gap-4;
}

.legend-item {
  @apply flex items-center space-x-3;
}

.legend-color {
  @apply w-4 h-4 rounded-full;
}

.federal-color {
  background: #dc2626 !important;
}

.state-color {
  background: #8b5cf6 !important;
}

.cultural-color {
  background: #f59e0b !important;
}

.international-color {
  background: #0ea5e9 !important;
}

.legend-label {
  @apply text-sm font-medium text-gray-700;
}

.holiday-statistics {
  @apply relative;
}

.stat-card {
  @apply bg-white p-6 rounded-2xl text-center transition-all duration-300 transform hover:-translate-y-2;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.stat-card:hover {
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto;
}

.federal-stat .stat-icon {
  background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
}

.state-stat .stat-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.cultural-stat .stat-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.international-stat .stat-icon {
  background: linear-gradient(135deg, #0ea5e9, #0284c7) !important;
}

.stat-number {
  @apply text-3xl font-bold text-gray-900 mb-2;
}

.stat-label {
  @apply text-gray-600 font-medium;
}

.feature-card {
  @apply p-6 bg-white rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-300 transform hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.feature-card:hover {
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4;
}

.filter-feature .feature-icon {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.export-feature .feature-icon {
  background: linear-gradient(135deg, #16a34a, #15803d) !important;
}

.integration-feature .feature-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.feature-title {
  @apply text-xl font-bold text-gray-900 mb-3;
}

.feature-description {
  @apply text-gray-600 mb-4;
}

.feature-demo {
  @apply flex flex-wrap gap-2;
}

.demo-btn {
  @apply px-3 py-1 text-sm rounded-lg border border-gray-300 text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-all duration-300;
}

.demo-btn.active {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
  border-color: transparent;
}

.export-options {
  @apply flex flex-wrap gap-2;
}

.export-option {
  @apply px-3 py-1 text-xs rounded-full font-medium;
}

.export-option.pdf {
  background: #dc2626 !important;
  color: white;
}

.export-option.excel {
  background: #16a34a !important;
  color: white;
}

.export-option.google {
  background: #3b82f6 !important;
  color: white;
}

.export-option.outlook {
  background: #f59e0b !important;
  color: white;
}

.integration-logos {
  @apply flex flex-wrap gap-2;
}

.integration-item {
  @apply px-3 py-1 text-xs rounded-lg font-medium;
}

.integration-item.radix {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
  color: white;
}

.integration-item.workday {
  background: #374151 !important;
  color: white;
}

.integration-item.bamboo {
  background: #16a34a !important;
  color: white;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .calendar-header {
    @apply flex-col space-y-4;
  }

  .calendar-actions {
    @apply flex-col space-y-2 w-full;
  }

  .action-btn {
    @apply w-full justify-center;
  }

  .calendar-image-container {
    height: 400px;
  }

  .legend-items {
    @apply grid-cols-1 gap-3;
  }

  .holiday-statistics .grid {
    @apply grid-cols-2 gap-4;
  }

  .stat-card {
    padding: 1.5rem;
  }

  .stat-icon {
    @apply w-12 h-12 text-xl mb-3;
  }

  .stat-number {
    @apply text-2xl;
  }

  .feature-card {
    padding: 1.5rem;
  }

  .feature-icon {
    @apply w-12 h-12 text-xl;
  }

  .zoom-controls {
    @apply flex-row space-y-0 space-x-2 opacity-100;
  }
}
</style>