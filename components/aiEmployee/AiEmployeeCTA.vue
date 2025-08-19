<template>
  <div class="ai-cta-section relative py-32 overflow-hidden">
    <!-- Enhanced Background -->
    <div class="absolute inset-0">
      <!-- Gradient Background using Brand Colors -->
      <div class="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-primary opacity-95"></div>
      
      <!-- Animated Grid Background -->
      <div class="absolute inset-0 opacity-10">
        <div class="grid-pattern"></div>
      </div>
      
      <!-- Floating Orbs -->
      <div class="floating-orbs">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
        <div class="orb orb-4"></div>
      </div>
    </div>

    <div class="container mx-auto px-4 relative z-10">
      <!-- Enhanced Header Section -->
      <div class="text-center text-white mb-16">
        <div class="inline-flex items-center px-6 py-3 rounded-full bg-white/20 backdrop-blur-lg border border-white/30 mb-8 glow-badge">
          <div class="w-2 h-2 bg-white rounded-full mr-3 animate-pulse"></div>
          <span class="text-white font-semibold text-sm tracking-wide">
            <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
            Ready to Transform Your HR Operations?
          </span>
        </div>
        
        <h2 class="text-5xl lg:text-7xl font-bold mb-8 leading-tight">
          Experience the Power of
          <br />
          <span class="bg-gradient-to-r from-white via-white to-primary-light bg-clip-text text-transparent drop-shadow-2xl">
            AI Employee
          </span>
        </h2>
        
        <p class="text-xl lg:text-2xl text-gray-100 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
          Join industry leaders who've revolutionized their HR departments with AI. 
          See measurable improvements in efficiency, accuracy, and employee satisfaction from day one.
        </p>
      </div>

      <!-- Enhanced CTA Buttons Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-20">
        <NuxtLink to="/contact" class="ai-cta-primary-btn group">
          <div class="btn-icon-wrapper">
            <font-awesome-icon :icon="['fas', 'play']" class="btn-icon" />
          </div>
          <div class="btn-content">
            <span class="btn-title">Start Free Trial</span>
            <span class="btn-subtitle">No credit card required</span>
          </div>
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="btn-arrow" />
        </NuxtLink>
        
        <button class="ai-cta-secondary-btn group">
          <div class="btn-icon-wrapper">
            <font-awesome-icon :icon="['fas', 'calendar']" class="btn-icon" />
          </div>
          <div class="btn-content">
            <span class="btn-title">Schedule Demo</span>
            <span class="btn-subtitle">See AI in action</span>
          </div>
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="btn-arrow" />
        </button>
      </div>

      <!-- Enhanced Trust Indicators Grid -->
      <div class="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 p-8 lg:p-12 mb-20">
        <div class="text-center mb-10">
          <h3 class="text-2xl font-bold text-white mb-2">Trusted by Industry Leaders</h3>
          <p class="text-gray-300">Join 500+ organizations already transforming their HR operations</p>
        </div>
        
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Enhanced Trust Stats -->
          <div class="trust-stat-card group">
            <div class="stat-icon-wrapper">
              <font-awesome-icon :icon="['fas', 'building']" class="stat-icon" />
            </div>
            <div class="stat-number">500+</div>
            <div class="stat-label">Organizations</div>
            <div class="stat-description">Across 50+ countries</div>
          </div>
          
          <div class="trust-stat-card group">
            <div class="stat-icon-wrapper">
              <font-awesome-icon :icon="['fas', 'users']" class="stat-icon" />
            </div>
            <div class="stat-number">50K+</div>
            <div class="stat-label">Employees</div>
            <div class="stat-description">Actively using AI</div>
          </div>
          
          <div class="trust-stat-card group">
            <div class="stat-icon-wrapper">
              <font-awesome-icon :icon="['fas', 'chart-line']" class="stat-icon" />
            </div>
            <div class="stat-number">99.9%</div>
            <div class="stat-label">Uptime</div>
            <div class="stat-description">Enterprise reliability</div>
          </div>
          
          <div class="trust-stat-card group">
            <div class="stat-icon-wrapper">
              <font-awesome-icon :icon="['fas', 'headset']" class="stat-icon" />
            </div>
            <div class="stat-number">24/7</div>
            <div class="stat-label">Support</div>
            <div class="stat-description">Expert assistance</div>
          </div>
        </div>
      </div>

      <!-- Enhanced Features Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div class="feature-highlight-card group">
          <div class="feature-bg-pattern"></div>
          <div class="feature-content">
            <div class="feature-icon-wrapper">
              <font-awesome-icon :icon="['fas', 'zap']" class="feature-icon" />
            </div>
            <h3 class="feature-title">Instant Deployment</h3>
            <p class="feature-description">
              Get your AI Employee operational within 15 minutes. No complex setup or technical expertise required.
            </p>
            <div class="feature-metrics">
              <div class="metric">
                <span class="metric-value">15 min</span>
                <span class="metric-label">Setup Time</span>
              </div>
              <div class="metric">
                <span class="metric-value">Zero</span>
                <span class="metric-label">Downtime</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="feature-highlight-card group">
          <div class="feature-bg-pattern"></div>
          <div class="feature-content">
            <div class="feature-icon-wrapper">
              <font-awesome-icon :icon="['fas', 'shield']" class="feature-icon" />
            </div>
            <h3 class="feature-title">Enterprise Security</h3>
            <p class="feature-description">
              Bank-level encryption, GDPR compliance, and SOC2 certification. Your data remains secure and private.
            </p>
            <div class="feature-metrics">
              <div class="metric">
                <span class="metric-value">256-bit</span>
                <span class="metric-label">Encryption</span>
              </div>
              <div class="metric">
                <span class="metric-value">GDPR</span>
                <span class="metric-label">Compliant</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="feature-highlight-card group">
          <div class="feature-bg-pattern"></div>
          <div class="feature-content">
            <div class="feature-icon-wrapper">
              <font-awesome-icon :icon="['fas', 'brain']" class="feature-icon" />
            </div>
            <h3 class="feature-title">Advanced AI</h3>
            <p class="feature-description">
              Powered by cutting-edge machine learning algorithms that continuously improve and adapt to your needs.
            </p>
            <div class="feature-metrics">
              <div class="metric">
                <span class="metric-value">99.9%</span>
                <span class="metric-label">Accuracy</span>
              </div>
              <div class="metric">
                <span class="metric-value">24/7</span>
                <span class="metric-label">Learning</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ROI Calculator Section -->
      <div class="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 p-8 lg:p-12">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 class="text-3xl font-bold text-white mb-6">Calculate Your ROI</h3>
            <p class="text-gray-300 mb-8 text-lg">
              See how much time and money you could save with AI Employee. 
              Most organizations see a 300% ROI within the first year.
            </p>
            
            <div class="space-y-6">
              <div class="roi-benefit-item">
                <div class="roi-icon">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                </div>
                <div>
                  <h4 class="text-white font-semibold">85% Time Savings</h4>
                  <p class="text-gray-300 text-sm">Average reduction in manual HR tasks</p>
                </div>
              </div>
              
              <div class="roi-benefit-item">
                <div class="roi-icon">
                  <font-awesome-icon :icon="['fas', 'dollar-sign']" />
                </div>
                <div>
                  <h4 class="text-white font-semibold">70% Cost Reduction</h4>
                  <p class="text-gray-300 text-sm">In HR operational expenses</p>
                </div>
              </div>
              
              <div class="roi-benefit-item">
                <div class="roi-icon">
                  <font-awesome-icon :icon="['fas', 'trending-up']" />
                </div>
                <div>
                  <h4 class="text-white font-semibold">40% Productivity Boost</h4>
                  <p class="text-gray-300 text-sm">Across HR department</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="roi-calculator-visual">
            <div class="calculator-card">
              <h4 class="calculator-title">Estimated Annual Savings</h4>
              <div class="calculator-amount">$125,000</div>
              <div class="calculator-subtitle">For a 100-employee company</div>
              
              <div class="calculator-breakdown">
                <div class="breakdown-item">
                  <span class="breakdown-label">Time Savings</span>
                  <span class="breakdown-value">$85,000</span>
                </div>
                <div class="breakdown-item">
                  <span class="breakdown-label">Error Reduction</span>
                  <span class="breakdown-value">$25,000</span>
                </div>
                <div class="breakdown-item">
                  <span class="breakdown-label">Efficiency Gains</span>
                  <span class="breakdown-value">$15,000</span>
                </div>
              </div>
            </div>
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
/* Base Section */
.ai-cta-section {
  background-color: var(--primary-color);
}

/* Animated Grid Background */
.grid-pattern {
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(50px, 50px);
  }
}

/* Floating Orbs */
.floating-orbs {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.orb {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  backdrop-filter: blur(20px);
  animation: orbFloat 15s ease-in-out infinite;
}

.orb-1 {
  width: 200px;
  height: 200px;
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.orb-2 {
  width: 150px;
  height: 150px;
  top: 60%;
  right: 10%;
  animation-delay: 5s;
}

.orb-3 {
  width: 100px;
  height: 100px;
  bottom: 20%;
  left: 15%;
  animation-delay: 10s;
}

.orb-4 {
  width: 120px;
  height: 120px;
  top: 30%;
  right: 25%;
  animation-delay: 7s;
}

@keyframes orbFloat {
  0%, 100% {
    transform: translate(0, 0) rotate(0deg);
    opacity: 0.3;
  }
  33% {
    transform: translate(30px, -30px) rotate(120deg);
    opacity: 0.6;
  }
  66% {
    transform: translate(-20px, 20px) rotate(240deg);
    opacity: 0.4;
  }
}

/* Glowing Badge */
.glow-badge {
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 30px rgba(255, 255, 255, 0.2);
}

.glow-badge::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.3), transparent, rgba(255, 255, 255, 0.3));
  border-radius: inherit;
  z-index: -1;
  animation: badgeGlow 3s ease-in-out infinite;
}

@keyframes badgeGlow {
  0%, 100% {
    opacity: 0.5;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.05);
  }
}

/* Enhanced CTA Buttons */
.ai-cta-primary-btn,
.ai-cta-secondary-btn {
  @apply relative p-6 rounded-2xl font-semibold text-lg transition-all duration-300 overflow-hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-decoration: none;
  backdrop-filter: blur(20px);
  min-height: 5rem;
}

.ai-cta-primary-btn {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.85));
  color: var(--primary-color);
  border: 2px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.ai-cta-secondary-btn {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.ai-cta-primary-btn:hover,
.ai-cta-secondary-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
  text-decoration: none;
}

.ai-cta-primary-btn:hover {
  color: var(--primary-color);
  background: linear-gradient(135deg, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0.95));
}

.ai-cta-secondary-btn:hover {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
}

/* Button Components */
.btn-icon-wrapper {
  @apply w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0;
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
}

.ai-cta-secondary-btn .btn-icon-wrapper {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
}

.btn-icon {
  @apply text-white text-lg;
}

.btn-content {
  @apply flex flex-col flex-1 mx-4 text-left;
}

.btn-title {
  @apply font-bold text-lg;
}

.btn-subtitle {
  @apply text-sm opacity-75 font-normal;
}

.btn-arrow {
  @apply text-xl flex-shrink-0 transition-transform duration-300;
}

.group:hover .btn-arrow {
  transform: translateX(4px);
}

/* Trust Stat Cards */
.trust-stat-card {
  @apply text-center p-6 rounded-2xl transition-all duration-300 cursor-pointer;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}

.trust-stat-card:hover {
  transform: translateY(-4px);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.08));
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.stat-icon-wrapper {
  @apply w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.stat-icon {
  @apply text-white text-xl;
}

.stat-number {
  @apply text-3xl font-bold text-white mb-2;
}

.stat-label {
  @apply text-lg font-semibold text-gray-200 mb-1;
}

.stat-description {
  @apply text-sm text-gray-300;
}

/* Feature Highlight Cards */
.feature-highlight-card {
  @apply relative p-8 rounded-3xl transition-all duration-500 cursor-pointer overflow-hidden;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(20px);
}

.feature-highlight-card:hover {
  transform: translateY(-8px);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.08));
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.feature-bg-pattern {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.feature-highlight-card:hover .feature-bg-pattern {
  opacity: 1;
}

.feature-content {
  position: relative;
  z-index: 1;
}

.feature-icon-wrapper {
  @apply w-16 h-16 mb-6 rounded-2xl flex items-center justify-center;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
  border: 1px solid rgba(255, 255, 255, 0.3);
  transition: transform 0.3s ease;
}

.feature-highlight-card:hover .feature-icon-wrapper {
  transform: translateY(-4px) rotate(5deg);
}

.feature-icon {
  @apply text-white text-2xl;
}

.feature-title {
  @apply text-2xl font-bold text-white mb-4;
}

.feature-description {
  @apply text-gray-200 mb-6 leading-relaxed;
}

.feature-metrics {
  @apply grid grid-cols-2 gap-4;
}

.metric {
  @apply text-center p-3 rounded-xl;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.metric-value {
  @apply block text-lg font-bold text-white mb-1;
}

.metric-label {
  @apply text-xs text-gray-300 uppercase tracking-wider;
}

/* ROI Section */
.roi-benefit-item {
  @apply flex items-center gap-4 p-4 rounded-xl transition-all duration-300;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.roi-benefit-item:hover {
  transform: translateX(8px);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.08));
  border-color: rgba(255, 255, 255, 0.3);
}

.roi-icon {
  @apply w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* Calculator Visual */
.roi-calculator-visual {
  @apply flex justify-center;
}

.calculator-card {
  @apply w-full max-w-sm p-8 rounded-3xl text-center;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.08));
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.calculator-title {
  @apply text-lg font-semibold text-white mb-4;
}

.calculator-amount {
  @apply text-4xl font-bold mb-2;
  background: linear-gradient(135deg, #ffffff, var(--primary-light));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.calculator-subtitle {
  @apply text-gray-300 text-sm mb-8;
}

.calculator-breakdown {
  @apply space-y-4;
}

.breakdown-item {
  @apply flex justify-between items-center py-2 border-b border-white/20;
}

.breakdown-label {
  @apply text-gray-300 text-sm;
}

.breakdown-value {
  @apply text-white font-semibold;
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .ai-cta-section h2 {
    @apply text-4xl lg:text-5xl;
  }
  
  .feature-highlight-card {
    @apply p-6;
  }
  
  .trust-stat-card {
    @apply p-4;
  }
  
  .stat-number {
    @apply text-2xl;
  }
}

@media screen and (max-width: 768px) {
  .ai-cta-section {
    padding-top: 5rem;
    padding-bottom: 5rem;
  }
  
  .ai-cta-section h2 {
    font-size: 1.875rem;
    line-height: 1.2;
  }
  
  .ai-cta-section p {
    font-size: 1.125rem;
    line-height: 1.75rem;
  }
  
  .grid.grid-cols-1.sm\\:grid-cols-2 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1rem;
  }
  
  .grid.grid-cols-2.lg\\:grid-cols-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
  
  .grid.grid-cols-1.lg\\:grid-cols-3 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1.5rem;
  }
  
  .ai-cta-primary-btn,
  .ai-cta-secondary-btn {
    padding: 1rem;
    font-size: 1rem;
    line-height: 1.5rem;
    min-height: 5rem;
  }
  
  .btn-title {
    font-size: 1rem;
    line-height: 1.5rem;
  }
  
  .btn-subtitle {
    font-size: 0.75rem;
    line-height: 1rem;
  }
  
  .feature-title {
    font-size: 1.25rem;
    line-height: 1.75rem;
  }
  
  .feature-description {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
  
  .calculator-amount {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
  
  .orb-1, .orb-2, .orb-3, .orb-4 {
    display: none;
  }
}

@media screen and (max-width: 640px) {
  .grid.grid-cols-2.lg\\:grid-cols-4 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1rem;
  }
  
  .grid.grid-cols-1.lg\\:grid-cols-2 {
    gap: 2rem;
  }
  
  .feature-metrics {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 0.5rem;
  }
}
</style>