<template>
  <div class="hero-banner-wrapper about-view" :class="'hr-view'">

    <!-- Hero Section -->
    <div
      class="hero-section relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <!-- Background Overlay -->
      <div
        class="absolute inset-0 z-10"
        style="background: linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.4) 100%) !important;"
      ></div>

      <!-- Animated Background Elements -->
      <div class="absolute inset-0 z-5">
        <div class="floating-shapes">
          <div class="shape shape-1"></div>
          <div class="shape shape-2"></div>
          <div class="shape shape-3"></div>
          <div class="shape shape-4"></div>
        </div>
      </div>

      <!-- Hero Content - Centered -->
      <div class="about-hero-section">
        <div class="container mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div class="flex flex-col items-center justify-center">
            <div class="badge-container mb-4 text-center">
              <div class="badge">About RadixHR</div>
            </div>
            <div class="text-content max-w-4xl mx-auto text-center">
              <h1 class="heading mb-4">
                Empowering Businesses with <br />
                <span class="bg-clip-text text-transparent" style="background: linear-gradient(135deg, #703a95 0%, #a855f7 100%) !important; -webkit-background-clip: text !important;">Innovative HR Solutions</span>
              </h1>
              <!-- <p class="subheading mb-8">
                Transforming HR management with cutting-edge technology and expert
                guidance
              </p> -->
              <div class="button-container mb-12 flex flex-wrap justify-center gap-4">
                <Button
                  text="Book a Demo"
                  type="primary"
                  :icon="true"
                />
                <Button
                  text="Learn More"
                  type="secondary"
                  :icon="true"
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
          <div class="text-white text-sm mt-2">Scroll</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'AboutHeroSection',
  data() {
    return {}
  },
  mounted() {
    setTimeout(() => {
      this.startCounterAnimation()
    }, 1000)
  },
  methods: {
    startCounterAnimation() {
      const counters = document.querySelectorAll('.counter-animation')
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0')
        let current = 0
        const increment = target / 60
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            counter.textContent = target + (target === 500 ? '+' : '')
            clearInterval(timer)
          } else {
            counter.textContent =
              Math.floor(current) + (target === 500 ? '+' : '')
          }
        }, 16)
      })
    },
    scrollToNextSection() {
      // Scroll to the next section (approximate height of the banner)
      const scrollTarget = window.innerHeight * 1.2 // 120vh (banner height)
      window.scrollTo({
        top: scrollTarget,
        behavior: 'smooth'
      })
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Hero Banner Wrapper */
.hero-banner-wrapper {
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  min-height: 100vh;
  transition: background-image 1s ease-in-out;
}

.hero-banner-wrapper.about-view {
  background-image: url('https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  position: relative;
}

.badge-container {
  @apply flex justify-center;
}

.badge {
  @apply inline-block rounded-full px-4 py-2 text-sm font-medium text-white;
  background: linear-gradient(135deg, #703a95 0%, #a855f7 100%) !important;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.text-content {
  @apply flex flex-col items-center;
}

.heading {
  @apply text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl;
}

.subheading {
  @apply text-base text-gray-600 md:text-lg lg:text-xl;
}

/* Floating Shapes */
.floating-shapes {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.shape {
  position: absolute;
  background: linear-gradient(
    45deg,
    rgba(168, 85, 247, 0.1),
    rgba(236, 72, 153, 0.1)
  );
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 100px;
  height: 100px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 150px;
  height: 150px;
  top: 50%;
  right: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 80px;
  height: 80px;
  bottom: 30%;
  left: 20%;
  animation-delay: 4s;
}

.shape-4 {
  width: 120px;
  height: 120px;
  bottom: 20%;
  right: 30%;
  animation-delay: 1s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(10deg);
  }
  66% {
    transform: translateY(10px) rotate(-10deg);
  }
}

/* Scroll Indicator */
.scroll-indicator {
  @apply flex flex-col items-center cursor-pointer;
  animation: bounce 2s infinite;
}

.mouse {
  @apply relative w-6 h-10 border-2 border-white/50 rounded-full;
}

.wheel {
  @apply absolute w-1 h-2 bg-white/70 rounded-full left-1/2 top-2 transform -translate-x-1/2;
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

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .hero-banner-wrapper {
    background-attachment: scroll;
  }

  .hero-section {
    padding-top: 6rem;
  }

  .text-content {
    @apply px-4;
  }
}

@media screen and (max-width: 768px) {
  .heading {
    @apply text-2xl;
  }

  .subheading {
    @apply text-sm;
  }
}
</style>