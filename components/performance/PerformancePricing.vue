<template>
  <section class="performance-pricing-section py-20 bg-gradient-to-br from-gray-50 to-blue-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Choose Your
          <span class="text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Plan
          </span>
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Flexible pricing options to match your organization's needs and budget.
        </p>
      </div>

      <!-- Pricing Cards -->
      <div class="pricing-grid grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div v-for="(plan, index) in pricingPlans" :key="plan.name" 
             class="pricing-card bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center relative"
             :class="{ 'popular': plan.popular }"
             :style="{ animationDelay: (index * 200) + 'ms' }">
          
          <div v-if="plan.popular" class="popular-badge absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
            Most Popular
          </div>

          <div class="plan-header mb-8">
            <h3 class="plan-name text-2xl font-bold text-gray-800 mb-2">{{ plan.name }}</h3>
            <div class="plan-price">
              <span class="price-amount text-4xl font-bold text-gray-800">{{ plan.price }}</span>
              <span class="price-period text-gray-500">/employee/month</span>
            </div>
          </div>

          <div class="plan-features mb-8">
            <ul class="space-y-4">
              <li v-for="feature in plan.features" :key="feature" class="flex items-center justify-center">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-3" />
                <span class="text-gray-600">{{ feature }}</span>
              </li>
            </ul>
          </div>

          <button class="plan-button w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300"
                  :class="plan.popular ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'">
            Get Started
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PerformancePricing',
  data() {
    return {
      pricingPlans: [
        {
          name: 'Starter',
          price: 'AED 25',
          popular: false,
          features: [
            'Basic goal setting',
            'Simple feedback forms',
            'Quarterly reviews',
            'Email support'
          ]
        },
        {
          name: 'Professional',
          price: 'AED 45',
          popular: true,
          features: [
            'Advanced goal management',
            '360° feedback system',
            'Automated review cycles',
            'Analytics dashboard',
            'Priority support'
          ]
        },
        {
          name: 'Enterprise',
          price: 'Custom',
          popular: false,
          features: [
            'Custom workflows',
            'Advanced analytics',
            'API integrations',
            'Dedicated support',
            'Training included'
          ]
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
.pricing-card {
  opacity: 0;
  transform: translateY(30px);
  animation: card-appear 0.8s ease-out forwards;
  transition: all 0.3s ease;
}

.pricing-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.pricing-card.popular {
  border-color: #3b82f6;
  transform: scale(1.05);
}

.pricing-card.popular:hover {
  transform: scale(1.05) translateY(-8px);
}

@keyframes card-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.pricing-card.popular {
  animation-name: popular-appear;
}

@keyframes popular-appear {
  to {
    opacity: 1;
    transform: translateY(0) scale(1.05);
  }
}
</style>