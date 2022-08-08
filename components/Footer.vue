<template>
  <div class="footer w-full pt-10">
    <div class="m-auto container">
      <div class="justify-start flex flex-col md:flex-row md:mr-8 md:px-0 px-3">
        <div class="footer-list-item">
          <h4>Company</h4>
          <ul>
            <li>
              <NuxtLink to="/why-radixhr">Why RadixHR</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/carrers">Careers</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/news">News</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/contact">Contact</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/teams&service">Terms & Service</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/licence">Liscence</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="footer-list-item">
          <h4>Product</h4>
          <ul>
            <li>
              <NuxtLink to="/product/attendance">Attendance</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/product/payroll">Payroll</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/product/document-management"
                >Document Management</NuxtLink
              >
            </li>
            <li>
              <NuxtLink to="/product/people-management"
                >People Management</NuxtLink
              >
            </li>
            <li>
              <NuxtLink to="/product/workflows">Workflows & Automations</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/product/reports">Reports & Analytics</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/product/hr">Leave Management</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- <div class="footer-list-item">
          <h4>Other Tools</h4>
          <ul>
            <li>
              <NuxtLink to="/radix-report-editor">Radix Report Editor</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/radixhr-flows">Radixhr Flows</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/radix-dms">Radix DMS</NuxtLink>
            </li>
          </ul>
        </div> -->

        <div class="footer-list-item">
          <h4>Support</h4>
          <ul>
            <li>
              <NuxtLink to="/faq">FAQ</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/api">API</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/partner-withus">Partner Withus</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/help-center">Help Center</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/talk-to-support">Talk to Support</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer-social-media text-gray-500 mt-6 bg-gray-100 p-3">
      <div
        class="container m-auto justify-between flex items-center w-full md:flex-row flex-col-reverse"
      >
        <span class="">
          <strong>© 2021 RadixHR</strong>. All rights reserved. Read our Privacy
          Policy & Terms& Conditions for more</span
        >
        <div class="social-icons flex items-center mb-4 md:mb-0">
          <span class="mr-4">Visit us on social networks</span>
          <div class="social-icon-icons flex items-center">
            <a class="mr-2">
              <img src="@/static/svg/facebook.svg" class="w-full h-full" />
            </a>
            <div class="mr-2">
              <img src="@/static/svg/twitter.svg" class="w-full h-full" />
            </div>
            <div class="mr-2">
              <img src="@/static/svg/linked.svg" class="w-full h-full" />
            </div>
            <div class="mr-2">
              <img src="@/static/svg/google.svg" class="w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Button from './ux/Button.vue'
export default Vue.extend({ components: { Button } })
</script>

<style lang="postcss">
.footer h4 {
  font-size: 20px;
  margin-bottom: 10px;
}

.about-modules-list {
  @apply flex items-center flex-wrap justify-center;
  max-width: 1200px;
  margin: auto;
}

.footer ul li {
  @apply mb-2  text-gray-500;
}

.footer ul li:hover {
  color: black;
  text-decoration: underline;
}

.footer-list-item-brand {
  width: 60px;
  @apply sticky top-0 left-0 mb-4;
}

.footer-list-item {
  @apply flex-1;
}

.footer-list-item h4 {
  text-decoration: none;
  @apply mb-8;
}

.social-icon-icons {
  width: 110px;
}
</style>
