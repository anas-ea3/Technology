<template>
  <div class="payroll-page">
    <PayrollBanner />
    <PayrollFeatures />
    <PayrollMoreFeatures />
    <PayrollBenefits />
    <PayrollCTA />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import PayrollBanner from '~/components/payroll/PayrollBanner.vue'
import PayrollFeatures from '~/components/payroll/PayrollFeatures.vue'
import PayrollMoreFeatures from '~/components/payroll/PayrollMoreFeatures.vue'
import PayrollBenefits from '~/components/payroll/PayrollBenefits.vue'
import PayrollCTA from '~/components/payroll/PayrollCTA.vue'

export default Vue.extend({
  name: 'PayrollPage',
  layout: 'IndexLayout',
  components: {
    PayrollBanner,
    PayrollFeatures,
    PayrollMoreFeatures,
    PayrollBenefits,
    PayrollCTA,
  },
  head() {
    return {
      title:
        'Efficient Payroll Software for Seamless Payroll Management | RadixHR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            "Simplify payroll management in UAE with RadixHR's powerful payroll system software. Automate calculations, streamline processes, and ensure accurate and timely payroll processing. Experience seamless integration and compliance with RadixHR's tailored payroll software. Optimize your payroll operations with RadixHR, a trusted name in HR technology solutions in UAE",
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'Payroll system UAE, Payroll software UAE, Payroll management UAE, Payroll processing UAE, UAE payroll solution, Payroll automation UAE, Employee payroll UAE, Payroll calculations UAE, Wage management software UAE, Tax compliance UAE',
        },
        {
          name: 'canonical',
          content: 'https://radixhr.com/product/payroll',
        },
        {
          hid: 'og:title',
          name: 'og:title',
          content:
            'Efficient Payroll Software for Seamless Payroll Management | RadixHR',
        },
        {
          hid: 'og:description',
          name: 'og:description',
          content:
            "Simplify payroll management in UAE with RadixHR's powerful payroll system software. Automate calculations, streamline processes, and ensure accurate and timely payroll processing. Experience seamless integration and compliance with RadixHR's tailored payroll software. Optimize your payroll operations with RadixHR, a trusted name in HR technology solutions in UAE",
        },
        {
          hid: 'og:url',
          name: 'og:url',
          content: 'https://radixhr.com/product/payroll',
        },
        {
          hid: 'og:image',
          name: 'og:image',
          content:
            'https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets/radix-logo-icon.png',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content:
            'Efficient Payroll Software for Seamless Payroll Management | RadixHR',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            "Simplify payroll management in UAE with RadixHR's powerful payroll system software. Automate calculations, streamline processes, and ensure accurate and timely payroll processing. Experience seamless integration and compliance with RadixHR's tailored payroll software. Optimize your payroll operations with RadixHR, a trusted name in HR technology solutions in UAE",
        },
        {
          hid: 'twitter:url',
          name: 'twitter:url',
          content: 'https://radixhr.com/product/payroll',
        },
        {
          hid: 'twitter:image',
          name: 'twitter:image',
          content:
            'https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets/radix-logo-icon.png',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.payroll-page {
  @apply flex flex-col;
}
</style>
