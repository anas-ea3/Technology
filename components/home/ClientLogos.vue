<template>
  <div class="home-clients">
    <div class="container mx-auto">
      <div class="home-clients-list">
        <div class="home-clients-list-item" v-for="item in clients" :key="item">
          <img :src="item" alt="client-logo" class="w-full h-full" />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data() {
    return {
      clients: [
        'https://palmhr.net/static/Slider4-5a2f6065662b964d4822b437bbe666fb.svg',
        'https://palmhr.net/static/Slider6-9c31ad247243f16fae84d75c8eb8f11e.svg',
        'https://palmhr.net/static/Slider7-1570613dba28fe904c948320c0b63511.svg',
        'https://palmhr.net/static/Slider2-f84385dedd826cf5a7d4da35a099dd3f.svg',
        'https://palmhr.net/static/Slider4-5a2f6065662b964d4822b437bbe666fb.svg',
        'https://palmhr.net/static/Slider6-9c31ad247243f16fae84d75c8eb8f11e.svg',
      ],
    }
  },
})
</script>

<style lang="postcss">
.home-clients-list {
  @apply flex items-center justify-between overflow-auto;
}

.home-clients-list-item {
  min-width: 120px;
  height: 120px;
  @apply mr-20;
  display: inline-block;
  opacity: 0.5;
}
</style>
