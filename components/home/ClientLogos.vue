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
import JAM from '~/assets/clients/jumaalmajid.svg'
import Barjeel from '~/assets/clients/barjeel.svg'
import FalconPack from '~/assets/clients/falconpack.svg'
import Uips from '~/assets/clients/uips.svg'
import IvoryGrand from '~/assets/clients/ivorygrand.svg'
import alWasl from '~/assets/clients/alwasl.svg'
// import AlErshad from '~/assets/clients/Al-Ershad.svg'
// import Logo2 from '~/assets/clients/logos-02.svg'

export default Vue.extend({
  data() {
    return {
      clients: [JAM, Barjeel, FalconPack, Uips, IvoryGrand, alWasl],
    }
  },
})
</script>

<style lang="postcss">
.home-clients-list {
  @apply flex items-center justify-between overflow-auto p-3;
}

.home-clients-list-item {
  min-width: 120px;
  width: 120px;
  height: 120px;
  @apply mr-10;
  display: inline-block;
  opacity: 0.5;
}
</style>
