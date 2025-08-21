<template>
  <div class="guide-leave-management-page">
    <GuideLeaveBanner />
    <GuideLeaveIntro />
    <GuideLeaveTypes />
    <GuideLeaveAccrual />
    <GuideLeaveWorkflows />
    <GuideLeaveCompliance />
    <GuideLeaveBestPractices />
    <GuideLeaveTechnology />
    <GuideLeaveChallenges />
    <GuideLeaveResources />
    <!-- <GuideLeaveContactCTA /> -->
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import GuideLeaveBanner from '~/components/guideLeave/GuideLeaveBanner.vue'
import GuideLeaveIntro from '~/components/guideLeave/GuideLeaveIntro.vue'
import GuideLeaveTypes from '~/components/guideLeave/GuideLeaveTypes.vue'
import GuideLeaveAccrual from '~/components/guideLeave/GuideLeaveAccrual.vue'
import GuideLeaveWorkflows from '~/components/guideLeave/GuideLeaveWorkflows.vue'
import GuideLeaveCompliance from '~/components/guideLeave/GuideLeaveCompliance.vue'
import GuideLeaveBestPractices from '~/components/guideLeave/GuideLeaveBestPractices.vue'
import GuideLeaveTechnology from '~/components/guideLeave/GuideLeaveTechnology.vue'
import GuideLeaveChallenges from '~/components/guideLeave/GuideLeaveChallenges.vue'
import GuideLeaveResources from '~/components/guideLeave/GuideLeaveResources.vue'
import GuideLeaveContactCTA from '~/components/guideLeave/GuideLeaveContactCTA.vue'

export default Vue.extend({
  name: 'GuideLeaveManagementPage',
  layout: 'IndexLayout',
  components: {
    GuideLeaveBanner,
    GuideLeaveIntro,
    GuideLeaveTypes,
    GuideLeaveAccrual,
    GuideLeaveWorkflows,
    GuideLeaveCompliance,
    GuideLeaveBestPractices,
    GuideLeaveTechnology,
    GuideLeaveChallenges,
    GuideLeaveResources,
    GuideLeaveContactCTA,
  },
  head() {
    return {
      title: 'Complete Guide to Leave Management | RadixHR - UAE HR Solutions',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Comprehensive guide to leave management for UAE businesses. Learn about leave policies, accrual systems, compliance requirements, and best practices for effective HR leave management with RadixHR solutions.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'leave management guide, UAE leave policies, employee leave system, leave accrual, leave compliance, HR leave management, leave request workflow, annual leave UAE, sick leave policies, maternity leave UAE, RadixHR leave management',
        },
        {
          hid: 'canonical',
          name: 'canonical',
          content: 'https://radixhr.com/guide-leave-management',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content:
            'Complete Guide to Leave Management | RadixHR - UAE HR Solutions',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content:
            'Comprehensive guide to leave management for UAE businesses. Learn about leave policies, accrual systems, compliance requirements, and best practices for effective HR leave management.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'article',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/guide-leave-management',
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: 'https://radixhr.com/images/GuideleaveManagement-IMG1.png',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Complete Guide to Leave Management | RadixHR',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            'Comprehensive guide to leave management for UAE businesses. Learn about policies, compliance, and best practices with RadixHR.',
        },
        {
          hid: 'twitter:image',
          name: 'twitter:image',
          content: 'https://radixhr.com/images/GuideleaveManagement-IMG1.png',
        },
      ],
      script: [
        {
          type: 'application/ld+json',
          json: {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'Complete Guide to Leave Management',
            description:
              'Comprehensive guide to leave management for UAE businesses covering policies, compliance, and best practices.',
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
              '@id': 'https://radixhr.com/guide-leave-management',
            },
          },
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.guide-leave-management-page {
  @apply flex flex-col;
}
</style>
