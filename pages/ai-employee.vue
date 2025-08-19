<template>
  <div class="ai-employee-page">
    <!-- Hero Section -->
    <AiEmployeeHero />
    
    <!-- AI Capabilities Showcase -->
    <AiEmployeeShowcase />
    
    <!-- Features Section -->
    <AiEmployeeFeatures />
    
    <!-- AI vs Traditional Comparison -->
    <AiEmployeeComparison />
    
    <!-- Benefits Section -->
    <AiEmployeeBenefits />
    
    <!-- Customer Success Stories -->
    <AiEmployeeTestimonials />
    
    <!-- Technical Specifications -->
    <AiEmployeeSpecs />
    
    <!-- Call to Action Section -->
    <!-- <AiEmployeeCTA /> -->
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import AiEmployeeHero from '~/components/aiEmployee/AiEmployeeHero.vue'
import AiEmployeeFeatures from '~/components/aiEmployee/AiEmployeeFeatures.vue'
import AiEmployeeBenefits from '~/components/aiEmployee/AiEmployeeBenefits.vue'
import AiEmployeeCTA from '~/components/aiEmployee/AiEmployeeCTA.vue'

export default Vue.extend({
  layout: 'IndexLayout',
  head() {
    return {
      title: "AI Employee - Intelligent HR Assistant | RadixHR",
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: "Meet your AI Employee - RadixHR's intelligent HR assistant that automates tasks, provides insights, and enhances productivity. Experience the future of HR management with AI-powered solutions.",
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'AI Employee, HR AI Assistant, Artificial Intelligence HR, Automated HR Tasks, AI HR Solutions, Smart HR Management, AI-Powered HR, RadixHR AI',
        },
        {
          name: 'canonical',
          content: 'https://radixhr.com/ai-employee',
        },
        {
          hid: 'og:title',
          name: 'og:title',
          content: "AI Employee - Intelligent HR Assistant | RadixHR",
        },
        {
          hid: 'og:description',
          name: 'og:description',
          content: "Meet your AI Employee - RadixHR's intelligent HR assistant that automates tasks, provides insights, and enhances productivity. Experience the future of HR management with AI-powered solutions.",
        },
        {
          hid: 'og:image',
          name: 'og:image',
          content: 'https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets/radix-logo-icon.png',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: "AI Employee - Intelligent HR Assistant | RadixHR",
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: "Meet your AI Employee - RadixHR's intelligent HR assistant that automates tasks, provides insights, and enhances productivity. Experience the future of HR management with AI-powered solutions.",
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
    AiEmployeeHero,
    AiEmployeeFeatures,
    AiEmployeeBenefits,
    AiEmployeeCTA,
    AiEmployeeShowcase: () => import('~/components/aiEmployee/AiEmployeeShowcase.vue'),
    AiEmployeeComparison: () => import('~/components/aiEmployee/AiEmployeeComparison.vue'),
    AiEmployeeTestimonials: () => import('~/components/aiEmployee/AiEmployeeTestimonials.vue'),
    AiEmployeeSpecs: () => import('~/components/aiEmployee/AiEmployeeSpecs.vue')
  },
})
</script>

<style lang="postcss">
/* AI Employee Page Styles */
.ai-employee-page {
  @apply bg-gray-50;
}
</style>