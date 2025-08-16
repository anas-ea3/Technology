<template>
  <section class="guide-leave-compliance-section py-20 bg-purple-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <font-awesome-icon :icon="['fas', 'gavel']" class="mr-2" />
            Compliance & Legal Requirements
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold mb-6">
            UAE Labor Law
            <span class="text-gradient-safe bg-gradient-to-r from-purple-400 to-pink-400">Compliance</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Navigate the complexities of UAE labor law to ensure your leave
            policies are compliant, legally sound, and protect both employees
            and employers.
          </p>
        </div>

        <!-- Key Legal Requirements -->
        <div
          class="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-16"
        >
          <h3 class="text-2xl font-bold text-gray-800 mb-8 text-center">
            UAE Federal Law No. 33 of 2021 - Key Provisions
          </h3>

          <div class="grid lg:grid-cols-2 gap-12">
            <!-- Annual Leave Requirements -->
            <div>
              <h4
                class="text-xl font-bold text-gray-800 mb-6 flex items-center"
              >
                <div
                  class="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-3"
                >
                  <font-awesome-icon
                    :icon="['fas', 'calendar']"
                    class="text-white text-sm"
                  />
                </div>
                Annual Leave Entitlements
              </h4>
              <div class="space-y-4">
                <div
                  class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500"
                >
                  <h5 class="font-semibold text-purple-800 mb-2">
                    Standard Entitlement
                  </h5>
                  <p class="text-sm text-purple-700">
                    30 calendar days per year for employees with more than 6
                    months of service
                  </p>
                </div>
                <div
                  class="bg-pink-50 p-4 rounded-lg border-l-4 border-pink-500"
                >
                  <h5 class="font-semibold text-pink-800 mb-2">
                    Accrual Period
                  </h5>
                  <p class="text-sm text-pink-700">
                    Accrued on monthly basis (2.5 days per month after
                    probation)
                  </p>
                </div>
                <div
                  class="bg-violet-50 p-4 rounded-lg border-l-4 border-violet-500"
                >
                  <h5 class="font-semibold text-violet-800 mb-2">
                    Timing Restrictions
                  </h5>
                  <p class="text-sm text-violet-700">
                    Employer may determine timing, but cannot refuse without
                    valid business reason
                  </p>
                </div>
              </div>
            </div>

            <!-- Sick Leave Requirements -->
            <div>
              <h4
                class="text-xl font-bold text-gray-800 mb-6 flex items-center"
              >
                <div
                  class="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center mr-3"
                >
                  <font-awesome-icon
                    :icon="['fas', 'heart-pulse']"
                    class="text-white text-sm"
                  />
                </div>
                Sick Leave Provisions
              </h4>
              <div class="space-y-4">
                <div class="bg-pink-50 p-4 rounded-lg border-l-4 border-pink-500">
                  <h5 class="font-semibold text-pink-800 mb-2">
                    Maximum Duration
                  </h5>
                  <p class="text-sm text-pink-700">
                    90 days per year (consecutive or intermittent)
                  </p>
                </div>
                <div
                  class="bg-violet-50 p-4 rounded-lg border-l-4 border-violet-500"
                >
                  <h5 class="font-semibold text-violet-800 mb-2">
                    Payment Structure
                  </h5>
                  <p class="text-sm text-violet-700">
                    First 15 days: full pay, Next 30 days: half pay, Remaining
                    days: unpaid
                  </p>
                </div>
                <div
                  class="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500"
                >
                  <h5 class="font-semibold text-purple-800 mb-2">
                    Medical Certificate
                  </h5>
                  <p class="text-sm text-purple-700">
                    Required for leaves exceeding 3 consecutive days
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Compliance Checklist -->
        <div class="grid lg:grid-cols-3 gap-8 mb-16">
          <!-- Documentation Requirements -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'file-contract']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Documentation</h3>
            <ul class="space-y-3 text-sm text-gray-600">
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Written leave policies in employment contracts
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Clear application and approval procedures
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Accurate record-keeping of all leave transactions
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Medical certificates for sick leave claims
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Annual leave schedules and approvals
              </li>
            </ul>
          </div>

          <!-- Calculation Compliance -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #ec4899 0%, #db2777 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'calculator']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Calculations</h3>
            <ul class="space-y-3 text-sm text-gray-600">
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Accurate accrual calculations based on service period
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Proper pro-rata calculations for partial years
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Correct encashment calculations upon termination
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Accurate balance tracking and reporting
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Compliant overtime and public holiday calculations
              </li>
            </ul>
          </div>

          <!-- Termination Compliance -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'handshake']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">Termination</h3>
            <ul class="space-y-3 text-sm text-gray-600">
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Full encashment of unused annual leave
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Proper calculation of final settlement amounts
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Timely payment within 14 days of termination
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Clear documentation of all calculations
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Compliance with notice period requirements
              </li>
            </ul>
          </div>
        </div>

        <!-- Common Compliance Pitfalls -->
        <div
          class="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 border-2 border-red-200 mb-16"
        >
          <h3 class="text-2xl font-bold text-red-800 mb-8 text-center">
            <font-awesome-icon
              :icon="['fas', 'exclamation-triangle']"
              class="mr-3"
            />
            Common Compliance Pitfalls to Avoid
          </h3>

          <div class="grid md:grid-cols-2 gap-8">
            <div>
              <h4 class="text-lg font-bold text-red-700 mb-4">
                Policy Violations
              </h4>
              <ul class="space-y-3">
                <li class="flex items-start text-sm text-red-600">
                  <font-awesome-icon
                    :icon="['fas', 'times-circle']"
                    class="text-red-500 mr-2 mt-1"
                  />
                  Denying leave without valid business reason
                </li>
                <li class="flex items-start text-sm text-red-600">
                  <font-awesome-icon
                    :icon="['fas', 'times-circle']"
                    class="text-red-500 mr-2 mt-1"
                  />
                  Requiring employees to find replacement coverage
                </li>
                <li class="flex items-start text-sm text-red-600">
                  <font-awesome-icon
                    :icon="['fas', 'times-circle']"
                    class="text-red-500 mr-2 mt-1"
                  />
                  Incorrect accrual calculations or balance tracking
                </li>
                <li class="flex items-start text-sm text-red-600">
                  <font-awesome-icon
                    :icon="['fas', 'times-circle']"
                    class="text-red-500 mr-2 mt-1"
                  />
                  Failing to pay for unused leave upon termination
                </li>
              </ul>
            </div>

            <div>
              <h4 class="text-lg font-bold text-red-700 mb-4">
                Documentation Failures
              </h4>
              <ul class="space-y-3">
                <li class="flex items-start text-sm text-red-600">
                  <font-awesome-icon
                    :icon="['fas', 'times-circle']"
                    class="text-red-500 mr-2 mt-1"
                  />
                  Inadequate record-keeping of leave transactions
                </li>
                <li class="flex items-start text-sm text-red-600">
                  <font-awesome-icon
                    :icon="['fas', 'times-circle']"
                    class="text-red-500 mr-2 mt-1"
                  />
                  Missing or invalid medical certificates
                </li>
                <li class="flex items-start text-sm text-red-600">
                  <font-awesome-icon
                    :icon="['fas', 'times-circle']"
                    class="text-red-500 mr-2 mt-1"
                  />
                  Unclear or inconsistent leave policies
                </li>
                <li class="flex items-start text-sm text-red-600">
                  <font-awesome-icon
                    :icon="['fas', 'times-circle']"
                    class="text-red-500 mr-2 mt-1"
                  />
                  Failure to update employment contracts
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Penalties and Consequences -->
        <div
          class="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-16"
        >
          <h3 class="text-2xl font-bold text-gray-800 mb-8 text-center">
            Penalties for Non-Compliance
          </h3>

          <div class="grid md:grid-cols-3 gap-8">
            <div class="text-center">
              <div
                class="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <font-awesome-icon
                  :icon="['fas', 'exclamation']"
                  class="text-white text-2xl"
                />
              </div>
              <h4 class="text-lg font-bold text-gray-800 mb-3">
                Financial Penalties
              </h4>
              <p class="text-gray-600 text-sm mb-4">
                AED 5,000 to AED 50,000 per violation depending on severity and
                company size
              </p>
              <div class="bg-violet-50 p-3 rounded-lg">
                <p class="text-xs text-violet-700">
                  Repeated violations may result in higher penalties
                </p>
              </div>
            </div>

            <div class="text-center">
              <div
                class="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <font-awesome-icon
                  :icon="['fas', 'gavel']"
                  class="text-white text-2xl"
                />
              </div>
              <h4 class="text-lg font-bold text-gray-800 mb-3">
                Legal Actions
              </h4>
              <p class="text-gray-600 text-sm mb-4">
                Employee complaints to MOHRE can result in formal investigations
                and legal proceedings
              </p>
              <div class="bg-purple-50 p-3 rounded-lg">
                <p class="text-xs text-purple-700">
                  May impact company reputation and future hiring
                </p>
              </div>
            </div>

            <div class="text-center">
              <div
                class="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <font-awesome-icon
                  :icon="['fas', 'ban']"
                  class="text-white text-2xl"
                />
              </div>
              <h4 class="text-lg font-bold text-gray-800 mb-3">
                License Issues
              </h4>
              <p class="text-gray-600 text-sm mb-4">
                Severe violations may affect trade license renewal or work
                permit approvals
              </p>
              <div class="bg-pink-50 p-3 rounded-lg">
                <p class="text-xs text-pink-700">
                  Can disrupt business operations significantly
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Compliance Assurance CTA -->
        <div
          class="rounded-2xl p-8 text-white text-center"
          style="background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;"
        >
          <div
            class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <font-awesome-icon
              :icon="['fas', 'shield-check']"
              class="text-white text-2xl"
            />
          </div>
          <h3 class="text-2xl font-bold mb-4">
            Ensure 100% UAE Labor Law Compliance
          </h3>
          <p class="text-purple-100 mb-6 max-w-2xl mx-auto">
            RadixHR's compliance engine automatically ensures your leave
            policies and calculations meet all UAE labor law requirements,
            protecting your organization from costly penalties.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact">
              <button
                class="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                <font-awesome-icon :icon="['fas', 'search']" class="mr-2" />
                Compliance Audit
              </button>
            </NuxtLink>
            <NuxtLink to="/statutory-compliance">
              <button
                class="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300"
              >
                <font-awesome-icon :icon="['fas', 'book']" class="mr-2" />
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
  name: 'GuideLeaveCompliance',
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

  .lg\\:grid-cols-3 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
}
</style>
