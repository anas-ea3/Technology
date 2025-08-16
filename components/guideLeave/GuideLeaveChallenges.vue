<template>
  <section class="guide-challenges-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <font-awesome-icon :icon="['fas', 'puzzle-piece']" class="mr-2" />
            Common Challenges & Solutions
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold mb-6">
            Overcoming
            <span class="text-gradient-safe">Key Challenges</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Identify common leave management challenges faced by organizations
            and discover proven solutions to overcome them effectively.
          </p>
        </div>

        <!-- Challenges & Solutions -->
        <div class="space-y-12 mb-16">
          <!-- Challenge 1: Manual Processes -->
          <div
            class="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8 border border-red-200"
          >
            <div class="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div class="flex items-center mb-4">
                  <div
                    class="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mr-4"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'exclamation-triangle']"
                      class="text-white"
                    />
                  </div>
                  <h3 class="text-2xl font-bold text-red-800">
                    Manual Process Inefficiencies
                  </h3>
                </div>
                <p class="text-red-700 mb-4">
                  Many organizations still rely on paper forms, Excel
                  spreadsheets, and email chains for leave management, leading
                  to errors, delays, and administrative overhead.
                </p>
                <ul class="space-y-2 text-sm text-red-600">
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Time-consuming approval processes
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Calculation errors and disputes
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Lost documentation and requests
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Inconsistent policy application
                  </li>
                </ul>
              </div>
              <div>
                <div class="flex items-center mb-4">
                  <div
                    class="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'lightbulb']"
                      class="text-white"
                    />
                  </div>
                  <h3 class="text-2xl font-bold text-green-800">
                    Digital Transformation Solution
                  </h3>
                </div>
                <p class="text-green-700 mb-4">
                  Implement a comprehensive digital leave management system with
                  self-service capabilities, automated workflows, and real-time
                  tracking.
                </p>
                <ul class="space-y-2 text-sm text-green-600">
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />Automated approval workflows
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />Accurate calculation engines
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />Centralized digital records
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />Consistent policy enforcement
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Challenge 2: Compliance Issues -->
          <div
            class="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8 border border-purple-200"
          >
            <div class="grid lg:grid-cols-2 gap-12 items-center">
              <div class="order-2 lg:order-1">
                <div class="flex items-center mb-4">
                  <div
                    class="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center mr-4"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'lightbulb']"
                      class="text-white"
                    />
                  </div>
                  <h3 class="text-2xl font-bold text-indigo-800">
                    Compliance Management Solution
                  </h3>
                </div>
                <p class="text-indigo-700 mb-4">
                  Deploy systems with built-in compliance engines that
                  automatically enforce UAE labor law requirements and generate
                  audit-ready reports.
                </p>
                <ul class="space-y-2 text-sm text-indigo-600">
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />Built-in legal compliance rules
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />Automatic policy updates
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />Audit trail maintenance
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />Regular compliance reporting
                  </li>
                </ul>
              </div>
              <div class="order-1 lg:order-2">
                <div class="flex items-center mb-4">
                  <div
                    class="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mr-4"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'exclamation-triangle']"
                      class="text-white"
                    />
                  </div>
                  <h3 class="text-2xl font-bold text-purple-800">
                    Regulatory Compliance Risks
                  </h3>
                </div>
                <p class="text-purple-700 mb-4">
                  Keeping up with changing UAE labor laws and ensuring
                  consistent compliance across all leave policies and
                  calculations poses significant challenges.
                </p>
                <ul class="space-y-2 text-sm text-purple-600">
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Complex legal requirements
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Frequent law changes
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Penalty risks for violations
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Manual compliance tracking
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Challenge 3: Employee Experience -->
          <div
            class="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-200"
          >
            <div class="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div class="flex items-center mb-4">
                  <div
                    class="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center mr-4"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'exclamation-triangle']"
                      class="text-white"
                    />
                  </div>
                  <h3 class="text-2xl font-bold text-teal-800">
                    Poor Employee Experience
                  </h3>
                </div>
                <p class="text-teal-700 mb-4">
                  Complex procedures, lack of visibility into leave balances,
                  and slow approval processes create frustration and reduce
                  employee satisfaction.
                </p>
                <ul class="space-y-2 text-sm text-teal-600">
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Complicated request procedures
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Limited balance visibility
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Slow approval times
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'times']"
                      class="mr-2"
                    />Lack of mobile access
                  </li>
                </ul>
              </div>
              <div>
                <div class="flex items-center mb-4">
                  <div
                    class="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center mr-4"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'lightbulb']"
                      class="text-white"
                    />
                  </div>
                  <h3 class="text-2xl font-bold text-cyan-800">
                    Self-Service Portal Solution
                  </h3>
                </div>
                <p class="text-cyan-700 mb-4">
                  Provide intuitive self-service portals with mobile access,
                  real-time balance visibility, and streamlined request
                  processes.
                </p>
                <ul class="space-y-2 text-sm text-cyan-600">
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />User-friendly interfaces
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />Real-time balance tracking
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />Mobile application access
                  </li>
                  <li class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="mr-2"
                    />Instant notifications
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Success Metrics -->
        <div class="bg-gray-50 rounded-2xl p-8 mb-16">
          <h3 class="text-2xl font-bold text-gray-800 mb-8 text-center">
            Measurable Improvements After Implementation
          </h3>
          <div class="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div class="text-3xl font-bold text-blue-600 mb-2">85%</div>
              <div class="text-sm text-gray-600">
                Reduction in processing time
              </div>
            </div>
            <div>
              <div class="text-3xl font-bold text-green-600 mb-2">92%</div>
              <div class="text-sm text-gray-600">
                Employee satisfaction increase
              </div>
            </div>
            <div>
              <div class="text-3xl font-bold text-purple-600 mb-2">99%</div>
              <div class="text-sm text-gray-600">Compliance accuracy rate</div>
            </div>
            <div>
              <div class="text-3xl font-bold text-orange-600 mb-2">70%</div>
              <div class="text-sm text-gray-600">
                Administrative cost savings
              </div>
            </div>
          </div>
        </div>

        <!-- Implementation CTA -->
        <div
          class="rounded-2xl p-8 text-white text-center"
          style="background: linear-gradient(90deg, #d97706 0%, #ea580c 100%) !important;"
        >
          <div
            class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <font-awesome-icon
              :icon="['fas', 'wrench']"
              class="text-white text-2xl"
            />
          </div>
          <h3 class="text-2xl font-bold mb-4">
            Transform Your Leave Management Today
          </h3>
          <p class="text-amber-100 mb-6 max-w-2xl mx-auto">
            Don't let leave management challenges hold your organization back.
            Implement RadixHR's comprehensive solution and overcome these
            obstacles permanently.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact">
              <button
                class="bg-white text-amber-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                <font-awesome-icon :icon="['fas', 'comments']" class="mr-2" />
                Discuss Solutions
              </button>
            </NuxtLink>
            <NuxtLink to="/why-radixhr">
              <button
                class="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-amber-600 transition-all duration-300"
              >
                <font-awesome-icon
                  :icon="['fas', 'info-circle']"
                  class="mr-2"
                />
                Success Stories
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
  name: 'GuideLeaveChallenges',
})
</script>

<style lang="postcss" scoped>
.text-gradient-safe {
  background: linear-gradient(135deg, #f59e0b, #ea580c);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #f59e0b;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #f59e0b !important;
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

  .lg\:order-1 {
    order: 1;
  }

  .lg\:order-2 {
    order: 2;
  }
}
</style>
