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

<style>
:root {
  --primary-color: #703a95;
  --primary-dark: '#532b6e';
  --primary-light: '#f1ebf4';
  --gary-color: #f1f1f1;
}

* {
  font-family: 'Rubik', sans-serif;
}
</style>
