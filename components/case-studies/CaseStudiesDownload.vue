<template>
  <div class="download-section">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Main Download CTA -->
      <div class="download-hero">
        <div class="download-content">
          <div class="download-badge">
            <font-awesome-icon :icon="['fas', 'award']" class="mr-2" />
            Exclusive Case Study Collection
          </div>
          <h1 class="download-title">
            Download Complete Case Study Collection
          </h1>
          <p class="download-description">
            Get instant access to detailed case studies, implementation guides, ROI calculators, and success frameworks used by 50+ successful companies.
          </p>

          <!-- Benefits List -->
          <div class="benefits-list">
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'circle-check']" class="benefit-icon" />
              <span>15+ detailed case studies with implementation timelines</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'circle-check']" class="benefit-icon" />
              <span>ROI calculator template used by our clients</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'circle-check']" class="benefit-icon" />
              <span>Step-by-step implementation framework</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'circle-check']" class="benefit-icon" />
              <span>Industry-specific best practices guide</span>
            </div>
          </div>
        </div>

        <!-- Download Form -->
        <div class="download-form-container">
          <div class="download-form">
            <div class="form-header">
              <h3>Get Your Free Case Study Pack</h3>
              <p>Join 500+ HR professionals who downloaded this collection</p>
            </div>

            <form class="download-form-fields" @submit.prevent="handleDownload">
              <div class="form-row">
                <div class="form-group">
                  <label for="firstName">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    v-model="form.firstName"
                    required
                    placeholder="Enter your first name"
                  />
                </div>
                <div class="form-group">
                  <label for="lastName">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    v-model="form.lastName"
                    required
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div class="form-group">
                <label for="email">Work Email *</label>
                <input
                  type="email"
                  id="email"
                  v-model="form.email"
                  required
                  placeholder="Enter your work email"
                />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="company">Company Name *</label>
                  <input
                    type="text"
                    id="company"
                    v-model="form.company"
                    required
                    placeholder="Your company name"
                  />
                </div>
                <div class="form-group">
                  <label for="jobTitle">Job Title *</label>
                  <input
                    type="text"
                    id="jobTitle"
                    v-model="form.jobTitle"
                    required
                    placeholder="Your job title"
                  />
                </div>
              </div>

              <div class="form-group">
                <label for="employees">Company Size</label>
                <select id="employees" v-model="form.employees">
                  <option value="">Select company size</option>
                  <option value="1-10">1-10 employees</option>
                  <option value="11-50">11-50 employees</option>
                  <option value="51-200">51-200 employees</option>
                  <option value="201-500">201-500 employees</option>
                  <option value="500+">500+ employees</option>
                </select>
              </div>

              <div class="form-group">
                <label for="industry">Industry</label>
                <select id="industry" v-model="form.industry">
                  <option value="">Select your industry</option>
                  <option value="technology">Technology</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="retail">Retail</option>
                  <option value="finance">Finance</option>
                  <option value="education">Education</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div class="form-checkbox">
                <input
                  type="checkbox"
                  id="newsletter"
                  v-model="form.newsletter"
                />
                <label for="newsletter">
                  I'd like to receive updates about HR trends and RadixHR insights
                </label>
              </div>

              <button type="submit" class="download-btn" :disabled="isSubmitting">
                <font-awesome-icon 
                  :icon="isSubmitting ? ['fas', 'spinner'] : ['fas', 'download']" 
                  class="mr-2"
                  :class="{ 'fa-spin': isSubmitting }"
                />
                {{ isSubmitting ? 'Preparing Download...' : 'Download Case Studies' }}
              </button>

              <p class="form-disclaimer">
                By downloading, you agree to our privacy policy. We'll never share your information.
              </p>
            </form>
          </div>
        </div>
      </div>

      <!-- What's Included Section -->
      <div class="included-section">
        <h2 class="included-title">What's Included in Your Download</h2>
        <div class="included-grid">
          <div class="included-item">
            <div class="included-icon case-studies">
              <font-awesome-icon :icon="['fas', 'file-circle-check']" />
            </div>
            <h3>15+ Case Studies</h3>
            <p>Detailed success stories from real companies across different industries and sizes</p>
            <span class="included-size">PDF • 45 pages</span>
          </div>

          <div class="included-item">
            <div class="included-icon calculator">
              <font-awesome-icon :icon="['fas', 'calculator']" />
            </div>
            <h3>ROI Calculator</h3>
            <p>Excel template to calculate potential savings and return on investment for your company</p>
            <span class="included-size">Excel • Ready to use</span>
          </div>

          <div class="included-item">
            <div class="included-icon framework">
              <font-awesome-icon :icon="['fas', 'sitemap']" />
            </div>
            <h3>Implementation Guide</h3>
            <p>Step-by-step framework for successful HR system implementation</p>
            <span class="included-size">PDF • 25 pages</span>
          </div>

          <div class="included-item">
            <div class="included-icon checklist">
              <font-awesome-icon :icon="['fas', 'square-check']" />
            </div>
            <h3>Best Practices Checklist</h3>
            <p>Industry-specific guidelines and compliance requirements checklist</p>
            <span class="included-size">PDF • 12 pages</span>
          </div>
        </div>
      </div>

      <!-- Trust Indicators -->
      <div class="trust-section">
        <div class="trust-stats">
          <div class="trust-stat">
            <span class="trust-number">500+</span>
            <span class="trust-label">Downloads This Month</span>
          </div>
          <div class="trust-stat">
            <span class="trust-number">4.9</span>
            <span class="trust-label">Average Rating</span>
          </div>
          <div class="trust-stat">
            <span class="trust-number">95%</span>
            <span class="trust-label">Find It Valuable</span>
          </div>
        </div>

        <div class="trust-testimonial">
          <blockquote>
            "This case study collection was incredibly valuable. The ROI calculator alone saved us weeks of research and helped us make a data-driven decision."
          </blockquote>
          <cite>- Maria Rodriguez, HR Director at Emirates Tech</cite>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CaseStudiesDownload',
  data() {
    return {
      isSubmitting: false,
      form: {
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        jobTitle: '',
        employees: '',
        industry: '',
        newsletter: false,
      },
    }
  },
  methods: {
    async handleDownload() {
      this.isSubmitting = true
      
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Here you would typically send the form data to your backend
      console.log('Form submitted:', this.form)
      
      // Simulate download trigger
      alert('Thank you! Your case study collection is being prepared for download.')
      
      this.isSubmitting = false
      this.resetForm()
    },
    resetForm() {
      this.form = {
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        jobTitle: '',
        employees: '',
        industry: '',
        newsletter: false,
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
.download-section {
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;
  padding: 100px 0;
}

/* Download Hero */
.download-hero {
  @apply grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20;
}

.download-content {
  @apply space-y-8;
}

.download-badge {
  @apply inline-flex items-center px-6 py-3 rounded-full text-sm font-medium text-white;
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
}

.download-title {
  @apply text-4xl lg:text-5xl font-bold text-gray-800 leading-tight;
}

.download-description {
  @apply text-xl text-gray-600 leading-relaxed;
}

/* Benefits List */
.benefits-list {
  @apply space-y-4;
}

.benefit-item {
  @apply flex items-start gap-3;
}

.benefit-icon {
  @apply text-lg flex-shrink-0 mt-1;
  color: #703a95;
}

.benefit-item span {
  @apply text-gray-700 font-medium;
}

/* Download Form */
.download-form-container {
  @apply bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden;
}

.download-form {
  @apply p-8;
}

.form-header {
  @apply text-center mb-8;
}

.form-header h3 {
  @apply text-2xl font-bold text-gray-800 mb-2;
}

.form-header p {
  @apply text-gray-600;
}

.download-form-fields {
  @apply space-y-6;
}

.form-row {
  @apply grid grid-cols-1 md:grid-cols-2 gap-4;
}

.form-group {
  @apply space-y-2;
}

.form-group label {
  @apply block text-sm font-semibold text-gray-700;
}

.form-group input,
.form-group select {
  @apply w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent transition-all duration-200;
  --tw-ring-color: #703a95;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(112, 58, 149, 0.1);
}

.form-checkbox {
  @apply flex items-start gap-3;
}

.form-checkbox input {
  @apply mt-1;
}

.form-checkbox label {
  @apply text-sm text-gray-600;
}

.download-btn {
  @apply w-full px-8 py-4 rounded-lg font-semibold text-lg text-white transition-all duration-300 flex items-center justify-center;
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.3);
}

.download-btn:hover:not(:disabled) {
  background: rgba(112, 58, 149, 0.8) !important;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.4);
}

.download-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.form-disclaimer {
  @apply text-xs text-gray-500 text-center leading-relaxed;
}

/* What's Included */
.included-section {
  @apply mb-20;
}

.included-title {
  @apply text-3xl font-bold text-center text-gray-800 mb-12;
}

.included-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8;
}

.included-item {
  @apply bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100 transition-all duration-300;
}

.included-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.included-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-4;
}

.included-icon.case-studies {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.included-icon.calculator {
  background: linear-gradient(135deg, #703a95, #5b2d75) !important;
}

.included-icon.framework {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.included-icon.checklist {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.included-item h3 {
  @apply text-lg font-semibold text-gray-800 mb-3;
}

.included-item p {
  @apply text-gray-600 mb-4;
}

.included-size {
  @apply text-sm font-medium;
  color: #703a95;
}

/* Trust Section */
.trust-section {
  @apply bg-white rounded-2xl p-8 shadow-lg border border-gray-100;
}

.trust-stats {
  @apply grid grid-cols-3 gap-8 mb-8;
}

.trust-stat {
  @apply text-center;
}

.trust-number {
  @apply block text-3xl font-bold mb-2;
  color: #703a95 !important;
  background: none !important;
}

.trust-label {
  @apply text-sm text-gray-600 font-medium;
}

.trust-testimonial {
  @apply text-center border-t border-gray-200 pt-8;
}

.trust-testimonial blockquote {
  @apply text-lg italic text-gray-700 mb-4;
}

.trust-testimonial cite {
  @apply text-sm text-gray-600 font-medium;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .download-section {
    padding: 80px 0;
  }

  .download-hero {
    @apply grid-cols-1 gap-8;
  }

  .download-title {
    @apply text-3xl;
  }

  .download-description {
    @apply text-lg;
  }

  .download-form {
    @apply p-6;
  }

  .form-row {
    @apply grid-cols-1;
  }

  .included-grid {
    @apply grid-cols-1 gap-6;
  }

  .trust-stats {
    @apply grid-cols-1 gap-4;
  }

  .trust-number {
    @apply text-2xl;
  }
}

@media screen and (max-width: 640px) {
  .download-form {
    @apply p-4;
  }

  .download-title {
    @apply text-2xl;
  }

  .included-title {
    @apply text-2xl;
  }

  .trust-section {
    @apply p-6;
  }
}
</style>