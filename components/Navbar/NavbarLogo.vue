<template>
  <div class="navbar-brand">
    <NuxtLink to="/" class="block">
      <img
        class="h-10 w-auto transition-all duration-300"
        :class="scrolled ? 'h-8' : 'h-10'"
        src="~/assets/logo.svg"
        alt="RadixHR Logo"
      />
    </NuxtLink>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'NavbarLogo',
  props: {
    scrolled: {
      type: Boolean,
      default: false,
    },
  },
})
</script>

<style lang="postcss" scoped>
.navbar-brand {
  @apply flex items-center;
}

.navbar-brand img {
  max-height: 40px;
  width: auto;
}
</style>