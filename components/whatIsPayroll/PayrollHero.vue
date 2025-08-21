<template>
  <section
    class="payroll-hero bg-white relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    <!-- Decorative Background Elements -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-0 w-full h-full opacity-5">
        <svg class="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern
              id="payroll-grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10,0 L 0,0 0,10"
                fill="none"
                stroke="#8B5CF6"
                stroke-width="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#payroll-grid)" />
        </svg>
      </div>

      <!-- Floating shapes for visual appeal -->
      <div class="floating-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
        <div class="shape shape-4"></div>
      </div>
    </div>

    <!-- Hero Content - Centered -->
    <div class="relative z-20 container mx-auto px-4 xl:px-6 pt-20">
      <div class="flex items-center justify-center min-h-[80vh]">
        <!-- Centered Text Content -->
        <div class="text-gray-800 hero-content text-center max-w-5xl mx-auto">
          <div
            class="badge bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
          >
            <div class="flex items-center justify-center">
              <font-awesome-icon
                :icon="['fas', 'money-check-dollar']"
                class="mr-2 text-white"
              />
              <span class="text-white text-sm font-medium"
                >Comprehensive Payroll Guide</span
              >
            </div>
          </div>

          <h1
            class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
          >
            What is
            <span
              class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
              >Payroll Management?</span
            >
          </h1>

          <!-- Centered Description -->
          <div class="flex justify-center mb-8">
            <p
              class="hero-description text-xl text-gray-600 max-w-4xl leading-relaxed text-center"
            >
              Discover everything you need to know about payroll management
              systems, from basic salary processing to advanced automation
              features. Learn how modern payroll solutions transform business
              operations and ensure compliance with UAE labor laws.
            </p>
          </div>

          <!-- Centered Stats -->
          <div class="flex justify-center mb-8">
            <div class="hero-stats flex items-center justify-center space-x-8">
              <div class="stat-item">
                <div class="text-2xl font-bold text-gray-800">99.9%</div>
                <div class="text-sm text-gray-600">Accuracy</div>
              </div>
              <div class="stat-item">
                <div class="text-2xl font-bold text-gray-800">&lt; 5min</div>
                <div class="text-sm text-gray-600">Processing</div>
              </div>
              <div class="stat-item">
                <div class="text-2xl font-bold text-gray-800">UAE</div>
                <div class="text-sm text-gray-600">Compliant</div>
              </div>
            </div>
          </div>

          <!-- Centered Buttons -->
          <div class="flex justify-center">
            <div class="flex flex-col sm:flex-row gap-4">
              <NuxtLink to="/contact">
                <button class="btn btn-primary group">
                  <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                  Get Started Today
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </NuxtLink>
              <NuxtLink to="/product/payroll">
                <button class="btn btn-secondary">
                  <font-awesome-icon
                    :icon="['fas', 'circle-play']"
                    class="mr-2"
                  />
                  Explore Payroll Features
                </button>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PayrollHero',
})
</script>

<style lang="postcss" scoped>
/* Background */
.payroll-hero {
  min-height: 100vh;
  position: relative;
  background-color: white;
}

/* Text Gradient Safe with Production Fallback (matching home page) */
.text-gradient-safe {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #8b5cf6; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #8b5cf6 !important;
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  color: white !important;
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
    rgba(139, 92, 246, 0.1),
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

/* Buttons matching home page style */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.btn-primary {
  background: linear-gradient(90deg, #8b5cf6 0%, #ec4899 100%) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.6);
}

.btn-secondary {
  @apply bg-gray-100 text-gray-800 border-2 border-gray-200;
}

.btn-secondary:hover {
  @apply bg-gray-200 border-gray-300;
}

/* Stats */
.stat-item {
  @apply text-center;
}

/* Typography matching home page */
.hero-title {
  font-family: 'Rubik', sans-serif;
}

.hero-description {
  font-family: 'Asap', sans-serif;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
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
