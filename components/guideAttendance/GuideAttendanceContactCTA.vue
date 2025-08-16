<template>
  <div class="guide-attendance-contact-cta py-16 lg:py-24 relative overflow-hidden" style="background: linear-gradient(135deg, #9333ea 0%, #ec4899 50%, #7c3aed 100%) !important;">
    <!-- Background Elements -->
    <div class="absolute inset-0">
      <!-- Animated shapes -->
      <div class="floating-shape shape-1"></div>
      <div class="floating-shape shape-2"></div>
      <div class="floating-shape shape-3"></div>
      
      <!-- Gradient overlays -->
      <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(147, 51, 234, 0.9) 0%, rgba(236, 72, 153, 0.9) 100%) !important;"></div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <div class="max-w-4xl mx-auto text-center text-white">
        <!-- Main CTA Section -->
        <div class="main-cta-section mb-16">
          <!-- Badge -->
          <div class="cta-badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20">
            <div class="flex items-center justify-center">
              <div class="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
              <span class="text-sm font-medium">Ready to Transform Your Attendance Management?</span>
            </div>
          </div>

          <!-- Main Heading -->
          <h2 class="text-3xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6" style="color: white !important;">
            Ready to Transform Your
            <span class="text-gradient-safe bg-gradient-to-r from-yellow-300 to-orange-300" style="color: #fbbf24 !important;">
              Attendance Management
            </span>?
          </h2>

          <!-- Description -->
          <p class="text-xl lg:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of organizations that have streamlined their workforce management with RadixHR's 
            comprehensive attendance solutions.
          </p>

          <!-- CTA Buttons -->
          <div class="cta-buttons flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <NuxtLink to="/contact" class="btn-primary-cta group">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Start Your Free Trial
              <font-awesome-icon 
                :icon="['fas', 'arrow-right']" 
                class="ml-2 group-hover:translate-x-1 transition-transform"
              />
            </NuxtLink>
            <NuxtLink to="/contact" class="btn-secondary-cta">
              <font-awesome-icon :icon="['fas', 'calendar']" class="mr-2" />
              Schedule Demo
            </NuxtLink>
          </div>

          <!-- Trust Indicators -->
          <div class="trust-indicators grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div class="trust-item text-center">
              <div class="trust-number text-2xl lg:text-3xl font-bold mb-1">500+</div>
              <div class="trust-label text-sm text-white/80">Companies Trust Us</div>
            </div>
            <div class="trust-item text-center">
              <div class="trust-number text-2xl lg:text-3xl font-bold mb-1">99.9%</div>
              <div class="trust-label text-sm text-white/80">Uptime Guarantee</div>
            </div>
            <div class="trust-item text-center">
              <div class="trust-number text-2xl lg:text-3xl font-bold mb-1">24/7</div>
              <div class="trust-label text-sm text-white/80">Support Available</div>
            </div>
            <div class="trust-item text-center">
              <div class="trust-number text-2xl lg:text-3xl font-bold mb-1">UAE</div>
              <div class="trust-label text-sm text-white/80">Labor Law Compliant</div>
            </div>
          </div>
        </div>

        <!-- Features Highlight -->
        <div class="features-highlight bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/20 mb-12">
          <h3 class="text-2xl lg:text-3xl font-bold mb-8" style="color: white !important;">
            What You Get with RadixHR
          </h3>
          
          <div class="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="feature-highlight-item text-center">
              <div class="feature-highlight-icon bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'fingerprint']" class="text-2xl text-white" />
              </div>
              <h4 class="font-semibold mb-2" style="color: white !important;">Biometric Integration</h4>
              <p class="text-sm" style="color: rgba(255, 255, 255, 0.8) !important;">99.9% accurate biometric attendance with multiple authentication options</p>
            </div>

            <div class="feature-highlight-item text-center">
              <div class="feature-highlight-icon bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'mobile-alt']" class="text-2xl text-white" />
              </div>
              <h4 class="font-semibold mb-2" style="color: white !important;">Mobile & GPS Tracking</h4>
              <p class="text-sm" style="color: rgba(255, 255, 255, 0.8) !important;">Complete mobile attendance solution with GPS verification for remote teams</p>
            </div>

            <div class="feature-highlight-item text-center">
              <div class="feature-highlight-icon bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'chart-line']" class="text-2xl text-white" />
              </div>
              <h4 class="font-semibold mb-2" style="color: white !important;">Real-time Analytics</h4>
              <p class="text-sm" style="color: rgba(255, 255, 255, 0.8) !important;">Advanced reporting and analytics with customizable dashboards</p>
            </div>

            <div class="feature-highlight-item text-center">
              <div class="feature-highlight-icon bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'sync']" class="text-2xl text-white" />
              </div>
              <h4 class="font-semibold mb-2" style="color: white !important;">Payroll Integration</h4>
              <p class="text-sm" style="color: rgba(255, 255, 255, 0.8) !important;">Seamless integration with popular payroll and HR management systems</p>
            </div>

            <div class="feature-highlight-item text-center">
              <div class="feature-highlight-icon bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-2xl text-white" />
              </div>
              <h4 class="font-semibold mb-2" style="color: white !important;">Enterprise Security</h4>
              <p class="text-sm" style="color: rgba(255, 255, 255, 0.8) !important;">Bank-level security with data encryption and compliance certifications</p>
            </div>

            <div class="feature-highlight-item text-center">
              <div class="feature-highlight-icon bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'headset']" class="text-2xl text-white" />
              </div>
              <h4 class="font-semibold mb-2" style="color: white !important;">24/7 Support</h4>
              <p class="text-sm" style="color: rgba(255, 255, 255, 0.8) !important;">Dedicated customer support with local UAE presence and expertise</p>
            </div>
          </div>
        </div>

        <!-- Contact Options -->
        <div class="contact-options grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="contact-option bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div class="contact-icon bg-blue-500/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <font-awesome-icon :icon="['fas', 'phone']" class="text-xl text-white" />
            </div>
            <h4 class="font-semibold mb-2" style="color: white !important;">Call Us</h4>
            <p class="text-sm mb-4" style="color: rgba(255, 255, 255, 0.8) !important;">Speak with our attendance management experts</p>
            <a href="tel:+971528621714" class="contact-link text-white hover:text-yellow-300 transition-colors">
              +971 52 86 21714
            </a>
          </div>

          <div class="contact-option bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div class="contact-icon bg-green-500/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <font-awesome-icon :icon="['fas', 'envelope']" class="text-xl text-white" />
            </div>
            <h4 class="font-semibold mb-2" style="color: white !important;">Email Us</h4>
            <p class="text-sm mb-4" style="color: rgba(255, 255, 255, 0.8) !important;">Get detailed information and custom quotes</p>
            <a href="mailto:info@radixhr.com" class="contact-link text-white hover:text-yellow-300 transition-colors">
              info@radixhr.com
            </a>
          </div>

          <div class="contact-option bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div class="contact-icon bg-purple-500/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <font-awesome-icon :icon="['fas', 'calendar-check']" class="text-xl text-white" />
            </div>
            <h4 class="font-semibold mb-2" style="color: white !important;">Book Demo</h4>
            <p class="text-sm mb-4" style="color: rgba(255, 255, 255, 0.8) !important;">See RadixHR in action with a personalized demo</p>
            <NuxtLink to="/contact" class="contact-link text-white hover:text-yellow-300 transition-colors">
              Schedule Now
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuideAttendanceContactCTA',
})
</script>

<style lang="postcss" scoped>
/* Floating Shapes */
.floating-shape {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  animation: float 8s ease-in-out infinite;
}

.shape-1 {
  width: 150px;
  height: 150px;
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.shape-2 {
  width: 100px;
  height: 100px;
  top: 60%;
  right: 10%;
  animation-delay: 3s;
}

.shape-3 {
  width: 120px;
  height: 120px;
  bottom: 20%;
  left: 15%;
  animation-delay: 6s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-30px) rotate(10deg);
  }
  66% {
    transform: translateY(20px) rotate(-10deg);
  }
}

/* Production-safe gradient text fallbacks */
.text-gradient-safe {
  /* Primary fallback color for all browsers */
  color: #fcd34d !important;
  
  /* Gradient implementation with multiple fallbacks */
  background: linear-gradient(135deg, #fcd34d, #f97316);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Force fallback for production environments */
@supports not (background-clip: text) {
  .text-gradient-safe {
    background: none !important;
    color: #fcd34d !important;
  }
}

/* Additional production fallback */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #fcd34d !important;
  }
}

/* CTA Buttons */
.btn-primary-cta {
  @apply px-8 py-4 bg-white text-purple-600 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 inline-flex items-center justify-center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  min-width: 220px;
}

.btn-primary-cta:hover {
  @apply bg-yellow-100 text-purple-700;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.btn-secondary-cta {
  @apply px-8 py-4 bg-transparent text-white border-2 border-white/30 rounded-full font-semibold text-lg transition-all duration-300 hover:border-white hover:bg-white/10 backdrop-blur-sm inline-flex items-center justify-center;
  min-width: 200px;
}

.btn-secondary-cta:hover {
  backdrop-filter: blur(10px);
}

/* Component Animations */
.main-cta-section {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 1s ease-out 0.3s forwards;
}

.features-highlight {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 1s ease-out 0.6s forwards;
}

.contact-options {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 1s ease-out 0.9s forwards;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Feature Highlight Items */
.feature-highlight-item {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.feature-highlight-item:nth-child(1) { animation-delay: 0.8s; }
.feature-highlight-item:nth-child(2) { animation-delay: 0.9s; }
.feature-highlight-item:nth-child(3) { animation-delay: 1.0s; }
.feature-highlight-item:nth-child(4) { animation-delay: 1.1s; }
.feature-highlight-item:nth-child(5) { animation-delay: 1.2s; }
.feature-highlight-item:nth-child(6) { animation-delay: 1.3s; }

/* Contact Options */
.contact-option {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
  transition: all 0.3s ease;
}

.contact-option:nth-child(1) { animation-delay: 1.0s; }
.contact-option:nth-child(2) { animation-delay: 1.1s; }
.contact-option:nth-child(3) { animation-delay: 1.2s; }

.contact-option:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.15);
}

/* Trust Indicators Animation */
.trust-item {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.trust-item:nth-child(1) { animation-delay: 0.5s; }
.trust-item:nth-child(2) { animation-delay: 0.6s; }
.trust-item:nth-child(3) { animation-delay: 0.7s; }
.trust-item:nth-child(4) { animation-delay: 0.8s; }

/* Icon Hover Effects */
.feature-highlight-icon,
.contact-icon {
  transition: all 0.3s ease;
}

.feature-highlight-item:hover .feature-highlight-icon,
.contact-option:hover .contact-icon {
  transform: scale(1.1);
}

/* Badge Animation */
.cta-badge {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease-out 0.1s forwards;
}

/* Link Styling */
.contact-link {
  font-weight: 600;
  text-decoration: none;
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .trust-indicators {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  .guide-attendance-contact-cta {
    padding: 3rem 0;
  }
  
  h2 {
    font-size: 2rem;
    line-height: 1.2;
  }
  
  .cta-buttons {
    flex-direction: column;
    gap: 1rem;
  }
  
  .btn-primary-cta,
  .btn-secondary-cta {
    width: 100%;
    justify-content: center;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .contact-options {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .features-highlight {
    padding: 1.5rem;
  }
  
  .trust-indicators {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .floating-shape {
    display: none;
  }
}

@media screen and (max-width: 480px) {
  .trust-indicators {
    grid-template-columns: 1fr;
  }
  
  .trust-number {
    font-size: 1.5rem;
  }
}
</style>