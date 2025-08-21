<template>
  <div class="holiday-lists-2024-page">
    <Holiday2024Banner />
    <Holiday2024Introduction />
    <Federal2024Holidays />
    <StateRegional2024Holidays />
    <CulturalReligious2024Holidays />
    <International2024Holidays />
    <Interactive2024Calendar />
    <Holiday2024PlanningGuide />
    <Digital2024HolidayManagement />
    <Resources2024Downloads />
    <Holiday2024CTASection />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Holiday2024Banner from '~/components/holidayLists2024/Holiday2024Banner.vue'
import Holiday2024Introduction from '~/components/holidayLists2024/Holiday2024Introduction.vue'
import Federal2024Holidays from '~/components/holidayLists2024/Federal2024Holidays.vue'
import StateRegional2024Holidays from '~/components/holidayLists2024/StateRegional2024Holidays.vue'
import CulturalReligious2024Holidays from '~/components/holidayLists2024/CulturalReligious2024Holidays.vue'
import International2024Holidays from '~/components/holidayLists2024/International2024Holidays.vue'
import Interactive2024Calendar from '~/components/holidayLists2024/Interactive2024Calendar.vue'
import Holiday2024PlanningGuide from '~/components/holidayLists2024/Holiday2024PlanningGuide.vue'
import Digital2024HolidayManagement from '~/components/holidayLists2024/Digital2024HolidayManagement.vue'
import Resources2024Downloads from '~/components/holidayLists2024/Resources2024Downloads.vue'
import Holiday2024CTASection from '~/components/holidayLists2024/Holiday2024CTASection.vue'

export default Vue.extend({
  name: 'HolidayLists2024Page',
  layout: 'IndexLayout',
  components: {
    Holiday2024Banner,
    Holiday2024Introduction,
    Federal2024Holidays,
    StateRegional2024Holidays,
    CulturalReligious2024Holidays,
    International2024Holidays,
    Interactive2024Calendar,
    Holiday2024PlanningGuide,
    Digital2024HolidayManagement,
    Resources2024Downloads,
    Holiday2024CTASection,
  },
  head() {
    return {
      title: 'Complete Holiday Lists 2024 | RadixHR - Holiday Calendar & Planning Guide',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Comprehensive 2024 holiday calendars for effective workforce planning. Complete guide with federal holidays, cultural celebrations, regional observances, and HR management tools for better employee satisfaction.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: '2024 holidays, holiday calendar, federal holidays, religious holidays, cultural celebrations, HR holiday planning, workforce management, employee holidays, holiday policy, holiday scheduling',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Complete Holiday Lists 2024 | RadixHR - Holiday Calendar & Planning Guide',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'Comprehensive 2024 holiday calendars for effective workforce planning. Complete guide with federal holidays, cultural celebrations, regional observances, and HR management tools.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/holiday-lists-2024',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Complete Holiday Lists 2024 | RadixHR - Holiday Calendar & Planning Guide',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: 'Comprehensive 2024 holiday calendars for effective workforce planning. Federal holidays, cultural celebrations, and HR management tools.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.holiday-lists-2024-page {
  @apply flex flex-col;
}
</style>