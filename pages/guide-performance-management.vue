<template>
  <div class="guide-performance-management-page">
    <GuidePerformanceBanner />
    <GuidePerformanceIntro />
    <GuidePerformanceFundamentals />
    <GuidePerformanceReviews />
    <GuidePerformanceGoals />
    <GuidePerformanceMetrics />
    <GuidePerformanceDevelopment />
    <GuidePerformanceImprovement />
    <GuidePerformanceTechnology />
    <GuidePerformanceChallenges />
    <GuidePerformanceContactCTA />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import GuidePerformanceBanner from '~/components/guidePerformance/GuidePerformanceBanner.vue'
import GuidePerformanceIntro from '~/components/guidePerformance/GuidePerformanceIntro.vue'
import GuidePerformanceFundamentals from '~/components/guidePerformance/GuidePerformanceFundamentals.vue'
import GuidePerformanceReviews from '~/components/guidePerformance/GuidePerformanceReviews.vue'
import GuidePerformanceGoals from '~/components/guidePerformance/GuidePerformanceGoals.vue'
import GuidePerformanceMetrics from '~/components/guidePerformance/GuidePerformanceMetrics.vue'
import GuidePerformanceDevelopment from '~/components/guidePerformance/GuidePerformanceDevelopment.vue'
import GuidePerformanceImprovement from '~/components/guidePerformance/GuidePerformanceImprovement.vue'
import GuidePerformanceTechnology from '~/components/guidePerformance/GuidePerformanceTechnology.vue'
import GuidePerformanceChallenges from '~/components/guidePerformance/GuidePerformanceChallenges.vue'
import GuidePerformanceContactCTA from '~/components/guidePerformance/GuidePerformanceContactCTA.vue'

export default Vue.extend({
  name: 'GuidePerformanceManagementPage',
  layout: 'IndexLayout',
  components: {
    GuidePerformanceBanner,
    GuidePerformanceIntro,
    GuidePerformanceFundamentals,
    GuidePerformanceReviews,
    GuidePerformanceGoals,
    GuidePerformanceMetrics,
    GuidePerformanceDevelopment,
    GuidePerformanceImprovement,
    GuidePerformanceTechnology,
    GuidePerformanceChallenges,
    GuidePerformanceContactCTA,
  },
  head() {
    return {
      title: 'Complete Guide to Performance Management | RadixHR - UAE HR Solutions',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Comprehensive guide to performance management for UAE businesses. Learn about performance reviews, goal setting, KPIs, employee development, and best practices for effective HR performance management with RadixHR solutions.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'performance management guide, UAE performance reviews, employee performance tracking, KPI management, goal setting, OKRs, performance improvement plans, employee development, 360 feedback, performance analytics, RadixHR performance management',
        },
        {
          hid: 'canonical',
          name: 'canonical',
          content: 'https://radixhr.com/guide-performance-management',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content:
            'Complete Guide to Performance Management | RadixHR - UAE HR Solutions',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content:
            'Comprehensive guide to performance management for UAE businesses. Learn about performance reviews, goal setting, KPIs, employee development, and best practices for effective HR performance management.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'article',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/guide-performance-management',
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: 'https://radixhr.com/images/guidePerformanceManagement-IMG2.png',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Complete Guide to Performance Management | RadixHR',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            'Comprehensive guide to performance management for UAE businesses. Learn about performance reviews, goal setting, KPIs, and best practices with RadixHR.',
        },
        {
          hid: 'twitter:image',
          name: 'twitter:image',
          content: 'https://radixhr.com/images/guidePerformanceManagement-IMG2.png',
        },
      ],
      script: [
        {
          type: 'application/ld+json',
          json: {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'Complete Guide to Performance Management',
            description:
              'Comprehensive guide to performance management for UAE businesses covering performance reviews, goal setting, KPIs, and best practices.',
            author: {
              '@type': 'Organization',
              name: 'RadixHR',
            },
            publisher: {
              '@type': 'Organization',
              name: 'RadixHR',
              logo: {
                '@type': 'ImageObject',
                url: 'https://radixhr.com/logo.png',
              },
            },
            datePublished: new Date().toISOString(),
            dateModified: new Date().toISOString(),
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': 'https://radixhr.com/guide-performance-management',
            },
          },
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.guide-performance-management-page {
  @apply flex flex-col;
}
</style>