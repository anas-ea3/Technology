<template>
  <div class="holiday-lists-page">
    <HolidayBanner />
    <HolidayIntroduction />
    <FederalHolidays />
    <StateRegionalHolidays />
    <CulturalReligiousHolidays />
    <InternationalHolidays />
    <HolidayPlanningGuide />
    <DigitalHolidayManagement />
    <VisualElements />
    <ResourcesDownloads />
    <HolidayCTASection />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import HolidayBanner from '~/components/holidayLists/HolidayBanner.vue'
import HolidayIntroduction from '~/components/holidayLists/HolidayIntroduction.vue'
import FederalHolidays from '~/components/holidayLists/FederalHolidays.vue'
import StateRegionalHolidays from '~/components/holidayLists/StateRegionalHolidays.vue'
import CulturalReligiousHolidays from '~/components/holidayLists/CulturalReligiousHolidays.vue'
import InternationalHolidays from '~/components/holidayLists/InternationalHolidays.vue'
import HolidayPlanningGuide from '~/components/holidayLists/HolidayPlanningGuide.vue'
import DigitalHolidayManagement from '~/components/holidayLists/DigitalHolidayManagement.vue'
import VisualElements from '~/components/holidayLists/VisualElements.vue'
import ResourcesDownloads from '~/components/holidayLists/ResourcesDownloads.vue'
import HolidayCTASection from '~/components/holidayLists/HolidayCTASection.vue'

export default Vue.extend({
  name: 'HolidayLists2023Page',
  layout: 'IndexLayout',
  components: {
    HolidayBanner,
    HolidayIntroduction,
    FederalHolidays,
    StateRegionalHolidays,
    CulturalReligiousHolidays,
    InternationalHolidays,
    HolidayPlanningGuide,
    DigitalHolidayManagement,
    VisualElements,
    ResourcesDownloads,
    HolidayCTASection,
  },
  head() {
    return {
      title: 'Complete Holiday Lists 2023 | RadixHR - Holiday Calendar & Planning Guide',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Comprehensive 2023 holiday calendars for effective workforce planning. Complete guide with federal holidays, cultural celebrations, regional observances, and HR management tools for better employee satisfaction.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: '2023 holidays, holiday calendar, federal holidays, religious holidays, cultural celebrations, HR holiday planning, workforce management, employee holidays, holiday policy, holiday scheduling',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Complete Holiday Lists 2023 | RadixHR - Holiday Calendar & Planning Guide',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'Comprehensive 2023 holiday calendars for effective workforce planning. Complete guide with federal holidays, cultural celebrations, regional observances, and HR management tools.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/holiday-lists-2023',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Complete Holiday Lists 2023 | RadixHR - Holiday Calendar & Planning Guide',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: 'Comprehensive 2023 holiday calendars for effective workforce planning. Federal holidays, cultural celebrations, and HR management tools.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.holiday-lists-page {
  @apply flex flex-col;
}
</style>