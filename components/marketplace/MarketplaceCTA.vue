<template>
  <section
    class="marketplace-cta py-20 relative overflow-hidden"
    style="background: linear-gradient(135deg, #111827 0%, #1e3a8a 50%, #111827 100%) !important;"
  >
    <div class="max-w-7xl mx-auto px-4">
      <!-- Main Content -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <!-- Left Column: CTA Content -->
        <div class="space-y-8">
          <!-- Badge -->
          <div
            class="inline-flex items-center gap-2 px-4 py-2 bg-green-100 border border-green-300 rounded-full text-green-600"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              />
            </svg>
            <span class="font-semibold text-sm">{{ dynamicBadgeText }}</span>
          </div>

          <!-- Title -->
          <div>
            <h2 class="text-4xl lg:text-6xl font-bold text-white leading-tight">
              {{ dynamicTitle }}
            </h2>
            <span
              class="block mt-2 text-4xl lg:text-6xl font-bold text-gradient-safe bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent"
            >
              {{ titleAccent }}
            </span>
          </div>

          <!-- Description -->
          <p class="text-xl text-gray-300">
            {{ dynamicDescription }}
          </p>

          <!-- Value Props -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              v-for="prop in valuePropositions"
              :key="prop.title"
              class="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-lg"
            >
              <div
                class="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-400 rounded-lg flex items-center justify-center text-white"
              >
                {{ prop.icon }}
              </div>
              <div>
                <h3 class="font-bold text-white text-sm">{{ prop.title }}</h3>
                <p class="text-gray-400 text-xs">{{ prop.description }}</p>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="space-y-6">
            <!-- Primary Button -->
            <button
              @click="startFreeTrial"
              class="w-full lg:w-auto px-8 py-4 bg-gradient-to-r from-green-400 to-blue-400 text-white font-bold rounded-lg hover:shadow-lg transition-all duration-300"
            >
              {{ primaryButtonText }}
            </button>

            <!-- Trust Indicators -->
            <div class="space-y-2">
              <div class="flex items-center gap-2 text-gray-300 text-sm">
                <svg
                  class="w-4 h-4 text-green-400"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
                <span>No credit card required</span>
              </div>
              <div class="flex items-center gap-2 text-gray-300 text-sm">
                <svg
                  class="w-4 h-4 text-green-400"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"
                  />
                </svg>
                <span>{{ freeTrialDays }}-day free trial</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Visual Elements -->
        <div class="space-y-8">
          <!-- Demo Preview -->
          <div class="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div class="text-center space-y-4">
              <h3 class="text-xl font-bold text-white">
                Marketplace Dashboard
              </h3>
              <div class="grid grid-cols-2 gap-4">
                <div class="bg-white/10 rounded-lg p-4">
                  <div class="text-2xl font-bold text-white">150+</div>
                  <div class="text-sm text-gray-400">Integrations</div>
                </div>
                <div class="bg-white/10 rounded-lg p-4">
                  <div class="text-2xl font-bold text-white">2.5K</div>
                  <div class="text-sm text-gray-400">Active Users</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-2 gap-4">
            <div v-for="stat in ctaStats" :key="stat.label" class="text-center">
              <div class="text-3xl font-bold text-white">{{ stat.value }}</div>
              <div class="text-sm text-gray-400">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface ValueProposition {
  id: number
  title: string
  description: string
  icon: string
}

interface CTAStat {
  id: number
  label: string
  value: string
}

export default Vue.extend({
  name: 'MarketplaceCTA',
  data() {
    const currentHour = new Date().getHours()
    const isBusinessHours = currentHour >= 9 && currentHour <= 17
    const isWeekend = [0, 6].includes(new Date().getDay())

    return {
      // Dynamic content based on time
      dynamicBadgeText:
        isBusinessHours && !isWeekend ? 'Start Now' : 'Join Today',
      dynamicTitle:
        isBusinessHours && !isWeekend
          ? 'Ready to Transform Your HR?'
          : 'Transform Your Workplace',
      titleAccent: 'Start Your Journey Today',
      dynamicDescription: `${
        isBusinessHours && !isWeekend
          ? 'Get started'
          : 'Begin your transformation'
      } with our comprehensive marketplace of HR solutions. Join thousands of companies already seeing results.`,
      primaryButtonText:
        isBusinessHours && !isWeekend ? 'Start Free Trial' : 'Get Started Free',
      freeTrialDays: 14,

      // Value propositions with emoji icons
      valuePropositions: [
        {
          id: 1,
          title: 'Quick Setup',
          description: '5-minute implementation',
          icon: '⚡',
        },
        {
          id: 2,
          title: 'Instant ROI',
          description: 'See results in week 1',
          icon: '📈',
        },
        {
          id: 3,
          title: 'Expert Support',
          description: '24/7 dedicated assistance',
          icon: '🛠️',
        },
      ] as ValueProposition[],

      // CTA statistics
      ctaStats: [
        { id: 1, label: 'Companies Trust Us', value: '2,500+' },
        { id: 2, label: 'Average Setup Time', value: '5 min' },
        { id: 3, label: 'Customer Satisfaction', value: '98%' },
        { id: 4, label: 'Integrations Available', value: '500+' },
      ] as CTAStat[],
    }
  },

  methods: {
    // CTA Actions
    startFreeTrial() {
      console.log('Starting free trial')
      this.$emit('start-trial')
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text gradient fallback styles for marketplace CTA colors */
.text-gradient-safe {
  background: linear-gradient(135deg, #4ade80, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #10b981; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #10b981 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #10b981 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #10b981 !important;
  background: linear-gradient(135deg, #4ade80, #3b82f6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.marketplace-cta {
  min-height: 80vh;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .marketplace-cta h2 {
    @apply text-3xl;
  }

  .value-props {
    @apply grid-cols-1;
  }
}
</style>
