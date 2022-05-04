<template>
  <div class="home">
    <HomeBanner />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import HomeBanner from '~/components/home/HomeBanner.vue'

export default Vue.extend({
  name: 'IndexPage',
  layout: 'IndexLayout',
  components: { HomeBanner },
})
</script>
