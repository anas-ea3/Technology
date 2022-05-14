<template>
  <div class="product-menus">
    <div class="product-menus-list" @click="clickMenu">
      <NuxtLink to="/product/attendance" class="product-menus-list-item">
        <span>Attendance</span>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero</p>
      </NuxtLink>
      <NuxtLink to="/product/payroll" class="product-menus-list-item">
        <span> Payroll </span>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero</p>
      </NuxtLink>
      <NuxtLink
        to="/product/document-management"
        class="product-menus-list-item"
      >
        <span> Document Management </span>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero</p>
      </NuxtLink>
      <NuxtLink to="/product/people-management" class="product-menus-list-item">
        <span> People Management </span>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero</p>
      </NuxtLink>
      <NuxtLink to="/product/workflows" class="product-menus-list-item">
        <span> Workflows </span>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero</p>
      </NuxtLink>
      <NuxtLink to="/product/reports" class="product-menus-list-item">
        <span> Reports </span>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero</p>
      </NuxtLink>
      <NuxtLink to="/product/hr" class="product-menus-list-item">
        <span> Human Resource </span>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero</p>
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
  width: 500px;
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
  @apply text-sm text-gray-500;
}
</style>
