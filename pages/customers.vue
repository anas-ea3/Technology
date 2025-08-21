<template>
  <div class="customers-page">
    <CustomersHero />
    <CustomersShowcase />
    <CustomersIndustry />
    <CustomersTestimonials />
    <CustomersLogos />
    <CustomersSuccess />
    <CustomersCTA />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import CustomersHero from '~/components/customers/CustomersHero.vue'
import CustomersShowcase from '~/components/customers/CustomersShowcase.vue'
import CustomersIndustry from '~/components/customers/CustomersIndustry.vue'
import CustomersTestimonials from '~/components/customers/CustomersTestimonials.vue'
import CustomersLogos from '~/components/customers/CustomersLogos.vue'
import CustomersSuccess from '~/components/customers/CustomersSuccess.vue'
import CustomersCTA from '~/components/customers/CustomersCTA.vue'

export default Vue.extend({
  name: 'CustomersPage',
  layout: 'IndexLayout',
  components: {
    CustomersHero,
    CustomersShowcase,
    CustomersIndustry,
    CustomersTestimonials,
    CustomersLogos,
    CustomersSuccess,
    CustomersCTA,
  },
  head() {
    return {
      title: 'Our Customers - RadixHR | Trusted by Leading Organizations',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Discover how 1000+ companies across 50+ industries trust RadixHR for their HR operations. Read success stories and join our growing customer family.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'RadixHR customers, client testimonials, success stories, HR software clients, UAE companies, customer reviews, case studies',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Our Customers - RadixHR | Trusted by Leading Organizations',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'Discover how 1000+ companies across 50+ industries trust RadixHR for their HR operations. Read success stories and join our growing customer family.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.in/customers',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Our Customers - RadixHR | Trusted by Leading Organizations',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: 'Discover how 1000+ companies across 50+ industries trust RadixHR for their HR operations.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss" scoped>
.customers-page {
  @apply overflow-hidden;
}

/* Global page animations */
.customers-page > * {
  opacity: 0;
  animation: fadeInSection 0.8s ease-out forwards;
}

.customers-page > *:nth-child(1) { animation-delay: 0s; }
.customers-page > *:nth-child(2) { animation-delay: 0.2s; }
.customers-page > *:nth-child(3) { animation-delay: 0.4s; }
.customers-page > *:nth-child(4) { animation-delay: 0.6s; }
.customers-page > *:nth-child(5) { animation-delay: 0.8s; }
.customers-page > *:nth-child(6) { animation-delay: 1s; }
.customers-page > *:nth-child(7) { animation-delay: 1.2s; }

@keyframes fadeInSection {
  to {
    opacity: 1;
  }
}

/* Mobile optimizations */
@media screen and (max-width: 768px) {
  .customers-page {
    @apply space-y-0;
  }
}
</style>