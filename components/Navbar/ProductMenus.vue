<template>
  <div class="product-menus">
    <div class="product-menus-list" @click="clickMenu">
      <NuxtLink to="/product/people-management" class="product-menus-list-item">
        <span> People Management </span>
        <p>
          Employee directory, important alerts, contacts, dependency and all
          about managing employee data.
        </p>
      </NuxtLink>
      <NuxtLink to="/product/payroll" class="product-menus-list-item">
        <span> Payroll </span>
        <p>
          Highly customisable payroll process with unlimited number of salary
          types.
        </p>
      </NuxtLink>
      <NuxtLink
        to="/product/document-management"
        class="product-menus-list-item"
      >
        <span> Document Management </span>
        <p>
          Manage all your employee and organisation documents at single place.
        </p>
      </NuxtLink>
      <NuxtLink to="/product/attendance" class="product-menus-list-item">
        <span>Attendance </span>
        <p>
          Automatic attendance processing directly from your attendance devices
          and post to the payroll.
        </p>
      </NuxtLink>
      <NuxtLink to="/product/workflows" class="product-menus-list-item">
        <span> Workflows & Automations </span>
        <p>Automate your daily tasks with our workflow engine.</p>
      </NuxtLink>
      <!-- <NuxtLink to="/product/reports" class="product-menus-list-item">
        <span> Reports & Analytics </span>
        <p>Custom report designer & data visualisation for your HR & Payroll data</p>
      </NuxtLink> -->
      <NuxtLink to="/product/leave-management" class="product-menus-list-item">
        <span> Leave Management </span>
        <p>
          Plan leave, leave approvals and manage the payroll for the absence.
        </p>
      </NuxtLink>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  methods: {
    clickMenu(e: any) {
      this.$emit('onClick')
    },
  },
})
</script>

<style lang="postcss">
.product-menus {
  @apply absolute shadow-md border border-gray-100 rounded-md top-8 bg-white;
  width: 600px;
}

.product-menus-list {
  @apply flex items-center flex-wrap;
}

.product-menus-list-item {
  @apply w-1/2 border-b pb-4 cursor-pointer hover:bg-gray-100 p-4 text-black;
}

.product-menus-list-item:hover {
  @apply text-black;
}

.product-menus-list-item:hover + span {
  @apply underline;
}

.product-menus-list-item p {
  @apply text-gray-500;
}
</style>
