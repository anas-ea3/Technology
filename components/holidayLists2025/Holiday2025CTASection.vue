<template>
  <section class="holiday-cta-section py-24"
           style="background: linear-gradient(135deg, #703a95 0%, #8b5cf6 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to Streamline Your 2025 Holiday Planning?
        </h2>
        <p class="text-xl text-purple-100 leading-relaxed mb-12 max-w-3xl mx-auto">
          Download our comprehensive 2025 UAE holiday calendar and transform your workforce planning. 
          Get instant access to all formats and start planning your year today.
        </p>

        <!-- Download Options Grid -->
        <div class="download-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div class="download-option" @click="downloadFormat('pdf')">
            <div class="download-icon pdf-icon">
              <font-awesome-icon :icon="['fas', 'file-pdf']" />
            </div>
            <h3 class="option-title">PDF Calendar</h3>
            <p class="option-description">Print-ready format</p>
            <div class="download-badge">Most Popular</div>
          </div>

          <div class="download-option" @click="downloadFormat('excel')">
            <div class="download-icon excel-icon">
              <font-awesome-icon :icon="['fas', 'file-excel']" />
            </div>
            <h3 class="option-title">Excel Spreadsheet</h3>
            <p class="option-description">Editable planning tool</p>
          </div>

          <div class="download-option" @click="downloadFormat('ical')">
            <div class="download-icon ical-icon">
              <font-awesome-icon :icon="['fas', 'calendar-plus']" />
            </div>
            <h3 class="option-title">iCal Format</h3>
            <p class="option-description">Sync with calendar apps</p>
          </div>

          <div class="download-option" @click="downloadFormat('api')">
            <div class="download-icon api-icon">
              <font-awesome-icon :icon="['fas', 'code']" />
            </div>
            <h3 class="option-title">API Access</h3>
            <p class="option-description">Developer integration</p>
            <div class="download-badge premium">Premium</div>
          </div>
        </div>

        <!-- Main CTA Buttons -->
        <div class="cta-buttons flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <button 
            class="btn btn-white group"
            @click="downloadAllFormats"
          >
            <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
            Download All Formats
            <font-awesome-icon 
              :icon="['fas', 'arrow-right']" 
              class="ml-2 group-hover:translate-x-1 transition-transform" 
            />
          </button>
          
          <NuxtLink to="/contact" class="btn btn-outline-white">
            <font-awesome-icon :icon="['fas', 'calendar-check']" class="mr-2" />
            Custom Holiday Planning
          </NuxtLink>
        </div>

        <!-- Features List -->
        <div class="features-list grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div class="feature-item">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'shield-alt']" />
            </div>
            <div class="feature-content">
              <h4 class="feature-title">100% UAE Compliant</h4>
              <p class="feature-description">
                All dates verified with UAE government sources and updated for 2025 requirements.
              </p>
            </div>
          </div>

          <div class="feature-item">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'sync-alt']" />
            </div>
            <div class="feature-content">
              <h4 class="feature-title">Regular Updates</h4>
              <p class="feature-description">
                Automatic notifications when holiday dates change or new observances are announced.
              </p>
            </div>
          </div>

          <div class="feature-item">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'headset']" />
            </div>
            <div class="feature-content">
              <h4 class="feature-title">Expert Support</h4>
              <p class="feature-description">
                Get HR consultation and holiday planning guidance from our UAE employment experts.
              </p>
            </div>
          </div>
        </div>

        <!-- Trust Indicators -->
        <div class="trust-indicators mt-12 pt-8 border-t border-white/20">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div class="trust-item">
              <div class="trust-number">500+</div>
              <div class="trust-label">UAE Companies Trust Us</div>
            </div>
            <div class="trust-item">
              <div class="trust-number">99.9%</div>
              <div class="trust-label">Date Accuracy Rate</div>
            </div>
            <div class="trust-item">
              <div class="trust-number">24/7</div>
              <div class="trust-label">Support Available</div>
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
  name: 'Holiday2025CTASection',
  methods: {
    downloadFormat(format: string) {
      console.log(`Downloading ${format} format...`)
      // Implement download logic
    },
    downloadAllFormats() {
      console.log('Downloading all formats...')
      // Implement bulk download logic
    }
  }
})
</script>

<style lang="postcss" scoped>
.holiday-cta-section {
  position: relative;
  overflow: hidden;
}

.holiday-cta-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1.5" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23dots)"/></svg>');
  pointer-events: none;
}

/* Download Options */
.download-grid {
  position: relative;
  z-index: 10;
}

.download-option {
  @apply bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 cursor-pointer transition-all duration-300 hover:bg-white/20 hover:scale-105 relative;
  position: relative;
}

.download-option:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.download-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-3xl text-white mx-auto mb-4;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

.pdf-icon {
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
}

.excel-icon {
  background: linear-gradient(135deg, #059669, #10b981) !important;
}

.ical-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.api-icon {
  background: linear-gradient(135deg, #374151, #1f2937) !important;
}

.option-title {
  @apply text-lg font-bold text-white mb-2;
}

.option-description {
  @apply text-sm text-purple-100;
}

.download-badge {
  @apply absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full;
}

.download-badge.premium {
  @apply bg-yellow-500 text-gray-900;
}

/* CTA Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 inline-flex items-center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-white {
  @apply bg-white text-purple-600;
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
}

.btn-white:hover {
  @apply bg-gray-50;
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.5);
}

.btn-outline-white {
  @apply bg-transparent text-white border-2 border-white;
}

.btn-outline-white:hover {
  @apply bg-white text-purple-600;
}

/* Features List */
.features-list {
  position: relative;
  z-index: 10;
}

.feature-item {
  @apply flex items-start gap-4;
}

.feature-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1)) !important;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.feature-content {
  @apply flex-1;
}

.feature-title {
  @apply text-lg font-bold text-white mb-2;
}

.feature-description {
  @apply text-purple-100 leading-relaxed;
}

/* Trust Indicators */
.trust-indicators {
  position: relative;
  z-index: 10;
}

.trust-item {
  @apply text-center;
}

.trust-number {
  @apply text-3xl font-bold text-white mb-2;
}

.trust-label {
  @apply text-purple-100 font-medium;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .holiday-cta-section {
    padding: 3rem 0;
  }

  .download-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .download-option {
    padding: 1rem;
  }

  .download-icon {
    width: 3rem;
    height: 3rem;
    font-size: 1.25rem;
  }

  .option-title {
    font-size: 1rem;
  }

  .cta-buttons {
    flex-direction: column;
    gap: 1rem;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }

  .feature-item {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }

  .feature-icon {
    margin: 0 auto;
  }
}

@media screen and (max-width: 480px) {
  .download-grid {
    grid-template-columns: 1fr;
  }

  .trust-indicators .grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>