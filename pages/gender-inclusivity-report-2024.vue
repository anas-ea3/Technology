<template>
  <div class="gender-inclusivity-report-page">
    <GenderReportBanner />
    <GenderReportKeyStatistics />
    <GenderReportExecutiveSummary />
    <GenderReportSections />
    <GenderReportVisualData />
    <GenderReportActionItems />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import GenderReportBanner from '~/components/genderReport/GenderReportBanner.vue'
import GenderReportKeyStatistics from '~/components/genderReport/GenderReportKeyStatistics.vue'
import GenderReportExecutiveSummary from '~/components/genderReport/GenderReportExecutiveSummary.vue'
import GenderReportSections from '~/components/genderReport/GenderReportSections.vue'
import GenderReportVisualData from '~/components/genderReport/GenderReportVisualData.vue'
import GenderReportActionItems from '~/components/genderReport/GenderReportActionItems.vue'

export default Vue.extend({
  name: 'GenderInclusivityReport2024',
  layout: 'IndexLayout',
  components: {
    GenderReportBanner,
    GenderReportKeyStatistics,
    GenderReportExecutiveSummary,
    GenderReportSections,
    GenderReportVisualData,
    GenderReportActionItems,
  },
  head() {
    return {
      title: 'Gender Inclusivity Report 2024 | RadixHR - Building Equitable Workplaces',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Comprehensive Gender Inclusivity Report 2024 analyzing workplace equality trends, pay equity metrics, and actionable insights for building diverse and inclusive organizational cultures.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'gender inclusivity, workplace equality, diversity report, pay equity, inclusive workplace, gender diversity, leadership diversity, workplace inclusion, HR analytics, diversity metrics',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Gender Inclusivity Report 2024 | RadixHR - Building Equitable Workplaces',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'Comprehensive analysis of gender inclusivity trends and actionable insights for fostering diverse and inclusive organizational cultures across global markets.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/gender-inclusivity-report-2024',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Gender Inclusivity Report 2024 | RadixHR',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: 'Comprehensive analysis of gender inclusivity trends and insights for building equitable workplaces.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss" scoped>
.gender-inclusivity-report-page {
  @apply flex flex-col;
}
</style>