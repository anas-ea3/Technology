<template>
  <div :class="'navbar w-full p-2 py-5' + navClass">
    <div class="container flex items-center m-auto">
      <div class="navbar-brand mr-10" @click="isOpen = false">
        <NuxtLink to="/">
          <img class="h-full w-full" src="@/static/logo.svg" />
        </NuxtLink>
      </div>
      <div class="navbar-menus flex-1">
        <ul class="flex items-center">
          <li @click="isOpen = false">
            <NuxtLink to="/">Home</NuxtLink>
          </li>
          <li @click="isOpen = false">
            <NuxtLink to="/why-radixhr">Why RadixHR</NuxtLink>
          </li>
          <li class="navbar-product-menu cursor-pointer">
            <a
              class="flex items-center"
              @mouseover="toggleDropdown"
              @click.prevent="isOpen = true"
            >
              Product

              <img src="@/static/svg/chevron-down-outline.svg" alt="" />
            </a>
            <ProductMenus v-if="isOpen" @onClick="toggleDropdown" />
          </li>
          <li @click="isOpen = false">
            <NuxtLink to="/pricing">Pricing</NuxtLink>
          </li>
          <li @click="isOpen = false">
            <NuxtLink to="/business">For Business</NuxtLink>
          </li>
          <li @click="isOpen = false">
            <NuxtLink to="/contact">Let's Meet</NuxtLink>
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
if (process.browser) {
  require('aframe')
}
import Vue from 'vue'
import Button from '../ux/Button.vue'
import ProductMenus from './ProductMenus.vue'
export default Vue.extend({
  components: { Button, ProductMenus },
  data() {
    return {
      isOpen: false,
      navClass: '',
    }
  },

  methods: {
    toggleDropdown() {
      this.isOpen = !this.isOpen
    },

    close(e: any) {
      if (!this.$el.contains(e.target)) {
        this.isOpen = false
      }
    },

    onScroll() {
      const currentScrollPosition =
        window.pageYOffset || document.documentElement.scrollTop
      if (currentScrollPosition < 0) {
        return
      }

      if (currentScrollPosition > 80) {
        this.navClass = ' shadow-md bg-white'
      } else {
        this.navClass = ''
      }
    },
  },

  mounted() {
    document.addEventListener('click', this.close)
    window.addEventListener('scroll', this.onScroll)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll)
  },
})
</script>

<style lang="postcss">
.navbar {
  @apply fixed top-0;
  z-index: 10;
  background: #f5f6fa;
}

.navbar-brand {
  width: 200px;
  @apply sticky top-0 left-0;
}

.navbar-menus ul li {
  @apply mr-8 relative flex items-center;
}
.navbar-menus ul li img {
  width: 20px;
  height: 20px;
  margin-left: 4px;
  position: relative;
  top: 1px;
}

.bg-white {
  background: white !important;
}

.navbar-product-menu:hover {
}

.navbar-menus ul li:hover {
  color: var(--primary-color);
}

.nuxt-link-exact-active {
  color: var(--primary-color);
}
</style>
