<template>
  <div class="home">
    <HomeBanner />
    <ClientLogos />
    <AIEmployeeSection />
    <HRPayrollSuite />
    <IndustryUsageSection />
    <SecurityPrivacySection />
    <AIInsightsAnalytics />
    <!-- <IntegrationHome /> -->
    <HomeBlogs />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import HomeBanner from '~/components/home/HomeBanner.vue'
import ClientLogos from '~/components/home/ClientLogos.vue'
import AIEmployeeSection from '~/components/home/AIEmployeeSection.vue'
import HRPayrollSuite from '~/components/home/HRPayrollSuite.vue'
import IndustryUsageSection from '~/components/home/IndustryUsageSection.vue'
import SecurityPrivacySection from '~/components/home/SecurityPrivacySection.vue'
import AIInsightsAnalytics from '~/components/home/AIInsightsAnalytics.vue'
import IntegrationHome from '~/components/home/IntegrationHome.vue'
import HomeBlogs from '~/components/home/HomeBlogs.vue'

export default Vue.extend({
  name: 'IndexPage',
  layout: 'IndexLayout',
  components: {
    HomeBanner,
    ClientLogos,
    AIEmployeeSection,
    HRPayrollSuite,
    IndustryUsageSection,
    SecurityPrivacySection,
    AIInsightsAnalytics,
    IntegrationHome,
    HomeBlogs,
  },
})
</script>

<style lang="postcss">
.home-pricing {
  padding: 100px 0px;
  @apply flex flex-col items-center justify-center;
  background: #f5f6fa;
}

.home-pricing h2 {
  color: var(--primary-color);
  font-weight: 500;
  @apply mb-1;
}

.home-pricing h1 {
  @apply text-4xl text-center mb-4;
  font-weight: 500;
  max-width: 500px;
}
</style>
