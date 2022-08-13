<template>
  <div class="home-banner">
    <div class="container m-auto md:flex items-center justify-center">
      <div class="home-banner-caption md:w-1/2">
        <div
          class="fadeInUp"
          v-wow
          data-wow-delay="0.2s"
          data-wow-duration="2s"
        >
          <h1 class="text-6xl font-semibold">
            The one-stop shop for all your organisation needs
          </h1>
          <p class="py-8 text-gray-500 text-xl">
            RadixHR is the modern all in one HR, people, process management
            solution for SMEs. Reduce daily hassle for managing your processes
            and automate them.
          </p>
          <div class="flex items-center">
            <Button>Get Started</Button>
            <Button type="gray" class="ml-4">Learn More</Button>
          </div>
        </div>
      </div>
      <div class="home-banner-img md:w-1/2 flex mt-14">
        <img src="~/assets/home-banner-screenshot1.png" alt="app-screenshot" />
      </div>
    </div>
    <GetStarted v-show="showModal" />
  </div>
</template>

<script lang="ts">
import Button from '../ux/Button.vue'
import Vue from 'vue'
import GetStarted from './GetStarted.vue'
export default Vue.extend({
  components: { Button, GetStarted },
  data() {
    return {
      showModal: false,
    }
  },
})
</script>

<style lang="postcss">
.home-banner {
  min-height: 40vh;
  @apply flex items-center;
}

.home-banner::before {
  content: '';
  display: block;
  position: absolute;
  top: 0;
  left: calc(50vw + 44px);
  width: 1143px;
  height: 900px;
  background: url(~/assets/22.png) no-repeat top right/cover;
  -webkit-transform: translate(0, -28.5%);
  -ms-transform: translate(0, -28.5%);
  transform: translate(0, -28.5%);
  background-position: bottom;
  transition: unset;
  z-index: -2;
}

.home-banner-caption h2 {
  color: var(--primary-color);
}

.home-banner-img img {
  min-width: 880px;
}
</style>
