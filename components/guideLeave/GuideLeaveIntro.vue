<template>
  <section id="guide-content" class="guide-intro-section py-20" 
           style="background-color: #f9fafb !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <font-awesome-icon :icon="['fas', 'lightbulb']" class="mr-2" />
            Introduction to Leave Management
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold mb-6">
            Why Leave Management
            <span class="text-gradient-safe">Matters</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Effective leave management is crucial for maintaining employee
            satisfaction, ensuring legal compliance, and optimizing workforce
            productivity in today's dynamic workplace.
          </p>
        </div>

        <!-- Content Grid -->
        <div class="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <!-- Text Content -->
          <div class="order-2 lg:order-1">
            <h3 class="text-2xl font-bold text-gray-800 mb-6">
              The Foundation of Modern HR Operations
            </h3>
            <p class="text-gray-600 mb-6 leading-relaxed">
              Leave management extends far beyond simply tracking vacation days.
              It encompasses the strategic planning, policy development, and
              systematic administration of all types of employee time off, from
              annual leave to sick days, maternity leave, and emergency
              absences.
            </p>
            <p class="text-gray-600 mb-8 leading-relaxed">
              In the UAE's diverse and rapidly evolving business landscape,
              organizations must navigate complex regulatory requirements while
              maintaining operational efficiency and employee satisfaction. A
              well-structured leave management system serves as the cornerstone
              of effective human resource management.
            </p>

            <!-- Key Statistics -->
            <div class="grid grid-cols-2 gap-6">
              <div
                class="bg-white p-6 rounded-xl shadow-md border border-gray-100"
              >
                <div class="flex items-center mb-3">
                  <div
                    class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'chart-line']"
                      class="text-green-600 text-xl"
                    />
                  </div>
                </div>
                <div class="text-2xl font-bold text-gray-800 mb-1">85%</div>
                <div class="text-sm text-gray-600">
                  Reduction in admin time with automated systems
                </div>
              </div>
              <div
                class="bg-white p-6 rounded-xl shadow-md border border-gray-100"
              >
                <div class="flex items-center mb-3">
                  <div
                    class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'users']"
                      class="text-blue-600 text-xl"
                    />
                  </div>
                </div>
                <div class="text-2xl font-bold text-gray-800 mb-1">92%</div>
                <div class="text-sm text-gray-600">
                  Employee satisfaction with transparent leave policies
                </div>
              </div>
            </div>
          </div>

          <!-- Image -->
          <div class="order-1 lg:order-2">
            <div class="relative">
              <img
                src="~/assets/images/GuideleaveManagement-IMG2.png"
                alt="Leave Management Overview"
                class="w-full rounded-2xl shadow-xl"
              />
              <div
                class="absolute inset-0 rounded-2xl"
                style="background: linear-gradient(to top, rgba(22, 163, 74, 0.2) 0%, transparent 100%) !important;"
              ></div>
            </div>
          </div>
        </div>

        <!-- Key Benefits Grid -->
        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'shield-halved']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Legal Compliance
            </h3>
            <p class="text-gray-600 leading-relaxed">
              Ensure adherence to UAE labor laws, including mandatory leave
              entitlements, notice periods, and documentation requirements to
              avoid legal complications.
            </p>
          </div>

          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'clock']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Operational Efficiency
            </h3>
            <p class="text-gray-600 leading-relaxed">
              Streamline leave requests, approvals, and tracking processes to
              reduce administrative burden and minimize workflow disruptions.
            </p>
          </div>

          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #9333ea 0%, #7c3aed 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'heart']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Employee Wellbeing
            </h3>
            <p class="text-gray-600 leading-relaxed">
              Promote work-life balance and employee satisfaction through fair,
              transparent leave policies that support personal and professional
              needs.
            </p>
          </div>
        </div>

        <!-- Call-to-Action -->
        <div
          class="rounded-2xl p-8 text-center text-white"
          style="background: linear-gradient(90deg, #059669 0%, #2563eb 100%) !important;"
        >
          <h3 class="text-2xl font-bold mb-4">
            Ready to Transform Your Leave Management?
          </h3>
          <p class="text-green-100 mb-6 max-w-2xl mx-auto">
            Discover how RadixHR's comprehensive leave management solution can
            streamline your HR processes and ensure compliance with UAE
            regulations.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact">
              <button
                class="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                <font-awesome-icon
                  :icon="['fas', 'calendar-plus']"
                  class="mr-2"
                />
                Schedule Demo
              </button>
            </NuxtLink>
            <NuxtLink to="/product/leave-management">
              <button
                class="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-all duration-300"
              >
                <font-awesome-icon
                  :icon="['fas', 'info-circle']"
                  class="mr-2"
                />
                Learn More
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
  name: 'GuideLeaveIntro',
})
</script>

<style lang="postcss" scoped>
.text-gradient-safe {
  background: linear-gradient(135deg, #a855f7, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #a855f7;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #a855f7 !important;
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
