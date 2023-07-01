<template>
  <div class="w-full">
    <div class="footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" class="sr-only">Footer</h2>
      <div class="mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div class="xl:grid xl:grid-cols-3 xl:gap-8">
          <div class="space-y-8 xl:col-span-1">
            <img
              class="h-10"
              src="~/assets/images/footer-logo.svg"
              alt="footer-logo"
            />
            <h1 class="font-semibold text-md text-white">
              A new way of cloud based <br />
              approach to<span class="text-purple-200">
                HR , people &amp; <br />
                process attendance</span
              >
            </h1>
            <div class="flex space-x-6">
              <a href="https://www.facebook.com/radixhrapp" target="_blank">
                <span class="sr-only">Facebook</span>
                <img
                  class="h-6 w-6"
                  src="~/assets/svg/facebook-reverse.svg"
                  alt="facebook"
                />
              </a>

              <a href="https://twitter.com/radix_hr" target="_blank">
                <span class="sr-only">Twitter</span>
                <img
                  class="h-6 w-6"
                  src="~/assets/svg/twitter-reverse.svg"
                  alt="twitter"
                />
              </a>

              <a href="https://www.instagram.com/radix_hr/" target="_blank">
                <span class="sr-only">Instagram</span>
                <img
                  class="h-6 w-6"
                  src="~/assets/svg/instagram-reverse.svg"
                  alt="instagram"
                />
              </a>

              <a
                href="https://www.linkedin.com/company/radix-hr"
                target="_blank"
              >
                <span class="sr-only">Linkedin</span>
                <img
                  class="h-6 w-6"
                  src="~/assets/svg/linked-reverse.svg"
                  alt="linkedin"
                />
              </a>
            </div>
          </div>
          <div class="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div class="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <span class="text-base font-medium text-white">Solutions</span>
                <ul role="list" class="mt-4 space-y-4">
                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/product/attendance"
                      >Attendance</NuxtLink
                    >
                  </li>

                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/product/payroll"
                      >Payroll</NuxtLink
                    >
                  </li>

                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/product/people-management"
                      >People Management</NuxtLink
                    >
                  </li>
                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/product/workflows"
                      >Workflows & Automations</NuxtLink
                    >
                  </li>
                  <!-- <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/product/reports"
                      >Reports & Analytics</NuxtLink
                    >
                  </li> -->
                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/product/leave-management"
                      >Leave Management</NuxtLink
                    >
                  </li>
                </ul>
              </div>
              <div class="mt-12 md:mt-0">
                <span class="text-base font-medium text-white">Support</span>
                <ul role="list" class="mt-4 space-y-4">
                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/faq"
                      >FAQ</NuxtLink
                    >
                  </li>

                  <!-- <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="#"
                      >Partner Withus</NuxtLink
                    >
                  </li> -->
                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/contact"
                      >Talk to Support</NuxtLink
                    >
                  </li>
                </ul>
              </div>
            </div>
            <div class="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <span class="text-base font-medium text-white">Company</span>
                <ul role="list" class="mt-4 space-y-4">
                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/#"
                      >About</NuxtLink
                    >
                  </li>

                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/why-radixhr"
                      >Why RadixHR</NuxtLink
                    >
                  </li>

                  <!-- <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/#"
                      >News</NuxtLink
                    >
                  </li> -->
                </ul>
              </div>
              <div class="mt-12 md:mt-0">
                <span class="text-base font-medium text-white">Legal</span>
                <ul role="list" class="mt-4 space-y-4">
                  <li>
                    <a
                      class="text-base text-gray-300 hover:text-white"
                      href="https://help.radixhr.com"
                      target="_blank"
                      >Help</a
                    >
                  </li>

                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/terms"
                      >Terms & Service</NuxtLink
                    >
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-social-media p-2 text-sm">
      <p class="text-base text-white xl:text-center">
        <span class="">&copy; {{ currentYear }} RadixHR</span>. All rights
        reserved. Read our
        <NuxtLink class="cursor-pointer hover:underline" to="/policy"
          >Privacy Policy</NuxtLink
        >
        ,
        <NuxtLink class="cursor-pointer hover:underline" to="/terms"
          >Terms & Conditions</NuxtLink
        >
        for more
      </p>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Button from './ux/Button.vue'
export default Vue.extend({
  components: { Button },
  data() {
    return {
      currentYear: new Date().getFullYear(),
    }
  },
})
</script>

<style scoped lang="postcss">
.footer {
  background-color: var(--primary-color);
}
.footer-social-media {
  background-color: var(--primary-dark);
}
.footer h4 {
  font-size: 20px;
  margin-bottom: 10px;
}

.nuxt-link-exact-active {
  padding: 5px 6px;
  background: #fff;
  color: var(--primary-color);
  border-radius: 6px;
  font-size: 14px;
  border: none;
}

.about-modules-list {
  @apply flex items-center flex-wrap justify-center;
  max-width: 1200px;
  margin: auto;
}

.footer ul li {
  @apply mb-2  text-gray-500;
}
.footer ol li {
  @apply mb-2  text-gray-500;
}

.footer ul li:hover {
  color: black;
  text-decoration: underline;
}

.footer-list-item-brand {
  width: 60px;
  @apply sticky top-0 left-0 mb-4;
}

.footer-list-item {
  @apply flex-1;
}

.footer-list-item h4 {
  text-decoration: none;
  @apply mb-8;
}
</style>
