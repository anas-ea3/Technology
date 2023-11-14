<template>
  <div class="home">
    <HomeBanner />
    <!-- <ClientLogos /> -->
    <ModulesList />
    <Features />
    <ProductDetaills />
    <IntegrationHome />
    <HomeBlogs />

    <div class="page-section bg-primary">
      <div class="container mx-auto">
        <div
          class="max-w-[800px] m-auto justify-center flex flex-col items-center"
        >
          <h1
            class="text-center text-white text-3xl font-semibold max-w-[500px] m-auto"
          >
            Ready to embark on the RadixHR journey for free? Initiate your
            no-cost trial now
          </h1>

          <NuxtLink to="/contact">
            <button class="btn bg-white text-primary mt-8">
              Start Free Trial
            </button>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import HomeBanner from '~/components/home/HomeBanner.vue'
import ClientLogos from '~/components/home/ClientLogos.vue'
import Features from '../components/home/Features.vue'
import Product from '~/components/home/Product.vue'
import Technology from '~/components/home/Technology.vue'
import Testmonials from '../components/home/Testmonials.vue'
import Button from '~/components/ux/Button.vue'
import ProductDetaills from '~/components/home/ProductDetaills.vue'
import ModulesList from '~/components/whyRadixHr/ModulesList.vue'
import IntegrationHome from '~/components/home/IntegrationHome.vue'
import HomeBlogs from '~/components/home/HomeBlogs.vue'

export default Vue.extend({
  name: 'IndexPage',
  layout: 'IndexLayout',
  components: {
    HomeBanner,
    ClientLogos,
    Features,
    Product,
    Technology,
    Testmonials,
    Button,
    ProductDetaills,
    ModulesList,
    IntegrationHome,
    HomeBlogs,
  },
})
</script>

<style lang="postcss">
.home-pricing {
  padding: 100px 0px;
  @apply flex flex-col items-center justify-center;
  background: #f5f6fa;
}

.home-pricing h2 {
  color: var(--primary-color);
  font-weight: 500;
  @apply mb-1;
}

.home-pricing h1 {
  @apply text-4xl text-center mb-4;
  font-weight: 500;
  max-width: 500px;
}
</style>
