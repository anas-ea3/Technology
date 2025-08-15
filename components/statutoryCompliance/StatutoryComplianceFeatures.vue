<template>
  <section class="statutory-compliance-features bg-gray-50 py-20">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100 to-pink-100 text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'star']"
              class="mr-2 text-purple-500"
            />
            <span class="font-medium">Key Benefits</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Benefits of Proper
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
          >
            Statutory Compliance
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Implementing robust statutory compliance measures brings numerous 
          advantages to your organization beyond just meeting legal requirements.
        </p>
      </div>

      <!-- Features Grid -->
      <div class="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <!-- Risk Mitigation -->
        <div class="feature-card bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <div class="feature-icon w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl">
            <font-awesome-icon :icon="['fas', 'shield-alt']" />
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-4 text-center">Risk Mitigation</h3>
          <p class="text-gray-600 leading-relaxed text-center">
            Proactively identify and address potential legal and regulatory risks 
            before they impact your business operations or financial performance.
          </p>
        </div>

        <!-- Enhanced Reputation -->
        <div class="feature-card bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <div class="feature-icon w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl">
            <font-awesome-icon :icon="['fas', 'award']" />
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-4 text-center">Enhanced Reputation</h3>
          <p class="text-gray-600 leading-relaxed text-center">
            Build trust with stakeholders, customers, and partners by demonstrating 
            your commitment to ethical business practices and regulatory adherence.
          </p>
        </div>

        <!-- Operational Excellence -->
        <div class="feature-card bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <div class="feature-icon w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl">
            <font-awesome-icon :icon="['fas', 'cogs']" />
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-4 text-center">Operational Excellence</h3>
          <p class="text-gray-600 leading-relaxed text-center">
            Streamline business processes through standardized procedures that 
            improve efficiency while ensuring compliance with all regulations.
          </p>
        </div>

        <!-- Financial Benefits -->
        <div class="feature-card bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <div class="feature-icon w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl">
            <font-awesome-icon :icon="['fas', 'chart-line']" />
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-4 text-center">Financial Benefits</h3>
          <p class="text-gray-600 leading-relaxed text-center">
            Avoid costly penalties and fines while potentially qualifying for 
            tax incentives and regulatory benefits available to compliant businesses.
          </p>
        </div>

        <!-- Employee Protection -->
        <div class="feature-card bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <div class="feature-icon w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl">
            <font-awesome-icon :icon="['fas', 'users-cog']" />
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-4 text-center">Employee Protection</h3>
          <p class="text-gray-600 leading-relaxed text-center">
            Ensure fair treatment of employees through adherence to labor laws, 
            creating a positive work environment and reducing turnover.
          </p>
        </div>

        <!-- Market Advantage -->
        <div class="feature-card bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <div class="feature-icon w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl">
            <font-awesome-icon :icon="['fas', 'trophy']" />
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-4 text-center">Market Advantage</h3>
          <p class="text-gray-600 leading-relaxed text-center">
            Gain competitive advantage by positioning your business as trustworthy 
            and reliable, attracting quality partners and customers.
          </p>
        </div>
      </div>

      <!-- Best Practices Section -->
      <div class="best-practices max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Compliance Best Practices
          </h2>
          <p class="text-lg text-gray-600">
            Industry-proven strategies for maintaining effective statutory compliance
          </p>
        </div>

        <div class="practices-grid grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Regular Updates -->
          <div class="practice-item bg-white p-6 rounded-xl border border-gray-200">
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <font-awesome-icon :icon="['fas', 'sync-alt']" class="text-white" />
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-800 mb-2">Stay Updated</h3>
                <p class="text-gray-600 leading-relaxed">
                  Regularly monitor regulatory changes and updates to ensure your 
                  compliance framework remains current and effective.
                </p>
              </div>
            </div>
          </div>

          <!-- Documentation -->
          <div class="practice-item bg-white p-6 rounded-xl border border-gray-200">
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                <font-awesome-icon :icon="['fas', 'file-alt']" class="text-white" />
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-800 mb-2">Maintain Documentation</h3>
                <p class="text-gray-600 leading-relaxed">
                  Keep comprehensive records of all compliance activities, 
                  decisions, and evidence of adherence to regulatory requirements.
                </p>
              </div>
            </div>
          </div>

          <!-- Training -->
          <div class="practice-item bg-white p-6 rounded-xl border border-gray-200">
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <font-awesome-icon :icon="['fas', 'graduation-cap']" class="text-white" />
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-800 mb-2">Regular Training</h3>
                <p class="text-gray-600 leading-relaxed">
                  Conduct ongoing training programs to ensure all employees 
                  understand their compliance responsibilities and requirements.
                </p>
              </div>
            </div>
          </div>

          <!-- Monitoring -->
          <div class="practice-item bg-white p-6 rounded-xl border border-gray-200">
            <div class="flex items-start gap-4">
              <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <font-awesome-icon :icon="['fas', 'eye']" class="text-white" />
              </div>
              <div>
                <h3 class="text-lg font-bold text-gray-800 mb-2">Continuous Monitoring</h3>
                <p class="text-gray-600 leading-relaxed">
                  Implement systems for ongoing monitoring and reporting to 
                  identify compliance issues before they become problems.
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
  name: 'StatutoryComplianceFeatures',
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

/* Feature Cards */
.feature-card {
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  transition: all 0.3s ease;
}

.feature-card:hover .feature-icon {
  transform: scale(1.1) rotate(5deg);
}

/* Practice Items */
.practice-item {
  transition: all 0.3s ease;
}

.practice-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

/* Badge styling */
.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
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
  .features-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .practices-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .practice-item .flex {
    flex-direction: column;
    text-align: center;
  }
  
  .practice-item .flex-shrink-0 {
    align-self: center;
    margin-bottom: 1rem;
  }
}
</style>