<template>
  <section class="digital-holiday-management py-16"
           style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Digital Holiday
            <span class="text-gradient-digital">Management</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Leverage technology to streamline holiday planning, automate calculations, 
            and improve employee experience with modern HR tools.
          </p>
        </div>

        <!-- Technology Solutions -->
        <div class="tech-solutions mb-16">
          <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">Technology Solutions</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="solution-card hris-integration">
              <div class="solution-header">
                <div class="solution-icon">
                  <font-awesome-icon :icon="['fas', 'database']" />
                </div>
                <h4 class="solution-title">HRIS Integration</h4>
              </div>
              <p class="solution-description">
                Seamlessly integrate holiday calendars with your Human Resource Information System 
                for automated tracking and reporting.
              </p>
              <div class="solution-features">
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'sync']" class="feature-icon" />
                  <span>Automatic calendar sync</span>
                </div>
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'calculator']" class="feature-icon" />
                  <span>Holiday pay calculations</span>
                </div>
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'chart-bar']" class="feature-icon" />
                  <span>Usage analytics</span>
                </div>
              </div>
            </div>

            <div class="solution-card self-service">
              <div class="solution-header">
                <div class="solution-icon">
                  <font-awesome-icon :icon="['fas', 'mobile-alt']" />
                </div>
                <h4 class="solution-title">Employee Self-Service</h4>
              </div>
              <p class="solution-description">
                Empower employees with self-service portals to view holiday calendars, 
                request time off, and manage their holiday entitlements.
              </p>
              <div class="solution-features">
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'calendar-check']" class="feature-icon" />
                  <span>Holiday request portal</span>
                </div>
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'bell']" class="feature-icon" />
                  <span>Automated notifications</span>
                </div>
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'history']" class="feature-icon" />
                  <span>Request history tracking</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- RadixHR Features -->
        <div class="radixhr-features mb-16">
          <div class="feature-showcase">
            <div class="showcase-header">
              <h3 class="text-3xl font-bold text-gray-900 mb-4">
                RadixHR Holiday Management Features
              </h3>
              <p class="text-gray-600 max-w-2xl">
                Discover how RadixHR simplifies holiday management with intelligent automation 
                and comprehensive tracking capabilities.
              </p>
            </div>
            <div class="feature-grid">
              <div class="feature-highlight automation">
                <div class="highlight-icon">
                  <font-awesome-icon :icon="['fas', 'robot']" />
                </div>
                <h4 class="highlight-title">Smart Automation</h4>
                <p class="highlight-description">
                  Automatically calculate holiday pay, track usage patterns, and generate compliance reports.
                </p>
              </div>
              <div class="feature-highlight multi-location">
                <div class="highlight-icon">
                  <font-awesome-icon :icon="['fas', 'map-marked-alt']" />
                </div>
                <h4 class="highlight-title">Multi-Location Support</h4>
                <p class="highlight-description">
                  Manage different holiday calendars for multiple locations and regional requirements.
                </p>
              </div>
              <div class="feature-highlight compliance">
                <div class="highlight-icon">
                  <font-awesome-icon :icon="['fas', 'shield-alt']" />
                </div>
                <h4 class="highlight-title">Compliance Monitoring</h4>
                <p class="highlight-description">
                  Ensure compliance with local labor laws and holiday regulations across all locations.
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
  name: 'DigitalHolidayManagement',
})
</script>

<style lang="postcss" scoped>
.text-gradient-digital {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-digital {
    color: #703a95 !important;
    background: none !important;
  }
}

.solution-card {
  @apply bg-white p-6 rounded-2xl border border-gray-200 hover:border-blue-200 transition-all duration-300;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.solution-card:hover {
  box-shadow: 0 15px 35px rgba(14, 165, 233, 0.1);
  transform: translateY(-2px);
}

.solution-header {
  @apply flex items-center mb-4;
}

.solution-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mr-4;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.solution-title {
  @apply text-xl font-bold text-gray-900;
}

.solution-description {
  @apply text-gray-600 mb-6;
}

.solution-features {
  @apply space-y-3;
}

.feature-item {
  @apply flex items-center text-sm text-gray-700;
}

.feature-icon {
  @apply w-5 h-5 mr-3;
  color: #703a95 !important;
}

.feature-showcase {
  @apply bg-white rounded-3xl p-8 border border-gray-200;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.showcase-header {
  @apply text-center mb-8;
}

.feature-grid {
  @apply grid grid-cols-1 md:grid-cols-3 gap-6;
}

.feature-highlight {
  @apply text-center p-6 rounded-2xl;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%) !important;
}

.highlight-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.highlight-title {
  @apply text-lg font-bold text-gray-900 mb-3;
}

.highlight-description {
  @apply text-gray-600 text-sm;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .solution-card {
    padding: 1.5rem;
  }

  .solution-header {
    @apply flex-col text-center space-y-3;
  }

  .solution-icon {
    @apply w-12 h-12 text-xl mr-0;
  }

  .feature-showcase {
    padding: 2rem;
  }

  .feature-highlight {
    padding: 1.5rem;
  }

  .highlight-icon {
    @apply w-12 h-12 text-xl;
  }
}
</style>