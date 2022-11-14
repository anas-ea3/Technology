<template>
  <div class="w-full">
    <div class="footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" class="sr-only">Footer</h2>
      <div class="mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:py-8 lg:px-8">
        <div class="xl:grid xl:grid-cols-3 xl:gap-8">
          <div class="grid grid-cols-2 gap-8 xl:col-span-2">
            <div class="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 class="text-base font-medium text-white">Solutions</h3>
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
                      to="/product/reports"
                      >Reports & Analytics</NuxtLink
                    >
                  </li>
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
                <h3 class="text-base font-medium text-white">Support</h3>
                <ul role="list" class="mt-4 space-y-4">
                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/faq"
                      >FAQ</NuxtLink
                    >
                  </li>

                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/partner-withus"
                      >Partner Withus</NuxtLink
                    >
                  </li>

                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/help-center"
                      >Help Center</NuxtLink
                    >
                  </li>
                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/talk-to-support"
                      >Talk to Support</NuxtLink
                    >
                  </li>
                </ul>
              </div>
            </div>
            <div class="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 class="text-base font-medium text-white">Company</h3>
                <ul role="list" class="mt-4 space-y-4">
                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/about"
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

                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/news"
                      >News</NuxtLink
                    >
                  </li>
                </ul>
              </div>
              <div class="mt-12 md:mt-0">
                <h3 class="text-base font-medium text-white">Legal</h3>
                <ul role="list" class="mt-4 space-y-4">
                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/licence"
                      >License</NuxtLink
                    >
                  </li>

                  <li>
                    <NuxtLink
                      class="text-base text-gray-300 hover:text-white"
                      to="/teams&service"
                      >Terms & Service</NuxtLink
                    >
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div class="mt-8 xl:mt-0">
            <h3 class="text-base font-medium text-white">
              Subscribe to our newsletter
            </h3>
            <p class="mt-4 text-base text-gray-300">
              The latest news, articles, and resources, sent to your inbox
              weekly.
            </p>
            <form class="mt-4 sm:flex sm:max-w-md">
              <label for="email-address" class="sr-only">Email address</label>
              <input
                type="email"
                name="email-address"
                id="email-address"
                autocomplete="email"
                required
                class="
                  w-full
                  min-w-0
                  appearance-none
                  rounded-md
                  border border-transparent
                  bg-white
                  py-2
                  px-4
                  text-base text-gray-900
                  placeholder-gray-500
                  focus:border-white
                  focus:placeholder-gray-400
                  focus:outline-none
                  focus:ring-2
                  focus:ring-white
                  focus:ring-offset-2
                  focus:ring-offset-gray-800
                "
                placeholder="Enter your email"
              />
              <div class="mt-3 rounded-md sm:mt-0 sm:ml-3 sm:flex-shrink-0">
                <Button type="gray">Submit</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-social-media text-gray-500 bg-gray-100 p-3 text-sm">
      <div class="container m-auto md:flex md:items-center md:justify-between">
        <div class="flex space-x-6 md:order-2">
          <a
            class="text-gray-400 hover:text-gray-300"
            href="https://www.facebook.com/radixhrapps"
            target="_blank"
          >
            <span class="sr-only">Facebook</span>
            <img class="h-6 w-6" src="~/assets/svg/facebook.svg" />
          </a>
          <a
            class="text-gray-400 hover:text-gray-300"
            href="https://twitter.com/radix_hr"
            target="_blank"
          >
            <span class="sr-only">Twitter</span>
            <img class="h-6 w-6" src="~/assets/svg/twitter.svg" />
          </a>
          <a
            class="text-gray-400 hover:text-gray-300"
            href="https://www.instagram.com/radix_hr/"
            target="_blank"
          >
            <span class="sr-only">Instagram</span>
            <img class="h-6 w-6" src="~/assets/svg/instagram.svg" />
          </a>
          <a
            href="https://www.linkedin.com/in/radix-hr"
            target="_blank"
            class="text-gray-400 hover:text-gray-300"
          >
            <span class="sr-only">Linkedin</span>
            <img class="h-6 w-6" src="~/assets/svg/linked.svg" />
          </a>
        </div>
        <p class="mt-8 text-base text-gray-800 md:order-1 md:mt-0">
          <span class="">&copy; {{ currentYear }} RadixHR</span>. All rights
          reserved. Read our
          <NuxtLink class="cursor-pointer hover:underline" to="/pricing"
            >Privacy Policy</NuxtLink
          >
          &
          <NuxtLink class="cursor-pointer hover:underline" to="/terms"
            >Terms & Conditions</NuxtLink
          >
          for more
        </p>
      </div>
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
.footer h4 {
  font-size: 20px;
  margin-bottom: 10px;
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

.social-icon-icons {
  width: 110px;
}
</style>
