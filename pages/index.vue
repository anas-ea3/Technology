<template>
  <div class="home">
    <HomeBanner />
    <ClientLogos />
    <Features />
    <Product />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import HomeBanner from '~/components/home/HomeBanner.vue'
import ClientLogos from '~/components/home/ClientLogos.vue'
import Features from '~/components/home/Features.vue'
import Product from '~/components/home/Product.vue'

export default Vue.extend({
  name: 'IndexPage',
  layout: 'IndexLayout',
  components: { HomeBanner, ClientLogos, Features, Product },
})
</script>
