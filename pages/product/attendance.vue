<template>
  <div class="attendance-page">
    <AttendanceBanner />
    <AttendanceFeatures />
    <AttendanceCTA />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import AttendanceBanner from '~/components/attendance/AttendanceBanner.vue'
import AttendanceFeatures from '~/components/attendance/AttendanceFeatures.vue'
import AttendanceCTA from '~/components/attendance/AttendanceCTA.vue'

export default Vue.extend({
  name: 'AttendancePage',
  layout: 'IndexLayout',
  components: {
    AttendanceBanner,
    AttendanceFeatures,
    AttendanceCTA,
  },
  head() {
    return {
      title: 'Attendance Management System | RadixHR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            "Optimize attendance management in UAE with RadixHR's advanced attendance system software. Streamline workforce tracking, automate attendance calculations, and enhance productivity. Discover the power of RadixHR's tailored attendance system software designed for businesses in UAE. Revolutionize your workforce management and drive success with RadixHR, a trusted name in HR technology solutions in UAE.",
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'Attendance system UAE, Employee attendance management UAE, Time and attendance solutions UAE, Biometric attendance system UAE, Cloud-based attendance system UAE, Mobile attendance app UAE, HR attendance software UAE, Attendance tracking system UAE, Automated attendance system UAE, Real-time attendance monitoring UAE, Employee time clock UAE, Geofencing attendance system UAE, Facial recognition attendance system UAE, RFID attendance system UAE, UAE attendance management software',
        },
        {
          hid: 'canonical',
          name: 'canonical',
          content: 'https://radixhr.com/product/attendance',
        },
        {
          hid: 'og:title',
          name: 'og:title',
          content: 'Attendance Management System | RadixHR',
        },
        {
          hid: 'og:description',
          name: 'og:description',
          content:
            "Optimize attendance management in UAE with RadixHR's advanced attendance system software. Streamline workforce tracking, automate attendance calculations, and enhance productivity. Discover the power of RadixHR's tailored attendance system software designed for businesses in UAE. Revolutionize your workforce management and drive success with RadixHR, a trusted name in HR technology solutions in UAE.",
        },
        {
          hid: 'og:url',
          name: 'og:url',
          content: 'https://radixhr.com/product/attendance',
        },
        {
          hid: 'og:image',
          name: 'og:image',
          content:
            'https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets/radix-logo-icon.png',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Attendance Management System | RadixHR',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            "Optimize attendance management in UAE with RadixHR's advanced attendance system software. Streamline workforce tracking, automate attendance calculations, and enhance productivity. Discover the power of RadixHR's tailored attendance system software designed for businesses in UAE. Revolutionize your workforce management and drive success with RadixHR, a trusted name in HR technology solutions in UAE.",
        },
        {
          hid: 'twitter:url',
          name: 'twitter:url',
          content: 'https://radixhr.com/product/attendance',
        },
        {
          hid: 'twitter:image',
          name: 'twitter:image',
          content:
            'https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets/radix-logo-icon.png',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
      ],
    }
  },
  props: {
    title: {
      type: String,
    },
  },
})
</script>

<style lang="postcss">
.attendance-page {
  @apply flex flex-col;
}
</style>
