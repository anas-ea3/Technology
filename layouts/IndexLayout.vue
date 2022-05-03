<template>
  <div class="app-page">
    <Navbar />
    <div class="app-body">
      <Nuxt />
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Navbar from '~/components/Navbar.vue'

export default Vue.extend({
  name: 'IndexLayout',
  components: { Navbar },
})
</script>
