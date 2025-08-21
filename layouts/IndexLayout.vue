<template>
  <div class="app-page">
    <Navbar />
    <div class="app-body">
      <Nuxt />
    </div>
    <Footer />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Footer from '~/components/Footer.vue'
import Navbar from '~/components/Navbar/Navbar.vue'

export default Vue.extend({
  name: 'IndexLayout',
  components: { Footer, Navbar },
})
</script>
