<template>
  <section class="guide-leave-types-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <font-awesome-icon :icon="['fas', 'list-check']" class="mr-2" />
            Types of Leave Policies
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold mb-6">
            Understanding Different
            <span class="text-gradient-safe bg-gradient-to-r from-purple-400 to-pink-400">Leave Categories</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive overview of leave types mandated by UAE labor law and
            best practices for implementing effective leave policies.
          </p>
        </div>

        <!-- Leave Types Grid -->
        <div class="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          <!-- Annual Leave -->
          <div
            class="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl border border-purple-200 hover:shadow-lg transition-all duration-300"
          >
            <div
              class="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'calendar-days']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Annual Leave</h3>
            <p class="text-gray-600 mb-4">
              Mandatory vacation time for employee rest and rejuvenation.
            </p>
            <div class="space-y-2">
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2"
                />
                30 days per year (UAE standard)
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2"
                />
                Accrued monthly basis
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2"
                />
                Can be carried forward (with limits)
              </div>
            </div>
          </div>

          <!-- Sick Leave -->
          <div
            class="bg-gradient-to-br from-pink-50 to-pink-100 p-8 rounded-2xl border border-pink-200 hover:shadow-lg transition-all duration-300"
          >
            <div
              class="w-16 h-16 bg-pink-500 rounded-xl flex items-center justify-center mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'heart-pulse']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Sick Leave</h3>
            <p class="text-gray-600 mb-4">
              Medical leave for employee health and recovery needs.
            </p>
            <div class="space-y-2">
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-pink-500 mr-2"
                />
                90 days maximum per year
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-pink-500 mr-2"
                />
                First 15 days: full pay
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-pink-500 mr-2"
                />
                Medical certificate required
              </div>
            </div>
          </div>

          <!-- Maternity Leave -->
          <div
            class="bg-gradient-to-br from-pink-50 to-pink-100 p-8 rounded-2xl border border-pink-200 hover:shadow-lg transition-all duration-300"
          >
            <div
              class="w-16 h-16 bg-pink-500 rounded-xl flex items-center justify-center mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'baby-carriage']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Maternity Leave
            </h3>
            <p class="text-gray-600 mb-4">
              Protected leave for childbirth and early childcare.
            </p>
            <div class="space-y-2">
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-pink-500 mr-2"
                />
                60 days fully paid
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-pink-500 mr-2"
                />
                Additional 45 days unpaid
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-pink-500 mr-2"
                />
                Job protection guaranteed
              </div>
            </div>
          </div>

          <!-- Emergency Leave -->
          <div
            class="bg-gradient-to-br from-violet-50 to-violet-100 p-8 rounded-2xl border border-violet-200 hover:shadow-lg transition-all duration-300"
          >
            <div
              class="w-16 h-16 bg-violet-500 rounded-xl flex items-center justify-center mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'triangle-exclamation']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Emergency Leave
            </h3>
            <p class="text-gray-600 mb-4">
              Unplanned leave for urgent personal or family matters.
            </p>
            <div class="space-y-2">
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-violet-500 mr-2"
                />
                Up to 5 days per year
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-violet-500 mr-2"
                />
                Subject to approval
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-violet-500 mr-2"
                />
                Documentation required
              </div>
            </div>
          </div>

          <!-- Hajj/Pilgrimage Leave -->
          <div
            class="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl border border-purple-200 hover:shadow-lg transition-all duration-300"
          >
            <div
              class="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'mosque']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Hajj/Pilgrimage Leave
            </h3>
            <p class="text-gray-600 mb-4">
              Religious leave for Islamic pilgrimage obligations.
            </p>
            <div class="space-y-2">
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2"
                />
                Once during employment
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2"
                />
                Up to 30 days
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2"
                />
                Unpaid but job-protected
              </div>
            </div>
          </div>

          <!-- Study Leave -->
          <div
            class="bg-gradient-to-br from-indigo-50 to-indigo-100 p-8 rounded-2xl border border-indigo-200 hover:shadow-lg transition-all duration-300"
          >
            <div
              class="w-16 h-16 bg-indigo-500 rounded-xl flex items-center justify-center mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'graduation-cap']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Study Leave</h3>
            <p class="text-gray-600 mb-4">
              Educational leave for professional development and learning.
            </p>
            <div class="space-y-2">
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-indigo-500 mr-2"
                />
                Company discretionary
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-indigo-500 mr-2"
                />
                Career-related courses
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-indigo-500 mr-2"
                />
                May require return commitment
              </div>
            </div>
          </div>
        </div>

        <!-- Best Practices Section -->
        <div class="bg-gray-50 rounded-2xl p-8 mb-16">
          <h3 class="text-2xl font-bold text-gray-800 mb-6 text-center">
            Best Practices for Leave Policy Implementation
          </h3>
          <div class="grid md:grid-cols-2 gap-8">
            <div>
              <h4
                class="text-lg font-semibold text-gray-800 mb-4 flex items-center"
              >
                <font-awesome-icon
                  :icon="['fas', 'clipboard-check']"
                  class="text-purple-500 mr-2"
                />
                Policy Development
              </h4>
              <ul class="space-y-3 text-gray-600">
                <li class="flex items-start">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="text-purple-500 mr-2 mt-1"
                  />
                  Clearly define each leave type and eligibility criteria
                </li>
                <li class="flex items-start">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="text-purple-500 mr-2 mt-1"
                  />
                  Establish transparent application and approval processes
                </li>
                <li class="flex items-start">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="text-purple-500 mr-2 mt-1"
                  />
                  Set clear documentation requirements for each category
                </li>
                <li class="flex items-start">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="text-purple-500 mr-2 mt-1"
                  />
                  Include carry-forward and encashment rules
                </li>
              </ul>
            </div>
            <div>
              <h4
                class="text-lg font-semibold text-gray-800 mb-4 flex items-center"
              >
                <font-awesome-icon
                  :icon="['fas', 'cogs']"
                  class="text-purple-500 mr-2"
                />
                System Implementation
              </h4>
              <ul class="space-y-3 text-gray-600">
                <li class="flex items-start">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="text-purple-500 mr-2 mt-1"
                  />
                  Implement automated leave tracking systems
                </li>
                <li class="flex items-start">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="text-purple-500 mr-2 mt-1"
                  />
                  Provide employee self-service portals
                </li>
                <li class="flex items-start">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="text-purple-500 mr-2 mt-1"
                  />
                  Set up approval workflow automation
                </li>
                <li class="flex items-start">
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="text-purple-500 mr-2 mt-1"
                  />
                  Generate comprehensive leave reports
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Compliance Alert -->
        <div
          class="rounded-2xl p-8 text-white text-center"
          style="background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;"
        >
          <div
            class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <font-awesome-icon
              :icon="['fas', 'exclamation-triangle']"
              class="text-white text-2xl"
            />
          </div>
          <h3 class="text-2xl font-bold mb-4">UAE Labor Law Compliance</h3>
          <p class="text-purple-100 mb-6 max-w-2xl mx-auto">
            Ensure your leave policies comply with the latest UAE Labor Law
            amendments. Non-compliance can result in significant penalties and
            legal complications.
          </p>
          <NuxtLink to="/contact">
            <button
              class="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              <font-awesome-icon :icon="['fas', 'gavel']" class="mr-2" />
              Get Compliance Consultation
            </button>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuideLeaveTypes',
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

  .xl\\:grid-cols-3 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
}
</style>
