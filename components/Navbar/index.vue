<template>
  <nav :class="'navbar px-5 xl:px-0 py-5 container mx-auto' + navClass">
    <div class="flex justify-between items-center m-auto">
      <div class="navbar-brand mr-5" @click="isOpen = false">
        <NuxtLink to="/">
          <img class="h-full w-full" src="~/assets/logo.svg" />
        </NuxtLink>
      </div>
      <div class="navbar-menus flex-1 md:block hidden">
        <ul class="flex items-center">
          <li @click="isOpen = false">
            <NuxtLink to="/">Home</NuxtLink>
          </li>
          <li @click="isOpen = false">
            <NuxtLink to="/why-radixhr">Why RadixHR</NuxtLink>
          </li>
          <li class="navbar-product-menu cursor-pointer" style="z-index: 5">
            <a
              class="flex items-center"
              @mouseover="toggleDropdown"
              @click.prevent="isOpen = true"
            >
              Product

              <img src="~/assets/svg/chevron-down-outline.svg" alt="" />
            </a>
            <ProductMenus v-if="isOpen" @onClick="toggleDropdown" />
          </li>
          <!-- <li @click="isOpen = false">
            <NuxtLink to="/pricing">Pricing</NuxtLink>
          </li> -->
          <li @click="isOpen = false">
            <NuxtLink to="/contact">Contact us</NuxtLink>
          </li>
        </ul>
      </div>

      <div class="flex-1 md:hidden"></div>

      <button class="but3 flex items-center mr-3 md:hidden shadow-md">
        <font-awesome-icon :icon="['fas', 'bars']" />
      </button>

      <!-- Right side menu section -->
      <div class="inline-flex items-stretch shadow-md font-semibold">
        <button class="but1 flex items-center">
          <font-awesome-icon class="mr-1" :icon="['fas', 'phone']" />
          <span class="lg:flex hidden"> +971 55 55 23 570 </span>
        </button>
        <button class="but2 flex items-center">
          <font-awesome-icon class="mr-1" :icon="['fas', 'circle-play']" />
          <NuxtLink to="/contact" class="lg:flex hidden">Book A Demo</NuxtLink>
        </button>
      </div>
    </div>
  </nav>
</template>

<script lang="ts">
if (process.browser) {
  require('aframe')
}
import GetStarted from '../../components/home/GetStarted.vue'
import Vue from 'vue'
import Button from '../ux/Button.vue'
import ProductMenus from './ProductMenus.vue'
export default Vue.extend({
  components: { Button, ProductMenus, GetStarted },
  data() {
    return {
      isOpen: false,
      navClass: '',
      showModal: false,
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
  z-index: 10;
}

.navbar-brand {
  width: 250px;
  @apply sticky top-0 left-0;
}

.navbar-menus ul li {
  @apply relative flex items-center px-3;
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

.navbar-menus ul li:hover {
  color: var(--primary-color);
}

.nuxt-link-exact-active {
  color: var(--primary-color);
}

.but1 {
  padding: 10px 12px;
  background: #fff;
  color: var(--primary-color);
  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;
  font-size: 14px;
  border-right: solid 1px #ddd;
  border: none;
}

.but2 {
  padding: 10px 12px;
  background: var(--primary-color);
  color: white;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
  font-size: 14px;
  border: none;
}

.but3 {
  padding: 10px 12px;
  background: var(--primary-color);
  color: white;
  border-radius: 4px;
  font-size: 14px;
  border: none;
}

@media screen and (max-width: 768px) {
  .navbar-brand {
    width: 200px;
  }

  .about-data {
    background-size: contain !important;
    height: 600px !important;
  }

  .about-modules-list-item {
    margin-right: 10px !important;
    margin-bottom: 10px !important;
  }

  .product-features-item {
    flex-direction: column;
    margin-bottom: 0rem;
  }

  .product-features-item-data-import {
    flex-direction: column-reverse !important;
  }

  .product-features-item-body,
  .product-features-item-banner,
  .product-features-section ul li,
  .product-banner-body {
    width: 100% !important;
    margin-right: 0px;
  }

  .product-features-item-img {
    width: 100%;
    margin-bottom: 20px;
    height: 300px;
  }

  .product-features-item-img img {
    height: 100%;
    margin: auto;
  }

  .about-container-body {
    padding-top: 40px !important;
    padding-bottom: 40px !important;
    padding-left: 20px;
    padding-right: 20px;
  }

  .page-section {
    padding-left: 10px;
    padding-right: 10px;
    padding-top: 30px !important;
    padding-bottom: 30px !important;
  }

  .product-banner {
    flex-direction: column;
    padding-left: 20px;
    padding-right: 20px;
  }

  .product-features-item-body-icons {
    flex-wrap: wrap;
    justify-content: flex-start;
  }

  .product-features-item-body-icons-item {
    width: 100px;
    height: 100px;
    margin-right: 10px;
  }

  .product-features-item-body-icons-item img {
    width: 30px;
    height: 30px;
  }

  .product-features-item-body-icons-item p {
    font-size: 14px;
  }

  .section-header h1,
  .product-features-item-body h1 {
    margin-bottom: 0.75rem;
    font-size: 1.875rem;
    line-height: 2.25rem;
    margin-top: 0px;
  }

  .about-pricing {
    padding: 30px 0px;
  }

  .product-features-item-security {
    padding-left: 10px;
    padding-right: 10px;
  }
}
</style>
