<template>
  <div class="product-banner">
    <div class="product-banner-body">
      <div class="product-banner-content">
        <span>{{ title }}</span>
        <h1 class="text-5xl pb-7 pt-0">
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
    <div class="w-1/2">
      <div class="product-banner-img">
        <img src="@/static/icons/payroll.png" class="h-full w-full" alt="" />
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

.product-banner-img {
  height: 500px;
  width: 500px;
  margin: auto;
}

.product-banner-content span {
  @apply font-semibold uppercase text-sm;
  color: var(--primary-color);
}

.product-banner-content h1 {
  line-height: 60px;
}
</style>
