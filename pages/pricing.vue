<template>
  <div class="pricing">
    <div class="pricing-header">
      <div class="pricing-header-caption">
        <h1 class="text-4xl mb-3">
          Choose the plan that's right for your team
        </h1>
        <p class="my-8 leading-6 text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum rem
          alias aliquam temporibus modi provident similique aliquid atque id,
          eius laborum accusantium, consequatur architecto nulla in. Repellendus
          natus earum ea?
        </p>
        <Button type="gray-border">View Plans</Button>
      </div>
      <div class="pricing-header-banner">
        <img src="@/static/icons/pricing.png" alt="" />
      </div>
    </div>

    <div class="pricing-list">
      <h1 class="text-center text-4xl pricing-list-header">
        Join RadixHR today and don’t pay a cent until you’re ready to run
        payroll.
      </h1>
      <div class="container m-auto md:flex justify-center items-center">
        <div
          class="pricing-list-item"
          v-for="(item, index) in pricing"
          :key="index"
        >
          <h2 class="text-2xl font-semibold mb-2">{{ item.name }}</h2>
          <p class="text-gray-500 pricing-list-item-desc">
            {{ item.description }}
          </p>
          <div class="my-4 py-4 text-center border-t border-b">
            <h1 class="text-primary text-3xl">
              AED {{ item.price }} <sup>/ user/ mo</sup>
            </h1>
            <p class="text-gray-500 text-sm mt-3">
              Starts at AED 8 Includes 2 users
            </p>
          </div>
          <h3 class="mb-5 font-medium text-gray-600">Plan Detail:</h3>
          <ul>
            <li
              class="mb-3"
              v-for="(features, featureIndex) in item.features"
              :key="featureIndex"
            >
              <div>
                <div class="feature-icon"></div>
              </div>
              <p class="text-gray-600 text-sm">{{ features }}</p>
            </li>
          </ul>

          <div
            class="pricing-list-item-popular text-center"
            v-if="item.popular"
          >
            <h3>Most Popular</h3>
          </div>

          <div class="text-center my-10">
            <Button class="text-center" type="gray-border">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Button from '~/components/ux/Button.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  components: { Button },

  data() {
    return {
      pricing: [
        {
          name: 'Starter',
          description:
            'For smaller businesses with simple salaries, wages, and pay schedules.',
          price: '50',
          perPerson: '5',
          features: [
            'Full-service payroll including W-2s and 1099s',
            'Employee profiles and self-service',
            'Gusto-brokered health insurance administration',
            'Employee health and financial benefits',
            'Integrations for accounting, time tracking, and more',
            'Friendly support',
          ],
        },
        {
          name: 'Premium',
          description:
            'For businesses with complex hiring, payroll, and team management needs.',
          price: '80',
          perPerson: '10',
          features: [
            'Everything in our Core plan, plus:',
            'Next-day direct deposit',
            'Time tracking and PTO management',
            'Hiring and onboarding tools',
            'Project tracking and workforce cost reports',
            'Team management tools',
            'Performance reviews',
          ],
        },
        {
          popular: true,
          name: 'Starter',
          description:
            'For smaller businesses with simple salaries, wages, and pay schedules.',
          price: '50',
          perPerson: '5',
          features: [
            'Full-service payroll including W-2s and 1099s',
            'Employee profiles and self-service',
            'Gusto-brokered health insurance administration',
            'Employee health and financial benefits',
            'Integrations for accounting, time tracking, and more',
            'Friendly support',
          ],
        },
        {
          name: 'Premium',
          description:
            'For businesses with complex hiring, payroll, and team management needs.',
          price: '80',
          perPerson: '10',
          features: [
            'Everything in our Core plan, plus:',
            'Next-day direct deposit',
            'Time tracking and PTO management',
            'Hiring and onboarding tools',
            'Project tracking and workforce cost reports',
            'Team management tools',
            'Performance reviews',
          ],
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.pricing-header {
  @apply flex items-center;
  height: 500px;
}

.pricing-header-caption {
  max-width: 500px;
  margin: auto;
}

.pricing-header-banner {
  @apply w-1/2;
}

.pricing-list {
  @apply mt-24 py-20;
  background-color: var(--primary-light);
}

.pricing-list-header {
  max-width: 700px;
  margin: auto;
  margin-bottom: 5rem !important;
}

.pricing-list-item {
  @apply border-gray-200 border mr-3 rounded-md bg-white cursor-pointer p-10 relative;
  min-width: 200px;
  max-width: 350px;
  min-height: 850px;
}

.pricing-list-item h1 {
  color: var(--primary-color);
  font-weight: 500;
}

.pricing-list-item .pricing-list-item-desc {
  height: 75px;
}

.pricing-list-item h1 sup {
  @apply text-gray-500 text-base;
}

.pricing-list-item ul {
  min-height: 300px;
}

.pricing-list-item ul li {
  @apply flex items-center;
}

.pricing-list-item ul li .feature-icon {
  width: 8px;
  height: 8px;
  @apply mr-3 rounded-full;
  background-color: var(--primary-color);
}

.pricing-list-item-popular {
  background: var(--primary-light);
  border: 1px dashed var(--primary-color);
  color: var(--primary-color);
  @apply p-2 rounded-md font-medium;
}
</style>
