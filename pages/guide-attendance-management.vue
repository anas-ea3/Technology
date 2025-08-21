<template>
  <div class="guide-attendance-management">
    <GuideAttendanceBanner />
    <GuideAttendanceIntro />
    <GuideAttendanceTypes />
    <GuideAttendanceFeatures />
    <GuideAttendanceBestPractices />
    <GuideAttendanceChallenges />
    <GuideAttendanceTechnology />
    <!-- <GuideAttendanceContactCTA /> -->
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import GuideAttendanceBanner from '~/components/guideAttendance/GuideAttendanceBanner.vue'
import GuideAttendanceIntro from '~/components/guideAttendance/GuideAttendanceIntro.vue'
import GuideAttendanceTypes from '~/components/guideAttendance/GuideAttendanceTypes.vue'
import GuideAttendanceFeatures from '~/components/guideAttendance/GuideAttendanceFeatures.vue'
import GuideAttendanceBestPractices from '~/components/guideAttendance/GuideAttendanceBestPractices.vue'
import GuideAttendanceChallenges from '~/components/guideAttendance/GuideAttendanceChallenges.vue'
import GuideAttendanceTechnology from '~/components/guideAttendance/GuideAttendanceTechnology.vue'
import GuideAttendanceContactCTA from '~/components/guideAttendance/GuideAttendanceContactCTA.vue'

export default Vue.extend({
  name: 'GuideAttendanceManagementPage',
  layout: 'IndexLayout',
  components: {
    GuideAttendanceBanner,
    GuideAttendanceIntro,
    GuideAttendanceTypes,
    GuideAttendanceFeatures,
    GuideAttendanceBestPractices,
    GuideAttendanceChallenges,
    GuideAttendanceTechnology,
    GuideAttendanceContactCTA,
  },
  head() {
    return {
      title: 'Complete Guide to Attendance Management | RadixHR - Modern Workforce Solutions',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Comprehensive guide to attendance management systems: types, features, best practices, and implementation strategies. Learn about biometric, GPS, and digital solutions for modern workforces.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'attendance management, time tracking, employee attendance, biometric attendance, GPS tracking, digital attendance, workforce management, attendance software, time clock, UAE attendance solutions',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Complete Guide to Attendance Management | RadixHR - Modern Workforce Solutions',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'Comprehensive guide to attendance management systems: types, features, best practices, and implementation strategies. Learn about biometric, GPS, and digital solutions for modern workforces.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'article',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/guide-attendance-management',
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: 'https://radixhr.com/images/guide-attendance-management-og.jpg',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Complete Guide to Attendance Management | RadixHR',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: 'Learn about modern attendance management systems: biometric, GPS, digital solutions, best practices & implementation strategies.',
        },
        {
          hid: 'article:published_time',
          property: 'article:published_time',
          content: '2024-01-15T00:00:00Z',
        },
        {
          hid: 'article:modified_time',
          property: 'article:modified_time',
          content: '2024-01-15T00:00:00Z',
        },
        {
          hid: 'article:author',
          property: 'article:author',
          content: 'RadixHR Team',
        },
        {
          hid: 'article:section',
          property: 'article:section',
          content: 'HR Technology',
        },
        {
          hid: 'article:tag',
          property: 'article:tag',
          content: 'attendance management, time tracking, HR technology',
        },
      ],
      link: [
        {
          hid: 'canonical',
          rel: 'canonical',
          href: 'https://radixhr.com/guide-attendance-management',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.guide-attendance-management {
  @apply flex flex-col;
}
</style>