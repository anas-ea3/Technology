<template>
  <div class="app-page">
    <div class="app-body">
      <Nuxt />
    </div>
    <Footer />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Footer from '~/components/Footer.vue'

export default Vue.extend({
  name: 'IndexLayout',
  components: { Footer },
})
</script>
