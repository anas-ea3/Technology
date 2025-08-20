<template>
  <div class="hero-banner-wrapper customers-view">

    <!-- Hero Section -->
    <div
      class="hero-section relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
    >
      <!-- Hero Content - Centered -->
      <div class="relative z-20 container mx-auto px-4 xl:px-6 pt-20">
        <div class="flex items-center justify-center min-h-[70vh]">
          <!-- Centered Text Content -->
          <div class="text-gray-800 hero-content text-center max-w-4xl mx-auto">
            <!-- Customers View -->
            <div class="content-view customers-content view-active">
              <div
                class="badge px-6 py-2 rounded-full inline-block mb-6 border"
                style="background-color: #f3f0f7; border-color: #d1c4dd;"
              >
                <h5 class="text-sm font-medium flex items-center justify-center" style="color: #703a95;">
                  <div
                    class="w-2 h-2 rounded-full mr-2 pulse-animation"
                    style="background-color: #703a95;"
                  ></div>
                  Trusted by Leading Organizations
                </h5>
              </div>

              <h1 class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
                Trusted by
                <span class="font-bold" style="color: #703a95;">Leading Organizations</span><br />
                Across the Globe
              </h1>

              <!-- Centered Description -->
              <div class="flex justify-center mb-8">
                <p
                  class="hero-description text-xl text-gray-600 max-w-2xl leading-relaxed text-center"
                >
                  Join the growing community of forward-thinking companies who have transformed their HR operations with RadixHR's comprehensive suite of solutions.
                </p>
              </div>

              <!-- Centered Stats -->
              <div class="flex justify-center mb-8">
                <div class="hero-stats flex items-center justify-center space-x-8">
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-gray-800">1000+</div>
                    <div class="text-sm text-gray-600">Happy Customers</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-gray-800">50+</div>
                    <div class="text-sm text-gray-600">Industries</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-gray-800">UAE</div>
                    <div class="text-sm text-gray-600">Market Leader</div>
                  </div>
                </div>
              </div>

              <!-- Centered Buttons -->
              <div class="flex justify-center">
                <div class="flex flex-col sm:flex-row gap-4">
                  <NuxtLink to="/contact">
                    <button class="btn btn-primary group mb-5 mr-16">
                      <font-awesome-icon :icon="['fas', 'users']" class="mr-2" />
                      Join Our Customers
                      <font-awesome-icon
                        :icon="['fas', 'arrow-right']"
                        class="ml-2 group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </NuxtLink>
                  <NuxtLink to="/contact">
                    <button class="btn btn-secondary-light mb-5 mr-10">
                      <font-awesome-icon
                        :icon="['fas', 'calendar-check']"
                        class="mr-2"
                      />
                      Schedule Demo
                    </button>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <!-- Mobile Hero Visual -->
          <div class="hero-visual-mobile block lg:hidden mt-12 w-full">
            <div class="hero-image-container-mobile">
              <div class="hero-image-wrapper-mobile">
                <img
                  src="~/assets/images/Hr-Hero.png"
                  alt="Happy Customers Dashboard"
                  class="hero-image-mobile hidden lg:block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 hidden lg:block">
        <div class="scroll-indicator" @click="scrollToNextSection">
          <div class="mouse">
            <div class="wheel"></div>
          </div>
          <div class="text-gray-600 text-sm mt-2">Scroll</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CustomersHero',
  data() {
    return {
      activeCard: 0,
      cardRotationInterval: null as NodeJS.Timeout | null,
    }
  },
  mounted() {
    this.startCardRotation()
    setTimeout(() => {
      this.startCounterAnimation()
    }, 1000)
  },
  beforeDestroy() {
    this.stopCardRotation()
  },
  methods: {
    scrollToNextSection() {
      // Scroll to the next section (approximate height of the banner)
      const scrollTarget = window.innerHeight * 1.2 // 120vh (banner height)
      window.scrollTo({
        top: scrollTarget,
        behavior: 'smooth'
      })
    },
    startCardRotation() {
      this.cardRotationInterval = setInterval(() => {
        this.activeCard = (this.activeCard + 1) % 3
      }, 3000)
    },
    stopCardRotation() {
      if (this.cardRotationInterval) {
        clearInterval(this.cardRotationInterval)
        this.cardRotationInterval = null
      }
    },
    startCounterAnimation() {
      const counters = document.querySelectorAll('.counter-animation')
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0')
        let current = 0
        const increment = target / 60
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            counter.textContent = target + (target === 1000 ? '+' : '')
            clearInterval(timer)
          } else {
            counter.textContent =
              Math.floor(current) + (target === 1000 ? '+' : '')
          }
        }, 16)
      })
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Hero Banner Wrapper */
.hero-banner-wrapper {
  min-height: 100vh;
  background-color: white;
}

.hero-banner-wrapper.customers-view {
  background-color: white;
  position: relative;
}

/* Content Views */
.content-view {
  opacity: 0;
  transform: translateY(30px);
  transition: all 1s ease-in-out;
}

.content-view.view-active {
  opacity: 1;
  transform: translateY(0);
}

/* Hero Content Animations for active view only */
.content-view.view-active > * {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.content-view.view-active .badge {
  animation-delay: 0.2s;
}

.content-view.view-active .hero-title {
  animation-delay: 0.4s;
}

.content-view.view-active .hero-description {
  animation-delay: 0.6s;
}

.content-view.view-active .hero-stats {
  animation-delay: 0.8s;
}

.content-view.view-active .flex:last-child {
  animation-delay: 1s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Pulse Animation */
.pulse-animation {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}


/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  background: linear-gradient(90deg, #703a95 0%, #5a2c75 100%) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(90deg, #5a2c75 0%, #4a2460 100%) !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.6);
}

.btn-secondary-light {
  @apply bg-white text-gray-700 border border-gray-300;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.btn-secondary-light:hover {
  @apply bg-gray-50 border-gray-400;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

/* Scroll Indicator */
.scroll-indicator {
  @apply flex flex-col items-center cursor-pointer;
  animation: bounce 2s infinite;
}

.mouse {
  @apply relative w-6 h-10 border-2 border-gray-400 rounded-full;
}

.wheel {
  @apply absolute w-1 h-2 bg-gray-500 rounded-full left-1/2 top-2 transform -translate-x-1/2;
  animation: scroll-wheel 2s infinite;
}

@keyframes scroll-wheel {
  0% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  50% {
    opacity: 0.5;
    transform: translate(-50%, 8px);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@keyframes bounce {
  0%,
  20%,
  53%,
  80%,
  100% {
    transform: translateY(0);
  }
  40%,
  43% {
    transform: translateY(-8px);
  }
  70% {
    transform: translateY(-4px);
  }
  90% {
    transform: translateY(-2px);
  }
}

/* Hero Stats */
.stat-item {
  @apply text-center;
}


/* Mobile Hero Image */
.hero-visual-mobile {
  @apply relative text-center;
}

.hero-image-container-mobile {
  @apply relative inline-block;
}

.hero-image-wrapper-mobile {
  @apply relative w-full max-w-md mx-auto rounded-2xl overflow-hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.hero-image-mobile {
  @apply w-full h-auto object-cover;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .hero-banner-wrapper {
    background-attachment: scroll;
  }

  .hero-section {
    padding-top: 6rem;
  }

  .hero-title {
    font-size: 3rem;
  }

  .hero-stats {
    flex-direction: column;
    space-x: 0;
    gap: 1rem;
  }

  .floating-features {
    display: none;
  }
}

@media screen and (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-description {
    font-size: 1.1rem;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }

  .hero-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-bottom: 2rem;
  }
  
  .hero-visual {
    display: block;
    height: auto;
    margin-top: 3rem;
  }
}
</style>