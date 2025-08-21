<template>
  <div class="why-radixhr-page">
    <!-- Hero Section -->
    <WhyRadixHrHero />
    
    <!-- All Modules Section -->
    <AllModules />

    <!-- Performance Features Section -->
    <WhyRadixHrPerformance />

    <!-- Integration Section -->
    <!-- <IntegrationHome /> -->

    <!-- Security Section -->
    <WhyRadixHrSecurity />

    <!-- Call to Action Sections -->
    <!-- <WhyRadixHrCTA /> -->
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import WhyRadixHrHero from '~/components/whyRadixHr/WhyRadixHrHero.vue'
import WhyRadixHrPerformance from '~/components/whyRadixHr/WhyRadixHrPerformance.vue'
import WhyRadixHrSecurity from '~/components/whyRadixHr/WhyRadixHrSecurity.vue'
import WhyRadixHrCTA from '~/components/whyRadixHr/WhyRadixHrCTA.vue'
import AllModules from '~/components/whyRadixHr/AllModules.vue'
import IntegrationHome from '~/components/home/IntegrationHome.vue'

export default Vue.extend({
  layout: 'IndexLayout',
  head() {
    return {
      title:
        "Empower Your Business with RadixHR's Comprehensive Tools and Infrastructure Support",
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            "Set your business up for success with RadixHR's comprehensive suite of tools and infrastructure support. Empower your workforce to efficiently manage all organizational data and processes, regardless of their location. With RadixHR, you gain access to a robust system that ensures seamless operations and enables effective collaboration. Whether your team is in the office or working remotely, our solution equips you with the necessary tools to streamline workflows and maximize productivity. Trust RadixHR to provide the essential infrastructure and support needed for your business to thrive.",
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'Best HR Software in Duabi, HR Payroll Software in Duabi,Free HR Software for Dubai, easy HR Software Dubai, HR Management Software Dubai, HR & Payroll software Dubai, HR Payroll Software Dubai, HR Software Solutions Dubai, Best HR Solution for Small Business,  Cloud Based HR & Payroll Solution, People Management Solution In Dubai',
        },
        {
          name: 'canonical',
          content: 'https://radixhr.com/product/why-radixhr',
        },
        {
          hid: 'og:title',
          name: 'og:title',
          content:
            "Empower Your Business with RadixHR's Comprehensive Tools and Infrastructure Support",
        },
        {
          hid: 'og:description',
          name: 'og:description',
          content:
            "Set your business up for success with RadixHR's comprehensive suite of tools and infrastructure support. Empower your workforce to efficiently manage all organizational data and processes, regardless of their location. With RadixHR, you gain access to a robust system that ensures seamless operations and enables effective collaboration. Whether your team is in the office or working remotely, our solution equips you with the necessary tools to streamline workflows and maximize productivity. Trust RadixHR to provide the essential infrastructure and support needed for your business to thrive.",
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
            "Empower Your Business with RadixHR's Comprehensive Tools and Infrastructure Support",
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            "Set your business up for success with RadixHR's comprehensive suite of tools and infrastructure support. Empower your workforce to efficiently manage all organizational data and processes, regardless of their location. With RadixHR, you gain access to a robust system that ensures seamless operations and enables effective collaboration. Whether your team is in the office or working remotely, our solution equips you with the necessary tools to streamline workflows and maximize productivity. Trust RadixHR to provide the essential infrastructure and support needed for your business to thrive.",
        },
        {
          hid: 'twitter:url',
          name: 'twitter:url',
          content: 'https://radixhr.com/why-radixhr',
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
  components: { 
    WhyRadixHrHero,
    WhyRadixHrPerformance,
    WhyRadixHrSecurity,
    WhyRadixHrCTA,
    IntegrationHome, 
    AllModules 
  },
})
</script>

<style lang="postcss">
/* Why RadixHR Page Styles */
.why-radixhr-page {
  @apply bg-gray-50;
}

/* Additional global styles if needed */
.feature-icon-item {
  width: 15px;
  height: 15px;
  background-color: var(--primary-color);
  margin-right: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 100px;
  border-width: 1px;
}
</style>
