<template>
  <div class="footer w-full py-5 pt-10">
    <div class="m-auto container">
       <div class="footer-list-item-brand flex">
            <img class="h-full w-full" src="@/static/brand-icon-img.svg" />
          </div>
      <div class="justify-between flex mr-8">
        <div class="footer-list-item">
          <h4>Company</h4>
          <ul>
            <li>About US</li>
            <li>Why RadixHR</li>
            <li>Careers</li>
            <li>News</li>
            <li>Contact</li>
            <li>Terms & Service</li>
            <li>Licence</li>
          </ul>
        </div>

        <div class="footer-list-item">
          <h4>Modules</h4>
          <ul>
            <li>Employee Managnment & Core Services</li>
            <li>Leave Managnment</li>
            <li>Payroll Managnment</li>
            <li>Employee self Service Porta</li>
            <li>Time & Attendance</li>
            <li>Document Management</li>
          </ul>
        </div>

        <div class="footer-list-item">
          <h4>Other Tools</h4>
          <ul>
            <li>Radix Report Editor</li>
            <li>Radixhr Flows</li>
            <li>Radix DMS</li>
          </ul>
        </div>

        <div class="footer-list-item">
          <h4>Support</h4>
          <ul>
            <li>FAQ</li>
            <li>API</li>
            <li>Partner Withus</li>
            <li>Help Center</li>
            <li>Talk to Support</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="container m-auto">
      <div
        class="footer-social-media text-gray-500 text-sm bg-gray-100 w-full rounded-md justify-between flex items-center"
      >
        <ul>
          <li class="m-2">
            <strong>©2021</strong>.All rights reserved. Read our Privacy Policy
            & Terms& Conditions for more
          </li>
        </ul>
        <div class="social-icons flex items-center">
          <ul class="mr-2">
            <li>Visit us on social networks</li>
          </ul>
          <div class="social-icon-icons flex">
            <div class="about-modules-list-item-icon mr-2">
              <img src="@/static/svg/facebook.svg" class="w-full h-full" />
            </div>
            <div class="about-modules-list-item-icon mr-2">
              <img src="@/static/svg/twitter.svg" class="w-full h-full" />
            </div>
            <div class="about-modules-list-item-icon mr-2">
              <img src="@/static/svg/linked.svg" class="w-full h-full" />
            </div>
            <div class="about-modules-list-item-icon mr-2">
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
  @apply mb-2 text-sm text-gray-500;
}

.footer-list-item-brand {
  width: 60px;
  @apply sticky top-0 left-0 mb-4;
}

.footer-list-item h4 {
  @apply mb-8;
}

.social-icon-icons {
  width: 110px;
}
</style>
