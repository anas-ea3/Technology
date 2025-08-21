<template>
  <div class="holiday-lists-2025-page">
    <Holiday2025Banner />
    <Holiday2025Introduction />
    <Federal2025Holidays />
    <Cultural2025Holidays />
    <Holiday2025CTASection />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Holiday2025Banner from '~/components/holidayLists2025/Holiday2025Banner.vue'
import Holiday2025Introduction from '~/components/holidayLists2025/Holiday2025Introduction.vue'
import Federal2025Holidays from '~/components/holidayLists2025/Federal2025Holidays.vue'
import Cultural2025Holidays from '~/components/holidayLists2025/Cultural2025Holidays.vue'
import Holiday2025CTASection from '~/components/holidayLists2025/Holiday2025CTASection.vue'

export default Vue.extend({
  name: 'HolidayLists2025Page',
  layout: 'IndexLayout',
  components: {
    Holiday2025Banner,
    Holiday2025Introduction,
    Federal2025Holidays,
    Cultural2025Holidays,
    Holiday2025CTASection,
  },
  head() {
    return {
      title: 'Complete Holiday Lists 2025 | RadixHR - UAE Holiday Calendar & Planning Guide',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Comprehensive 2025 holiday calendars for UAE workforce planning. Complete guide with UAE federal holidays, cultural celebrations, regional observances, and HR management tools for better employee satisfaction.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: '2025 holidays, UAE holiday calendar, federal holidays, religious holidays, cultural celebrations, HR holiday planning, workforce management, employee holidays, UAE labor law, holiday policy',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Complete Holiday Lists 2025 | RadixHR - UAE Holiday Calendar & Planning Guide',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'Comprehensive 2025 holiday calendars for UAE workforce planning. Complete guide with UAE federal holidays, cultural celebrations, regional observances, and HR management tools.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/holiday-lists-2025',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Complete Holiday Lists 2025 | RadixHR - UAE Holiday Calendar & Planning Guide',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: 'Comprehensive 2025 holiday calendars for UAE workforce planning. Federal holidays, cultural celebrations, and HR management tools.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss" scoped>
.holiday-lists-2025-page {
  @apply flex flex-col;
}
</style>