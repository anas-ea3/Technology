<template>
  <div>
    <!-- First CTA Section -->
    <div class="about-pricing justify-center items-center flex-col p-2 md:p-0">
      <h1
        class="text-center text-white text-3xl font-semibold max-w-[500px] m-auto"
      >
        Elevate Your Team's Performance with 
        <span class="text-white drop-shadow-lg">RadixHR</span>
      </h1>
      <p class="mb-4 text-gray-300 max-w-[500px] m-auto text-center">
        Empower your team's success with RadixHR's all-in-one management
        solution. Simplify HR processes, foster collaboration, and boost
        productivity effortlessly. Start your free 7-day trial today to
        experience the future of efficient HR management.
      </p>
      <NuxtLink to="/contact">
        <button class="btn bg-white text-primary hover:bg-gray-50 transition-colors">
          <font-awesome-icon class="mr-2" :icon="['fas', 'circle-play']" />
          Get Started
        </button>
      </NuxtLink>
    </div>

    <!-- Second CTA Section -->
    <div class="about-pricing text-center md:p-0 p-2">
      <div class="about-pricing-container">
        <h1
          class="text-center text-white text-3xl font-semibold max-w-[500px] m-auto"
        >
          Discover the Future of 
          <span class="text-white drop-shadow-lg">HR Management</span> with RadixHR
        </h1>
        <p class="mb-4 text-gray-300">
          Join our platform today for a free 7-day trial and experience the
          power of streamlined HR management firsthand
        </p>
        <NuxtLink to="/contact">
          <button class="btn bg-white text-primary hover:bg-gray-50 transition-colors">
            <font-awesome-icon class="mr-2" :icon="['fas', 'rocket']" />
            Get Started
          </button>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'

export default Vue.extend({
  name: 'WhyRadixHrCTA'
})
</script>

<style lang="postcss" scoped>
.about-pricing {
  @apply min-h-[250px] bg-primary text-white flex flex-col justify-center py-10;
}

.about-pricing h1 {
  max-width: 600px;
  margin: 20px auto;
  @apply text-2xl md:text-3xl lg:text-4xl font-bold leading-tight;
}

.about-pricing p {
  @apply text-base md:text-lg leading-relaxed mb-6;
}

.about-pricing-container {
  max-width: 700px;
  margin: auto;
}

.btn {
  @apply px-6 py-3 rounded-lg font-semibold shadow-lg transform transition-all duration-200;
}

.btn:hover {
  @apply scale-105 shadow-xl;
}

@media screen and (max-width: 768px) {
  .about-pricing h1 {
    @apply text-xl px-4;
  }
  
  .about-pricing p {
    @apply text-sm px-4;
  }
}
</style>