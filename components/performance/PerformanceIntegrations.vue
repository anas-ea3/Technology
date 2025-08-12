<template>
  <section class="performance-integrations-section py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Seamless
          <span class="text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Integrations
          </span>
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Connect with your favorite tools and platforms for a unified workflow experience.
        </p>
      </div>

      <!-- Integration Logos Grid -->
      <div class="integrations-grid grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
        <div v-for="(integration, index) in integrations" :key="integration.name" 
             class="integration-logo flex items-center justify-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300"
             :style="{ animationDelay: (index * 100) + 'ms' }">
          <img :src="integration.logo" :alt="integration.name" class="h-8 w-auto opacity-70 hover:opacity-100 transition-opacity duration-300">
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PerformanceIntegrations',
  data() {
    return {
      integrations: [
        { name: 'Slack', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg' },
        { name: 'Microsoft Teams', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg' },
        { name: 'Google Workspace', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Google_Workspace_Logo.svg' },
        { name: 'Outlook', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Microsoft_Office_Outlook_%282018%E2%80%93present%29.svg' },
        { name: 'Zoom', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Zoom_Communications_Logo.svg' },
        { name: 'Salesforce', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg' },
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
.integration-logo {
  opacity: 0;
  transform: translateY(20px);
  animation: logo-appear 0.6s ease-out forwards;
}

@keyframes logo-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>