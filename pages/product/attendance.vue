<template>
  <div class="product product-payroll">
    <div class="container m-auto">
      <div class="product-banner">
        <div class="product-banner-body">
          <div class="product-banner-content">
            <h2>Attendance</h2>
            <h1 class="pb-7 pt-0">Time & Attendance</h1>
            <p class="pb-7 leading-7">
              The attendance tracking is seamlessly integrated with attendance
              devices and mobile apps. You can manage your attendance data and
              attendance exceptions easily, and your payroll can be integrated
              if needed.
            </p>

            <!-- <Button>Know More</Button> -->
          </div>
        </div>
        <div class="md:w-1/2 w-full hidden md:block">
          <div class="product-banner-img">
            <img
              src="~/assets/icons/attendance.png"
              class="h-full w-full"
              alt=""
            />
          </div>
        </div>
      </div>

      <!-- Features -->
      <div class="product-features">
        <!-- Feature 1  -->
        <div class="product-features-item">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/icons/attendance-management.png" alt="" />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1 class="">Daily attendance management</h1>
            <p class="mb-10">
              The attendance data will be processed automatically based on
              machine entries or manually with our custom defined policies.
              Using this, you can calculate all the working hours, early outs,
              lates, over hours, short hours, and total working hours we need
              for attendance data. In addition to presenting data in various
              formats, our engine also allows you to export standard reports.
            </p>

            <div class="about-modules-list mt-14">
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/daily-notification.png" alt="" />
                </div>
                <p>Daily Attendance Notification</p>
              </div>
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/daily-policy.png" alt="" />
                </div>
                <p>Daily Attendance Policy</p>
              </div>
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/analytics.png" alt="" />
                </div>
                <p>Advanced Analytics</p>
              </div>
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/cloud.png" alt="" />
                </div>
                <p>Mobile & Cloud Support</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Feature 2 -->
        <div class="product-features-item">
          <div class="product-features-item-body md:mr-8">
            <h1>Shift management</h1>
            <p class="mb-10">
              Not everyone has the same schedule. The RadixHR shift management
              system supports both regular and iterative shifts. Shifts can be
              set according to weekdays or by day numbers. Day numbers are
              useful for non-office hours work patterns. It is so flexible that
              you can customize the timing of the attendance process as well as
              the leave management.
            </p>
            <div class="about-modules-list mt-14">
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/consistency.png" alt="" />
                </div>
                <p>Schedule Consistency</p>
              </div>
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/manage-assign.png" alt="" />
                </div>
                <p>Easily Manage and Assign</p>
              </div>
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/integration-time-system.png" alt="" />
                </div>
                <p>Integration with Time Off Systems</p>
              </div>
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/shift-rotating.png" alt="" />
                </div>
                <p>Avoid Rotating Shifts</p>
              </div>
            </div>
          </div>

          <div
            class="product-features-item-banner product-features-item-banner-right"
          >
            <div class="product-features-item-img">
              <img src="~/assets/icons/shift.png" alt="" />
            </div>
          </div>
        </div>

        <!-- Feature 3 -->
        <div class="product-features-item flex-col-reverse md:flex-row">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/icons/weekly-off.png" alt="" />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1>Weekly off and holiday management</h1>
            <p class="mb-10">
              Our schedule management system allows you to define holidays &
              weekly off. The holiday calendar supports multiple departments so
              you can assign it to each of them. By using weekly off allocation,
              even if the user's shift is not defined, the weekly off can be
              added dynamically for that user.
            </p>
            <div class="about-modules-list mt-14">
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/calendar-integration.png" alt="" />
                </div>
                <p>Third Party Integration</p>
              </div>
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/automate-notification.png" alt="" />
                </div>
                <p>Automated Notifications</p>
              </div>
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/custom-calendar.png" alt="" />
                </div>
                <p>Customisable Calenadr</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Feature 4 -->
        <div class="product-features-item">
          <div class="product-features-item-body md:mr-8">
            <h1 class="text-3xl mb-10">Overtime management</h1>
            <p class="mb-10">
              The overtime data is automatically processed by RadixHR when
              working beyond standard working hours. Using our attendance
              policy, you can configure the overtime and rate calculation
              details. The payroll process can be updated with the overtime
              information by using an integrated approval process.
            </p>
            <div class="about-modules-list mt-14">
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/approve.png" alt="" />
                </div>
                <p>Overtime Approval</p>
              </div>
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/notification-bell.png" alt="" />
                </div>
                <p>Overtime Notifications</p>
              </div>
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/overtime-policy.png" alt="" />
                </div>
                <p>Overtime Limits & Thresholds</p>
              </div>
              <div class="about-modules-list-item">
                <div class="about-modules-list-item-icon">
                  <img src="~/assets/icons/time-limit.png" alt="" />
                </div>
                <p>Overtime Policy System</p>
              </div>
            </div>
            <!-- </div> -->
          </div>
          <div
            class="product-features-item-banner product-features-item-banner-right"
          >
            <div class="product-features-item-img">
              <img src="~/assets/icons/overtime.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="product-more-feature">
      <div class="container m-auto">
        <div class="text-center section-header product-section-header">
          <h1>More Features</h1>
          <p class="mb-11" style="color: white">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Pariatur
          </p>
        </div>
        <div class="product-more-feature-list">
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/policy.png" alt="" />
            <p>Multiple Attendance Policy</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/request.png" alt="" />
            <p>Attendance Request</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/attendance-feature.png" alt="" />
            <p>Daily Attendance Management</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/overtime-feature.png" alt="" />
            <p>Overtime Management</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/day-off.png" alt="" />
            <p>Weekly Off</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/holidays.png" alt="" />
            <p>Holiday Management</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/payment-method.png" alt="" />
            <p>Final Settlement</p>
          </div>
        </div>
      </div>
    </div>
    <div class="home-pricing">
      <h2>Get started with <span class="text-primary">Attendance</span></h2>
      <h1>Schedule Online Demo</h1>
      <p class="text-gray-500 mb-5">
        Schedule a demo to learn more about attendance.You can always count on
        us for assistance.
      </p>
      <Button>
        <NuxtLink to="/contact"
          ><font-awesome-icon
            class="mr-2"
            :icon="['fas', 'circle-play']"
          />Schedule Demo</NuxtLink
        >
      </Button>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import ProductBanner from '~/components/product/ProductBanner.vue'
import Button from '~/components/ux/Button.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  components: { ProductBanner, Button },
  props: {
    title: {
      type: String,
    },
  },
})
</script>

<style lang="postcss">
.product-banner {
  @apply flex items-center pt-10;
}

.product-banner-body {
  @apply w-1/2;
}

.product-banner-content {
  max-width: 600px;
  margin: auto;
}

.product-banner-content h1 {
  @apply text-4xl;
  font-weight: 500;
}

.product-banner-img {
  height: 500px;
  width: 500px;
  margin: auto;
}

.product-banner-content h2 {
  @apply font-medium;
  color: var(--primary-color);
}

.product-banner-content p {
  @apply text-base text-gray-500 leading-7;
}
.product-more-feature-list-item {
  padding: 10px 5px;
}
.about-modules-list {
  @apply flex items-center flex-wrap justify-center;
  max-width: 1200px;
  margin: auto;
}
.about-modules-list-item {
  @apply flex flex-col items-center mr-2 mb-5  text-center cursor-pointer hover:shadow-md py-3 rounded-md;
  width: 140px;
}

.about-modules-list-item-icon {
  width: 50px;
  height: 50px;
  @apply mb-3;
}
</style>
