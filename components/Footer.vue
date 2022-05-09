<template>
  <div class="footer w-full py-20">
    <div class="m-auto container">
      <div class="justify-between flex mr-8">
        <div class="footer-list-item">
          <div class="footer-list-item-brand">
            <img class="h-full w-full" src="@/static/brand-icon-img.svg" />
          </div>
          <ul>
            <li>
              <a href="">Employee Managnment & Core Services</a>
            </li>
            <li>Leave Managnment</li>
            <li>Payroll Managnment</li>
            <li>Employee self Service Porta</li>
            <li>Time & Attendance</li>
          </ul>
        </div>

        <div class="footer-list-item">
          <h4>Our Modules</h4>
          <ul>
            <li>Employee Managnment & Core Services</li>
            <li>Leave Managnment</li>
            <li>Payroll Managnment</li>
            <li>Employee self Service Porta</li>
            <li>Time & Attendance</li>
          </ul>
        </div>

        <div class="footer-list-item">
          <h4>Other Products</h4>
          <ul>
            <li>Radix Report Editor</li>
            <li>Radixhr Flows</li>
            <li>Radix DMS</li>
          </ul>
        </div>

        <div class="footer-list-item">
          <h4>Let's Get In Touch</h4>
          <ul>
            <li>Employee Managnment & Core Services</li>
            <li>Leave Managnment</li>
            <li>Payroll Managnment</li>
            <li>Employee self Service Porta</li>
            <li>Time & Attendance</li>
          </ul>
        </div>
      </div>
      <div
        class="footer-social-media bg-gray-100 p-3 w-full rounded-md mt-10"
      ></div>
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
  @apply mb-2 text-base text-gray-500;
}

.footer-list-item-brand {
  width: 50px;
  height: 50px;
  @apply mb-4;
}

.footer-list-item h4 {
  @apply mb-8;
}
</style>
