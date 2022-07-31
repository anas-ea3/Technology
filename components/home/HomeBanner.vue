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
          <h2 class="text-primary font-medium mb-4">
            People, Process Management
          </h2>
        </div>

        <h1 class="text-6xl font-semibold">
          Try team meetings like you never did before.
        </h1>
        <p class="py-8 text-gray-500 text-lg">
          This is the place where teams gather to build collaborative meeting
          agendas, record decisions, and task assignments.
        </p>
        <div class="flex items-center">
          <Button>Free Trail</Button>
          <Button type="gray" class="ml-4">Learn More</Button>
        </div>
      </div>
      <div class="home-banner-img md:w-1/2 flex">
        <img src="@/static/home-banner-screenshot.png" alt="app-screenshot" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Button from '../ux/Button.vue'
import Vue from 'vue'
export default Vue.extend({
  components: { Button },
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
  height: 1149px;
  background: url(@/static/home-header-bg.jpg) no-repeat top right/cover;
  -webkit-transform: translate(0, -28.5%);
  -ms-transform: translate(0, -28.5%);
  transform: translate(0, -28.5%);
  transition: unset;
  z-index: -2;
}

.home-banner-caption h2 {
  color: var(--primary-color);
}

.home-banner-img img {
  min-width: 850px;
}
</style>
