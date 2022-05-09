<template>
  <div class="footer w-full p-2 py-5">
    <div class="m-auto container">
      <!-- heading -->
      <div class="flex items-center">
        
      </div>
      <!-- contents -->
      <div class="justify-between flex mr-8">
        
        <div class="justify-center">
          <div class=" flex items-center mr-10 mb-5">
          <img class="h-10 w-full" src="@/static/logo.svg" />
        </div>
          <ul>
            <li>Employee Managnment & Core Services</li>
            <li>Leave Managnment</li>
            <li>Payroll Managnment</li>
            <li>Employee self Service Porta</li>
            <li>Time & Attendance</li>
          </ul>
        </div>
        <div class="">
          <h4>Our Modules</h4>
          <ul>
            <li>Employee Managnment & Core Services</li>
            <li>Leave Managnment</li>
            <li>Payroll Managnment</li>
            <li>Employee self Service Porta</li>
            <li>Time & Attendance</li>
          </ul>
        </div>
        <div class="">
          <h4>Other Products</h4>
          <ul>
            <li>Radix Report Editor</li>
            <li>Radixhr Flows</li>
            <li>Radix DMS</li>
          </ul>
        </div>
        <div class="">
          <h4>Let's Get In Touch</h4>
          <ul>
            <li>Employee Managnment & Core Services</li>
            <li>Leave Managnment</li>
            <li>Payroll Managnment</li>
            <li>Employee self Service Porta</li>
            <li>Time & Attendance</li>
          </ul>
          <div class="mt-5">
            <Button>Contact Us</Button>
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
.footer h4{
 font-size: 25px;
 margin-bottom: 10px;
}

.nuxt-link-exact-active {
  color: var(--primary-color);
}

.about-modules-list {
  @apply flex items-center flex-wrap justify-center;
  max-width: 1200px;
  margin: auto;
}
</style>
