<template>
  <div class="newsletter-section py-20" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="newsletter-container">
        <div class="newsletter-content">
          <!-- Left Column - Content -->
          <div class="newsletter-text">
            <div class="newsletter-badge">
              <font-awesome-icon :icon="['fas', 'bell']" class="mr-2" />
              <span>Stay Updated</span>
            </div>
            
            <h3 class="newsletter-title">
              Never Miss a 
              <span class="text-gradient-safe">Learning Opportunity</span>
            </h3>
            
            <p class="newsletter-description">
              Get notified about upcoming webinars, new learning paths, and exclusive HR insights. 
              Join our community of professionals advancing their careers.
            </p>

            <div class="newsletter-benefits">
              <div class="benefit-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="benefit-icon" />
                <span>Early access to new webinars</span>
              </div>
              <div class="benefit-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="benefit-icon" />
                <span>Exclusive HR resources & templates</span>
              </div>
              <div class="benefit-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="benefit-icon" />
                <span>Industry insights & best practices</span>
              </div>
              <div class="benefit-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="benefit-icon" />
                <span>Special discounts on premium content</span>
              </div>
            </div>
          </div>

          <!-- Right Column - Form -->
          <div class="newsletter-form-container">
            <form @submit.prevent="handleSubscribe" class="newsletter-form">
              <h4 class="form-title">Subscribe to Our Newsletter</h4>
              
              <div class="form-group">
                <label for="email" class="form-label">Email Address</label>
                <div class="input-wrapper">
                  <font-awesome-icon :icon="['fas', 'envelope']" class="input-icon" />
                  <input
                    type="email"
                    id="email"
                    v-model="formData.email"
                    placeholder="Enter your email address"
                    class="form-input"
                    required
                  />
                </div>
              </div>

              <div class="form-group">
                <label for="name" class="form-label">Full Name (Optional)</label>
                <div class="input-wrapper">
                  <font-awesome-icon :icon="['fas', 'user']" class="input-icon" />
                  <input
                    type="text"
                    id="name"
                    v-model="formData.name"
                    placeholder="Enter your full name"
                    class="form-input"
                  />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Categories of Interest</label>
                <div class="checkbox-group">
                  <label class="checkbox-item" v-for="category in categories" :key="category.id">
                    <input
                      type="checkbox"
                      :value="category.id"
                      v-model="formData.categories"
                      class="checkbox-input"
                    />
                    <span class="checkbox-label">{{ category.name }}</span>
                  </label>
                </div>
              </div>

              <div class="form-group">
                <label class="checkbox-item">
                  <input
                    type="checkbox"
                    v-model="formData.agreeToTerms"
                    class="checkbox-input"
                    required
                  />
                  <span class="checkbox-label">
                    I agree to receive email updates and accept the 
                    <a href="/privacy-policy" class="terms-link">Privacy Policy</a>
                  </span>
                </label>
              </div>

              <button type="submit" class="subscribe-btn" :disabled="isSubmitting">
                <font-awesome-icon 
                  :icon="isSubmitting ? ['fas', 'spinner'] : ['fas', 'paper-plane']" 
                  :class="{ 'animate-spin': isSubmitting }"
                  class="mr-2" 
                />
                {{ isSubmitting ? 'Subscribing...' : 'Subscribe Now' }}
              </button>
            </form>

            <!-- Success Message -->
            <div v-if="showSuccess" class="success-message">
              <font-awesome-icon :icon="['fas', 'check-circle']" class="success-icon" />
              <div class="success-content">
                <h5>Successfully Subscribed!</h5>
                <p>Thank you for joining our community. Check your email for confirmation.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Newsletter Stats -->
        <div class="newsletter-stats">
          <div class="stat-item">
            <div class="stat-number">{{ stats.subscribers }}+</div>
            <div class="stat-label">Active Subscribers</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">{{ stats.openRate }}%</div>
            <div class="stat-label">Average Open Rate</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">{{ stats.weeklyUpdates }}</div>
            <div class="stat-label">Weekly Updates</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface Category {
  id: string
  name: string
}

interface FormData {
  email: string
  name: string
  categories: string[]
  agreeToTerms: boolean
}

export default Vue.extend({
  name: 'WebinarsNewsletter',
  data() {
    return {
      isSubmitting: false,
      showSuccess: false,
      
      formData: {
        email: '',
        name: '',
        categories: [],
        agreeToTerms: false
      } as FormData,
      
      categories: [
        { id: 'fundamentals', name: 'HR Fundamentals' },
        { id: 'compliance', name: 'Compliance & Legal' },
        { id: 'leadership', name: 'Leadership Development' },
        { id: 'technology', name: 'HR Technology' },
        { id: 'performance', name: 'Performance Management' },
        { id: 'recruitment', name: 'Recruitment & Hiring' }
      ] as Category[],
      
      stats: {
        subscribers: 12500,
        openRate: 87,
        weeklyUpdates: 3
      }
    }
  },
  methods: {
    async handleSubscribe() {
      this.isSubmitting = true
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Emit subscription data to parent
        this.$emit('subscribe', {
          email: this.formData.email,
          name: this.formData.name,
          categories: this.formData.categories
        })
        
        // Show success message
        this.showSuccess = true
        
        // Reset form
        this.formData = {
          email: '',
          name: '',
          categories: [],
          agreeToTerms: false
        }
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          this.showSuccess = false
        }, 5000)
        
      } catch (error) {
        console.error('Subscription error:', error)
      } finally {
        this.isSubmitting = false
      }
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Newsletter Section */
.newsletter-container {
  @apply max-w-6xl mx-auto;
}

.newsletter-content {
  @apply grid grid-cols-1 lg:grid-cols-2 gap-12 items-center;
}

/* Left Column - Content */
.newsletter-text {
  @apply text-white;
}

.newsletter-badge {
  @apply inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6;
  @apply border border-white/20;
}

.newsletter-title {
  @apply text-3xl lg:text-4xl font-bold leading-tight mb-6;
}

.text-gradient {
  background: linear-gradient(135deg, #60a5fa, #34d399);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.text-gradient-safe {
  background: linear-gradient(135deg, #60a5fa, #34d399);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #60a5fa;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #60a5fa !important;
    background: none !important;
  }
}

.newsletter-description {
  @apply text-lg text-gray-200 leading-relaxed mb-8;
}

.newsletter-benefits {
  @apply space-y-4;
}

.benefit-item {
  @apply flex items-center space-x-3;
}

.benefit-icon {
  @apply text-green-400;
}

/* Right Column - Form */
.newsletter-form-container {
  @apply bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20;
}

.newsletter-form {
  @apply space-y-6;
}

.form-title {
  @apply text-2xl font-bold text-white mb-6 text-center;
}

.form-group {
  @apply space-y-2;
}

.form-label {
  @apply block text-sm font-medium text-white;
}

.input-wrapper {
  @apply relative;
}

.input-icon {
  @apply absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400;
}

.form-input {
  @apply w-full pl-10 pr-4 py-3 bg-white/90 border border-gray-300 rounded-lg;
  @apply focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent;
  @apply text-gray-800 placeholder-gray-500;
}

.checkbox-group {
  @apply grid grid-cols-1 sm:grid-cols-2 gap-3;
}

.checkbox-item {
  @apply flex items-center space-x-2 cursor-pointer;
}

.checkbox-input {
  @apply w-4 h-4 text-blue-600 bg-white border-gray-300 rounded;
  @apply focus:ring-blue-500 focus:ring-2;
}

.checkbox-label {
  @apply text-sm text-white;
}

.terms-link {
  @apply text-blue-300 hover:text-blue-200 underline;
}

.subscribe-btn {
  @apply w-full px-6 py-4 text-white rounded-lg;
  @apply font-semibold transition-all duration-300 transform hover:scale-105;
  @apply flex items-center justify-center;
  @apply disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none;
  background: linear-gradient(to right, #2563eb, #16a34a) !important;
  box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);
}

.subscribe-btn:hover:not(:disabled) {
  background: linear-gradient(to right, #1d4ed8, #15803d) !important;
  box-shadow: 0 8px 25px rgba(37, 99, 235, 0.6);
}

/* Success Message */
.success-message {
  @apply bg-green-500/20 border border-green-400 rounded-lg p-4;
  @apply flex items-start space-x-3;
}

.success-icon {
  @apply text-green-400 text-xl mt-1;
}

.success-content h5 {
  @apply font-semibold text-white;
}

.success-content p {
  @apply text-sm text-green-200;
}

/* Newsletter Stats */
.newsletter-stats {
  @apply flex justify-center space-x-12 mt-16 pt-12 border-t border-white/20;
}

.stat-item {
  @apply text-center text-white;
}

.stat-number {
  @apply text-2xl font-bold;
  color: white !important;
}

.stat-label {
  @apply text-sm text-gray-300;
}

/* Animations */
.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .newsletter-content {
    @apply grid-cols-1;
  }
  
  .newsletter-stats {
    @apply flex-col space-x-0 space-y-4;
  }
}

@media screen and (max-width: 768px) {
  .newsletter-form-container {
    @apply p-6;
  }
  
  .newsletter-title {
    @apply text-2xl;
  }
  
  .checkbox-group {
    @apply grid-cols-1;
  }
}

@media screen and (max-width: 480px) {
  .newsletter-form-container {
    @apply p-4;
  }
  
  .form-title {
    @apply text-xl;
  }
}
</style>