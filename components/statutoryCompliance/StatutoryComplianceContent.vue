<template>
  <section class="statutory-compliance-content bg-white py-20">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Definition Section -->
      <div class="max-w-4xl mx-auto mb-16">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Understanding
            <span class="text-gradient-safe">Statutory Compliance</span>
          </h2>
          <p class="text-xl text-gray-600 leading-relaxed">
            Statutory compliance refers to the legal obligation for businesses to 
            follow and adhere to all relevant laws, regulations, and standards 
            that apply to their operations.
          </p>
        </div>

        <div class="prose prose-lg max-w-none">
          <div class="bg-gray-50 rounded-2xl p-8 mb-8">
            <h3 class="text-2xl font-bold text-gray-800 mb-4">
              What Does Statutory Compliance Mean?
            </h3>
            <p class="text-gray-600 leading-relaxed mb-4">
              Statutory compliance is the process of ensuring that your business 
              operations, procedures, and policies conform to all applicable laws 
              and regulations. This includes federal, state, and local laws, as 
              well as industry-specific regulations and international standards 
              where applicable.
            </p>
            <p class="text-gray-600 leading-relaxed">
              In the UAE context, this encompasses labor laws, commercial 
              regulations, tax obligations, data protection requirements, and 
              industry-specific compliance mandates.
            </p>
          </div>
        </div>
      </div>

      <!-- Key Areas Section -->
      <div class="max-w-6xl mx-auto mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Key Areas of Statutory Compliance
          </h2>
          <p class="text-lg text-gray-600">
            Understanding the different types of compliance requirements for your business
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Labor Law Compliance -->
          <div class="compliance-area bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-2xl border border-blue-200">
            <div class="area-icon w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <font-awesome-icon :icon="['fas', 'users']" />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">Labor Law Compliance</h3>
            <p class="text-gray-600 leading-relaxed">
              Adherence to employment laws, working hours, overtime regulations, 
              leave policies, and worker rights as mandated by UAE labor law.
            </p>
          </div>

          <!-- Tax Compliance -->
          <div class="compliance-area bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border border-green-200">
            <div class="area-icon w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <font-awesome-icon :icon="['fas', 'calculator']" />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">Tax Compliance</h3>
            <p class="text-gray-600 leading-relaxed">
              Meeting VAT obligations, corporate tax requirements, and proper 
              documentation for all financial transactions and reporting.
            </p>
          </div>

          <!-- Data Protection -->
          <div class="compliance-area bg-gradient-to-br from-purple-50 to-violet-100 p-6 rounded-2xl border border-purple-200">
            <div class="area-icon w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <font-awesome-icon :icon="['fas', 'shield']" />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">Data Protection</h3>
            <p class="text-gray-600 leading-relaxed">
              Compliance with data privacy laws, secure handling of personal 
              information, and adherence to cybersecurity regulations.
            </p>
          </div>

          <!-- Industry Regulations -->
          <div class="compliance-area bg-gradient-to-br from-orange-50 to-amber-100 p-6 rounded-2xl border border-orange-200">
            <div class="area-icon w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <font-awesome-icon :icon="['fas', 'building']" />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">Industry Regulations</h3>
            <p class="text-gray-600 leading-relaxed">
              Sector-specific compliance requirements such as financial services, 
              healthcare, telecommunications, and other regulated industries.
            </p>
          </div>

          <!-- Environmental Compliance -->
          <div class="compliance-area bg-gradient-to-br from-teal-50 to-cyan-100 p-6 rounded-2xl border border-teal-200">
            <div class="area-icon w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <font-awesome-icon :icon="['fas', 'leaf']" />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">Environmental Compliance</h3>
            <p class="text-gray-600 leading-relaxed">
              Meeting environmental protection standards, waste management 
              requirements, and sustainability regulations.
            </p>
          </div>

          <!-- Corporate Governance -->
          <div class="compliance-area bg-gradient-to-br from-red-50 to-pink-100 p-6 rounded-2xl border border-red-200">
            <div class="area-icon w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <font-awesome-icon :icon="['fas', 'stop']" />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">Corporate Governance</h3>
            <p class="text-gray-600 leading-relaxed">
              Board responsibilities, shareholder rights, financial reporting 
              standards, and ethical business practices.
            </p>
          </div>
        </div>
      </div>

      <!-- Importance Section -->
      <div class="max-w-4xl mx-auto mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Why is Statutory Compliance Important?
          </h2>
        </div>

        <div class="space-y-8">
          <div class="importance-item flex items-start gap-6">
            <div class="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style="background: linear-gradient(135deg, #3b82f6 0%, #a855f7 100%) !important;">
              <font-awesome-icon :icon="['fas', 'gavel']" class="text-white" />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Legal Protection</h3>
              <p class="text-gray-600 leading-relaxed">
                Ensures your business operates within legal boundaries, protecting 
                against lawsuits, penalties, and regulatory sanctions that could 
                damage your reputation and financial stability.
              </p>
            </div>
          </div>

          <div class="importance-item flex items-start gap-6">
            <div class="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style="background: linear-gradient(135deg, #10b981 0%, #14b8a6 100%) !important;">
              <font-awesome-icon :icon="['fas', 'handshake']" class="text-white" />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Business Credibility</h3>
              <p class="text-gray-600 leading-relaxed">
                Demonstrates your commitment to ethical business practices, building 
                trust with customers, partners, and stakeholders while enhancing your 
                market reputation.
              </p>
            </div>
          </div>

          <div class="importance-item flex items-start gap-6">
            <div class="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style="background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%) !important;">
              <font-awesome-icon :icon="['fas', 'chart-line']" class="text-white" />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Operational Efficiency</h3>
              <p class="text-gray-600 leading-relaxed">
                Establishes clear processes and procedures that improve internal 
                operations, reduce risks, and create a framework for sustainable 
                business growth.
              </p>
            </div>
          </div>

          <div class="importance-item flex items-start gap-6">
            <div class="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center" style="background: linear-gradient(135deg, #f97316 0%, #ef4444 100%) !important;">
              <font-awesome-icon :icon="['fas', 'dollar-sign']" class="text-white" />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800 mb-2">Cost Management</h3>
              <p class="text-gray-600 leading-relaxed">
                Prevents costly fines, penalties, and legal disputes while potentially 
                qualifying your business for tax benefits and regulatory incentives.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Implementation Guidelines -->
      <div class="max-w-4xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            How to Ensure Statutory Compliance
          </h2>
          <p class="text-lg text-gray-600">
            A systematic approach to maintaining compliance across your organization
          </p>
        </div>

        <div class="implementation-steps space-y-6">
          <div class="step bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-l-4 border-blue-500">
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                1
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-800 mb-2">Conduct Compliance Audit</h3>
                <p class="text-gray-600">
                  Perform a comprehensive review of current practices against applicable 
                  laws and regulations to identify gaps and areas requiring attention.
                </p>
              </div>
            </div>
          </div>

          <div class="step bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border-l-4 border-green-500">
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                2
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-800 mb-2">Develop Compliance Framework</h3>
                <p class="text-gray-600">
                  Create policies, procedures, and controls that address all relevant 
                  compliance requirements specific to your industry and jurisdiction.
                </p>
              </div>
            </div>
          </div>

          <div class="step bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl p-6 border-l-4 border-purple-500">
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                3
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-800 mb-2">Implement Training Programs</h3>
                <p class="text-gray-600">
                  Educate employees about compliance requirements, their responsibilities, 
                  and the importance of adherence to established policies.
                </p>
              </div>
            </div>
          </div>

          <div class="step bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 border-l-4 border-orange-500">
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                4
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-800 mb-2">Monitor and Review</h3>
                <p class="text-gray-600">
                  Establish ongoing monitoring systems to track compliance status and 
                  regularly review and update policies to reflect changing regulations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'StatutoryComplianceContent',
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe - Production Compatible */
.text-gradient-safe {
  /* Primary fallback color for all browsers */
  color: #8b5cf6 !important;
  
  /* Gradient implementation with multiple fallbacks */
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  -moz-background-clip: text !important;
  -moz-text-fill-color: transparent !important;
}

/* Force fallback for production environments */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
    -webkit-text-fill-color: initial !important;
    -moz-text-fill-color: initial !important;
  }
}

/* Additional production fallback */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
  }
}

/* Compliance Area Cards */
.compliance-area {
  transition: all 0.3s ease;
}

.compliance-area:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.area-icon {
  transition: all 0.3s ease;
}

.compliance-area:hover .area-icon {
  transform: scale(1.1) rotate(5deg);
}

/* Importance Items */
.importance-item {
  transition: all 0.3s ease;
  padding: 1rem;
  border-radius: 1rem;
}

.importance-item:hover {
  background: rgba(139, 92, 246, 0.02);
  transform: translateX(8px);
}

/* Implementation Steps */
.step {
  transition: all 0.3s ease;
}

.step:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
}

/* Typography consistency */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Rubik', sans-serif;
}

p, span, div {
  font-family: 'Asap', sans-serif;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .importance-item {
    flex-direction: column;
    text-align: center;
  }
  
  .step {
    margin: 0 -1rem;
  }
  
  .step .flex {
    flex-direction: column;
    text-align: center;
  }
  
  .step .flex-shrink-0 {
    align-self: center;
    margin-bottom: 1rem;
  }
}
</style>