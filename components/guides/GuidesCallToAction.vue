<template>
  <div class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Main CTA Section -->
      <div class="cta-main-container rounded-2xl p-12 text-center relative overflow-hidden mb-16"
           style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;">
        <!-- Background Pattern -->
        <div class="absolute inset-0 opacity-10">
          <svg class="w-full h-full" viewBox="0 0 100 100" fill="none">
            <defs>
              <pattern
                id="grid"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="m 10,0 0,10 -10,0"
                  stroke="white"
                  stroke-width="0.5"
                  fill="none"
                />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        <div class="relative z-10">
          <div class="cta-badge mb-6">
            <span class="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Ready to Transform Your HR?
            </span>
          </div>
          
          <h2 class="cta-title text-4xl lg:text-5xl font-bold text-white mb-6">
            Put These Guides Into Action
          </h2>
          
          <p class="cta-description text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Stop reading, start implementing. RadixHR provides all the tools you need to put 
            these best practices into action immediately.
          </p>

          <div class="cta-stats flex flex-wrap justify-center gap-8 mb-10">
            <div class="stat-item text-center">
              <div class="stat-number text-3xl font-bold text-white">15,000+</div>
              <div class="stat-label text-white/80">Companies Trust Us</div>
            </div>
            <div class="stat-item text-center">
              <div class="stat-number text-3xl font-bold text-white">98%</div>
              <div class="stat-label text-white/80">Implementation Success</div>
            </div>
            <div class="stat-item text-center">
              <div class="stat-number text-3xl font-bold text-white">24/7</div>
              <div class="stat-label text-white/80">Expert Support</div>
            </div>
          </div>

          <div class="cta-buttons flex flex-col sm:flex-row gap-4 justify-center items-center">
            <NuxtLink to="/contact" class="cta-primary-btn group">
              <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-2" />
              Start Free Trial
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2 group-hover:translate-x-1 transition-transform" />
            </NuxtLink>
            
            <NuxtLink to="/why-radixhr" class="cta-secondary-btn group">
              <font-awesome-icon :icon="['fas', 'calendar']" class="mr-2" />
              Schedule Demo
            </NuxtLink>
          </div>

          <p class="cta-note text-white/70 text-sm mt-6">
            No credit card required • Setup in under 10 minutes • Cancel anytime
          </p>
        </div>
      </div>

      <!-- Feature Highlights -->
      <div class="feature-highlights-grid grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Feature 1 -->
        <div class="feature-highlight-card group bg-white rounded-xl p-8 text-center border border-gray-200 hover:shadow-xl transition-all duration-300">
          <div class="feature-icon-wrapper mb-6">
            <div class="feature-icon-large"
                 style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;">
              <font-awesome-icon :icon="['fas', 'bolt']" class="text-white text-2xl" />
            </div>
          </div>
          <h3 class="feature-title text-xl font-bold text-gray-900 mb-4">Quick Implementation</h3>
          <p class="feature-description text-gray-600 mb-6">
            Pre-built templates and workflows mean you can implement best practices in minutes, not months.
          </p>
          <ul class="feature-list text-left space-y-2">
            <li class="flex items-center">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              <span class="text-sm text-gray-600">Ready-to-use templates</span>
            </li>
            <li class="flex items-center">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              <span class="text-sm text-gray-600">Automated workflows</span>
            </li>
            <li class="flex items-center">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              <span class="text-sm text-gray-600">Zero configuration needed</span>
            </li>
          </ul>
        </div>

        <!-- Feature 2 -->
        <div class="feature-highlight-card group bg-white rounded-xl p-8 text-center border border-gray-200 hover:shadow-xl transition-all duration-300">
          <div class="feature-icon-wrapper mb-6">
            <div class="feature-icon-large"
                 style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;">
              <font-awesome-icon :icon="['fas', 'graduation-cap']" class="text-white text-2xl" />
            </div>
          </div>
          <h3 class="feature-title text-xl font-bold text-gray-900 mb-4">Expert Guidance</h3>
          <p class="feature-description text-gray-600 mb-6">
            Our HR experts are available 24/7 to help you implement strategies and answer questions.
          </p>
          <ul class="feature-list text-left space-y-2">
            <li class="flex items-center">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              <span class="text-sm text-gray-600">Live chat support</span>
            </li>
            <li class="flex items-center">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              <span class="text-sm text-gray-600">Video training sessions</span>
            </li>
            <li class="flex items-center">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              <span class="text-sm text-gray-600">Best practice consulting</span>
            </li>
          </ul>
        </div>

        <!-- Feature 3 -->
        <div class="feature-highlight-card group bg-white rounded-xl p-8 text-center border border-gray-200 hover:shadow-xl transition-all duration-300">
          <div class="feature-icon-wrapper mb-6">
            <div class="feature-icon-large"
                 style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;">
              <font-awesome-icon :icon="['fas', 'chart-line']" class="text-white text-2xl" />
            </div>
          </div>
          <h3 class="feature-title text-xl font-bold text-gray-900 mb-4">Measurable Results</h3>
          <p class="feature-description text-gray-600 mb-6">
            Track your progress with built-in analytics and reporting to see the impact of your improvements.
          </p>
          <ul class="feature-list text-left space-y-2">
            <li class="flex items-center">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              <span class="text-sm text-gray-600">Real-time dashboards</span>
            </li>
            <li class="flex items-center">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              <span class="text-sm text-gray-600">Performance metrics</span>
            </li>
            <li class="flex items-center">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              <span class="text-sm text-gray-600">ROI tracking</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Success Stories Section -->
      <div class="success-stories-section mt-16">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-900 mb-4">Success Stories</h3>
          <p class="text-lg text-gray-600">See how companies like yours transformed their HR operations</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Success Story 1 -->
          <div class="success-story-card bg-white rounded-xl p-8 border border-gray-200">
            <div class="story-quote mb-6">
              <font-awesome-icon :icon="['fas', 'quote-left']" class="text-blue-500 text-3xl mb-4" />
              <p class="text-lg text-gray-700 italic leading-relaxed">
                "RadixHR's guides helped us reduce our onboarding time from 2 weeks to 3 days. 
                The templates and workflows are exactly what we needed to implement best practices quickly."
              </p>
            </div>
            <div class="story-author flex items-center">
              <div class="author-avatar w-12 h-12 rounded-full flex items-center justify-center mr-4"
                   style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;">
                <span class="text-white font-bold">SK</span>
              </div>
              <div>
                <div class="author-name font-bold text-gray-900">Sarah Khan</div>
                <div class="author-title text-gray-600 text-sm">HR Director, TechCorp Solutions</div>
              </div>
            </div>
            <div class="story-metrics mt-6 flex space-x-6">
              <div class="metric">
                <div class="metric-number text-2xl font-bold text-green-600">85%</div>
                <div class="metric-label text-sm text-gray-600">Time Saved</div>
              </div>
              <div class="metric">
                <div class="metric-number text-2xl font-bold text-blue-600">3 Days</div>
                <div class="metric-label text-sm text-gray-600">Onboarding</div>
              </div>
            </div>
          </div>

          <!-- Success Story 2 -->
          <div class="success-story-card bg-white rounded-xl p-8 border border-gray-200">
            <div class="story-quote mb-6">
              <font-awesome-icon :icon="['fas', 'quote-left']" class="text-green-500 text-3xl mb-4" />
              <p class="text-lg text-gray-700 italic leading-relaxed">
                "The compliance guides saved us from potential penalties. Everything is so well organized 
                and easy to follow. Our audit preparation is now stress-free."
              </p>
            </div>
            <div class="story-author flex items-center">
              <div class="author-avatar w-12 h-12 rounded-full flex items-center justify-center mr-4"
                   style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;">
                <span class="text-white font-bold">MR</span>
              </div>
              <div>
                <div class="author-name font-bold text-gray-900">Michael Rodriguez</div>
                <div class="author-title text-gray-600 text-sm">Chief People Officer, FinanceFlow</div>
              </div>
            </div>
            <div class="story-metrics mt-6 flex space-x-6">
              <div class="metric">
                <div class="metric-number text-2xl font-bold text-green-600">100%</div>
                <div class="metric-label text-sm text-gray-600">Compliance</div>
              </div>
              <div class="metric">
                <div class="metric-number text-2xl font-bold text-purple-600">Zero</div>
                <div class="metric-label text-sm text-gray-600">Penalties</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Final CTA -->
      <div class="final-cta-section mt-16 text-center">
        <div class="final-cta-container bg-white rounded-xl p-8 border border-gray-200">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h3>
          <p class="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of HR professionals who've transformed their operations with RadixHR. 
            Your free trial is just one click away.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact" class="final-cta-btn px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                      style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important; color: white;">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Start Your Free Trial Today
            </NuxtLink>
            <a href="tel:+971528621714" class="final-phone-btn px-8 py-4 rounded-lg font-semibold border-2 border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-all duration-300">
              <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
              Call +971 52 86 21714
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuidesCallToAction',
})
</script>

<style lang="postcss" scoped>
/* Main CTA Container */
.cta-main-container {
  @apply transition-all duration-300;
}

.cta-badge {
  @apply transition-all duration-300;
}

.cta-title {
  @apply transition-all duration-300;
}

.cta-stats {
  @apply transition-all duration-300;
}

/* CTA Buttons */
.cta-primary-btn {
  @apply px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
}

.cta-primary-btn:hover {
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.5);
}

.cta-secondary-btn {
  @apply px-8 py-4 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-lg font-semibold transition-all duration-300 hover:bg-white/30;
}

/* Feature Highlight Cards */
.feature-highlight-card {
  @apply transition-all duration-300;
}

.feature-highlight-card:hover {
  transform: translateY(-8px);
}

.feature-icon-wrapper {
  @apply text-center;
}

.feature-icon-large {
  @apply w-16 h-16 rounded-xl flex items-center justify-center mx-auto;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.feature-title {
  @apply transition-all duration-300;
}

.feature-highlight-card:hover .feature-title {
  transform: scale(1.05);
}

/* Success Story Cards */
.success-story-card {
  @apply transition-all duration-300;
}

.success-story-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
}

.author-avatar {
  @apply transition-all duration-300;
}

.success-story-card:hover .author-avatar {
  transform: scale(1.1);
}

/* Final CTA */
.final-cta-container {
  @apply transition-all duration-300;
}

.final-cta-btn:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.final-phone-btn:hover {
  transform: translateY(-2px);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .cta-stats {
    @apply flex-col gap-4;
  }

  .cta-buttons {
    @apply w-full;
  }

  .cta-primary-btn,
  .cta-secondary-btn {
    @apply w-full justify-center;
  }

  .feature-highlight-card {
    @apply text-center;
  }

  .story-metrics {
    @apply justify-center;
  }

  .final-cta-btn,
  .final-phone-btn {
    @apply w-full justify-center;
  }
}
</style>