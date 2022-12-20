<template>
  <nav :class="'navbar px-3 xl:px-0 py-5 container mx-auto' + navClass">
    <div class="flex justify-between items-center m-auto">
      <div class="navbar-brand mr-5" @click="isOpen = false">
        <NuxtLink to="/">
          <img class="h-full w-full" src="~/assets/logo.svg" alt="brand" />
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

              <img
                src="~/assets/svg/chevron-down-outline.svg"
                alt="chevron-down-outline"
              />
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

      <!-- Right side menu section -->
      <div class="lg:inline-flex hidden items-stretch shadow-md font-semibold">
        <a href="tel:+971555523570">
          <button class="but1 flex items-center">
            <font-awesome-icon class="mr-1" :icon="['fas', 'phone']" />
            <span class="lg:flex"> +971 55 55 23 570 </span>
          </button>
        </a>
        <button class="but2 flex items-center">
          <font-awesome-icon class="mr-1" :icon="['fas', 'circle-play']" />
          <NuxtLink to="/contact" class="lg:flex">Book A Demo</NuxtLink>
        </button>
      </div>

      <div class="md:hidden">
        <div>
          <a href="#" class="flex-none">
            <button
              class="but3 flex items-center ml-3 md:hidden"
              @click="showMenu = true"
            >
              <font-awesome-icon :icon="['fas', 'bars']" />
            </button>
          </a>
          <div
            class="
              absolute
              top-0
              right-0
              z-10
              h-screen
              w-full
              bg-black
              transition
            "
            :class="{
              'invisible opacity-0': !showMenu,
              'visible opacity-40': showMenu,
            }"
          ></div>
          <div
            class="absolute right-0 z-20 w-full px-5 transition"
            :class="{
              'invisible opacity-0': !showMenu,
              'visible opacity-100': showMenu,
            }"
          >
            <ul
              class="
                flex flex-col
                bg-gray-100
                w-full
                rounded
                shadow-md
                overflow-hidden
              "
            >
              <li class="flex justify-between">
                <div
                  class="
                    flex
                    items-center
                    text-gray-600
                    font-semibold
                    px-5
                    py-3
                  "
                >
                  <button
                    class="but3 flex items-center"
                    @click="showMenu = false"
                  >
                    <font-awesome-icon
                      class="mr-1"
                      :icon="['fas', 'circle-play']"
                    />
                    <NuxtLink to="/contact" class="lg:flex"
                      >Book A Demo</NuxtLink
                    >
                  </button>

                  <a
                    class="but3 flex items-center ml-3"
                    style="width: 40px; height: 40px"
                    href="tel:+971555523570"
                  >
                    <font-awesome-icon class="mr-1" :icon="['fas', 'phone']" />
                  </a>
                </div>
                <a href="#" class="flex-none px-5 py-3">
                  <div
                    class="but4 bg-gray-200 p-2 flex items-center md:hidden"
                    @click="showMenu = false"
                  >
                    <font-awesome-icon
                      class="text-gray-500"
                      :icon="['fas', 'xmark']"
                    />
                  </div>
                </a>
              </li>
              <li class="flex border-t" @click="showMenu = false">
                <NuxtLink
                  class="
                    flex flex-1
                    text-lg text-gray-700
                    hover:bg-gray-200
                    font-semibold
                    px-8
                    py-4
                  "
                  to="/"
                  >Home</NuxtLink
                >
              </li>
              <li class="flex" @click="showMenu = false">
                <NuxtLink
                  class="
                    flex flex-1
                    text-lg text-gray-700
                    hover:bg-gray-200
                    font-semibold
                    px-8
                    py-4
                  "
                  to="/why-radixhr"
                  >Why RadixHR</NuxtLink
                >
              </li>
              <li>
                <div
                  class="
                    text-lg
                    flex
                    justify-between
                    text-gray-700
                    hover:bg-gray-200
                    font-semibold
                    px-8
                    py-4
                  "
                  @click="showSubMenu = !showSubMenu"
                >
                  <p>Products</p>
                  <font-awesome-icon
                    v-if="!showSubMenu"
                    class="mr-2"
                    :icon="['fas', 'arrow-right']"
                  />
                  <font-awesome-icon
                    v-else
                    class="mr-2"
                    :icon="['fas', 'arrow-down']"
                  />
                </div>
                <ul
                  v-if="showSubMenu"
                  class="right-0 w-full px-5 transition"
                  :class="{
                    'invisible opacity-0': !showSubMenu,
                    'visible opacity-100': showSubMenu,
                  }"
                >
                  <!-- Product list -->
                  <li
                    class="sub-menu hover:bg-gray-200"
                    @click="showMenu = false"
                  >
                    <NuxtLink to="/product/people-management"
                      ><font-awesome-icon
                        class="mr-2"
                        :icon="['fas', 'users-gear']"
                      />
                      People Management
                    </NuxtLink>
                  </li>
                  <li
                    class="sub-menu hover:bg-gray-200"
                    @click="showMenu = false"
                  >
                    <NuxtLink to="/product/payroll"
                      ><font-awesome-icon
                        class="mr-2"
                        :icon="['fas', 'money-check-dollar']"
                      />
                      Payroll</NuxtLink
                    >
                  </li>
                  <li
                    class="sub-menu hover:bg-gray-200"
                    @click="showMenu = false"
                  >
                    <NuxtLink to="/product/document-management"
                      ><font-awesome-icon
                        class="mr-2"
                        :icon="['fas', 'folder-tree']"
                      />
                      Document Management</NuxtLink
                    >
                  </li>
                  <li
                    class="sub-menu hover:bg-gray-200"
                    @click="showMenu = false"
                  >
                    <NuxtLink to="/product/attendance"
                      ><font-awesome-icon
                        class="mr-2"
                        :icon="['fas', 'calendar']"
                      />
                      Attendance</NuxtLink
                    >
                  </li>
                  <li
                    class="sub-menu hover:bg-gray-200"
                    @click="showMenu = false"
                  >
                    <NuxtLink to="/product/workflows"
                      ><font-awesome-icon
                        class="mr-2"
                        :icon="['fas', 'diagram-project']"
                      />
                      Workflows & Automations</NuxtLink
                    >
                  </li>
                  <li
                    class="sub-menu hover:bg-gray-200"
                    @click="showMenu = false"
                  >
                    <NuxtLink to="/product/leave-management"
                      ><font-awesome-icon
                        class="mr-2"
                        :icon="['fas', 'user-gear']"
                      />
                      Leave Management</NuxtLink
                    >
                  </li>
                </ul>
              </li>
              <li class="flex" @click="showMenu = false">
                <NuxtLink
                  class="
                    flex flex-1
                    text-lg text-gray-700
                    hover:bg-gray-200
                    font-semibold
                    px-8
                    py-4
                  "
                  to="/contact"
                  >Contact us</NuxtLink
                >
              </li>
            </ul>
          </div>
        </div>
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
      showMenu: false,
      showSubMenu: false,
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

.sub-menu {
  @apply group flex w-full items-center rounded-md py-3 pl-5 pr-2 text-sm font-medium text-gray-600;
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

.but4 {
  padding: 10px 12px;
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

  .product-features-item-data-import {
    flex-direction: column-reverse !important;
  }

  .product-features-item-banner,
  .product-features-section ul li {
    width: 100% !important;
    margin-right: 0px;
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
  .product-features-item-body h1,
  .product-banner-content h1 {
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
