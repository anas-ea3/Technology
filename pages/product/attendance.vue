<template>
  <div class="product product-payroll">
    <div class="container m-auto">
      <ProductBanner
        :subTitle="'Attendance'"
        :title="'Time & Attendance'"
        :desc="'The attendance tracking is integrated with attendance devices and mobile apps. You can manage your attendance data and attendance exceptions easily, and your payroll can be integrated if needed.'"
        :imageName="'attendance.png'"
      />

      <!-- Features -->
      <div class="product-features">
        <!-- Feature 1  -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img
                src="~/assets/icons/attendance-management.png"
                alt="attendance-management"
              />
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

            <div class="product-features-list mt-14">
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img
                    src="~/assets/icons/daily-notification.png"
                    alt="daily-notification"
                  />
                </div>
                <p>Daily Attendance Notification</p>
              </div>
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img
                    src="~/assets/icons/daily-policy.png"
                    alt="daily-policy"
                  />
                </div>
                <p>Daily Attendance Policy</p>
              </div>
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img src="~/assets/icons/analytics.png" alt="analytics" />
                </div>
                <p>Advanced Analytics</p>
              </div>
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img src="~/assets/icons/cloud.png" alt="cloud-support" />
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
            <div class="product-features-list mt-14">
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img src="~/assets/icons/consistency.png" alt="consistency" />
                </div>
                <p>Schedule Consistency</p>
              </div>
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img
                    src="~/assets/icons/manage-assign.png"
                    alt="manage-assign"
                  />
                </div>
                <p>Easily Manage and Assign</p>
              </div>
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img
                    src="~/assets/icons/integration-time-system.png"
                    alt="integration-time-system"
                  />
                </div>
                <p>Integration with Time Off Systems</p>
              </div>
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img
                    src="~/assets/icons/shift-rotating.png"
                    alt="shift-rotating"
                  />
                </div>
                <p>Avoid Rotating Shifts</p>
              </div>
            </div>
          </div>

          <div
            class="product-features-item-banner product-features-item-banner-right"
          >
            <div class="product-features-item-img">
              <img src="~/assets/icons/shift.png" alt="shift" />
            </div>
          </div>
        </div>

        <!-- Feature 3 -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/icons/weekly-off.png" alt="weekly-off" />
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
            <div class="product-features-list mt-14">
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img
                    src="~/assets/icons/calendar-integration.png"
                    alt="calendar-integration"
                  />
                </div>
                <p>Third Party Integration</p>
              </div>
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img
                    src="~/assets/icons/automate-notification.png"
                    alt="automate-notification"
                  />
                </div>
                <p>Automated Notifications</p>
              </div>
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img
                    src="~/assets/icons/custom-calendar.png"
                    alt="custom-calendar"
                  />
                </div>
                <p>Customisable Calendar</p>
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
            <div class="product-features-list mt-14">
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img src="~/assets/icons/approve.png" alt="approve" />
                </div>
                <p>Overtime Approval</p>
              </div>
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img
                    src="~/assets/icons/notification-bell.png"
                    alt="notification-bell"
                  />
                </div>
                <p>Overtime Notifications</p>
              </div>
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img
                    src="~/assets/icons/overtime-policy.png"
                    alt="overtime-policy"
                  />
                </div>
                <p>Overtime Limits & Thresholds</p>
              </div>
              <div class="product-features-list-item">
                <div class="product-features-list-item-icon">
                  <img src="~/assets/icons/time-limit.png" alt="time-limit" />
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
              <img src="~/assets/icons/overtime.png" alt="overtime" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="product-more-feature">
      <div class="container m-auto">
        <h1 class="text-center text-2xl font-semibold">More Features</h1>
        <div class="product-more-feature-list">
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/policy.png" alt="policy" />
            <p>Multiple Attendance Policy</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/request.png" alt="request" />
            <p>Exceptions Request</p>
          </div>
          <div class="product-more-feature-list-item">
            <img
              src="~/assets/icons/attendance-feature.png"
              alt="attendance-feature"
            />
            <p>Daily Attendance Management</p>
          </div>
          <div class="product-more-feature-list-item">
            <img
              src="~/assets/icons/overtime-feature.png"
              alt="overtime-feature"
            />
            <p>Overtime Management</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/holidays.png" alt="holidays" />
            <p>Weekly Off & Holiday</p>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-container">
      <div class="container m-auto justify-center flex flex-col items-center">
        <h1>Schedule Demo</h1>
        <p>
          Schedule a demo to learn more about attendance.You can always contact
          us for assistance.
        </p>
        <NuxtLink to="/contact" class="mt-4">
          <button class="btn bg-white text-primary">
            <font-awesome-icon
              class="mr-2"
              :icon="['fas', 'circle-play']"
            />Schedule Demo
          </button>
        </NuxtLink>
      </div>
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
@media screen and (max-width: 640px) {
  .product-features-item-banner-right {
    margin-left: -1rem !important;
  }
}
@media screen and (max-width: 1024px) {
  .product-features-list-item p {
    margin: 0;
    line-height: 1.3;
    font-size: 11px;
  }
}
</style>
