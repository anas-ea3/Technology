<template>
  <section class="payroll-definition py-20 bg-gray-50 relative overflow-hidden">
    <!-- Background Decorations -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-0 w-full h-full opacity-5">
        <svg class="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern
              id="definition-grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10,0 L 0,0 0,10"
                fill="none"
                stroke="#8B5CF6"
                stroke-width="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#definition-grid)" />
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'book-open']"
              class="mr-2 text-white"
            />
            <span class="text-white font-semibold"
              >Payroll Definition & Overview</span
            >
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Understanding
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
            >Payroll Management</span
          >
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Payroll management is the comprehensive process of calculating,
          processing, and distributing employee salaries while ensuring
          compliance with labor laws and tax regulations.
        </p>
      </div>

      <!-- Main Definition with Image -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
        <div class="definition-content">
          <h3 class="text-3xl font-bold text-gray-800 mb-6">
            What is Payroll?
          </h3>
          <p class="text-lg text-gray-600 leading-relaxed mb-6">
            Payroll refers to the entire process of paying employees for their
            work, including calculating wages, deducting taxes and other
            withholdings, and ensuring timely salary disbursement. Modern
            payroll systems automate these complex calculations while
            maintaining accuracy and compliance.
          </p>

          <div class="definition-highlights space-y-4">
            <div class="highlight-item flex items-start">
              <div class="highlight-icon">
                <font-awesome-icon :icon="['fas', 'calculator']" />
              </div>
              <div class="highlight-content">
                <h4 class="font-semibold text-gray-800 mb-2">
                  Automated Calculations
                </h4>
                <p class="text-gray-600">
                  Complex salary calculations including overtime, bonuses,
                  deductions, and tax computations handled automatically.
                </p>
              </div>
            </div>

            <div class="highlight-item flex items-start">
              <div class="highlight-icon">
                <font-awesome-icon :icon="['fas', 'shield-halved']" />
              </div>
              <div class="highlight-content">
                <h4 class="font-semibold text-gray-800 mb-2">
                  Compliance Management
                </h4>
                <p class="text-gray-600">
                  Ensures adherence to UAE labor laws, tax regulations, and
                  statutory requirements for all payroll processes.
                </p>
              </div>
            </div>

            <div class="highlight-item flex items-start">
              <div class="highlight-icon">
                <font-awesome-icon :icon="['fas', 'clock']" />
              </div>
              <div class="highlight-content">
                <h4 class="font-semibold text-gray-800 mb-2">
                  Time Integration
                </h4>
                <p class="text-gray-600">
                  Seamless integration with attendance systems to accurately
                  calculate working hours and overtime payments.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="definition-image">
          <div class="image-container">
            <img
              src="~/assets/images/productPayroll-IMG1.png"
              alt="Payroll Management System Dashboard"
              class="feature-img"
            />
            <div class="image-glow"></div>
          </div>
        </div>
      </div>

      <!-- Key Components Section -->
      <div class="components-section">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="components-image order-2 lg:order-1">
            <div class="image-container">
              <img
                src="~/assets/images/productPayroll-IMG2.png"
                alt="Payroll Processing Components"
                class="feature-img"
              />
              <div class="image-glow"></div>
            </div>
          </div>

          <div class="components-content order-1 lg:order-2">
            <h3 class="text-3xl font-bold text-gray-800 mb-6">
              Key Payroll Components
            </h3>
            <p class="text-lg text-gray-600 leading-relaxed mb-6">
              A comprehensive payroll system encompasses multiple interconnected
              components that work together to ensure accurate and timely salary
              processing for all employees.
            </p>

            <div class="components-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="component-card">
                <div class="component-icon salary-icon">
                  <font-awesome-icon :icon="['fas', 'money-bills']" />
                </div>
                <h4 class="font-semibold text-gray-800 mb-2">
                  Salary Processing
                </h4>
                <p class="text-sm text-gray-600">
                  Basic salary, allowances, and variable pay calculations
                </p>
              </div>

              <div class="component-card">
                <div class="component-icon tax-icon">
                  <font-awesome-icon :icon="['fas', 'receipt']" />
                </div>
                <h4 class="font-semibold text-gray-800 mb-2">Tax Management</h4>
                <p class="text-sm text-gray-600">
                  Income tax, social security, and statutory deductions
                </p>
              </div>

              <div class="component-card">
                <div class="component-icon reporting-icon">
                  <font-awesome-icon :icon="['fas', 'chart-bar']" />
                </div>
                <h4 class="font-semibold text-gray-800 mb-2">
                  Payroll Reports
                </h4>
                <p class="text-sm text-gray-600">
                  Comprehensive reporting and analytics dashboard
                </p>
              </div>

              <div class="component-card">
                <div class="component-icon integration-icon">
                  <font-awesome-icon :icon="['fas', 'link']" />
                </div>
                <h4 class="font-semibold text-gray-800 mb-2">
                  System Integration
                </h4>
                <p class="text-sm text-gray-600">
                  Seamless connection with HR and accounting systems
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
  name: 'PayrollDefinition',
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe with Production Fallback */
.text-gradient-safe {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #8b5cf6; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #8b5cf6 !important;
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  color: white !important;
}

/* Definition Highlights */
.highlight-item {
  @apply p-4 bg-white rounded-xl border border-purple-100 transition-all duration-300;
}

.highlight-item:hover {
  @apply shadow-lg border-purple-200;
  transform: translateY(-2px);
}

.highlight-icon {
  @apply w-12 h-12 rounded-lg flex items-center justify-center text-white text-lg mr-4 flex-shrink-0;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
}

/* Image Styling */
.image-container {
  @apply relative;
  width: 100%;
  max-width: 400px;
  height: 300px;
  margin: 0 auto;
}

.feature-img {
  @apply w-full h-full object-cover rounded-2xl;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.feature-img:hover {
  transform: scale(1.02);
}

.image-glow {
  position: absolute;
  inset: -20px;
  background: linear-gradient(
    45deg,
    rgba(139, 92, 246, 0.2),
    rgba(236, 72, 153, 0.2)
  );
  border-radius: 30px;
  filter: blur(20px);
  z-index: -1;
  opacity: 0;
  animation: glowPulse 3s ease-in-out infinite;
  animation-delay: 1s;
}

@keyframes glowPulse {
  0%,
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.1);
  }
}

/* Component Cards */
.component-card {
  @apply p-6 bg-white rounded-xl border border-purple-100 text-center transition-all duration-300;
}

.component-card:hover {
  @apply shadow-lg border-purple-200;
  transform: translateY(-2px);
}

.component-icon {
  @apply w-12 h-12 rounded-lg flex items-center justify-center text-white text-lg mx-auto mb-3;
}

.salary-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.tax-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.reporting-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.integration-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

/* Typography matching home page */
h2,
h3,
h4 {
  font-family: 'Rubik', sans-serif;
}

p,
span {
  font-family: 'Asap', sans-serif;
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .grid {
    @apply gap-12;
  }

  .image-container {
    max-width: 350px;
    height: 250px;
  }

  .components-grid {
    @apply grid-cols-1 gap-4;
  }
}

@media (max-width: 768px) {
  .image-container {
    max-width: 300px;
    height: 200px;
  }

  .highlight-item {
    @apply p-3;
  }

  .highlight-icon {
    @apply w-10 h-10 mr-3;
  }

  .component-card {
    @apply p-4;
  }
}
</style>
