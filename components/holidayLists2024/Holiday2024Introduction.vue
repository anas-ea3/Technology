<template>
  <section class="holiday-introduction-section py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <div class="inline-block mb-4">
            <span class="bg-gradient-to-r from-purple-100 to-purple-50 text-purple-800 px-6 py-2 rounded-full text-sm font-semibold">
              Complete Holiday Planning Guide 2024
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Strategic Holiday Management for
            <span class="text-gradient-safe">Modern Workplaces</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Navigate 2024's holiday landscape with confidence. Our comprehensive guide covers federal holidays, 
            cultural celebrations, and regional observances to help you build inclusive workplace policies and 
            enhance employee satisfaction.
          </p>
        </div>

        <!-- Key Features Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div class="feature-card">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'calendar-days']" />
            </div>
            <h3 class="feature-title">55+ Official Holidays</h3>
            <p class="feature-description">
              Complete calendar of federal, state, and cultural holidays with detailed information and observance guidelines.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'globe']" />
            </div>
            <h3 class="feature-title">Multi-Cultural Coverage</h3>
            <p class="feature-description">
              Inclusive approach covering diverse religious and cultural celebrations to support your global workforce.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <h3 class="feature-title">Strategic Planning</h3>
            <p class="feature-description">
              Advanced planning tools and insights to optimize workforce scheduling and improve productivity.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'mobile-alt']" />
            </div>
            <h3 class="feature-title">Mobile-First Design</h3>
            <p class="feature-description">
              Responsive calendar interface optimized for desktop, tablet, and mobile viewing experiences.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'download']" />
            </div>
            <h3 class="feature-title">Export & Integration</h3>
            <p class="feature-description">
              Download calendars in multiple formats and integrate with popular HR management systems.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'shield-check']" />
            </div>
            <h3 class="feature-title">Compliance Ready</h3>
            <p class="feature-description">
              Stay compliant with labor laws and regulations across different jurisdictions and industries.
            </p>
          </div>
        </div>

        <!-- Statistics Section -->
        <div class="stats-section">
          <div class="stats-container">
            <div class="stat-item">
              <div class="stat-number">2024</div>
              <div class="stat-label">Holiday Calendar Year</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">11</div>
              <div class="stat-label">Federal Holidays</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">25+</div>
              <div class="stat-label">Cultural Celebrations</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">50+</div>
              <div class="stat-label">Regional Observances</div>
            </div>
          </div>
        </div>

        <!-- Holiday Categories Preview -->
        <div class="categories-preview">
          <h3 class="text-2xl font-bold text-gray-900 mb-8 text-center">
            Comprehensive Holiday Coverage
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="category-card federal">
              <div class="category-icon">
                <font-awesome-icon :icon="['fas', 'flag-usa']" />
              </div>
              <h4 class="category-title">Federal Holidays</h4>
              <p class="category-count">11 Official Days</p>
              <p class="category-description">
                Nationally recognized holidays observed by government offices and many businesses.
              </p>
            </div>

            <div class="category-card cultural">
              <div class="category-icon">
                <font-awesome-icon :icon="['fas', 'hands-praying']" />
              </div>
              <h4 class="category-title">Cultural & Religious</h4>
              <p class="category-count">25+ Celebrations</p>
              <p class="category-description">
                Diverse religious and cultural observances from various traditions and communities.
              </p>
            </div>

            <div class="category-card regional">
              <div class="category-icon">
                <font-awesome-icon :icon="['fas', 'map-marked-alt']" />
              </div>
              <h4 class="category-title">Regional Observances</h4>
              <p class="category-count">State & Local</p>
              <p class="category-description">
                State-specific holidays and regional celebrations that may affect local operations.
              </p>
            </div>

            <div class="category-card international">
              <div class="category-icon">
                <font-awesome-icon :icon="['fas', 'earth-americas']" />
              </div>
              <h4 class="category-title">International Days</h4>
              <p class="category-count">Global Events</p>
              <p class="category-description">
                International observances and awareness days relevant to modern workplaces.
              </p>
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
  name: 'Holiday2024Introduction',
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

/* Feature Cards */
.feature-card {
  @apply bg-white rounded-2xl p-6 border border-gray-100 transition-all duration-300 hover:border-purple-200 hover:shadow-lg;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.feature-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(112, 58, 149, 0.1);
}

.feature-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl mb-4;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.feature-title {
  @apply text-xl font-bold text-gray-900 mb-3;
}

.feature-description {
  @apply text-gray-600 leading-relaxed;
}

/* Statistics Section */
.stats-section {
  @apply py-12 mb-16;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%) !important;
  border-radius: 24px;
  border: 1px solid #e2e8f0;
}

.stats-container {
  @apply grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto px-8;
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply text-3xl lg:text-4xl font-bold mb-2;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .stat-number {
    color: #703a95 !important;
    background: none !important;
  }
}

.stat-label {
  @apply text-sm text-gray-600 font-medium;
}

/* Categories Preview */
.categories-preview {
  @apply mt-16;
}

.category-card {
  @apply bg-white rounded-xl p-6 border transition-all duration-300 hover:shadow-lg;
  min-height: 200px;
}

.category-card:hover {
  transform: translateY(-2px);
}

.category-card.federal {
  @apply border-red-200 hover:border-red-300;
}

.category-card.federal:hover {
  box-shadow: 0 10px 25px rgba(220, 38, 38, 0.1);
}

.category-card.cultural {
  @apply border-orange-200 hover:border-orange-300;
}

.category-card.cultural:hover {
  box-shadow: 0 10px 25px rgba(245, 158, 11, 0.1);
}

.category-card.regional {
  @apply border-blue-200 hover:border-blue-300;
}

.category-card.regional:hover {
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.1);
}

.category-card.international {
  @apply border-green-200 hover:border-green-300;
}

.category-card.international:hover {
  box-shadow: 0 10px 25px rgba(34, 197, 94, 0.1);
}

.category-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl mb-4;
}

.category-card.federal .category-icon {
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
}

.category-card.cultural .category-icon {
  background: linear-gradient(135deg, #f59e0b, #fbbf24) !important;
}

.category-card.regional .category-icon {
  background: linear-gradient(135deg, #3b82f6, #60a5fa) !important;
}

.category-card.international .category-icon {
  background: linear-gradient(135deg, #22c55e, #4ade80) !important;
}

.category-title {
  @apply text-lg font-bold text-gray-900 mb-2;
}

.category-count {
  @apply text-sm font-semibold text-purple-600 mb-3;
}

.category-description {
  @apply text-sm text-gray-600 leading-relaxed;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .feature-card {
    @apply p-4;
  }
  
  .feature-icon {
    @apply w-10 h-10 text-lg mb-3;
  }
  
  .feature-title {
    @apply text-lg mb-2;
  }
  
  .stats-container {
    @apply grid-cols-2 gap-4 px-4;
  }
  
  .stat-number {
    @apply text-2xl;
  }
  
  .category-card {
    @apply p-4;
    min-height: 180px;
  }
  
  .category-icon {
    @apply w-10 h-10 text-lg mb-3;
  }
  
  .category-title {
    @apply text-base;
  }
}

@media screen and (max-width: 640px) {
  .stats-container {
    @apply grid-cols-1 gap-6;
  }
  
  .categories-preview .grid {
    @apply grid-cols-1 gap-4;
  }
}
</style>