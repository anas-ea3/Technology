<template>
  <div class="navbar w-full p-2 py-5">
    <div class="container flex items-center m-auto">
      <div class="navbar-brand mr-10">
        <NuxtLink to="/">
          <img class="h-full w-full" src="@/static/logo.svg" />
        </NuxtLink>
      </div>
      <div class="navbar-menus flex-1">
        <ul class="flex items-center">
          <li>
            <NuxtLink to="/why-radixhr">Why RadixHR</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/product">Product</NuxtLink>
          </li>
          <li><NuxtLink to="/pricing">Pricing</NuxtLink></li>
          <li><NuxtLink to="/business">For Business</NuxtLink></li>
          <li>
            <NuxtLink to="/contact-us">Let's Meet</NuxtLink>
          </li>
        </ul>
      </div>
      <div class="mr-3">
        <Button type="gray">Sign In</Button>
      </div>
      <Button>Get Started</Button>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Button from './ux/Button.vue'
export default Vue.extend({ components: { Button } })
</script>

<style lang="postcss">
.navbar-brand {
  width: 200px;
  @apply sticky top-0 left-0;
}

.navbar-menus ul li {
  @apply mr-8;
}

.navbar-menus ul li:hover {
  color: var(--primary-color);
}

.nuxt-link-exact-active {
  color: var(--primary-color);
}
</style>
