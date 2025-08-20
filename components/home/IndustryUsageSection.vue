<template>
  <div class="industry-usage-section relative py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0">
      <div class="floating-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="section-badge">
          <div class="badge-icon">
            <font-awesome-icon :icon="['fas', 'industry']" />
          </div>
          <span>Trusted Across Industries</span>
        </div>
        
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
          Powering Success Across
          <span class="text-gradient bg-gradient-to-r from-blue-600 via-[#703a95] to-indigo-600 bg-clip-text text-transparent">
            Every Industry
          </span>
        </h2>
        
        <p class="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          From startups to enterprises, RadixHR adapts to your industry's unique needs with specialized features and compliance requirements
        </p>
      </div>

      <!-- Industries Grid -->
      <div class="industries-grid">
        <!-- Technology & IT -->
        <div class="industry-image-card" :class="{ active: activeIndustry === 'tech' }" @mouseenter="setActiveIndustry('tech')">
          <img 
            src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80" 
            alt="Technology and IT Industry"
            class="industry-bg"
          />
          <div class="image-overlay"></div>
          <div class="image-content">
            <div class="industry-icon">
              <font-awesome-icon :icon="['fas', 'laptop-code']" />
            </div>
            <h3 class="industry-title">Technology & IT</h3>
            <p class="industry-description">Streamline operations for tech teams with flexible workflows and remote work management</p>
          </div>
        </div>

        <!-- Healthcare -->
        <div class="industry-image-card" :class="{ active: activeIndustry === 'healthcare' }" @mouseenter="setActiveIndustry('healthcare')">
          <img 
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
            alt="Healthcare Industry"
            class="industry-bg"
          />
          <div class="image-overlay"></div>
          <div class="image-content">
            <div class="industry-icon">
              <font-awesome-icon :icon="['fas', 'notes-medical']" />
            </div>
            <h3 class="industry-title">Healthcare</h3>
            <p class="industry-description">Ensure compliance with healthcare regulations and complex shift schedules</p>
          </div>
        </div>

        <!-- Manufacturing -->
        <div class="industry-image-card" :class="{ active: activeIndustry === 'manufacturing' }" @mouseenter="setActiveIndustry('manufacturing')">
          <img 
            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
            alt="Manufacturing Industry"
            class="industry-bg"
          />
          <div class="image-overlay"></div>
          <div class="image-content">
            <div class="industry-icon">
              <font-awesome-icon :icon="['fas', 'industry']" />
            </div>
            <h3 class="industry-title">Manufacturing</h3>
            <p class="industry-description">Optimize workforce management with safety compliance and production scheduling</p>
          </div>
        </div>

        <!-- Financial Services -->
        <div class="industry-image-card" :class="{ active: activeIndustry === 'finance' }" @mouseenter="setActiveIndustry('finance')">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
            alt="Financial Services Industry"
            class="industry-bg"
          />
          <div class="image-overlay"></div>
          <div class="image-content">
            <div class="industry-icon">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <h3 class="industry-title">Financial Services</h3>
            <p class="industry-description">Meet strict regulatory requirements with advanced security and compliance reporting</p>
          </div>
        </div>
      </div>

      <!-- Enhanced Call to Action -->
      <div class="enhanced-cta-section mt-20">
        <div class="cta-container">
          <div class="cta-background">
            <div class="cta-gradient"></div>
            <div class="floating-elements-cta">
              <div class="float-element element-1"></div>
              <div class="float-element element-2"></div>
              <div class="float-element element-3"></div>
            </div>
          </div>
          
          <div class="cta-content">
            <div class="cta-badge">
              <font-awesome-icon :icon="['fas', 'star']" class="mr-2" />
              <span>Transform Your Industry</span>
            </div>
            
            <h3 class="cta-title">
              Ready to Join Leading Companies in Your Industry?
            </h3>
            
            <p class="cta-description">
              Experience the power of industry-specific HR management. Get a personalized demo tailored to your sector's unique challenges and requirements.
            </p>
            
            <div class="cta-features">
              <div class="cta-feature">
                <font-awesome-icon :icon="['fas', 'circle-check']" />
                <span>Industry-specific customization</span>
              </div>
              <div class="cta-feature">
                <font-awesome-icon :icon="['fas', 'circle-check']" />
                <span>Regulatory compliance built-in</span>
              </div>
              <div class="cta-feature">
                <font-awesome-icon :icon="['fas', 'circle-check']" />
                <span>Expert implementation support</span>
              </div>
            </div>
            
            <div class="cta-buttons">
              <NuxtLink to="/contact" class="btn-primary-enhanced">
                <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                <span>Get Personalized Demo</span>
                <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
              </NuxtLink>
              
              <NuxtLink to="/contact" class="btn-secondary-enhanced">
                <font-awesome-icon :icon="['fas', 'calendar-check']" class="mr-2" />
                <span>Schedule Consultation</span>
              </NuxtLink>
            </div>
            
            <div class="cta-trust">
              <div class="trust-item">
                <font-awesome-icon :icon="['fas', 'shield-halved']" />
                <span>Enterprise Security</span>
              </div>
              <div class="trust-item">
                <font-awesome-icon :icon="['fas', 'headset']" />
                <span>24/7 Support</span>
              </div>
              <div class="trust-item">
                <font-awesome-icon :icon="['fas', 'clock']" />
                <span>Quick Setup</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'IndustryUsageSection',
  data() {
    return {
      activeIndustry: 'tech'
    }
  },
  mounted() {
    // Auto-cycle through industries
    setInterval(() => {
      const industries = ['tech', 'healthcare', 'manufacturing', 'finance']
      const currentIndex = industries.indexOf(this.activeIndustry)
      this.activeIndustry = industries[(currentIndex + 1) % industries.length]
    }, 5000)
  },
  methods: {
    setActiveIndustry(industry: string) {
      this.activeIndustry = industry
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Base Styles */
.industry-usage-section {
  position: relative;
}

/* Background Elements */
.floating-shapes {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.shape {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1));
  animation: shapeFloat 8s ease-in-out infinite;
}

.shape-1 { width: 100px; height: 100px; top: 15%; left: 10%; animation-delay: 0s; }
.shape-2 { width: 150px; height: 150px; top: 60%; right: 15%; animation-delay: 3s; }
.shape-3 { width: 80px; height: 80px; bottom: 20%; left: 70%; animation-delay: 6s; }

@keyframes shapeFloat {
  0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
  50% { transform: translateY(-20px) rotate(180deg); opacity: 0.6; }
}

/* Section Badge */
.section-badge {
  @apply inline-flex items-center gap-3 px-6 py-3 rounded-full mb-8;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1));
  border: 2px solid rgba(59, 130, 246, 0.2);
  backdrop-filter: blur(20px);
  color: #3b82f6;
}

.badge-icon {
  @apply w-6 h-6 rounded-full flex items-center justify-center;
  background: linear-gradient(135deg, #3b82f6, #703a95);
  color: white;
  font-size: 12px;
}

/* Industries Grid */
.industries-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin: 0 auto;
  max-width: 1400px;
}

/* Industry Image Cards */
.industry-image-card {
  position: relative;
  @apply rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer;
  height: 500px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.industry-image-card:hover,
.industry-image-card.active {
  transform: translateY(-8px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
}

.industry-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.industry-image-card:hover .industry-bg,
.industry-image-card.active .industry-bg {
  transform: scale(1.1);
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.3));
  z-index: 1;
}

.image-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 32px;
  z-index: 2;
  color: white;
}

.industry-icon {
  @apply w-12 h-12 rounded-xl mb-4 flex items-center justify-center text-white text-xl;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.industry-title {
  @apply text-2xl font-bold mb-3;
  color: white;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
}

.industry-description {
  @apply text-lg leading-relaxed;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
}

/* Success Stories */
.success-stories-section {
  @apply text-center;
}

.success-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.metric-card {
  @apply p-8 rounded-3xl text-center;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(249, 250, 251, 0.9));
  backdrop-filter: blur(20px);
  border: 1px solid rgba(59, 130, 246, 0.1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.metric-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(59, 130, 246, 0.15);
}

.metric-icon {
  @apply w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-xl;
  background: linear-gradient(135deg, #3b82f6, #703a95);
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.3);
}

.metric-number {
  @apply text-3xl font-bold mb-2;
  background: linear-gradient(135deg, #3b82f6, #703a95);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.metric-label {
  @apply text-lg font-semibold text-gray-900 mb-2;
}

.metric-industries {
  @apply text-sm text-gray-600;
}

/* Enhanced Call to Action */
.enhanced-cta-section {
  position: relative;
}

.cta-container {
  position: relative;
  @apply rounded-3xl overflow-hidden;
}

.cta-background {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.cta-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, 
    rgba(59, 130, 246, 0.9), 
    rgba(139, 92, 246, 0.9), 
    rgba(236, 72, 153, 0.9)
  );
  backdrop-filter: blur(20px);
}

.floating-elements-cta {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.float-element {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  animation: floatCta 6s ease-in-out infinite;
}

.element-1 {
  width: 80px;
  height: 80px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.element-2 {
  width: 120px;
  height: 120px;
  top: 60%;
  right: 15%;
  animation-delay: 2s;
}

.element-3 {
  width: 60px;
  height: 60px;
  bottom: 30%;
  left: 70%;
  animation-delay: 4s;
}

@keyframes floatCta {
  0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
  50% { transform: translateY(-15px) rotate(180deg); opacity: 0.6; }
}

.cta-content {
  position: relative;
  z-index: 2;
  @apply p-12 text-center text-white;
}

.cta-badge {
  @apply inline-flex items-center px-6 py-3 rounded-full mb-6;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.cta-title {
  @apply text-4xl font-bold mb-6;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.cta-description {
  @apply text-xl mb-8 max-w-3xl mx-auto leading-relaxed;
  color: rgba(255, 255, 255, 0.9);
}

.cta-features {
  @apply flex flex-wrap justify-center gap-6 mb-10;
}

.cta-feature {
  @apply flex items-center space-x-2;
  color: rgba(255, 255, 255, 0.9);
}

.cta-buttons {
  @apply flex gap-4 justify-center flex-wrap mb-8;
}

.btn-primary-enhanced {
  @apply inline-flex items-center px-10 py-4 rounded-xl font-semibold text-white transition-all duration-300;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.btn-primary-enhanced:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.3);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
}

.btn-secondary-enhanced {
  @apply inline-flex items-center px-10 py-4 rounded-xl font-semibold transition-all duration-300;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.btn-secondary-enhanced:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.4);
}

.cta-trust {
  @apply flex flex-wrap justify-center gap-8;
}

.trust-item {
  @apply flex items-center space-x-2;
  color: rgba(255, 255, 255, 0.8);
}

/* Legacy Call to Action */
.industry-cta {
  @apply p-12 rounded-3xl;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05));
  border: 1px solid rgba(59, 130, 246, 0.1);
  backdrop-filter: blur(20px);
}

.cta-buttons {
  @apply flex gap-4 justify-center flex-wrap;
}

.btn-primary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300;
  background: linear-gradient(135deg, #3b82f6, #703a95);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(59, 130, 246, 0.4);
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-gray-700 border-2 transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-color: rgba(59, 130, 246, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(59, 130, 246, 0.4);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Responsive Design */
@media (max-width: 1280px) {
  .industries-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
  
  .industry-image-card {
    height: 450px;
  }
  
  .image-content {
    padding: 24px;
  }
}

@media (max-width: 1024px) {
  .industries-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  
  .industry-image-card {
    height: 400px;
  }
}

@media (max-width: 768px) {
  .industries-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .industry-image-card {
    height: 350px;
  }
  
  .image-content {
    padding: 20px;
  }
  
  .industry-title {
    font-size: 20px;
  }
  
  .industry-description {
    font-size: 16px;
  }
  
  .success-metrics {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  
  .metric-card {
    padding: 24px;
  }
  
  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-primary,
  .btn-secondary {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .success-metrics {
    grid-template-columns: 1fr;
  }
  
  .industry-image-card {
    height: 280px;
  }
  
  .image-content {
    padding: 16px;
  }
  
  .industry-title {
    font-size: 18px;
    margin-bottom: 8px;
  }
  
  .industry-description {
    font-size: 14px;
  }
  
  .industry-icon {
    width: 40px;
    height: 40px;
    font-size: 16px;
    margin-bottom: 12px;
  }
}
</style>