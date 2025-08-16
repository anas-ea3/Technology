<template>
  <section class="guide-technology-section py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center bg-cyan-100 text-cyan-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <font-awesome-icon :icon="['fas', 'microchip']" class="mr-2" />
            Technology Solutions
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold mb-6">
            Modern
            <span class="text-gradient-safe">Technology Solutions</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Leverage cutting-edge technology to automate leave management
            processes, improve accuracy, and enhance the employee experience.
          </p>
        </div>

        <!-- Technology Features -->
        <div class="grid lg:grid-cols-3 gap-8 mb-16">
          <!-- AI & Automation -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #9333ea 0%, #7c3aed 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'robot']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              AI & Automation
            </h3>
            <ul class="space-y-3 text-sm text-gray-600 mb-6">
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Intelligent leave pattern analysis
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Automated approval workflows
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Smart conflict detection
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Predictive workforce planning
              </li>
            </ul>
          </div>

          <!-- Mobile Solutions -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'mobile-alt']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Mobile Solutions
            </h3>
            <ul class="space-y-3 text-sm text-gray-600 mb-6">
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-blue-500 mr-2 mt-1"
                />
                Native mobile applications
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-blue-500 mr-2 mt-1"
                />
                Push notifications for approvals
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-blue-500 mr-2 mt-1"
                />
                Offline capability support
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-blue-500 mr-2 mt-1"
                />
                Biometric integration options
              </li>
            </ul>
          </div>

          <!-- Integration Capabilities -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'plug']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              System Integration
            </h3>
            <ul class="space-y-3 text-sm text-gray-600 mb-6">
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-green-500 mr-2 mt-1"
                />
                Payroll system synchronization
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-green-500 mr-2 mt-1"
                />
                Calendar application integration
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-green-500 mr-2 mt-1"
                />
                HRMS data synchronization
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-green-500 mr-2 mt-1"
                />
                Third-party API connectivity
              </li>
            </ul>
          </div>
        </div>

        <!-- RadixHR Technology Stack -->
        <div
          class="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-16"
        >
          <h3 class="text-2xl font-bold text-gray-800 mb-8 text-center">
            RadixHR Advanced Technology Stack
          </h3>
          <div class="grid md:grid-cols-2 gap-12">
            <div>
              <h4 class="text-xl font-bold text-gray-800 mb-6">
                Core Features
              </h4>
              <div class="space-y-4">
                <div class="flex items-start">
                  <div
                    class="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center mr-3 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'cloud']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h5 class="font-semibold text-gray-800">
                      Cloud-Native Architecture
                    </h5>
                    <p class="text-sm text-gray-600">
                      Scalable, secure, and always accessible from anywhere
                    </p>
                  </div>
                </div>
                <div class="flex items-start">
                  <div
                    class="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-3 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'shield-alt']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h5 class="font-semibold text-gray-800">
                      Enterprise Security
                    </h5>
                    <p class="text-sm text-gray-600">
                      Bank-level encryption and data protection protocols
                    </p>
                  </div>
                </div>
                <div class="flex items-start">
                  <div
                    class="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'sync']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h5 class="font-semibold text-gray-800">
                      Real-Time Synchronization
                    </h5>
                    <p class="text-sm text-gray-600">
                      Instant updates across all connected systems
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 class="text-xl font-bold text-gray-800 mb-6">
                Advanced Capabilities
              </h4>
              <div class="space-y-4">
                <div class="flex items-start">
                  <div
                    class="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-3 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'brain']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h5 class="font-semibold text-gray-800">
                      Machine Learning Analytics
                    </h5>
                    <p class="text-sm text-gray-600">
                      Predictive insights and pattern recognition
                    </p>
                  </div>
                </div>
                <div class="flex items-start">
                  <div
                    class="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-3 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'chart-bar']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h5 class="font-semibold text-gray-800">
                      Advanced Reporting Engine
                    </h5>
                    <p class="text-sm text-gray-600">
                      Customizable dashboards and automated reports
                    </p>
                  </div>
                </div>
                <div class="flex items-start">
                  <div
                    class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'code']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h5 class="font-semibold text-gray-800">
                      API-First Design
                    </h5>
                    <p class="text-sm text-gray-600">
                      Seamless integration with existing systems
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Technology Benefits -->
        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <div class="text-center">
            <div
              class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style="background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'tachometer-alt']"
                class="text-white text-2xl"
              />
            </div>
            <h4 class="text-lg font-bold text-gray-800 mb-3">
              Efficiency Gains
            </h4>
            <p class="text-gray-600 text-sm">
              Up to 85% reduction in administrative time through intelligent
              automation
            </p>
          </div>

          <div class="text-center">
            <div
              class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'bullseye']"
                class="text-white text-2xl"
              />
            </div>
            <h4 class="text-lg font-bold text-gray-800 mb-3">
              Accuracy Improvement
            </h4>
            <p class="text-gray-600 text-sm">
              99.9% accuracy in leave calculations and compliance tracking
            </p>
          </div>

          <div class="text-center">
            <div
              class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'smile']"
                class="text-white text-2xl"
              />
            </div>
            <h4 class="text-lg font-bold text-gray-800 mb-3">
              User Satisfaction
            </h4>
            <p class="text-gray-600 text-sm">
              92% employee satisfaction rate with self-service capabilities
            </p>
          </div>
        </div>

        <!-- Technology CTA -->
        <div
          class="rounded-2xl p-8 text-white text-center"
          style="background: linear-gradient(90deg, #0891b2 0%, #2563eb 100%) !important;"
        >
          <div
            class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <font-awesome-icon
              :icon="['fas', 'rocket']"
              class="text-white text-2xl"
            />
          </div>
          <h3 class="text-2xl font-bold mb-4">
            Experience Next-Generation Leave Management
          </h3>
          <p class="text-cyan-100 mb-6 max-w-2xl mx-auto">
            Discover how RadixHR's advanced technology platform can transform
            your leave management from manual processes to intelligent
            automation.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact">
              <button
                class="bg-white text-cyan-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                <font-awesome-icon :icon="['fas', 'play']" class="mr-2" />
                Watch Demo
              </button>
            </NuxtLink>
            <NuxtLink to="/hr-software">
              <button
                class="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-cyan-600 transition-all duration-300"
              >
                <font-awesome-icon
                  :icon="['fas', 'info-circle']"
                  class="mr-2"
                />
                Explore Platform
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
  name: 'GuideLeaveTechnology',
})
</script>

<style lang="postcss" scoped>
.text-gradient-safe {
  background: linear-gradient(135deg, #0891b2, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #0891b2;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #0891b2 !important;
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
