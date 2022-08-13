<template>
  <div class="product-banner">
    <div class="product-banner-body">
      <div class="product-banner-content">
        <h2>{{ title }}</h2>
        <h1 class="pb-7 pt-0">
          Payroll that’s easy to use and seriously smart.
        </h1>
        <p class="pb-7 leading-7">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit soluta
          doloremque iusto, doloribus nisi eum placeat corporis ut esse, labore
          recusandae tenetur nemo est magnam nobis in? Ea, consequatur esse!
        </p>

        <Button>Know More</Button>
      </div>
    </div>
    <div class="md:w-1/2 w-full hidden md:block">
      <div class="product-banner-img">
        <img src="~/assets/icons/payroll.png" class="h-full w-full" alt="" />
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
    title: {
      type: String,
    },
  },
})
</script>

<style lang="postcss">
.product-banner {
  @apply flex items-center pt-10;
}

.product-banner-body {
  @apply w-1/2;
}

.product-banner-content {
  max-width: 600px;
  margin: auto;
}

.product-banner-content h1 {
  @apply text-4xl;
  font-weight: 500;
}

.product-banner-img {
  height: 500px;
  width: 500px;
  margin: auto;
}

.product-banner-content h2 {
  @apply font-medium;
  color: var(--primary-color);
}

.product-banner-content p {
  @apply text-base text-gray-500 leading-7;
}
</style>
