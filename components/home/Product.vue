<template>
  <div class="product page-section">
    <div class="product-overview">
      <div class="text-center product-header">
        <h1 class="mb-4">
          One stop shop for all your
          <br />
          HR needs
        </h1>
        <p class="text-gray-500">
          Managing attendance, payroll, workflows, and documents has never been
          easier with RadixHR's all-in-one platform
        </p>

        <NuxtLink
          to="/why-radixhr"
          class="my-5 inline-block underline text-center"
          >Learn More</NuxtLink
        >
      </div>
      <div class="m-auto container">
        <div
          class="
            product-overview-list
            flex flex-wrap
            items-center
            justify-center
          "
        >
          <div
            class="product-overview-list-item about-modules-list-item"
            v-for="item in modules"
            :key="item.title"
          >
            <img :src="item.image" alt="module-icon" class="w-full h-full" />
            <h2>{{ item.title }}</h2>
          </div>
        </div>
      </div>
      <div class="flex items-center justify-center">
        <img
          style="bottom: 36px"
          src="~/assets/icons/Content team-cuate.png"
          alt="team"
          class="product-overview-banner-img"
        />
        <img
          src="~/assets/icons/Content team-pana.png"
          alt="team-pana"
          class="product-overview-banner-img"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import BackgroundBanner from '~/components/BackgroundBanner.vue'
import payroll from '~/assets/icons/salary.png'
import attendance from '~/assets/icons/schedule.png'
import Leave from '~/assets/icons/calendar.png'
import Employee from '~/assets/icons/team-management.png'
import Document from '~/assets/icons/manage.png'
import Workflow from '~/assets/icons/agile.png'
import Reports from '~/assets/icons/analysis.png'
import Email from '~/assets/icons/notification.png'

export default Vue.extend({
  components: {
    BackgroundBanner,
  },

  data() {
    return {
      modules: [
        {
          title: 'Full Service Payroll',
          image: payroll,
        },
        {
          title: 'Time and attendance',
          image: attendance,
        },
        {
          title: 'Leave management',
          image: Leave,
        },
        {
          title: 'Employee management',
          image: Employee,
        },
        {
          title: 'Document management',
          image: Document,
        },
        {
          title: 'Workflows & automations',
          image: Workflow,
        },
        {
          title: 'Realtime Reports',
          image: Reports,
        },
        {
          title: 'Email & Notifications',
          image: Email,
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.product-header {
  @apply mb-14 m-auto;
  max-width: 500px;
}

.product-header h2 {
  color: var(--primary-color);
  @apply text-lg;
  font-weight: 500;
}
.product-header h1 {
  @apply text-4xl;
  font-weight: 500;
}

.product-header a {
  color: var(--primary-color);
}

.product-overview {
  background-color: #f5f6fa;
  height: 918px;
  @apply py-14;
}

.product-overview-banner-img {
  position: relative;
  bottom: 50px;
  width: 600px;
  height: 600px;
}

.product-overview-list-item {
  @apply justify-center bg-white shadow-md !important;
  height: 140px;
}

.product-overview-list-item:hover {
  @apply !important;
}

.product-overview-list-item img {
  width: 50px;
  height: 50px;
  @apply mb-3;
}
</style>
