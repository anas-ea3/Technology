<template>
  <section class="contribute-section py-20 lg:py-32 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-medium mb-6"
        >
          <font-awesome-icon :icon="['fas', 'hands-helping']" class="mr-2" />
          Community Contribution
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
          Share Your
          <span
            class="relative inline-block"
            style="
              background: linear-gradient(135deg, #f59e0b, #ea580c) !important;
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            "
          >
            Legal Expertise
          </span>
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Join our community of legal experts and contribute to the most
          comprehensive statutory knowledge base in the UAE. Help fellow
          professionals navigate complex legal requirements.
        </p>
      </div>

      <!-- Contribution Options -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <!-- Suggest Article Form -->
        <div class="contribution-form-container">
          <div class="contribution-form-card">
            <h3 class="contribution-form-title">
              <font-awesome-icon
                :icon="['fas', 'lightbulb']"
                class="mr-3 text-yellow-500"
              />
              Suggest New Article
            </h3>
            <p class="contribution-form-description">
              Have insights on a legal topic that's missing from our knowledge
              base? Submit your suggestion and help us expand our coverage.
            </p>

            <form class="contribution-form" @submit.prevent="submitSuggestion">
              <div class="form-group">
                <label class="form-label">Article Topic *</label>
                <input
                  v-model="suggestionForm.topic"
                  type="text"
                  placeholder="e.g., New VAT Regulations for Small Businesses"
                  class="form-input"
                  required
                />
              </div>

              <div class="form-group">
                <label class="form-label">Category *</label>
                <select
                  v-model="suggestionForm.category"
                  class="form-select"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="labor-laws">Labor Laws</option>
                  <option value="tax-regulations">Tax Regulations</option>
                  <option value="employment-acts">Employment Acts</option>
                  <option value="compliance">Compliance</option>
                  <option value="hr-policies">HR Policies</option>
                  <option value="statutory-forms">Statutory Forms</option>
                  <option value="legal-updates">Legal Updates</option>
                  <option value="industry-specific">Industry Specific</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label">Description *</label>
                <textarea
                  v-model="suggestionForm.description"
                  placeholder="Provide a brief description of the article content, key points to cover, and why it would be valuable..."
                  class="form-textarea"
                  rows="4"
                  required
                ></textarea>
              </div>

              <div class="form-group">
                <label class="form-label">Your Details</label>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    v-model="suggestionForm.name"
                    type="text"
                    placeholder="Your Name"
                    class="form-input"
                  />
                  <input
                    v-model="suggestionForm.email"
                    type="email"
                    placeholder="Your Email"
                    class="form-input"
                  />
                </div>
              </div>

              <div class="form-group">
                <input
                  v-model="suggestionForm.designation"
                  type="text"
                  placeholder="Your Professional Designation (Optional)"
                  class="form-input"
                />
              </div>

              <button type="submit" class="form-submit-btn">
                <font-awesome-icon
                  :icon="['fas', 'paper-plane']"
                  class="mr-2"
                />
                Submit Suggestion
              </button>
            </form>
          </div>
        </div>

        <!-- Contribution Benefits -->
        <div class="contribution-benefits">
          <h3 class="benefits-title">Why Contribute?</h3>

          <div class="benefits-list">
            <!-- Benefit 1: Recognition -->
            <div class="benefit-item">
              <div class="benefit-icon recognition-icon">
                <font-awesome-icon :icon="['fas', 'trophy']" />
              </div>
              <div class="benefit-content">
                <h4 class="benefit-title">Expert Recognition</h4>
                <p class="benefit-description">
                  Get credited as a subject matter expert on your contributed
                  articles with your professional profile and credentials.
                </p>
              </div>
            </div>

            <!-- Benefit 2: Professional Network -->
            <div class="benefit-item">
              <div class="benefit-icon network-icon">
                <font-awesome-icon :icon="['fas', 'network-wired']" />
              </div>
              <div class="benefit-content">
                <h4 class="benefit-title">Professional Networking</h4>
                <p class="benefit-description">
                  Connect with other legal professionals and expand your network
                  within the UAE legal community.
                </p>
              </div>
            </div>

            <!-- Benefit 3: Industry Impact -->
            <div class="benefit-item">
              <div class="benefit-icon impact-icon">
                <font-awesome-icon :icon="['fas', 'globe']" />
              </div>
              <div class="benefit-content">
                <h4 class="benefit-title">Industry Impact</h4>
                <p class="benefit-description">
                  Help thousands of HR professionals and business owners
                  understand and comply with UAE regulations.
                </p>
              </div>
            </div>

            <!-- Benefit 4: Professional Development -->
            <div class="benefit-item">
              <div class="benefit-icon development-icon">
                <font-awesome-icon :icon="['fas', 'graduation-cap']" />
              </div>
              <div class="benefit-content">
                <h4 class="benefit-title">Professional Development</h4>
                <p class="benefit-description">
                  Enhance your thought leadership and establish yourself as an
                  authority in your area of expertise.
                </p>
              </div>
            </div>
          </div>

          <!-- Expert Badges -->
          <div class="expert-badges">
            <h4 class="badges-title">Contributor Badges</h4>
            <div class="badges-grid">
              <div class="badge-item">
                <div class="badge-icon verified-badge">
                  <font-awesome-icon :icon="['fas', 'check-circle']" />
                </div>
                <span class="badge-label">Verified Expert</span>
              </div>

              <div class="badge-item">
                <div class="badge-icon contributor-badge">
                  <font-awesome-icon :icon="['fas', 'pen']" />
                </div>
                <span class="badge-label">Top Contributor</span>
              </div>

              <div class="badge-item">
                <div class="badge-icon specialist-badge">
                  <font-awesome-icon :icon="['fas', 'star']" />
                </div>
                <span class="badge-label">Subject Specialist</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Review Process -->
      <div class="review-process-section mb-16">
        <div
          class="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-100"
          style="
            background: linear-gradient(
              135deg,
              #ffffff 0%,
              #f8fafc 100%
            ) !important;
          "
        >
          <div class="text-center mb-8">
            <h3 class="text-3xl font-bold text-gray-900 mb-4">
              Our Review Process
            </h3>
            <p class="text-gray-600 max-w-2xl mx-auto">
              Every contribution goes through a rigorous review process to
              ensure accuracy, relevance, and compliance with current UAE
              regulations.
            </p>
          </div>

          <div class="process-steps">
            <!-- Step 1 -->
            <div class="process-step">
              <div class="step-number">1</div>
              <div class="step-content">
                <h4 class="step-title">Initial Review</h4>
                <p class="step-description">
                  Legal experts review your submission for relevance, accuracy,
                  and completeness within 48 hours.
                </p>
                <div class="step-duration">
                  <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                  2-3 days
                </div>
              </div>
            </div>

            <!-- Step 2 -->
            <div class="process-step">
              <div class="step-number">2</div>
              <div class="step-content">
                <h4 class="step-title">Expert Validation</h4>
                <p class="step-description">
                  Specialized legal practitioners validate the content against
                  current UAE laws and regulations.
                </p>
                <div class="step-duration">
                  <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                  3-5 days
                </div>
              </div>
            </div>

            <!-- Step 3 -->
            <div class="process-step">
              <div class="step-number">3</div>
              <div class="step-content">
                <h4 class="step-title">Editorial Review</h4>
                <p class="step-description">
                  Editorial team ensures clarity, proper formatting, and
                  alignment with our style guidelines.
                </p>
                <div class="step-duration">
                  <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                  1-2 days
                </div>
              </div>
            </div>

            <!-- Step 4 -->
            <div class="process-step">
              <div class="step-number">4</div>
              <div class="step-content">
                <h4 class="step-title">Publication</h4>
                <p class="step-description">
                  Approved content is published with proper attribution and made
                  available to the community.
                </p>
                <div class="step-duration">
                  <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                  1 day
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Testimonials -->
      <div class="contributor-testimonials">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-900 mb-4">
            What Our Contributors Say
          </h3>
          <p class="text-gray-600">
            Hear from legal professionals who have contributed to our knowledge
            base.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Testimonial 1 -->
          <div class="testimonial-card">
            <div class="testimonial-content">
              <p class="testimonial-text">
                "Contributing to RadixHR's knowledge base has helped me
                establish thought leadership in employment law. The peer review
                process is thorough and professional."
              </p>
            </div>
            <div class="testimonial-author">
              <div class="author-avatar">
                <font-awesome-icon :icon="['fas', 'user-tie']" />
              </div>
              <div class="author-info">
                <div class="author-name">Sarah Al-Mahmoud</div>
                <div class="author-designation">Employment Law Partner</div>
                <div class="author-contributions">12 Articles Contributed</div>
              </div>
            </div>
          </div>

          <!-- Testimonial 2 -->
          <div class="testimonial-card">
            <div class="testimonial-content">
              <p class="testimonial-text">
                "The platform allows me to share my tax expertise with thousands
                of business owners. It's rewarding to help others navigate
                complex UAE tax regulations."
              </p>
            </div>
            <div class="testimonial-author">
              <div class="author-avatar">
                <font-awesome-icon :icon="['fas', 'calculator']" />
              </div>
              <div class="author-info">
                <div class="author-name">Ahmed Hassan</div>
                <div class="author-designation">Senior Tax Consultant</div>
                <div class="author-contributions">8 Articles Contributed</div>
              </div>
            </div>
          </div>

          <!-- Testimonial 3 -->
          <div class="testimonial-card">
            <div class="testimonial-content">
              <p class="testimonial-text">
                "As an HR compliance specialist, I appreciate the collaborative
                environment. The quality standards ensure that only accurate
                information reaches users."
              </p>
            </div>
            <div class="testimonial-author">
              <div class="author-avatar">
                <font-awesome-icon :icon="['fas', 'clipboard-check']" />
              </div>
              <div class="author-info">
                <div class="author-name">Priya Sharma</div>
                <div class="author-designation">HR Compliance Director</div>
                <div class="author-contributions">15 Articles Contributed</div>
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

interface SuggestionForm {
  topic: string
  category: string
  description: string
  name: string
  email: string
  designation: string
}

export default Vue.extend({
  name: 'ContributeSection',
  data() {
    return {
      suggestionForm: {
        topic: '',
        category: '',
        description: '',
        name: '',
        email: '',
        designation: '',
      } as SuggestionForm,
    }
  },
  methods: {
    submitSuggestion(): void {
      // Static form submission for demo
      alert(
        'Thank you for your suggestion! We will review it and get back to you within 48 hours.'
      )

      // Reset form
      this.suggestionForm = {
        topic: '',
        category: '',
        description: '',
        name: '',
        email: '',
        designation: '',
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Contribution Form */
.contribution-form-container {
  @apply flex justify-center;
}

.contribution-form-card {
  @apply bg-white rounded-2xl p-8 shadow-xl border border-gray-100 w-full max-w-2xl;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%) !important;
}

.contribution-form-title {
  @apply text-2xl font-bold text-gray-900 mb-4 flex items-center;
}

.contribution-form-description {
  @apply text-gray-600 mb-8 leading-relaxed;
}

.contribution-form {
  @apply space-y-6;
}

.form-group {
  @apply flex flex-col;
}

.form-label {
  @apply text-sm font-semibold text-gray-700 mb-2;
}

.form-input,
.form-select,
.form-textarea {
  @apply w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300;
}

.form-textarea {
  @apply resize-none;
}

.form-submit-btn {
  @apply w-full px-6 py-4 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105 flex items-center justify-center;
  background: linear-gradient(135deg, #ea580c, #dc2626) !important;
}

.form-submit-btn:hover {
  background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
  box-shadow: 0 8px 25px rgba(234, 88, 12, 0.4);
}

/* Benefits Section */
.contribution-benefits {
  @apply space-y-8;
}

.benefits-title {
  @apply text-2xl font-bold text-gray-900 mb-6;
}

.benefits-list {
  @apply space-y-6;
}

.benefit-item {
  @apply flex items-start space-x-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100;
}

.benefit-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white flex-shrink-0;
}

.recognition-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.network-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.impact-icon {
  background: linear-gradient(135deg, #059669, #047857) !important;
}

.development-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.benefit-content {
  @apply flex-1;
}

.benefit-title {
  @apply font-bold text-gray-900 mb-2;
}

.benefit-description {
  @apply text-gray-600 text-sm leading-relaxed;
}

/* Expert Badges */
.expert-badges {
  @apply bg-gray-50 rounded-xl p-6;
}

.badges-title {
  @apply font-bold text-gray-900 mb-4;
}

.badges-grid {
  @apply space-y-3;
}

.badge-item {
  @apply flex items-center space-x-3;
}

.badge-icon {
  @apply w-8 h-8 rounded-full flex items-center justify-center text-white;
}

.verified-badge {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.contributor-badge {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.specialist-badge {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.badge-label {
  @apply text-sm font-medium text-gray-700;
}

/* Review Process */
.process-steps {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8;
}

.process-step {
  @apply text-center;
}

.step-number {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
}

.step-title {
  @apply font-bold text-gray-900 mb-2;
}

.step-description {
  @apply text-gray-600 text-sm mb-3 leading-relaxed;
}

.step-duration {
  @apply text-xs text-blue-600 font-medium flex items-center justify-center;
}

/* Testimonials */
.testimonial-card {
  @apply bg-white rounded-xl p-6 shadow-lg border border-gray-100;
}

.testimonial-text {
  @apply text-gray-600 italic leading-relaxed mb-6;
}

.testimonial-author {
  @apply flex items-center space-x-4;
}

.author-avatar {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
}

.author-name {
  @apply font-bold text-gray-900;
}

.author-designation {
  @apply text-sm text-gray-600;
}

.author-contributions {
  @apply text-xs text-blue-600 font-medium;
}

/* Animation */
.contribution-form-card,
.benefit-item,
.process-step,
.testimonial-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.contribution-form-card {
  animation-delay: 0.1s;
}

.benefit-item:nth-child(1) {
  animation-delay: 0.2s;
}
.benefit-item:nth-child(2) {
  animation-delay: 0.3s;
}
.benefit-item:nth-child(3) {
  animation-delay: 0.4s;
}
.benefit-item:nth-child(4) {
  animation-delay: 0.5s;
}

.process-step:nth-child(1) {
  animation-delay: 0.6s;
}
.process-step:nth-child(2) {
  animation-delay: 0.7s;
}
.process-step:nth-child(3) {
  animation-delay: 0.8s;
}
.process-step:nth-child(4) {
  animation-delay: 0.9s;
}

.testimonial-card:nth-child(1) {
  animation-delay: 1s;
}
.testimonial-card:nth-child(2) {
  animation-delay: 1.1s;
}
.testimonial-card:nth-child(3) {
  animation-delay: 1.2s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media screen and (max-width: 768px) {
  .contribution-form-card {
    @apply p-6;
  }

  .benefit-item {
    @apply flex-col space-x-0 space-y-4 items-center text-center;
  }

  .benefit-icon {
    @apply flex-shrink-0;
  }

  .process-steps {
    @apply grid-cols-1 gap-6;
  }

  .testimonial-author {
    @apply flex-col space-x-0 space-y-2 items-center text-center;
  }
}
</style>
