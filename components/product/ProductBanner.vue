<template>
  <div class="product-banner">
    <div class="product-banner-body">
      <div class="product-banner-content">
        <h2>{{ subTitle }}</h2>
        <h1 class="sm:pb-7 pt-0">
          {{ title }}
        </h1>
        <p class="pb-7 leading-7">
          {{ desc }}
        </p>
      </div>
    </div>
    <div class="md:w-1/2 w-full">
      <div class="product-banner-img">
        <img
          :src="require('~/assets/icons/' + imageName)"
          class="h-full w-full"
          alt="product-banner"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Button from '../ux/Button.vue'
import Vue from 'vue'
export default Vue.extend({
  components: { Button },
  props: {
    subTitle: {
      type: String,
    },

    title: {
      type: String,
    },

    desc: {
      type: String,
    },

    imageName: {
      type: String,
    },
  },
})
</script>
