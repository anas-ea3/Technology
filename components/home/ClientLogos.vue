<template>
  <div class="trusted-companies-section">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="section-header text-center mb-8">
        <h2
          class="section-title text-2xl lg:text-3xl font-bold text-gray-800 mb-3"
        >
          Trusted by Leading Companies
        </h2>
        <p class="section-description text-gray-600 max-w-xl mx-auto">
          Join 500+ organizations across the UAE who trust RadixHR
        </p>
      </div>

      <!-- Client Logos -->
      <div class="logos-container">
        <div
          class="client-logo-item"
          v-for="(item, index) in clients"
          :key="item"
          :style="{ animationDelay: index * 0.1 + 's' }"
        >
          <img :src="item" alt="client-logo" class="client-logo" />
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

<style lang="postcss" scoped>
/* Trusted Companies Section */
.trusted-companies-section {
  @apply py-12 bg-white;
}

/* Section Header */
.section-header {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.section-title {
  color: #374151;
}

.section-description {
  @apply text-sm;
}

/* Logos Container */
.logos-container {
  @apply flex items-center justify-center flex-wrap gap-8 lg:gap-12;
}

.client-logo-item {
  @apply flex items-center justify-center;
  opacity: 0;
  transform: scale(0.8);
  animation: logoFadeIn 0.6s ease-out forwards;
}

@keyframes logoFadeIn {
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.client-logo {
  @apply object-contain transition-all duration-300 filter grayscale hover:grayscale-0;
  width: auto;
  height: 50px;
  max-width: 120px;
  opacity: 0.6;
}

.client-logo:hover {
  opacity: 1;
  transform: scale(1.05);
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .trusted-companies-section {
    @apply py-10;
  }

  .logos-container {
    @apply gap-6;
  }

  .client-logo {
    height: 40px;
    max-width: 100px;
  }

  .section-title {
    @apply text-xl;
  }
}
</style>
