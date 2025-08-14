<template>
  <div class="leave-management-page">
    <LeaveManagementBanner />
    <LeaveManagementFeatures />
    <LeaveManagementMoreFeatures />
    <LeaveManagementCTA />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import LeaveManagementBanner from '~/components/leaveManagement/LeaveManagementBanner.vue'
import LeaveManagementFeatures from '~/components/leaveManagement/LeaveManagementFeatures.vue'
import LeaveManagementMoreFeatures from '~/components/leaveManagement/LeaveManagementMoreFeatures.vue'
import LeaveManagementCTA from '~/components/leaveManagement/LeaveManagementCTA.vue'

export default Vue.extend({
  name: 'LeaveManagementPage',
  layout: 'IndexLayout',
  components: {
    LeaveManagementBanner,
    LeaveManagementFeatures,
    LeaveManagementMoreFeatures,
    LeaveManagementCTA,
  },
  head() {
    return {
      title: 'Leave management | RadixHR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            "Streamline your leave management process with RadixHR's efficient and user-friendly leave management system. Simplify the submission of leave requests for both employees and management in the UAE. Enjoy complete transparency as management gains insight into their employees' leave and schedules. Experience the convenience and ease of RadixHR's leave management system, ensuring efficient tracking and seamless coordination of leave requests in your organization.",
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'Leave management system UAE, Employee leave tracking UAE, Submit leave requests UAE, Transparent leave management UAE, Employee scheduling UAE, Efficient leave management UAE, User-friendly leave system UAE, Streamlined leave coordination UAE, Leave tracking software UAE, Centralized leave management UAE, Simplified leave request process UAE, Employee absence management UAE, Leave and schedule visibility UAE, Organizational leave coordination UAE, Automated leave management UAE',
        },
        {
          name: 'canonical',
          content: 'https://radixhr.com/product/leave-management',
        },
        {
          hid: 'og:title',
          name: 'og:title',
          content: 'Leave management | RadixHR',
        },
        {
          hid: 'og:description',
          name: 'og:description',
          content:
            "Streamline your leave management process with RadixHR's efficient and user-friendly leave management system. Simplify the submission of leave requests for both employees and management in the UAE. Enjoy complete transparency as management gains insight into their employees' leave and schedules. Experience the convenience and ease of RadixHR's leave management system, ensuring efficient tracking and seamless coordination of leave requests in your organization.",
        },
        {
          hid: 'og:url',
          name: 'og:url',
          content: 'https://radixhr.com/product/leave-management',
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
          content: 'Leave management | RadixHR',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            "Streamline your leave management process with RadixHR's efficient and user-friendly leave management system. Simplify the submission of leave requests for both employees and management in the UAE. Enjoy complete transparency as management gains insight into their employees' leave and schedules. Experience the convenience and ease of RadixHR's leave management system, ensuring efficient tracking and seamless coordination of leave requests in your organization.",
        },
        {
          hid: 'twitter:url',
          name: 'twitter:url',
          content: 'https://radixhr.com/product/leave-management',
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
.leave-management-page {
  @apply flex flex-col;
}

/* Global gradient text fallback for production */
.text-gradient-safe {
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #9333ea !important; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #9333ea !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #9333ea !important;
  }
}

/* Force color for production environments - ensures gradient text works or falls back properly */
.text-gradient-safe {
  color: #9333ea !important;
  background: linear-gradient(135deg, #9333ea, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Light gradient variant */
.text-gradient-light {
  background: linear-gradient(135deg, #ffffff, #f3e8ff);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #ffffff !important; /* Fallback color for browsers that don't support gradient text */
}

@supports not (background-clip: text) {
  .text-gradient-light {
    color: #ffffff !important;
    background: none !important;
  }
}
</style>
