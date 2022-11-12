<template>
  <div class="home-clients">
    <div class="container m-auto">
      <h1>
        Companies Powered with
        <strong style="color: var(--primary-color)">RadixHR</strong>
      </h1>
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
        'https://radixhr.com/assets/images/ogasco-logo.svg',
        'https://radixhr.com/assets/images/majan-logo.svg',
        'https://radixhr.com/assets/images/falconpack-logo.svg',
      ],
    }
  },
})
</script>

<style lang="postcss">
.home-clients {
  padding: 20px 0px;
}

.home-clients-list {
  @apply flex items-center justify-center;
}

.home-clients-list-item {
  width: 120px;
  height: 120px;
  @apply mr-20;
}

.home-clients h1 {
  text-align: center;
  font-size: 1.125rem;
  line-height: 1.75rem;
  font-weight: 500;
  color: var(--primary-color);
  padding: 15px 0px;
  color: #666;
}
</style>
