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
      <div class="relative z-20 container mx-auto px-4 xl:px-6 pt-20">
        <div class="flex items-center justify-center min-h-[70vh]">
          <!-- Centered Text Content -->
          <div class="text-white hero-content text-center max-w-4xl mx-auto">
            <!-- About View -->
            <div class="content-view about-content view-active">
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center justify-center">
                  <div
                    class="w-2 h-2 bg-blue-400 rounded-full mr-2 pulse-animation"
                  ></div>
                  About RadixHR
                </h5>
              </div>

              <h1 class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
                Transforming HR
                <span class="text-gradient-safe" style="background: linear-gradient(135deg, #a855f7, #ec4899) !important; background-clip: text !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important;">Through Technology</span><br />
                The All-in-One HR Solution
              </h1>

              <!-- Centered Description -->
              <div class="flex justify-center mb-8">
                <p
                  class="hero-description text-xl text-gray-200 max-w-2xl leading-relaxed text-center"
                >
                  We are revolutionizing workforce management with innovative HR software solutions. 
                  From our founding vision to becoming a trusted partner for businesses across the UAE, 
                  discover the story behind RadixHR and our commitment to excellence.
                </p>
              </div>

              <!-- Centered Stats -->
              <div class="flex justify-center mb-8">
                <div class="hero-stats flex items-center justify-center space-x-8">
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">10+</div>
                    <div class="text-sm text-gray-300">Years Experience</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">1000+</div>
                    <div class="text-sm text-gray-300">Clients Served</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">99.9%</div>
                    <div class="text-sm text-gray-300">Uptime</div>
                  </div>
                </div>
              </div>

              <!-- Centered Buttons -->
              <div class="flex justify-center">
                <div class="flex flex-col sm:flex-row gap-4">
                  <NuxtLink to="/contact">
                    <button class="btn btn-primary group mb-5 mr-16">
                      <font-awesome-icon :icon="['fas', 'handshake']" class="mr-2" />
                      Get In Touch
                      <font-awesome-icon
                        :icon="['fas', 'arrow-right']"
                        class="ml-2 group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </NuxtLink>
                  <NuxtLink to="/why-radixhr">
                    <button class="btn btn-secondary mb-5 mr-10">
                      <font-awesome-icon
                        :icon="['fas', 'play-circle']"
                        class="mr-2"
                      />
                      Our Story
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
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="About RadixHR Team"
                  class="hero-image-mobile"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div class="scroll-indicator">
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

/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.6);
}

.btn-secondary {
  @apply bg-white/10 backdrop-blur-sm text-white border border-white/20;
}

.btn-secondary:hover {
  @apply bg-white/20;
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

/* Hero Stats */
.stat-item {
  @apply text-center;
}

/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #a855f7, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #a855f7 !important; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #a855f7 !important;
    background: none !important;
  }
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
}
</style>