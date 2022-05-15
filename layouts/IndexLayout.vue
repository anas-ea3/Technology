<template>
  <div class="app-page">
    <Navbar />
    <div class="app-body mt-20">
      <Nuxt />
    </div>
    <Footer />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Navbar from '~/components/Navbar/index.vue'
import Footer from '~/components/Footer.vue'

export default Vue.extend({
  name: 'IndexLayout',
  components: { Navbar, Footer },
})
</script>
