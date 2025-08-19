<template>
  <div class="contact-hero relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20">
    <!-- Background Overlay -->
    <div class="absolute inset-0" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;"></div>
    <div class="absolute inset-0 bg-black/20"></div>
    
    <!-- Animated Background Elements -->
    <div class="absolute inset-0 z-5">
      <div class="floating-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>
    </div>

    <!-- Hero Content -->
    <div class="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
      <div class="mb-6">
        <div class="inline-block px-6 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm mb-6">
          <h5 class="text-white text-sm font-medium flex items-center justify-center">
            <div class="w-2 h-2 bg-white rounded-full mr-2 pulse-animation"></div>
            Get in Touch with RadixHR
          </h5>
        </div>
      </div>
      
      <h1 class="text-5xl lg:text-6xl font-bold leading-tight mb-6">
        Let's Build the Future of
        <span class="text-white drop-shadow-lg">HR Together</span>
      </h1>
      
      <p class="text-xl text-gray-100 mb-8 max-w-2xl mx-auto leading-relaxed">
        Ready to transform your HR processes? Our experts are here to help you discover how RadixHR can revolutionize your organization.
      </p>
      
      <div class="flex justify-center items-center space-x-8">
        <div class="stat-item text-center">
          <div class="text-2xl font-bold text-white">24/7</div>
          <div class="text-sm text-gray-200">Expert Support</div>
        </div>
        <div class="stat-item text-center">
          <div class="text-2xl font-bold text-white">500+</div>
          <div class="text-sm text-gray-200">Happy Clients</div>
        </div>
        <div class="stat-item text-center">
          <div class="text-2xl font-bold text-white">UAE</div>
          <div class="text-sm text-gray-200">Compliance Ready</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'

export default Vue.extend({
  name: 'ContactHero'
})
</script>

<style lang="postcss" scoped>
/* Hero Section */
.contact-hero {
  position: relative;
  background-attachment: fixed;
}

/* Floating Shapes Animation */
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
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 80px;
  height: 80px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 120px;
  height: 120px;
  top: 60%;
  right: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 60px;
  height: 60px;
  bottom: 30%;
  left: 20%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(10deg);
  }
  66% {
    transform: translateY(10px) rotate(-10deg);
  }
}

/* Pulse Animation */
.pulse-animation {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .contact-hero {
    background-attachment: scroll;
    min-height: 70vh;
    padding-top: 6rem;
  }
}

@media screen and (max-width: 768px) {
  .contact-hero {
    min-height: 60vh;
    padding-top: 5rem;
    padding-bottom: 3rem;
  }
  
  .contact-hero h1 {
    font-size: 2.5rem !important;
  }
  
  .contact-hero p {
    font-size: 1.1rem !important;
  }
  
  .contact-hero .flex {
    flex-direction: column;
    gap: 1rem;
  }
  
  .floating-shapes {
    display: none;
  }
}
</style>