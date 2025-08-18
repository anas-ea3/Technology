<template>
  <div class="about">
    <AboutHeroSection />
    <CompanyStory />
    <MissionVision />
    <TeamSection />
    <CompanyStats />
    <ValuesSection />
    <ContactCTA />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import AboutHeroSection from '~/components/about/AboutHeroSection.vue'
import CompanyStory from '~/components/about/CompanyStory.vue'
import MissionVision from '~/components/about/MissionVision.vue'
import TeamSection from '~/components/about/TeamSection.vue'
import CompanyStats from '~/components/about/CompanyStats.vue'
import ValuesSection from '~/components/about/ValuesSection.vue'
import ContactCTA from '~/components/about/ContactCTA.vue'

export default Vue.extend({
  name: 'AboutPage',
  layout: 'IndexLayout',
  components: {
    AboutHeroSection,
    CompanyStory,
    MissionVision,
    TeamSection,
    CompanyStats,
    ValuesSection,
    ContactCTA,
  },
})
</script>

<style lang="postcss">
.about {
  background: #f5f6fa;
}
</style>