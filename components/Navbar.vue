<template>
  <div class="navbar w-full p-2 py-5">
    <div class="container flex items-center m-auto">
      <div class="navbar-brand mr-10">
        <a href="">
          <img class="h-full w-full" src="@/static/logo.svg" />
        </a>
      </div>
      <div class="navbar-menus flex-1">
        <ul class="flex items-center">
          <li>
            <a href="">Why RadixHR</a>
          </li>
          <li>
            <a href="">Product</a>
          </li>
          <li>
            <a href="">Pricing</a>
          </li>
          <li>
            <a href="">For Business</a>
          </li>
          <li>
            <a href="">Let's Meet</a>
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
}

.navbar-menus ul li {
  @apply mr-8;
}

.navbar-menus ul li:hover {
  color: var(--primary-color);
}
</style>
