<template>
  <div class="engagement-page">
    <!-- Hero Section -->
    <EngagementHero />
    
    <!-- What is Employee Engagement Section -->
    <EngagementIntro />
    
    <!-- Our Engagement Services -->
    <EngagementServices />
    
    <!-- Why Choose RadixHR Section -->
    <EngagementBenefits />
    
    <!-- Engagement Process -->
    <EngagementProcess />
    
    <!-- Success Stories -->
    <EngagementResults />
    
    <!-- Features & Tools -->
    <EngagementFeatures />
    
    <!-- Industries We Serve -->
    <EngagementIndustries />
    
    <!-- Call to Action -->
    <EngagementCTA />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'EngagementPage',
  layout: 'IndexLayout',
  head() {
    return {
      title: 'Employee Engagement Solutions | RadixHR - Transform Your Workplace Culture',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Transform your workplace culture with RadixHR\'s data-driven employee engagement solutions. Boost productivity, retention, and satisfaction with proven engagement strategies.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'employee engagement, workplace culture, employee satisfaction, engagement surveys, retention strategies, UAE engagement solutions, Dubai employee engagement',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content:
            'Employee Engagement Solutions | RadixHR - Transform Your Workplace Culture',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content:
            'Data-driven engagement strategies that boost productivity, retention, and employee satisfaction. Comprehensive engagement solutions tailored for your organization.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/product/engagement',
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
            'Employee Engagement Solutions | RadixHR - Transform Your Workplace Culture',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            'Transform workplace culture with data-driven engagement strategies, surveys, and proven methodologies.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.engagement-page {
  @apply flex flex-col;
}
</style>