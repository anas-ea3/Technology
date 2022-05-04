<template>
  <div class="home-banner">
    <div class="home-banner-capion md:w-1/2 w-full h-full">
      <div class="home-banner-container m-auto">
        <h5 class="text-sm mb-10">People, Process & Management</h5>
        <h1 class="text-6xl mb-10">
          Payroll that’s easy to use and seriously smart.
        </h1>
        <Button> Get Started </Button>
      </div>
    </div>
    <div class="home-banner-banner md:w-1/2 w-full h-full">
      <img
        class="w-full h-full"
        src="https://i.pinimg.com/originals/02/3e/d3/023ed3f6b5c9ce40f063f3a567643351.jpg"
        alt=""
      />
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
  @apply flex items-center;
  height: 700px;
}

.home-banner-container {
  @apply flex flex-col items-start justify-center;
  max-width: 700px;
  min-height: 100%;
}

.home-banner-container h5 {
  color: var(--primary-color);
}
</style>
