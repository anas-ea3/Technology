<template>
  <div class="self-service-page">
    <!-- Hero Section -->
    <SelfServiceHero />
    
    <!-- Statistics Section -->
    <SelfServiceStats />
    
    <!-- Feature Grid -->
    <SelfServiceFeatures />
    
    <!-- Interactive Charts -->
    <SelfServiceCharts />
    
    <!-- Workflow Steps -->
    <SelfServiceWorkflow />
    
    <!-- ROI Calculator -->
    <SelfServiceROI />
    
    <!-- Integration Diagram -->
    <SelfServiceIntegrations />
    
    <!-- Testimonials -->
    <!-- <SelfServiceTestimonials /> -->
    
    <!-- Call to Action -->
    <SelfServiceCTA />

    <!-- Footer -->
    <Footer />

  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Footer from '~/components/Footer.vue';

export default Vue.extend({
  name: 'SelfServicePage',
  head() {
    return {
      title: 'Self-Service HR Portal - RadixHR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Empower your employees with RadixHR\'s Self-Service Portal. Access payroll, leave management, personal information, and more with our intuitive employee portal.'
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'employee self-service, HR portal, payroll access, leave management, employee portal, UAE, Dubai, HRMS'
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Self-Service HR Portal - RadixHR'
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content:
            'Empower your employees with RadixHR\'s Self-Service Portal. Access payroll, leave management, personal information, and more with our intuitive employee portal.'
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website'
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image'
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
.self-service-page {
  min-height: 100vh;
}
</style>