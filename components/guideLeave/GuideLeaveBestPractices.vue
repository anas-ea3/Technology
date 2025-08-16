<template>
  <section class="guide-best-practices-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <font-awesome-icon :icon="['fas', 'star']" class="mr-2" />
            Best Practices for HR Teams
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold mb-6">
            Expert
            <span class="text-gradient-safe">Best Practices</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Proven strategies and industry best practices to optimize your leave
            management processes, enhance employee experience, and ensure
            operational excellence.
          </p>
        </div>

        <!-- Best Practices Grid -->
        <div class="grid lg:grid-cols-2 gap-12 mb-16">
          <!-- Policy Development -->
          <div class="bg-emerald-50 rounded-2xl p-8 border border-emerald-200">
            <div
              class="w-16 h-16 bg-emerald-500 rounded-xl flex items-center justify-center mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'clipboard-list']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-6">
              Policy Development
            </h3>
            <div class="space-y-4">
              <div class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="text-emerald-500 mr-3 mt-1"
                />
                <div>
                  <h4 class="font-semibold text-gray-800 mb-1">
                    Clear Communication
                  </h4>
                  <p class="text-sm text-gray-600">
                    Ensure all policies are written in simple, understandable
                    language
                  </p>
                </div>
              </div>
              <div class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="text-emerald-500 mr-3 mt-1"
                />
                <div>
                  <h4 class="font-semibold text-gray-800 mb-1">
                    Regular Updates
                  </h4>
                  <p class="text-sm text-gray-600">
                    Review and update policies annually to reflect legal changes
                  </p>
                </div>
              </div>
              <div class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="text-emerald-500 mr-3 mt-1"
                />
                <div>
                  <h4 class="font-semibold text-gray-800 mb-1">
                    Employee Input
                  </h4>
                  <p class="text-sm text-gray-600">
                    Gather feedback during policy development for better
                    adoption
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- System Implementation -->
          <div class="bg-blue-50 rounded-2xl p-8 border border-blue-200">
            <div
              class="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'cog']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-6">
              System Implementation
            </h3>
            <div class="space-y-4">
              <div class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="text-blue-500 mr-3 mt-1"
                />
                <div>
                  <h4 class="font-semibold text-gray-800 mb-1">
                    User-Friendly Interface
                  </h4>
                  <p class="text-sm text-gray-600">
                    Prioritize intuitive design for both employees and managers
                  </p>
                </div>
              </div>
              <div class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="text-blue-500 mr-3 mt-1"
                />
                <div>
                  <h4 class="font-semibold text-gray-800 mb-1">
                    Mobile Accessibility
                  </h4>
                  <p class="text-sm text-gray-600">
                    Ensure system works seamlessly on mobile devices
                  </p>
                </div>
              </div>
              <div class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="text-blue-500 mr-3 mt-1"
                />
                <div>
                  <h4 class="font-semibold text-gray-800 mb-1">
                    Integration Capabilities
                  </h4>
                  <p class="text-sm text-gray-600">
                    Connect with payroll, HRMS, and calendar systems
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Advanced Strategies -->
        <div class="bg-gray-50 rounded-2xl p-8 mb-16">
          <h3 class="text-2xl font-bold text-gray-800 mb-8 text-center">
            Advanced Leave Management Strategies
          </h3>
          <div class="grid md:grid-cols-3 gap-8">
            <div class="text-center">
              <div
                class="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4"
                style="background: linear-gradient(135deg, #9333ea 0%, #7c3aed 100%) !important;"
              >
                <font-awesome-icon
                  :icon="['fas', 'chart-line']"
                  class="text-white text-2xl"
                />
              </div>
              <h4 class="text-lg font-bold text-gray-800 mb-3">
                Predictive Analytics
              </h4>
              <p class="text-gray-600 text-sm">
                Use data analytics to predict leave patterns and optimize
                workforce planning
              </p>
            </div>

            <div class="text-center">
              <div
                class="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4"
                style="background: linear-gradient(135deg, #f97316 0%, #ea580c 100%) !important;"
              >
                <font-awesome-icon
                  :icon="['fas', 'users-cog']"
                  class="text-white text-2xl"
                />
              </div>
              <h4 class="text-lg font-bold text-gray-800 mb-3">
                Team Coverage Planning
              </h4>
              <p class="text-gray-600 text-sm">
                Implement intelligent coverage suggestions and cross-training
                programs
              </p>
            </div>

            <div class="text-center">
              <div
                class="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4"
                style="background: linear-gradient(135deg, #14b8a6 0%, #0d9488 100%) !important;"
              >
                <font-awesome-icon
                  :icon="['fas', 'bell']"
                  class="text-white text-2xl"
                />
              </div>
              <h4 class="text-lg font-bold text-gray-800 mb-3">
                Proactive Notifications
              </h4>
              <p class="text-gray-600 text-sm">
                Set up alerts for leave balance thresholds and upcoming
                expirations
              </p>
            </div>
          </div>
        </div>

        <!-- Success Tips -->
        <div
          class="rounded-2xl p-8 text-white text-center"
          style="background: linear-gradient(90deg, #059669 0%, #0d9488 100%) !important;"
        >
          <div
            class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <font-awesome-icon
              :icon="['fas', 'trophy']"
              class="text-white text-2xl"
            />
          </div>
          <h3 class="text-2xl font-bold mb-4">
            Achieve Leave Management Excellence
          </h3>
          <p class="text-emerald-100 mb-6 max-w-2xl mx-auto">
            Transform your leave management from administrative burden to
            strategic advantage with RadixHR's comprehensive solution and expert
            guidance.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact">
              <button
                class="bg-white text-emerald-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                Get Started Today
              </button>
            </NuxtLink>
            <NuxtLink to="/why-radixhr">
              <button
                class="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-emerald-600 transition-all duration-300"
              >
                <font-awesome-icon
                  :icon="['fas', 'info-circle']"
                  class="mr-2"
                />
                Why Choose RadixHR
              </button>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuideLeaveBestPractices',
})
</script>

<style lang="postcss" scoped>
.text-gradient-safe {
  background: linear-gradient(135deg, #10b981, #0d9488);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #10b981;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #10b981 !important;
    background: none !important;
  }
}

@media screen and (max-width: 768px) {
  .grid {
    gap: 1.5rem;
  }

  .text-4xl {
    font-size: 2.5rem;
  }

  .text-xl {
    font-size: 1.125rem;
  }
}
</style>
