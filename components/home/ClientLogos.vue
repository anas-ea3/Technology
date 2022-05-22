<template>
  <div class="home-clients page-section">
    <div class="container m-auto">
      <div class="home-clients-list">
        <div class="home-clients-list-item" v-for="item in clients" :key="item">
          <img :src="item" alt="" class="w-full h-full" />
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
        'https://radixhr.com/assets/images/barakat-logo.svg',
        'https://radixhr.com/assets/images/ogasco-logo.svg',
        'https://radixhr.com/assets/images/majan-logo.svg',
        'https://radixhr.com/assets/images/falconpack-logo.svg',
        'https://radixhr.com/assets/images/majan-logo.svg',
        'https://radixhr.com/assets/images/falconpack-logo.svg',
      ],
    }
  },
})
</script>

<style lang="postcss">
.home-clients {
  background: #f5f6fa;
}

.home-clients-list {
  @apply flex items-center justify-center;
}

.home-clients-list-item {
  width: 120px;
  height: 120px;
  @apply mr-20;
}
</style>
