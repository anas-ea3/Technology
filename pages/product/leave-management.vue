<template>
  <div class="product product-payroll">
    <div class="container m-auto">
      <ProductBanner
        :subTitle="'Leave management'"
        :title="'Leave management'"
        :desc="'Employees and management can submit leave requests quickly and easily using RadixHR’s leave management system. It is transparent to management what their employees are doing when it comes to their leave and schedules.'"
        :imageName="'scheduler.svg'"
      />

      <!-- Features -->
      <div class="product-features">
        <!-- Feature 1  -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/svg/easy-accurate.svg" alt="accountant-bro" />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1 class="">Easy & accurate</h1>
            <p class="mb-10">
              The RadixHR leave management system is simple and easy to use.
              With just a few clicks, employees can request vacation or time-off
              from the portal or mobile application. Managers can then see the
              conflicts and employee schedules to approve the requests even more
              quickly. Each action is notified to the employee and management
              that can even be customized to meet your company ‘s requirements
            </p>
          </div>
        </div>

        <!-- Feature 2 -->
        <div class="product-features-item">
          <div class="product-features-item-body md:mr-8">
            <h1>Customisable leave policies</h1>
            <p class="mb-10">
              RadixHR’s flexibility allows you to set your own leave policies
              according to the needs of your organization or group of people. It
              is possible to set the leave policy for allocation or accrual on
              our UI. The time for accrual can also be customized. Calculations
              of leave balances are automatic, based on the leave policy.
            </p>
          </div>

          <div
            class="product-features-item-banner product-features-item-banner-right"
          >
            <div class="product-features-item-img">
              <img
                src="~/assets/svg/custom-leave-policy.svg"
                alt="invoice-amico"
              />
            </div>
          </div>
        </div>

        <!-- Feature 3 -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img flex">
              <img src="~/assets/svg/software-integration.svg" alt="banks" />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1>Approval chain & third party integration</h1>
            <p class="mb-10">
              With RadixHR, you have a flexible approval process that can be
              customized to reflect your organization structure. Employees and
              approvers will be notified of each step in the approval process.
              Our flow engine makes it easy to customize the notification or
              approval process action, and we support 100 + external
              integrations.
            </p>
          </div>
        </div>

        <!-- Feature 4 -->
        <div class="product-features-item">
          <div class="product-features-item-body md:mr-8">
            <h1 class="text-3xl mb-10">Supporting documents</h1>
            <p class="mb-10">
              You can upload supporting documents for leave from the leave
              request screen. The leave policy can be customized to enable or
              disable the document and request for leave.
            </p>
          </div>
          <div
            class="product-features-item-banner product-features-item-banner-right"
          >
            <div class="product-features-item-img">
              <img
                src="~/assets/svg/folder-structure.svg"
                alt="extraction-pana"
              />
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
            <img src="~/assets/icons/leave-type.png" alt="leave-type" />
            <p>Leave Types</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/manage-leave.png" alt="manage-leave" />
            <p>Manage Leave</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/leave-accural.png" alt="leave-accural" />
            <p>Leave Accurals</p>
          </div>
          <div class="product-more-feature-list-item">
            <img
              src="~/assets/icons/leave-allocation.png"
              alt="leave-allocation"
            />
            <p>Leave Allocations</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/leave-rollover.png" alt="leave-rollover" />
            <p>Leave Rollover</p>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-container">
      <div class="container m-auto justify-center flex flex-col items-center">
        <h1>Schedule Demo</h1>
        <p>
          Schedule a demo to learn more about Leave Management.You can always
          contact us for assistance.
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
