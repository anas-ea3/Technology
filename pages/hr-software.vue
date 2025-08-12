<template>
  <div class="hr-software-page">
    <HRSoftwareBanner />
    <HRFeatures />
    <HRModules />
    <HRBenefits />
    <HRCTASection />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import HRSoftwareBanner from '~/components/hrSoftware/HRSoftwareBanner.vue'
import HRFeatures from '~/components/hrSoftware/HRFeatures.vue'
import HRModules from '~/components/hrSoftware/HRModules.vue'
import HRBenefits from '~/components/hrSoftware/HRBenefits.vue'
import HRCTASection from '~/components/hrSoftware/HRCTASection.vue'

export default Vue.extend({
  name: 'HRSoftwarePage',
  layout: 'IndexLayout',
  components: {
    HRSoftwareBanner,
    HRFeatures,
    HRModules,
    HRBenefits,
    HRCTASection,
  },
  head() {
    return {
      title: 'HR Software Solutions | RadixHR - Complete HR Management System',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Transform your HR operations with RadixHR\'s comprehensive HR software solutions. Features employee management, payroll processing, time & attendance, performance management, recruitment, and analytics & reports.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'HR software, human resources management, payroll software, employee management, time attendance, performance management, recruitment software, HR analytics, UAE HR software, Dubai HR solutions',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'HR Software Solutions | RadixHR - Complete HR Management System',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'Transform your HR operations with RadixHR\'s comprehensive HR software solutions. Features employee management, payroll processing, time & attendance, performance management, recruitment, and analytics & reports.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/hr-software',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'HR Software Solutions | RadixHR - Complete HR Management System',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: 'Transform your HR operations with RadixHR\'s comprehensive HR software solutions. Employee management, payroll, attendance, performance, recruitment & analytics.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.hr-software-page {
  @apply flex flex-col;
}
</style>
</template>