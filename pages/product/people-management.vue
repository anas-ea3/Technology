<template>
  <div class="product product-payroll">
    <div class="container m-auto">
      <ProductBanner
        :subTitle="'People Management System'"
        :title="'Employee management & Core HR'"
        :desc="'We make managing employee information easier than ever before. No matter if it’s standard categories like payment information, personal details, or any custom data fields, you can store as much information as you want.'"
        :imageName="'Profile data-amico.png'"
      />

      <!-- Features -->
      <div class="product-features">
        <!-- Feature 1  -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img
                src="~/assets/icons/Connected world-rafiki.png"
                alt="Employee management"
              />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1 class="">All data in one place</h1>
            <p class="mb-10">
              RadixHR manages your employee profile, including documents,
              payroll information, attendance records, and third-party
              integrations, all in one place. You will be able to manage or
              update employee data easily because you will have excellent
              visibility into employee data.
            </p>
          </div>
        </div>

        <!-- Feature 2 -->
        <div class="product-features-item">
          <div class="product-features-item-body md:mr-8">
            <h1>Customise your employee digital profile</h1>
            <p class="mb-10">
              Every company is different and has its own requirements when it
              comes to employee information. RadixHR offers a great deal of
              flexibility with employee profiles, with ability to create custom
              record fields like T-Shirt size, favorite sports, or even a custom
              bio about the employee. You don’t need a separate spreadsheet
              anymore to keep track of additional data.
            </p>
          </div>

          <div
            class="product-features-item-banner product-features-item-banner-right"
          >
            <div class="product-features-item-img">
              <img
                src="~/assets/icons/Personal data-rafiki.png"
                alt="Customise your employee digital profile"
              />
            </div>
          </div>
        </div>

        <!-- Feature 3 -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/icons/secure-data.png" alt="Fully compliant" />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1>Fully compliant</h1>
            <p class="mb-10">
              Not everybody needs to know everything and keeping data
              confidential is important for each company. As we offer different
              levels of access rights and role management, you can prevent leaks
              of information while streamlining your work.
            </p>
          </div>
        </div>

        <!-- Feature 4 -->
        <div class="product-features-item pb-0">
          <div class="product-features-item-body md:mr-8">
            <h1>Customisable organization structure</h1>
            <p class="mb-10">
              Having an organizational structure is critical to all HR
              processes. Using our highly intuitive graphical interface, you can
              easily move your organizations and employees to provide a better
              overview of your organization structure.
            </p>
          </div>
          <div
            class="product-features-item-banner product-features-item-banner-right"
          >
            <div class="product-features-item-img">
              <img
                src="~/assets/icons/org-structure.png"
                alt="Customisable organization structure"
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
            <img
              src="~/assets/icons/employee-management.png"
              alt="employee-management"
            />
            <p>Employee Management</p>
          </div>
          <div class="product-more-feature-list-item">
            <img
              src="~/assets/icons/employee-request.png"
              alt="employee-request"
            />
            <p>Request Management</p>
          </div>
          <div class="product-more-feature-list-item">
            <img
              src="~/assets/icons/accessorie-management.png"
              alt="accessory-management"
            />
            <p>Accessory Management</p>
          </div>
          <div class="product-more-feature-list-item">
            <img
              src="~/assets/icons/orginization- units.png"
              alt="orginization- units"
            />
            <p>Organization Unit</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/employee-group.png" alt="employee-group" />
            <p>Employee Groups</p>
          </div>
        </div>
      </div>
    </div>
    <div class="demo-container">
      <div class="container m-auto justify-center flex flex-col items-center">
        <h1>Schedule Demo</h1>
        <p>
          Schedule a demo to learn more about our people management system.You
          can always contact us for assistance.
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
  head() {
    return {
      title: 'People Management | Radix HR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            "Optimize people management in UAE with RadixHR's comprehensive software solution. Streamline HR processes, track employee data, and enhance productivity. Discover the power of RadixHR's tailored people management system software designed for businesses in UAE. Revolutionize your workforce management and drive success with RadixHR.",
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'People management software UAE, HR management software UAE, Employee management software UAE, Human resources software UAE, HRMS UAE, HRIS UAE, Performance management software UAE, Time and attendance software UAE, Payroll software UAE, Talent management software UAE ',
        },
        {
          name: 'canonical',
          content: 'https://radixhr.com/product/people-management',
        },
        {
          hid: 'og:title',
          name: 'og:title',
          content: 'People Management System | RadixHR',
        },
        {
          hid: 'og:description',
          name: 'og:description',
          content:
            "Optimize people management in UAE with RadixHR's comprehensive software solution. Streamline HR processes, track employee data, and enhance productivity. Discover the power of RadixHR's tailored people management system software designed for businesses in UAE. Revolutionize your workforce management and drive success with RadixHR.",
        },
        {
          hid: 'og:url',
          name: 'og:url',
          content: 'https://radixhr.com/product/people-management',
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
          content: 'People Management System | RadixHR',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            "Optimize people management in UAE with RadixHR's comprehensive software solution. Streamline HR processes, track employee data, and enhance productivity. Discover the power of RadixHR's tailored people management system software designed for businesses in UAE. Revolutionize your workforce management and drive success with RadixHR.",
        },
        {
          hid: 'twitter:url',
          name: 'twitter:url',
          content: 'https://radixhr.com/product/people-management',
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
  components: { ProductBanner, Button },
  props: {
    title: {
      type: String,
    },
  },
})
</script>
