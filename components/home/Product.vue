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
          class="product-overview-list flex flex-wrap items-center justify-center"
        >
          <div
            class="product-overview-list-item about-modules-list-item"
            v-for="item in modules"
            :key="item.title"
          >
            <img :src="item.image" alt="" class="w-full h-full" />
            <h2>{{ item.title }}</h2>
          </div>
        </div>
      </div>
      <div class="flex items-center justify-center">
        <img
          style="bottom: 36px"
          src="~/assets/icons/Content team-cuate.png"
          alt=""
          class="product-overview-banner-img"
        />
        <img
          src="~/assets/icons/Content team-pana.png"
          alt=""
          class="product-overview-banner-img"
        />
      </div>
    </div>

    <div class="container m-auto">
      <div class="product-features-section">
        <div class="product-features-section-item">
          <div class="product-features-section-item-left">
            <div class="product-features-section-body">
              <h2>Payroll</h2>
              <h1>Smart & easy to use payroll</h1>
              <p>
                Our smart and intuitive user interface lets you handle your
                payroll in as much detail as you need. It only takes a few
                clicks to pay your employees. By using our automation engine,
                you can make the platform work for you on a monthly basis. It
                supports multiple custom salary types that can be used in your
                own custom formulas. Create your own custom payroll export files
                and payslips using our custom reporting engine and integrate
                them into the payroll workflow.
              </p>
              <nuxt-link to="/product/payroll">
                Learn More
                <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
              /></nuxt-link>
            </div>
          </div>
          <div class="product-features-section-item-right relative">
            <div class="product-features-section-wrapper">
              <BackgroundBanner />
            </div>
            <img src="~/assets/payroll-screen.png" alt="" />
          </div>
        </div>
        <div class="product-features-section-item">
          <div class="product-features-section-item-right relative">
            <div class="product-features-section-wrapper">
              <BackgroundBanner />
            </div>
            <img src="~/assets/meeting-feature-1.png" alt="" />
          </div>
          <div class="product-features-section-item-left">
            <div class="product-features-section-body">
              <h2>Attendance</h2>
              <h1>Track your attendance with confidence</h1>
              <p>
                Our attendance module provides easy management of employee
                schedules, absences, and calendars. The schedule can be
                customized to fit the working patterns of your employees to the
                extent that you desire. Receive real-time alerts and
                notifications about attendance and calendar events.
              </p>
              <nuxt-link to="/product/attendance">
                Learn More
                <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
              /></nuxt-link>
            </div>
          </div>
        </div>
        <div class="product-features-section-item">
          <div class="product-features-section-item-left">
            <div class="product-features-section-body">
              <h2>Documents</h2>
              <h1>Centralized access to employee documents</h1>
              <p>
                One place to access employee documents. Listed and unlisted
                documents are displayed in each employee's document explorer.
                This document explorer screen allows you to access all types of
                documents that are uploaded or generated. In addition, it
                provides insight into missing documents and document expiry
                notifications when the document status changes.
              </p>
              <a href="">
                Learn More
                <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
              /></a>
            </div>
          </div>
          <div class="product-features-section-item-right relative">
            <div class="product-features-section-wrapper">
              <BackgroundBanner />
            </div>
            <img src="~/assets/document-screenshot.png" alt="" />
          </div>
        </div>
        <div class="product-features-section-item">
          <div class="product-features-section-item-right relative">
            <img src="~/assets/meeting-feature-7.png" alt="" />
          </div>
          <div class="product-features-section-item-left">
            <div class="product-features-section-body">
              <h2>Workflows</h2>
              <h1>Workflows & Automations</h1>
              <p>
                Use our powerful workflow and automation engine to automate your
                daily processes. The platform can be customized through the
                workflow engine, which allows you to change any default flow to
                make it your own. Various workflows and automations are
                available, such as automating document movements and alerting
                you if a document expires.
              </p>
              <a href="">
                Learn More
                <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
              /></a>
            </div>
          </div>
        </div>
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

.product-features-section {
  margin-top: 150px;
}

.product-features-section-item {
  @apply flex items-center;
  margin-top: 100px;
}

.product-features-section-item-left,
.product-features-section-item-right {
  @apply w-1/2;
}

.product-features-section-item-left {
  @apply pr-10;
}

.product-features-section-item h2,
.product-features-item h2 {
  color: var(--primary-color);
  font-weight: 500;
}

.product-features-section-item h1 {
  @apply text-4xl pb-5 pt-1;
  font-weight: 500;
}

.product-features-section-item p {
  @apply text-base text-gray-500 leading-7 mb-5;
}

.product-features-section-item a {
  @apply underline flex items-center;
  color: var(--primary-color);
  font-weight: 500;
}

.product-features-section-wrapper {
  position: absolute;
  transform: scale(1.8);
  opacity: 1;
  z-index: -3;
  left: 100px;
}

.product-features-section-body {
  width: 80%;
  margin: auto;
}
</style>
