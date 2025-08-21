<template>
  <div class="about-data">
    <div class="container m-auto">
      <div class="about-container-body section-header">
        <h2>The RadixHR Platform</h2>
        <h1>
          An all-in-one platform for managing your 
          <span style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important; background-clip: text !important;">people, process, payroll</span>,
          documents, and more.
        </h1>
        <p class="mb-5">
          A well-supported infrastructure and tools are essential to your
          business success. RadixHR provides all the tools you need to support
          your workforce in managing all your organisation's data and
          processes in an efficient and effective way, no matter where they
          are located.
        </p>

        <NuxtLink to="/contact">
          <button class="btn btn-primary">
            <font-awesome-icon class="mr-2" :icon="['fas', 'circle-play']" />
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
  name: 'WhyRadixHrHero'
})
</script>

<style lang="postcss" scoped>
.about-data {
  background-image: url('~/assets/svg/Banner-7.png');
  background-position: bottom;
  background-size: cover;
  background-repeat: no-repeat;
  height: 750px;
}

.about-container-body {
  max-width: 700px;
  margin: auto;
  text-align: center;
  padding-top: 100px;
  padding-bottom: 140px;
}

.about-container-body h2 {
  color: var(--primary-color);
  @apply text-lg font-medium mb-4;
}

.about-container-body h1 {
  @apply text-4xl lg:text-5xl font-bold mb-6 leading-tight;
}

.about-container-body p {
  @apply text-base text-gray-600 leading-7 mb-8;
}

@media screen and (max-width: 768px) {
  .about-data {
    height: 650px;
  }
  
  .about-container-body {
    padding-top: 80px;
    padding-bottom: 100px;
    max-width: 90%;
  }
  
  .about-container-body h1 {
    @apply text-3xl;
  }
}

@media screen and (max-width: 640px) {
  .about-data {
    height: 600px;
  }
  
  .about-container-body {
    padding-top: 60px;
    padding-bottom: 80px;
  }
  
  .about-container-body h1 {
    @apply text-2xl;
  }
}
</style>