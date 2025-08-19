<template>
  <section class="contact-cta py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Main CTA Section -->
        <div class="text-center mb-16">
          <div class="inline-block mb-4">
            <span class="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-medium">
              Ready to Get Started?
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Ready to Transform
            <span class="text-gradient" style="background: linear-gradient(135deg, #703a95, #703a95) !important; background-clip: text !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important;">Your HR?</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Join over 1,000 companies who trust RadixHR to streamline their workforce management. 
            Let's discuss how we can help transform your HR operations.
          </p>
          
          <!-- Primary CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <NuxtLink to="/contact">
              <button class="btn btn-primary group">
                <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                Start Free Trial
                <font-awesome-icon
                  :icon="['fas', 'arrow-right']"
                  class="ml-2 group-hover:translate-x-1 transition-transform"
                />
              </button>
            </NuxtLink>
            <a href="tel:+971528621714" class="btn btn-secondary">
              <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
              Call Us Now
            </a>
            <NuxtLink to="/why-radixhr">
              <button class="btn btn-outline">
                <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-2" />
                Watch Demo
              </button>
            </NuxtLink>
          </div>
        </div>

        <!-- Contact Options Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <!-- Contact Option 1: Schedule Demo -->
          <div class="contact-option bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
              <font-awesome-icon :icon="['fas', 'calendar-alt']" class="text-white text-2xl" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Schedule a Demo</h3>
            <p class="text-gray-600 leading-relaxed mb-6">
              See RadixHR in action with a personalized demo tailored to your business needs. 
              Our experts will walk you through all features and answer your questions.
            </p>
            <NuxtLink to="/contact">
              <button class="btn-option">
                <font-awesome-icon :icon="['fas', 'video']" class="mr-2" />
                Book Demo
              </button>
            </NuxtLink>
          </div>

          <!-- Contact Option 2: Speak to Expert -->
          <div class="contact-option bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
              <font-awesome-icon :icon="['fas', 'user-tie']" class="text-white text-2xl" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Speak to an Expert</h3>
            <p class="text-gray-600 leading-relaxed mb-6">
              Connect with our HR technology specialists for consultation on your specific requirements. 
              Get expert advice on implementation and best practices.
            </p>
            <a href="tel:+971528621714" class="btn-option">
              <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
              Call Expert
            </a>
          </div>

          <!-- Contact Option 3: Get Quote -->
          <div class="contact-option bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
              <font-awesome-icon :icon="['fas', 'file-invoice-dollar']" class="text-white text-2xl" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Get Custom Quote</h3>
            <p class="text-gray-600 leading-relaxed mb-6">
              Receive a customized pricing proposal based on your organization size and requirements. 
              No hidden fees, transparent pricing structure.
            </p>
            <NuxtLink to="/contact">
              <button class="btn-option">
                <font-awesome-icon :icon="['fas', 'calculator']" class="mr-2" />
                Get Quote
              </button>
            </NuxtLink>
          </div>
        </div>

        <!-- Contact Information -->
        <div class="bg-white rounded-2xl shadow-xl p-8 lg:p-12 border border-gray-100 mb-16">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <!-- Contact Details -->
            <div>
              <h3 class="text-3xl font-bold text-gray-900 mb-6">Get in Touch</h3>
              <p class="text-lg text-gray-600 mb-8">
                Ready to revolutionize your HR processes? Our team is here to help you every step of the way.
              </p>
              
              <div class="space-y-6">
                <!-- Phone -->
                <div class="flex items-center">
                  <div class="w-12 h-12 rounded-full mr-4 flex items-center justify-center" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                    <font-awesome-icon :icon="['fas', 'phone']" class="text-white text-lg" />
                  </div>
                  <div>
                    <div class="font-semibold text-gray-900">Phone</div>
                    <a href="tel:+971528621714" class="text-purple-600 hover:text-purple-700 font-medium">+971 52 86 21714</a>
                  </div>
                </div>

                <!-- Email -->
                <div class="flex items-center">
                  <div class="w-12 h-12 rounded-full mr-4 flex items-center justify-center" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
                    <font-awesome-icon :icon="['fas', 'envelope']" class="text-white text-lg" />
                  </div>
                  <div>
                    <div class="font-semibold text-gray-900">Email</div>
                    <a href="mailto:sales@radixhr.com" class="text-purple-600 hover:text-purple-700 font-medium">sales@radixhr.com</a>
                  </div>
                </div>

                <!-- Office -->
                <div class="flex items-start">
                  <div class="w-12 h-12 rounded-full mr-4 flex items-center justify-center" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
                    <font-awesome-icon :icon="['fas', 'map-marker-alt']" class="text-white text-lg" />
                  </div>
                  <div>
                    <div class="font-semibold text-gray-900">Office</div>
                    <div class="text-gray-600">Dubai, United Arab Emirates</div>
                  </div>
                </div>

                <!-- Support Hours -->
                <div class="flex items-center">
                  <div class="w-12 h-12 rounded-full mr-4 flex items-center justify-center" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
                    <font-awesome-icon :icon="['fas', 'clock']" class="text-white text-lg" />
                  </div>
                  <div>
                    <div class="font-semibold text-gray-900">Support Hours</div>
                    <div class="text-gray-600">24/7 Available</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Contact Form Preview -->
            <div class="bg-gray-50 rounded-xl p-8">
              <h4 class="text-2xl font-bold text-gray-900 mb-6">Quick Contact</h4>
              <form class="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Company Name"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="How can we help you?"
                    rows="4"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  ></textarea>
                </div>
                <button type="submit" class="w-full btn btn-primary">
                  <font-awesome-icon :icon="['fas', 'paper-plane']" class="mr-2" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        <!-- Trust Indicators -->
        <div class="text-center">
          <h3 class="text-2xl font-bold text-gray-900 mb-8">Trusted by Leading Organizations</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <!-- Trust badges/logos would go here -->
            <div class="trust-badge bg-white rounded-lg p-6 shadow-md border border-gray-100">
              <div class="text-center">
                <div class="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                  <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-white text-lg" />
                </div>
                <div class="text-sm font-semibold text-gray-700">ISO Certified</div>
              </div>
            </div>
            <div class="trust-badge bg-white rounded-lg p-6 shadow-md border border-gray-100">
              <div class="text-center">
                <div class="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
                  <font-awesome-icon :icon="['fas', 'lock']" class="text-white text-lg" />
                </div>
                <div class="text-sm font-semibold text-gray-700">SOC 2 Compliant</div>
              </div>
            </div>
            <div class="trust-badge bg-white rounded-lg p-6 shadow-md border border-gray-100">
              <div class="text-center">
                <div class="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
                  <font-awesome-icon :icon="['fas', 'gavel']" class="text-white text-lg" />
                </div>
                <div class="text-sm font-semibold text-gray-700">UAE Compliant</div>
              </div>
            </div>
            <div class="trust-badge bg-white rounded-lg p-6 shadow-md border border-gray-100">
              <div class="text-center">
                <div class="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
                  <font-awesome-icon :icon="['fas', 'award']" class="text-white text-lg" />
                </div>
                <div class="text-sm font-semibold text-gray-700">Award Winning</div>
              </div>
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
  name: 'ContactCTA',
})
</script>

<style lang="postcss" scoped>
.text-gradient {
  background: linear-gradient(135deg, #703a95, #703a95) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important; /* Fallback */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient {
    color: #703a95 !important;
    background: none !important;
  }
}

.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.btn-primary {
  background: linear-gradient(135deg, #703a95, #703a95) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(135deg, #7c3aed, #db2777) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.6);
}

.btn-secondary {
  @apply bg-blue-600 text-white border-none;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
}

.btn-secondary:hover {
  @apply bg-blue-700;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.6);
}

.btn-outline {
  @apply bg-transparent text-purple-600 border-2 border-purple-600;
}

.btn-outline:hover {
  @apply bg-purple-600 text-white;
}

.btn-option {
  background: linear-gradient(135deg, #703a95, #703a95) !important;
  @apply text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105;
  border: none !important;
}

.btn-option:hover {
  background: linear-gradient(135deg, #7c3aed, #db2777) !important;
}

.contact-option {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.contact-option:hover {
  transform: translateY(-8px);
}

.trust-badge {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.trust-badge:hover {
  transform: translateY(-4px);
}

/* Form styles */
input, textarea {
  transition: all 0.3s ease;
}

input:focus, textarea:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(147, 51, 234, 0.1);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .flex.flex-col.sm\:flex-row {
    flex-direction: column;
  }
  
  .grid.grid-cols-1.md\:grid-cols-3 {
    grid-template-columns: 1fr;
  }
  
  .grid.grid-cols-1.lg\:grid-cols-2 {
    grid-template-columns: 1fr;
  }
  
  .contact-option .p-8 {
    padding: 1.5rem;
  }
  
  .btn {
    width: 100%;
    justify-content: center;
  }
}

@media screen and (max-width: 480px) {
  .grid.grid-cols-2.md\:grid-cols-4 {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .text-4xl.lg\:text-5xl {
    font-size: 2rem;
  }
  
  .text-xl {
    font-size: 1.125rem;
  }
}
</style>