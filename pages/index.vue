<template>
  <Navbar />
</template>

<script lang="ts">
import Vue from 'vue'
import Navbar from '~/components/Navbar.vue'

export default Vue.extend({
  name: 'IndexPage',
  components: { Navbar },
})
</script>
