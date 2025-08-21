<template>
  <section class="payroll-process py-20 bg-gray-50 relative overflow-hidden">
    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'workflow']"
              class="mr-2 text-white"
            />
            <span class="text-white font-semibold">Payroll Process</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          How
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
            >Payroll Processing</span
          >
          Works
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Understanding the step-by-step payroll processing workflow that
          ensures accurate and timely salary disbursement for all employees.
        </p>
      </div>

      <!-- Process Steps -->
      <div
        class="process-steps grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        <div class="process-step">
          <div class="step-number">1</div>
          <div class="step-icon data-icon">
            <font-awesome-icon :icon="['fas', 'database']" />
          </div>
          <h3 class="step-title">Data Collection</h3>
          <p class="step-description">
            Gather employee information, attendance data, leave records, and
            performance metrics from integrated systems.
          </p>
        </div>

        <div class="process-step">
          <div class="step-number">2</div>
          <div class="step-icon calculation-icon">
            <font-awesome-icon :icon="['fas', 'calculator']" />
          </div>
          <h3 class="step-title">Calculation</h3>
          <p class="step-description">
            Automated calculations of gross pay, deductions, taxes, overtime,
            bonuses, and net salary amounts.
          </p>
        </div>

        <div class="process-step">
          <div class="step-number">3</div>
          <div class="step-icon verification-icon">
            <font-awesome-icon :icon="['fas', 'check-double']" />
          </div>
          <h3 class="step-title">Verification</h3>
          <p class="step-description">
            Review and approve payroll calculations, resolve discrepancies, and
            ensure compliance with regulations.
          </p>
        </div>

        <div class="process-step">
          <div class="step-number">4</div>
          <div class="step-icon disbursement-icon">
            <font-awesome-icon :icon="['fas', 'money-bill-transfer']" />
          </div>
          <h3 class="step-title">Disbursement</h3>
          <p class="step-description">
            Generate bank files, process salary transfers, and distribute
            digital payslips to employees automatically.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PayrollProcess',
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe with Production Fallback */
.text-gradient-safe {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #8b5cf6 !important;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
  }
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  color: white !important;
}

/* Process Steps */
.process-step {
  @apply relative text-center p-6 bg-white rounded-2xl transition-all duration-300;
  border: 2px solid rgba(139, 92, 246, 0.1);
}

.process-step:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(139, 92, 246, 0.15);
  border-color: rgba(139, 92, 246, 0.2);
}

.step-number {
  @apply absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
}

.step-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4 mt-4;
}

.data-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.calculation-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.verification-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.disbursement-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.step-title {
  @apply text-xl font-bold text-gray-800 mb-3;
  font-family: 'Rubik', sans-serif;
}

.step-description {
  @apply text-gray-600 leading-relaxed;
  font-family: 'Asap', sans-serif;
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .process-steps {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }
}

@media (max-width: 768px) {
  .process-steps {
    @apply grid-cols-1;
  }

  .process-step {
    @apply p-6;
  }
}
</style>
