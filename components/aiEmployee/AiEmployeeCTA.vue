<template>
  <div class="ai-cta-section py-20" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
    <div class="container mx-auto px-4">
      <div class="text-center text-white">
        <!-- Main CTA Content -->
        <div class="mb-12">
          <div class="inline-block px-4 py-2 rounded-full bg-white/20 border border-white/30 mb-6">
            <span class="text-white text-sm font-medium">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Ready to Get Started?
            </span>
          </div>
          
          <h2 class="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            Experience the Future of 
            <span class="text-white drop-shadow-lg">HR with AI Employee</span>
          </h2>
          
          <p class="text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of organizations already leveraging AI to transform their HR operations. 
            Start your free trial today and see the difference AI Employee can make.
          </p>
        </div>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <NuxtLink to="/contact" class="ai-cta-primary-btn">
            <font-awesome-icon :icon="['fas', 'play']" class="mr-2" />
            Start Free Trial
          </NuxtLink>
          <button class="ai-cta-secondary-btn">
            <font-awesome-icon :icon="['fas', 'calendar']" class="mr-2" />
            Schedule Demo
          </button>
        </div>

        <!-- Trust Indicators -->
        <div class="border-t border-white/20 pt-12 trust-stats">
          <p class="text-sm text-gray-300 mb-8">Trusted by leading organizations worldwide</p>
          
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            <!-- Trust Stat 1 -->
            <div class="text-center">
              <div class="text-2xl font-bold text-white mb-1">500+</div>
              <div class="text-sm text-gray-300">Companies</div>
            </div>
            
            <!-- Trust Stat 2 -->
            <div class="text-center">
              <div class="text-2xl font-bold text-white mb-1">50k+</div>
              <div class="text-sm text-gray-300">Employees</div>
            </div>
            
            <!-- Trust Stat 3 -->
            <div class="text-center">
              <div class="text-2xl font-bold text-white mb-1">99.9%</div>
              <div class="text-sm text-gray-300">Uptime</div>
            </div>
            
            <!-- Trust Stat 4 -->
            <div class="text-center">
              <div class="text-2xl font-bold text-white mb-1">24/7</div>
              <div class="text-sm text-gray-300">Support</div>
            </div>
          </div>
        </div>

        <!-- Features Summary -->
        <div class="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 features-grid">
          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <font-awesome-icon :icon="['fas', 'zap']" class="text-3xl text-white mb-4" />
            <h3 class="text-lg font-bold text-white mb-2">Instant Setup</h3>
            <p class="text-sm text-gray-300">Get your AI Employee up and running in minutes, not months</p>
          </div>
          
          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-3xl text-white mb-4" />
            <h3 class="text-lg font-bold text-white mb-2">Enterprise Security</h3>
            <p class="text-sm text-gray-300">Bank-grade security with full compliance and data protection</p>
          </div>
          
          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <font-awesome-icon :icon="['fas', 'headset']" class="text-3xl text-white mb-4" />
            <h3 class="text-lg font-bold text-white mb-2">Expert Support</h3>
            <p class="text-sm text-gray-300">Dedicated support team to help you maximize AI benefits</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'

export default Vue.extend({
  name: 'AiEmployeeCTA'
})
</script>

<style lang="postcss" scoped>
/* CTA Buttons */
.ai-cta-primary-btn {
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 1.125rem;
  transition: all 0.3s ease;
  transform: scale(1);
  background-color: white;
  color: #703a95;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 200px;
}

.ai-cta-primary-btn:hover {
  transform: scale(1.05) translateY(-0.25rem);
  box-shadow: 0 50px 100px -12px rgba(0, 0, 0, 0.25);
  text-decoration: none;
  color: #703a95;
  background: rgba(255, 255, 255, 0.95);
}

.ai-cta-secondary-btn {
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 1.125rem;
  transition: all 0.3s ease;
  transform: scale(1);
  border: 2px solid rgba(255, 255, 255, 0.3);
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  backdrop-filter: blur(10px);
  min-width: 200px;
}

.ai-cta-secondary-btn:hover {
  transform: scale(1.05) translateY(-0.25rem);
  background-color: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
}

/* Feature Cards Animation */
.grid > div {
  transition: all 0.3s ease;
}

.grid > div:hover {
  transform: translateY(-0.5rem);
  background: rgba(255, 255, 255, 0.15) !important;
}

/* Trust Stats Animation */
.ai-cta-section .trust-stats .grid > div {
  transition: all 0.3s ease;
}

.ai-cta-section .trust-stats .grid > div:hover {
  transform: scale(1.1);
}

/* Responsive Design */
@media screen and (max-width: 768px) {
  .ai-cta-section h2 {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
  
  .ai-cta-section .flex-col {
    flex-direction: column;
    gap: 1rem;
  }
  
  .ai-cta-primary-btn,
  .ai-cta-secondary-btn {
    width: 100%;
  }
  
  .ai-cta-section .features-grid {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1rem;
  }
  
  .ai-cta-section .trust-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }
}

@media screen and (max-width: 640px) {
  .ai-cta-section {
    padding-top: 4rem;
    padding-bottom: 4rem;
  }
  
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
  
  .ai-cta-section .trust-stats {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1rem;
  }
}
</style>