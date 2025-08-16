<template>
  <section class="guide-leave-workflows-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <font-awesome-icon :icon="['fas', 'route']" class="mr-2" />
            Leave Request Workflows
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold mb-6">
            Streamlined
            <span class="text-gradient-safe">Workflow Processes</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Design efficient leave request and approval workflows that minimize
            administrative overhead while ensuring proper authorization and
            documentation.
          </p>
        </div>

        <!-- Workflow Steps Visualization -->
        <div class="mb-16">
          <h3 class="text-2xl font-bold text-gray-800 mb-8 text-center">
            Standard Leave Request Process
          </h3>
          <div class="relative">
            <!-- Workflow Timeline -->
            <div
              class="flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0 lg:space-x-4"
            >
              <!-- Step 1 -->
              <div class="flex-1 text-center">
                <div
                  class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important;"
                >
                  <span class="text-white text-xl font-bold">1</span>
                </div>
                <div class="bg-blue-50 p-6 rounded-xl border border-blue-200">
                  <h4 class="text-lg font-bold text-gray-800 mb-2">
                    Request Submission
                  </h4>
                  <p class="text-sm text-gray-600 mb-3">
                    Employee submits leave request through system
                  </p>
                  <ul class="text-xs text-gray-500 space-y-1">
                    <li>• Select leave type</li>
                    <li>• Choose dates</li>
                    <li>• Add reason/comments</li>
                    <li>• Attach documents if required</li>
                  </ul>
                </div>
              </div>

              <!-- Arrow -->
              <div class="hidden lg:block">
                <font-awesome-icon
                  :icon="['fas', 'arrow-right']"
                  class="text-gray-400 text-2xl"
                />
              </div>

              <!-- Step 2 -->
              <div class="flex-1 text-center">
                <div
                  class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
                >
                  <span class="text-white text-xl font-bold">2</span>
                </div>
                <div class="bg-green-50 p-6 rounded-xl border border-green-200">
                  <h4 class="text-lg font-bold text-gray-800 mb-2">
                    Manager Review
                  </h4>
                  <p class="text-sm text-gray-600 mb-3">
                    Direct supervisor reviews and evaluates request
                  </p>
                  <ul class="text-xs text-gray-500 space-y-1">
                    <li>• Check team coverage</li>
                    <li>• Verify leave balance</li>
                    <li>• Review business impact</li>
                    <li>• Make approval decision</li>
                  </ul>
                </div>
              </div>

              <!-- Arrow -->
              <div class="hidden lg:block">
                <font-awesome-icon
                  :icon="['fas', 'arrow-right']"
                  class="text-gray-400 text-2xl"
                />
              </div>

              <!-- Step 3 -->
              <div class="flex-1 text-center">
                <div
                  class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;"
                >
                  <span class="text-white text-xl font-bold">3</span>
                </div>
                <div
                  class="bg-purple-50 p-6 rounded-xl border border-purple-200"
                >
                  <h4 class="text-lg font-bold text-gray-800 mb-2">
                    HR Validation
                  </h4>
                  <p class="text-sm text-gray-600 mb-3">
                    HR team validates policy compliance
                  </p>
                  <ul class="text-xs text-gray-500 space-y-1">
                    <li>• Policy compliance check</li>
                    <li>• Balance verification</li>
                    <li>• Documentation review</li>
                    <li>• Final approval</li>
                  </ul>
                </div>
              </div>

              <!-- Arrow -->
              <div class="hidden lg:block">
                <font-awesome-icon
                  :icon="['fas', 'arrow-right']"
                  class="text-gray-400 text-2xl"
                />
              </div>

              <!-- Step 4 -->
              <div class="flex-1 text-center">
                <div
                  class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style="background: linear-gradient(135deg, #f97316 0%, #ea580c 100%) !important;"
                >
                  <span class="text-white text-xl font-bold">4</span>
                </div>
                <div
                  class="bg-orange-50 p-6 rounded-xl border border-orange-200"
                >
                  <h4 class="text-lg font-bold text-gray-800 mb-2">
                    Notification & Update
                  </h4>
                  <p class="text-sm text-gray-600 mb-3">
                    System updates records and notifies stakeholders
                  </p>
                  <ul class="text-xs text-gray-500 space-y-1">
                    <li>• Update leave balance</li>
                    <li>• Notify employee</li>
                    <li>• Update calendar</li>
                    <li>• Generate reports</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Workflow Types -->
        <div class="grid lg:grid-cols-2 gap-12 mb-16">
          <!-- Standard Workflow -->
          <div>
            <h3 class="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <font-awesome-icon
                :icon="['fas', 'sitemap']"
                class="text-blue-500 mr-3"
              />
              Standard Approval Workflow
            </h3>
            <div class="bg-gray-50 p-6 rounded-xl">
              <div class="space-y-4">
                <div class="flex items-center">
                  <div
                    class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'user']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800">
                      Employee Request
                    </h4>
                    <p class="text-sm text-gray-600">
                      Self-service leave application
                    </p>
                  </div>
                </div>
                <div class="ml-5 border-l-2 border-blue-300 pl-3 py-2">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-down']"
                    class="text-blue-400"
                  />
                </div>
                <div class="flex items-center">
                  <div
                    class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'user-tie']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800">
                      Manager Approval
                    </h4>
                    <p class="text-sm text-gray-600">
                      Direct supervisor review
                    </p>
                  </div>
                </div>
                <div class="ml-5 border-l-2 border-green-300 pl-3 py-2">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-down']"
                    class="text-green-400"
                  />
                </div>
                <div class="flex items-center">
                  <div
                    class="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-3"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'shield-check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800">HR Validation</h4>
                    <p class="text-sm text-gray-600">Policy compliance check</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Emergency Workflow -->
          <div>
            <h3 class="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <font-awesome-icon
                :icon="['fas', 'bolt']"
                class="text-red-500 mr-3"
              />
              Emergency Approval Workflow
            </h3>
            <div class="bg-gray-50 p-6 rounded-xl">
              <div class="space-y-4">
                <div class="flex items-center">
                  <div
                    class="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-3"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'exclamation']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800">
                      Emergency Request
                    </h4>
                    <p class="text-sm text-gray-600">
                      Urgent leave application
                    </p>
                  </div>
                </div>
                <div class="ml-5 border-l-2 border-red-300 pl-3 py-2">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-down']"
                    class="text-red-400"
                  />
                </div>
                <div class="flex items-center">
                  <div
                    class="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'phone']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800">
                      Immediate Notification
                    </h4>
                    <p class="text-sm text-gray-600">
                      SMS/Email to manager & HR
                    </p>
                  </div>
                </div>
                <div class="ml-5 border-l-2 border-orange-300 pl-3 py-2">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-down']"
                    class="text-orange-400"
                  />
                </div>
                <div class="flex items-center">
                  <div
                    class="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-3"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'clock-rotate-left']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800">
                      Post-Approval Documentation
                    </h4>
                    <p class="text-sm text-gray-600">
                      Submit required documents later
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Best Practices -->
        <div
          class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 mb-16"
        >
          <h3 class="text-2xl font-bold text-gray-800 mb-8 text-center">
            Workflow Optimization Best Practices
          </h3>
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="text-center">
              <div
                class="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4"
                style="background: linear-gradient(135deg, #14b8a6 0%, #0d9488 100%) !important;"
              >
                <font-awesome-icon
                  :icon="['fas', 'rocket']"
                  class="text-white text-2xl"
                />
              </div>
              <h4 class="text-lg font-bold text-gray-800 mb-3">Automation</h4>
              <p class="text-gray-600 text-sm">
                Automate routine approvals and notifications to reduce manual
                intervention
              </p>
            </div>

            <div class="text-center">
              <div
                class="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4"
                style="background: linear-gradient(135deg, #ec4899 0%, #db2777 100%) !important;"
              >
                <font-awesome-icon
                  :icon="['fas', 'mobile-alt']"
                  class="text-white text-2xl"
                />
              </div>
              <h4 class="text-lg font-bold text-gray-800 mb-3">
                Mobile Access
              </h4>
              <p class="text-gray-600 text-sm">
                Enable mobile approvals for faster decision-making on-the-go
              </p>
            </div>

            <div class="text-center">
              <div
                class="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4"
                style="background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%) !important;"
              >
                <font-awesome-icon
                  :icon="['fas', 'bell']"
                  class="text-white text-2xl"
                />
              </div>
              <h4 class="text-lg font-bold text-gray-800 mb-3">
                Smart Notifications
              </h4>
              <p class="text-gray-600 text-sm">
                Send timely reminders and escalations to prevent approval delays
              </p>
            </div>
          </div>
        </div>

        <!-- Integration Benefits -->
        <div
          class="rounded-2xl p-8 text-white text-center"
          style="background: linear-gradient(90deg, #4f46e5 0%, #9333ea 100%) !important;"
        >
          <div
            class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <font-awesome-icon
              :icon="['fas', 'cogs']"
              class="text-white text-2xl"
            />
          </div>
          <h3 class="text-2xl font-bold mb-4">Seamless Workflow Integration</h3>
          <p class="text-indigo-100 mb-6 max-w-2xl mx-auto">
            RadixHR's workflow engine integrates seamlessly with your existing
            systems, providing customizable approval chains, automated
            notifications, and comprehensive audit trails.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact">
              <button
                class="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                <font-awesome-icon :icon="['fas', 'play']" class="mr-2" />
                See Workflows Demo
              </button>
            </NuxtLink>
            <NuxtLink to="/product/workflows">
              <button
                class="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-indigo-600 transition-all duration-300"
              >
                <font-awesome-icon
                  :icon="['fas', 'info-circle']"
                  class="mr-2"
                />
                Explore Features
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
  name: 'GuideLeaveWorkflows',
})
</script>

<style lang="postcss" scoped>
.text-gradient-safe {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #4f46e5;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #4f46e5 !important;
    background: none !important;
  }
}

@media screen and (max-width: 1024px) {
  .lg\\:flex-row {
    flex-direction: column !important;
  }

  .lg\\:space-x-4 {
    margin-left: 0 !important;
    margin-right: 0 !important;
  }

  .lg\\:space-y-0 {
    margin-top: 0 !important;
    margin-bottom: 0 !important;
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
