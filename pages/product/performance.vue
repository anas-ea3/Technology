<template>
  <div class="performance-page">
    <PerformanceHero />
    <PerformanceFeatures />
    <PerformanceStats />
    <PerformanceDashboard />
    <PerformanceProcess />
    <PerformanceIntegrations />
    <!-- <PerformanceTestimonials /> -->
    <!-- <PerformancePricing /> -->
    <PerformanceFAQ />
    <PerformanceCTA />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import PerformanceHero from '~/components/performance/PerformanceHero.vue'
import PerformanceFeatures from '~/components/performance/PerformanceFeatures.vue'
import PerformanceStats from '~/components/performance/PerformanceStats.vue'
import PerformanceDashboard from '~/components/performance/PerformanceDashboard.vue'
import PerformanceProcess from '~/components/performance/PerformanceProcess.vue'
import PerformanceIntegrations from '~/components/performance/PerformanceIntegrations.vue'
import PerformanceTestimonials from '~/components/performance/PerformanceTestimonials.vue'
import PerformancePricing from '~/components/performance/PerformancePricing.vue'
import PerformanceFAQ from '~/components/performance/PerformanceFAQ.vue'
import PerformanceCTA from '~/components/performance/PerformanceCTA.vue'

export default Vue.extend({
  name: 'PerformancePage',
  layout: 'IndexLayout',
  components: {
    PerformanceHero,
    PerformanceFeatures,
    PerformanceStats,
    PerformanceDashboard,
    PerformanceProcess,
    PerformanceIntegrations,
    PerformanceTestimonials,
    PerformancePricing,
    PerformanceFAQ,
    PerformanceCTA,
  },
  head() {
    return {
      title:
        'Performance Management Software | RadixHR - Transform Employee Growth',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            "Transform performance management with RadixHR's comprehensive solution. Features goal management, 360° feedback, automated reviews, analytics, career development, and recognition systems.",
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'performance management software, employee performance, goal tracking, 360 feedback, performance reviews, UAE performance management, Dubai HR performance',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content:
            'Performance Management Software | RadixHR - Transform Employee Growth',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content:
            'Drive employee growth with data-driven insights and streamlined reviews. Comprehensive performance management solution for modern businesses.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/product/performance',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content:
            'Performance Management Software | RadixHR - Transform Employee Growth',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            'Transform performance management with goal tracking, 360° feedback, automated reviews, and analytics.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.performance-page {
  @apply flex flex-col;
}
</style>
