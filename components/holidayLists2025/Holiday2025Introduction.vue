<template>
  <section class="holiday-introduction py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-4xl mx-auto text-center">
        <div class="mb-8">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why Holiday Planning Matters for
            <span class="text-gradient-primary">UAE Businesses</span>
          </h2>
          <p class="text-xl text-gray-600 leading-relaxed">
            Effective holiday planning is crucial for maintaining productivity, 
            ensuring UAE labor law compliance, and keeping employees satisfied throughout the year.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div class="benefit-card">
            <div class="benefit-icon employee-satisfaction">
              <font-awesome-icon :icon="['fas', 'heart']" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-3">Employee Satisfaction</h3>
            <p class="text-gray-600 text-sm">
              Proper holiday planning shows respect for diverse cultures and improves workplace morale in the UAE.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon productivity-planning">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-3">Productivity Planning</h3>
            <p class="text-gray-600 text-sm">
              Anticipate staffing needs and plan projects around UAE holiday schedules effectively.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon compliance-management">
              <font-awesome-icon :icon="['fas', 'scale-balanced']" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-3">UAE Compliance</h3>
            <p class="text-gray-600 text-sm">
              Stay compliant with UAE federal holidays, Emirates-specific, and cultural observances as per labor law.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon budget-optimization">
              <font-awesome-icon :icon="['fas', 'dollar-sign']" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-3">Budget Optimization</h3>
            <p class="text-gray-600 text-sm">
              Plan holiday pay, overtime costs, and coverage expenses well in advance for better financial management.
            </p>
          </div>
        </div>

        <div class="impact-stats grid grid-cols-1 md:grid-cols-3 gap-8 p-8 rounded-2xl"
             style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;">
          <div class="stat-item text-center">
            <div class="text-4xl font-bold mb-2"
                 style="color: #703a95 !important;">85%</div>
            <p class="text-gray-700 font-medium">Employee Satisfaction Increase</p>
            <p class="text-sm text-gray-500 mt-1">With comprehensive holiday recognition</p>
          </div>
          <div class="stat-item text-center">
            <div class="text-4xl font-bold mb-2"
                 style="color: #3b82f6 !important;">40%</div>
            <p class="text-gray-700 font-medium">Reduced Planning Stress</p>
            <p class="text-sm text-gray-500 mt-1">Through advance UAE holiday scheduling</p>
          </div>
          <div class="stat-item text-center">
            <div class="text-4xl font-bold mb-2"
                 style="color: #703a95 !important;">100%</div>
            <p class="text-gray-700 font-medium">UAE Compliance Rate</p>
            <p class="text-sm text-gray-500 mt-1">With comprehensive UAE holiday policies</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'Holiday2025Introduction',
})
</script>

<style lang="postcss" scoped>
.holiday-introduction {
  position: relative;
  overflow: hidden;
}

.holiday-introduction::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="%23e2e8f0" stroke-width="0.5"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
  opacity: 0.3;
  pointer-events: none;
}

.text-gradient-primary {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-primary {
    color: #703a95 !important;
    background: none !important;
  }
}

.benefit-card {
  @apply p-6 rounded-xl bg-white border border-gray-100 hover:border-gray-200 transition-all duration-300 transform hover:-translate-y-2;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.benefit-card:hover {
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.benefit-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto;
}

.employee-satisfaction {
  background: linear-gradient(135deg, #ef4444, #dc2626) !important;
}

.productivity-planning {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.compliance-management {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.budget-optimization {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.impact-stats {
  position: relative;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.stat-item {
  position: relative;
}

.stat-item::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 3px;
  background: linear-gradient(90deg, #703a95, #8b5cf6) !important;
  border-radius: 2px;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .holiday-introduction {
    padding: 3rem 0;
  }

  .benefit-card {
    padding: 1.5rem;
  }

  .benefit-icon {
    width: 3rem;
    height: 3rem;
    font-size: 1.25rem;
  }

  .impact-stats {
    padding: 2rem;
    gap: 2rem;
  }
}
</style>