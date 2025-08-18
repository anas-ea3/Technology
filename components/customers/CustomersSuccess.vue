<template>
  <div class="customers-success-section py-16 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="section-header text-center mb-12">
        <h2 class="section-title text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          Customer Success Stories
        </h2>
        <p class="section-description text-gray-600 max-w-2xl mx-auto text-lg">
          Discover how RadixHR has helped organizations achieve remarkable results and transform their HR operations
        </p>
      </div>

      <!-- Success Stories Cards -->
      <div class="success-stories grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Success Story 1 -->
        <div class="success-card">
          <div class="success-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="TechVision Success Story"
              class="success-image"
            />
            <div class="success-overlay">
              <div class="industry-badge tech">Technology</div>
            </div>
          </div>
          <div class="success-content">
            <div class="company-info">
              <h3 class="company-name">TechVision Solutions</h3>
              <p class="company-size">1,200+ Employees • Dubai, UAE</p>
            </div>
            
            <div class="challenge-section">
              <h4 class="section-subtitle">The Challenge</h4>
              <p class="challenge-text">
                Manual HR processes consuming 40+ hours weekly, lack of real-time insights, and difficulty tracking remote workforce performance across multiple projects.
              </p>
            </div>

            <div class="solution-section">
              <h4 class="section-subtitle">The Solution</h4>
              <p class="solution-text">
                Implemented RadixHR's complete suite including AI-powered analytics, automated payroll, and remote workforce management tools.
              </p>
            </div>

            <div class="results-section">
              <h4 class="section-subtitle">The Results</h4>
              <div class="results-grid">
                <div class="result-item">
                  <div class="result-metric">70%</div>
                  <div class="result-label">Time Reduction</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">40%</div>
                  <div class="result-label">Lower Turnover</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">95%</div>
                  <div class="result-label">Process Automation</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">$500K</div>
                  <div class="result-label">Annual Savings</div>
                </div>
              </div>
            </div>

            <div class="cta-section">
              <button class="read-more-btn">
                <font-awesome-icon :icon="['fas', 'book-open']" class="mr-2" />
                Read Full Story
              </button>
            </div>
          </div>
        </div>

        <!-- Success Story 2 -->
        <div class="success-card">
          <div class="success-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Emirates Manufacturing Success Story"
              class="success-image"
            />
            <div class="success-overlay">
              <div class="industry-badge manufacturing">Manufacturing</div>
            </div>
          </div>
          <div class="success-content">
            <div class="company-info">
              <h3 class="company-name">Emirates Manufacturing Co.</h3>
              <p class="company-size">800+ Employees • Abu Dhabi, UAE</p>
            </div>
            
            <div class="challenge-section">
              <h4 class="section-subtitle">The Challenge</h4>
              <p class="challenge-text">
                Complex shift scheduling, safety compliance tracking, and payroll errors affecting 800+ workers across multiple manufacturing facilities.
              </p>
            </div>

            <div class="solution-section">
              <h4 class="section-subtitle">The Solution</h4>
              <p class="solution-text">
                Deployed RadixHR's manufacturing-specific modules including shift management, safety protocols, and compliance tracking systems.
              </p>
            </div>

            <div class="results-section">
              <h4 class="section-subtitle">The Results</h4>
              <div class="results-grid">
                <div class="result-item">
                  <div class="result-metric">100%</div>
                  <div class="result-label">Compliance Rate</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">45%</div>
                  <div class="result-label">Employee Satisfaction</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">60h</div>
                  <div class="result-label">Monthly Savings</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">0</div>
                  <div class="result-label">Payroll Errors</div>
                </div>
              </div>
            </div>

            <div class="cta-section">
              <button class="read-more-btn">
                <font-awesome-icon :icon="['fas', 'book-open']" class="mr-2" />
                Read Full Story
              </button>
            </div>
          </div>
        </div>

        <!-- Success Story 3 -->
        <div class="success-card">
          <div class="success-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Medical Health Group Success Story"
              class="success-image"
            />
            <div class="success-overlay">
              <div class="industry-badge healthcare">Healthcare</div>
            </div>
          </div>
          <div class="success-content">
            <div class="company-info">
              <h3 class="company-name">Medical Health Group</h3>
              <p class="company-size">500+ Employees • Sharjah, UAE</p>
            </div>
            
            <div class="challenge-section">
              <h4 class="section-subtitle">The Challenge</h4>
              <p class="challenge-text">
                24/7 staff scheduling complexity, certification tracking for medical professionals, and maintaining regulatory compliance.
              </p>
            </div>

            <div class="solution-section">
              <h4 class="section-subtitle">The Solution</h4>
              <p class="solution-text">
                Implemented healthcare-specific modules including medical staff scheduling, certification management, and regulatory compliance tools.
              </p>
            </div>

            <div class="results-section">
              <h4 class="section-subtitle">The Results</h4>
              <div class="results-grid">
                <div class="result-item">
                  <div class="result-metric">99.5%</div>
                  <div class="result-label">Attendance Accuracy</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">85%</div>
                  <div class="result-label">Conflict Reduction</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">100%</div>
                  <div class="result-label">Cert. Tracking</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">30%</div>
                  <div class="result-label">Admin Time Saved</div>
                </div>
              </div>
            </div>

            <div class="cta-section">
              <button class="read-more-btn">
                <font-awesome-icon :icon="['fas', 'book-open']" class="mr-2" />
                Read Full Story
              </button>
            </div>
          </div>
        </div>

        <!-- Success Story 4 -->
        <div class="success-card">
          <div class="success-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Emirates American University Success Story"
              class="success-image"
            />
            <div class="success-overlay">
              <div class="industry-badge education">Education</div>
            </div>
          </div>
          <div class="success-content">
            <div class="company-info">
              <h3 class="company-name">Emirates American University</h3>
              <p class="company-size">400+ Faculty • Dubai, UAE</p>
            </div>
            
            <div class="challenge-section">
              <h4 class="section-subtitle">The Challenge</h4>
              <p class="challenge-text">
                Managing diverse faculty schedules, tracking academic credentials, and ensuring compliance with educational regulations.
              </p>
            </div>

            <div class="solution-section">
              <h4 class="section-subtitle">The Solution</h4>
              <p class="solution-text">
                Customized RadixHR for academic environments with faculty management, credential tracking, and academic compliance features.
              </p>
            </div>

            <div class="results-section">
              <h4 class="section-subtitle">The Results</h4>
              <div class="results-grid">
                <div class="result-item">
                  <div class="result-metric">80%</div>
                  <div class="result-label">Admin Reduction</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">100%</div>
                  <div class="result-label">Compliance Rate</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">25%</div>
                  <div class="result-label">Faster Onboarding</div>
                </div>
                <div class="result-item">
                  <div class="result-metric">90%</div>
                  <div class="result-label">Faculty Satisfaction</div>
                </div>
              </div>
            </div>

            <div class="cta-section">
              <button class="read-more-btn">
                <font-awesome-icon :icon="['fas', 'book-open']" class="mr-2" />
                Read Full Story
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Success Summary -->
      <div class="success-summary mt-16 text-center">
        <div class="summary-content bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
          <h3 class="summary-title text-2xl font-bold text-gray-800 mb-6">
            Ready to Join Our Success Stories?
          </h3>
          <p class="summary-description text-gray-600 mb-8 max-w-2xl mx-auto">
            See how RadixHR can transform your organization with industry-specific solutions and proven results.
          </p>
          <div class="summary-actions flex flex-col sm:flex-row gap-4 justify-center">
            <button class="cta-primary-btn">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Start Your Success Story
            </button>
            <button class="cta-secondary-btn">
              <font-awesome-icon :icon="['fas', 'calendar']" class="mr-2" />
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CustomersSuccess',
})
</script>

<style lang="postcss" scoped>
/* Section Header */
.section-header {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

/* Success Stories */
.success-stories {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.2s;
}

.success-card {
  @apply bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl;
  border: 1px solid #f3f4f6;
  opacity: 0;
  transform: translateY(20px);
  animation: slideInUp 0.6s ease-out forwards;
}

.success-card:nth-child(1) { animation-delay: 0.1s; }
.success-card:nth-child(2) { animation-delay: 0.2s; }
.success-card:nth-child(3) { animation-delay: 0.3s; }
.success-card:nth-child(4) { animation-delay: 0.4s; }

.success-card:hover {
  transform: translateY(-5px);
}

.success-image-wrapper {
  @apply relative h-48 overflow-hidden;
}

.success-image {
  @apply w-full h-full object-cover transition-transform duration-300;
}

.success-card:hover .success-image {
  transform: scale(1.05);
}

.success-overlay {
  @apply absolute top-4 left-4;
}

.industry-badge {
  @apply px-3 py-1 rounded-full text-white text-sm font-medium;
}

.industry-badge.tech {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.industry-badge.manufacturing {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.industry-badge.healthcare {
  background: linear-gradient(135deg, #ef4444, #dc2626) !important;
}

.industry-badge.education {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.success-content {
  @apply p-6;
}

.company-info {
  @apply mb-6;
}

.company-name {
  @apply text-xl font-semibold text-gray-800 mb-2;
}

.company-size {
  @apply text-sm text-gray-600;
}

.challenge-section,
.solution-section,
.results-section {
  @apply mb-6;
}

.section-subtitle {
  @apply text-sm font-semibold text-gray-800 mb-2 uppercase tracking-wide;
}

.challenge-text,
.solution-text {
  @apply text-sm text-gray-700 leading-relaxed;
}

.results-grid {
  @apply grid grid-cols-2 gap-4 mt-4;
}

.result-item {
  @apply text-center p-3 bg-gray-50 rounded-lg;
}

.result-metric {
  @apply text-lg font-bold;
  color: #703a95;
}

.result-label {
  @apply text-xs text-gray-600 mt-1;
}

.cta-section {
  @apply pt-4 border-t border-gray-100;
}

.read-more-btn {
  @apply px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
  color: white;
  border: none;
}

.read-more-btn:hover {
  background: linear-gradient(135deg, #1d4ed8, #1e3a8a) !important;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
}

/* Success Summary */
.success-summary {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.6s;
}

.summary-content {
  border: 1px solid #f3f4f6;
}

.summary-title {
  color: #374151;
}

.summary-description {
  @apply text-base;
}

.summary-actions {
  @apply max-w-lg mx-auto;
}

.cta-primary-btn {
  @apply px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(90deg, #703a95 0%, #5a2c75 100%) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.4);
}

.cta-primary-btn:hover {
  background: linear-gradient(90deg, #5a2c75 0%, #4a2460 100%) !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.6);
}

.cta-secondary-btn {
  @apply px-8 py-3 rounded-full font-semibold text-lg border border-gray-300 text-gray-700 bg-white transition-all duration-300 transform hover:scale-105;
}

.cta-secondary-btn:hover {
  @apply bg-gray-50 border-gray-400;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .success-stories {
    @apply grid-cols-1 gap-6;
  }

  .success-card {
    @apply mx-auto max-w-md;
  }

  .success-content {
    @apply p-4;
  }

  .company-name {
    @apply text-lg;
  }

  .results-grid {
    @apply grid-cols-1 gap-3;
  }

  .result-item {
    @apply flex justify-between items-center p-2;
  }

  .result-metric {
    @apply text-base;
  }

  .summary-actions {
    @apply flex-col;
  }

  .cta-primary-btn,
  .cta-secondary-btn {
    @apply w-full justify-center;
  }

  .section-title {
    @apply text-2xl lg:text-3xl;
  }
}
</style>