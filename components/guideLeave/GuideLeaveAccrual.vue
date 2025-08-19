<template>
  <section class="guide-leave-accrual-section py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <font-awesome-icon :icon="['fas', 'calculator']" class="mr-2" />
            Leave Accrual Systems
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold mb-6">
            Understanding
            <span class="text-gradient-safe">Leave Accrual</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Master the complexities of leave accrual calculations, from basic
            monthly accumulation to advanced pro-rata calculations and
            carry-forward rules.
          </p>
        </div>

        <!-- Accrual Methods Comparison -->
        <div class="grid lg:grid-cols-3 gap-8 mb-16">
          <!-- Monthly Accrual -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'calendar-day']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Monthly Accrual
            </h3>
            <p class="text-gray-600 mb-6">
              Standard approach where leave days are earned on a monthly basis.
            </p>

            <div class="bg-green-50 p-4 rounded-lg mb-6">
              <h4 class="font-semibold text-green-800 mb-2">
                Calculation Formula:
              </h4>
              <p class="text-sm text-green-700">
                Annual Entitlement ÷ 12 months
              </p>
              <p class="text-xs text-green-600 mt-1">
                Example: 30 days ÷ 12 = 2.5 days/month
              </p>
            </div>

            <div class="space-y-2">
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'plus']"
                  class="text-green-500 mr-2"
                />
                Predictable accrual pattern
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'plus']"
                  class="text-green-500 mr-2"
                />
                Easy to calculate and track
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'plus']"
                  class="text-green-500 mr-2"
                />
                UAE labor law compliant
              </div>
            </div>
          </div>

          <!-- Annual Grant -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'gift']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Annual Grant</h3>
            <p class="text-gray-600 mb-6">
              Full leave entitlement granted at the beginning of each year.
            </p>

            <div class="bg-blue-50 p-4 rounded-lg mb-6">
              <h4 class="font-semibold text-blue-800 mb-2">
                Calculation Formula:
              </h4>
              <p class="text-sm text-blue-700">
                Full entitlement on anniversary
              </p>
              <p class="text-xs text-blue-600 mt-1">
                Example: 30 days granted on Jan 1st
              </p>
            </div>

            <div class="space-y-2">
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'plus']"
                  class="text-blue-500 mr-2"
                />
                Simple administration
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'plus']"
                  class="text-blue-500 mr-2"
                />
                Employee planning flexibility
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'minus']"
                  class="text-red-500 mr-2"
                />
                Pro-rata adjustments needed
              </div>
            </div>
          </div>

          <!-- Bi-Weekly Accrual -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'clock']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Bi-Weekly Accrual
            </h3>
            <p class="text-gray-600 mb-6">
              Leave earned every two weeks based on hours worked.
            </p>

            <div class="bg-purple-50 p-4 rounded-lg mb-6">
              <h4 class="font-semibold text-purple-800 mb-2">
                Calculation Formula:
              </h4>
              <p class="text-sm text-purple-700">Hours worked × Accrual rate</p>
              <p class="text-xs text-purple-600 mt-1">
                Example: 80 hours × 0.0769 = 6.15 hours
              </p>
            </div>

            <div class="space-y-2">
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'plus']"
                  class="text-purple-500 mr-2"
                />
                Tied to actual work time
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'plus']"
                  class="text-purple-500 mr-2"
                />
                Fair for part-time employees
              </div>
              <div class="flex items-center text-sm text-gray-700">
                <font-awesome-icon
                  :icon="['fas', 'minus']"
                  class="text-red-500 mr-2"
                />
                Complex calculations
              </div>
            </div>
          </div>
        </div>

        <!-- Practical Examples Section -->
        <div
          class="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-16"
        >
          <h3 class="text-2xl font-bold text-gray-800 mb-8 text-center">
            Practical Accrual Calculations
          </h3>

          <div class="grid lg:grid-cols-2 gap-12">
            <!-- Example 1: New Employee -->
            <div>
              <div
                class="p-6 rounded-xl mb-6"
                style="background: linear-gradient(90deg, #dcfce7 0%, #bbf7d0 100%) !important;"
              >
                <h4
                  class="text-lg font-bold text-green-800 mb-4 flex items-center"
                >
                  <font-awesome-icon
                    :icon="['fas', 'user-plus']"
                    class="mr-2"
                  />
                  Scenario 1: New Employee
                </h4>
                <div class="space-y-3 text-sm text-green-700">
                  <p><strong>Start Date:</strong> March 15, 2024</p>
                  <p><strong>Annual Entitlement:</strong> 30 days</p>
                  <p><strong>Calculation Method:</strong> Monthly accrual</p>
                </div>
              </div>

              <div class="space-y-4">
                <div class="border-l-4 border-green-500 pl-4">
                  <h5 class="font-semibold text-gray-800">
                    Monthly Accrual Rate:
                  </h5>
                  <p class="text-gray-600">
                    30 days ÷ 12 months = 2.5 days/month
                  </p>
                </div>

                <div class="border-l-4 border-green-500 pl-4">
                  <h5 class="font-semibold text-gray-800">
                    First Month (March):
                  </h5>
                  <p class="text-gray-600">
                    2.5 days × (17 days worked ÷ 31 total days) = 1.37 days
                  </p>
                </div>

                <div class="border-l-4 border-green-500 pl-4">
                  <h5 class="font-semibold text-gray-800">By Year End:</h5>
                  <p class="text-gray-600">
                    1.37 + (2.5 × 9 full months) = 23.87 days
                  </p>
                </div>
              </div>
            </div>

            <!-- Example 2: Mid-Year Resignation -->
            <div>
              <div
                class="p-6 rounded-xl mb-6"
                style="background: linear-gradient(90deg, #dbeafe 0%, #bfdbfe 100%) !important;"
              >
                <h4
                  class="text-lg font-bold text-blue-800 mb-4 flex items-center"
                >
                  <font-awesome-icon
                    :icon="['fas', 'user-minus']"
                    class="mr-2"
                  />
                  Scenario 2: Mid-Year Resignation
                </h4>
                <div class="space-y-3 text-sm text-blue-700">
                  <p><strong>Resignation Date:</strong> August 20, 2024</p>
                  <p><strong>Leave Taken:</strong> 18 days</p>
                  <p><strong>Accrued by August:</strong> 20 days</p>
                </div>
              </div>

              <div class="space-y-4">
                <div class="border-l-4 border-blue-500 pl-4">
                  <h5 class="font-semibold text-gray-800">
                    Available Balance:
                  </h5>
                  <p class="text-gray-600">
                    20 days accrued - 18 days taken = 2 days
                  </p>
                </div>

                <div class="border-l-4 border-blue-500 pl-4">
                  <h5 class="font-semibold text-gray-800">
                    Encashment Calculation:
                  </h5>
                  <p class="text-gray-600">
                    2 days × daily wage = encashment amount
                  </p>
                </div>

                <div class="border-l-4 border-blue-500 pl-4">
                  <h5 class="font-semibold text-gray-800">Final Settlement:</h5>
                  <p class="text-gray-600">
                    Payment for unused leave in final salary
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Advanced Features -->
        <div class="grid md:grid-cols-2 gap-8 mb-16">
          <!-- Carry Forward Rules -->
          <div
            class="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-2xl border border-orange-200"
          >
            <h3 class="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <font-awesome-icon
                :icon="['fas', 'forward']"
                class="text-orange-500 mr-3"
              />
              Carry Forward Rules
            </h3>
            <ul class="space-y-4">
              <li class="flex items-start">
                <div
                  class="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center mr-3 mt-0.5"
                >
                  <span class="text-white text-xs font-bold">1</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-800">
                    Maximum Carry Forward
                  </h4>
                  <p class="text-sm text-gray-600">
                    Typically 5-10 days per UAE practice
                  </p>
                </div>
              </li>
              <li class="flex items-start">
                <div
                  class="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center mr-3 mt-0.5"
                >
                  <span class="text-white text-xs font-bold">2</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-800">Expiry Timeline</h4>
                  <p class="text-sm text-gray-600">
                    Use within 6 months or forfeit
                  </p>
                </div>
              </li>
              <li class="flex items-start">
                <div
                  class="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center mr-3 mt-0.5"
                >
                  <span class="text-white text-xs font-bold">3</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-800">Documentation</h4>
                  <p class="text-sm text-gray-600">
                    Clear policy communication required
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <!-- Encashment Rules -->
          <div
            class="bg-gradient-to-br from-teal-50 to-teal-100 p-8 rounded-2xl border border-teal-200"
          >
            <h3 class="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <font-awesome-icon
                :icon="['fas', 'money-bill']"
                class="text-teal-500 mr-3"
              />
              Encashment Rules
            </h3>
            <ul class="space-y-4">
              <li class="flex items-start">
                <div
                  class="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mr-3 mt-0.5"
                >
                  <span class="text-white text-xs font-bold">1</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-800">Upon Resignation</h4>
                  <p class="text-sm text-gray-600">
                    Full unused leave payment required
                  </p>
                </div>
              </li>
              <li class="flex items-start">
                <div
                  class="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mr-3 mt-0.5"
                >
                  <span class="text-white text-xs font-bold">2</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-800">Annual Encashment</h4>
                  <p class="text-sm text-gray-600">
                    Optional company policy feature
                  </p>
                </div>
              </li>
              <li class="flex items-start">
                <div
                  class="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mr-3 mt-0.5"
                >
                  <span class="text-white text-xs font-bold">3</span>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-800">
                    Calculation Method
                  </h4>
                  <p class="text-sm text-gray-600">
                    Based on basic salary rate
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <!-- RadixHR Solution Highlight -->
        <div
          class="rounded-2xl p-8 text-white text-center"
          style="background: linear-gradient(90deg, #9333ea 0%, #4f46e5 100%) !important;"
        >
          <div
            class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <font-awesome-icon
              :icon="['fas', 'calculator']"
              class="text-white text-2xl"
            />
          </div>
          <h3 class="text-2xl font-bold mb-4">
            Automated Accrual Calculations
          </h3>
          <p class="text-purple-100 mb-6 max-w-2xl mx-auto">
            RadixHR's advanced leave management system automatically handles
            complex accrual calculations, pro-rata adjustments, carry-forwards,
            and encashments with 100% accuracy.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact">
              <button
                class="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                <font-awesome-icon :icon="['fas', 'shield']" class="mr-2" />
                See System Demo
              </button>
            </NuxtLink>
            <NuxtLink to="/product/leave-management">
              <button
                class="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300"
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
  name: 'GuideLeaveAccrual',
})
</script>

<style lang="postcss" scoped>
.text-gradient-safe {
  background: linear-gradient(135deg, #8b5cf6, #6366f1);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #8b5cf6;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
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

  .lg\\:grid-cols-3 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
}
</style>
