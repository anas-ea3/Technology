<template>
  <div class="home-banner">
    <div class="home-banner-capion md:w-1/2 w-full h-full">
      <div class="home-banner-container m-auto">
        <h5 class="text-sm mb-3 font-semibold">RadixHR</h5>
        <h1 class="text-6xl">People Process & Management</h1>
        <p class="my-10 leading-8">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci
          autem dolorum velit sit fugit? Repellat ipsa distinctio eveniet
          officia, repudiandae provident consequuntur minus, fuga blanditiis sed
          natus vero animi quibusdam.
        </p>
        <Button> Get Started </Button>
      </div>
    </div>
    <div class="home-banner-banner md:w-1/2 w-full h-full">
      <img
        class="w-full h-full"
        src="@/static/icons/At the office-amico.png"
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
