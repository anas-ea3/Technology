<template>
  <div class="product">
    <div class="container m-auto">
      <ProductBanner />
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import ProductBanner from '~/components/product/ProductBanner.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  components: { ProductBanner },
})
</script>
