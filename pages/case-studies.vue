<template>
  <div class="case-studies-page">
    <CaseStudiesHero />
    <CaseStudiesFilter />
    <CaseStudiesGrid />
    <CaseStudiesTestimonials />
    <CaseStudiesMetrics />
    <CaseStudiesDownload />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import CaseStudiesHero from '~/components/case-studies/CaseStudiesHero.vue'
import CaseStudiesFilter from '~/components/case-studies/CaseStudiesFilter.vue'
import CaseStudiesGrid from '~/components/case-studies/CaseStudiesGrid.vue'
import CaseStudiesTestimonials from '~/components/case-studies/CaseStudiesTestimonials.vue'
import CaseStudiesMetrics from '~/components/case-studies/CaseStudiesMetrics.vue'
import CaseStudiesDownload from '~/components/case-studies/CaseStudiesDownload.vue'

export default Vue.extend({
  name: 'CaseStudiesPage',
  layout: 'IndexLayout',
  components: {
    CaseStudiesHero,
    CaseStudiesFilter,
    CaseStudiesGrid,
    CaseStudiesTestimonials,
    CaseStudiesMetrics,
    CaseStudiesDownload,
  },
})
</script>

<style lang="postcss">
.case-studies-page {
  @apply flex flex-col;
}
</style>