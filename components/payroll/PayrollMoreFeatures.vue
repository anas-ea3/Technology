<template>
  <div class="payroll-more-features py-20 bg-white relative overflow-hidden">
    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
          Additional Payroll Features
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Comprehensive payroll management with all the tools you need for
          complete HR operations
        </p>
      </div>

      <!-- Features Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div class="more-feature-item">
          <div class="feature-icon-wrapper">
            <img
              src="~/assets/icons/fines.png"
              alt="Fines Management"
              class="feature-icon"
            />
          </div>
          <h4 class="feature-title">Fines Management</h4>
          <p class="feature-description">
            Track and manage employee fines with automated deductions and
            comprehensive reporting
          </p>
        </div>

        <div class="more-feature-item">
          <div class="feature-icon-wrapper">
            <img
              src="~/assets/icons/loan.png"
              alt="Loans Management"
              class="feature-icon"
            />
          </div>
          <h4 class="feature-title">Loans Management</h4>
          <p class="feature-description">
            Complete loan lifecycle management with automatic repayment
            scheduling and tracking
          </p>
        </div>

        <div class="more-feature-item">
          <div class="feature-icon-wrapper">
            <img
              src="~/assets/icons/payment-method.png"
              alt="Final Settlement"
              class="feature-icon"
            />
          </div>
          <h4 class="feature-title">Final Settlement</h4>
          <p class="feature-description">
            Automated end-of-service calculations including gratuity and leave
            encashment
          </p>
        </div>

        <div class="more-feature-item">
          <div class="feature-icon-wrapper">
            <img
              src="~/assets/icons/salary-revision.png"
              alt="Salary Revision"
              class="feature-icon"
            />
          </div>
          <h4 class="feature-title">Salary Revision</h4>
          <p class="feature-description">
            Easy salary adjustments with retroactive calculations and approval
            workflows
          </p>
        </div>
      </div>

      <!-- Additional Features Row -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <div class="more-feature-item">
          <div class="feature-icon-wrapper">
            <div class="feature-icon-custom overtime-icon">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
          </div>
          <h4 class="feature-title">Overtime Calculation</h4>
          <p class="feature-description">
            Automatic overtime tracking and calculation based on UAE labor law
            requirements
          </p>
        </div>

        <div class="more-feature-item">
          <div class="feature-icon-wrapper">
            <div class="feature-icon-custom bonus-icon">
              <font-awesome-icon :icon="['fas', 'gift']" />
            </div>
          </div>
          <h4 class="feature-title">Bonus & Incentives</h4>
          <p class="feature-description">
            Flexible bonus structures with performance-based incentive
            calculations
          </p>
        </div>

        <div class="more-feature-item">
          <div class="feature-icon-wrapper">
            <div class="feature-icon-custom tax-icon">
              <font-awesome-icon :icon="['fas', 'calculator']" />
            </div>
          </div>
          <h4 class="feature-title">Tax Management</h4>
          <p class="feature-description">
            Comprehensive tax calculations and reporting for UAE regulatory
            compliance
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PayrollMoreFeatures',
})
</script>

<style lang="postcss" scoped>
.more-feature-item {
  @apply text-center p-6 bg-white rounded-2xl border transition-all duration-300 hover:shadow-lg;
  border-color: rgba(112, 58, 149, 0.1);
}

.more-feature-item:hover {
  transform: translateY(-4px);
  border-color: rgba(112, 58, 149, 0.3);
}

.feature-icon-wrapper {
  @apply flex justify-center mb-4;
}

.feature-icon {
  @apply w-16 h-16 object-contain;
}

.feature-icon-custom {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.overtime-icon {
  background: linear-gradient(135deg, #703a95, #532b6e);
}

.bonus-icon {
  background: linear-gradient(135deg, #9700ff, #7a00cc);
}

.tax-icon {
  background: linear-gradient(135deg, #703a95, #532b6e);
}

.feature-title {
  @apply text-xl font-bold text-gray-800 mb-3;
}

.feature-description {
  @apply text-gray-600 text-sm leading-relaxed;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .grid-cols-2 {
    @apply grid-cols-1;
  }

  .more-feature-item {
    @apply p-4;
  }
}
</style>
