<template>
  <div class="recruitment-contact bg-gray-50 py-16 lg:py-20">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <font-awesome-icon :icon="['fas', 'handshake']" class="mr-2" />
          Get Started Today
        </div>
        <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Ready to Transform Your Hiring?
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Connect with our recruitment experts to discuss your hiring needs and discover how we can help you build exceptional teams
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <!-- Contact Form -->
        <div class="contact-form-section">
          <div class="form-container">
            <div class="form-header">
              <h3 class="form-title">Start Your Recruitment Journey</h3>
              <p class="form-subtitle">Fill out the form below and our team will contact you within 24 hours</p>
            </div>

            <form class="contact-form" @submit.prevent="submitForm">
              <!-- Company Information -->
              <div class="form-group">
                <label for="companyName" class="form-label">Company Name *</label>
                <input
                  id="companyName"
                  v-model="form.companyName"
                  type="text"
                  class="form-input"
                  placeholder="Enter your company name"
                  required
                />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="contactName" class="form-label">Contact Name *</label>
                  <input
                    id="contactName"
                    v-model="form.contactName"
                    type="text"
                    class="form-input"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div class="form-group">
                  <label for="jobTitle" class="form-label">Job Title *</label>
                  <input
                    id="jobTitle"
                    v-model="form.jobTitle"
                    type="text"
                    class="form-input"
                    placeholder="HR Manager, CEO, etc."
                    required
                  />
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="email" class="form-label">Email Address *</label>
                  <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    class="form-input"
                    placeholder="your.email@company.com"
                    required
                  />
                </div>
                <div class="form-group">
                  <label for="phone" class="form-label">Phone Number *</label>
                  <input
                    id="phone"
                    v-model="form.phone"
                    type="tel"
                    class="form-input"
                    placeholder="+971 50 123 4567"
                    required
                  />
                </div>
              </div>

              <!-- Recruitment Details -->
              <div class="form-group">
                <label for="industryType" class="form-label">Industry Type</label>
                <select id="industryType" v-model="form.industryType" class="form-select">
                  <option value="">Select your industry</option>
                  <option value="technology">Technology & Software</option>
                  <option value="finance">Finance & Banking</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="retail">Retail & E-commerce</option>
                  <option value="education">Education</option>
                  <option value="construction">Construction & Real Estate</option>
                  <option value="hospitality">Hospitality & Tourism</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div class="form-group">
                <label for="positionsToFill" class="form-label">Positions to Fill *</label>
                <input
                  id="positionsToFill"
                  v-model="form.positionsToFill"
                  type="text"
                  class="form-input"
                  placeholder="e.g., Software Developer, Marketing Manager"
                  required
                />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="urgency" class="form-label">Urgency Level</label>
                  <select id="urgency" v-model="form.urgency" class="form-select">
                    <option value="immediate">Immediate (1-2 weeks)</option>
                    <option value="urgent">Urgent (2-4 weeks)</option>
                    <option value="normal">Normal (1-2 months)</option>
                    <option value="planning">Planning (3+ months)</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="numberOfPositions" class="form-label">Number of Positions</label>
                  <select id="numberOfPositions" v-model="form.numberOfPositions" class="form-select">
                    <option value="1-2">1-2 positions</option>
                    <option value="3-5">3-5 positions</option>
                    <option value="6-10">6-10 positions</option>
                    <option value="10+">10+ positions</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label for="message" class="form-label">Additional Details</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  class="form-textarea"
                  rows="4"
                  placeholder="Tell us more about your hiring needs, specific requirements, company culture, or any other relevant information..."
                ></textarea>
              </div>

              <!-- Submit Button -->
              <button type="submit" class="submit-btn" :disabled="isSubmitting">
                <font-awesome-icon 
                  v-if="isSubmitting" 
                  :icon="['fas', 'spinner']" 
                  class="mr-2 animate-spin" 
                />
                <font-awesome-icon 
                  v-else 
                  :icon="['fas', 'paper-plane']" 
                  class="mr-2" 
                />
                {{ isSubmitting ? 'Submitting...' : 'Get Started' }}
              </button>

              <!-- Form Footer -->
              <div class="form-footer">
                <p class="privacy-note">
                  <font-awesome-icon :icon="['fas', 'shield-alt']" class="mr-2" />
                  Your information is secure and will only be used to contact you about recruitment services.
                </p>
              </div>
            </form>
          </div>
        </div>

        <!-- Contact Information & Benefits -->
        <div class="contact-info-section">
          <!-- Contact Methods -->
          <div class="contact-methods">
            <h3 class="contact-title">Get in Touch</h3>
            <p class="contact-subtitle">Prefer to speak directly? Reach out using any of the methods below</p>

            <div class="contact-list">
              <a href="tel:+971528621714" class="contact-item">
                <div class="contact-icon bg-green-500">
                  <font-awesome-icon :icon="['fas', 'phone']" />
                </div>
                <div class="contact-details">
                  <div class="contact-label">Call Us</div>
                  <div class="contact-value">+971 52 86 21714</div>
                </div>
              </a>

              <a href="mailto:recruitment@radixhr.com" class="contact-item">
                <div class="contact-icon bg-blue-500">
                  <font-awesome-icon :icon="['fas', 'envelope']" />
                </div>
                <div class="contact-details">
                  <div class="contact-label">Email Us</div>
                  <div class="contact-value">recruitment@radixhr.com</div>
                </div>
              </a>

              <div class="contact-item">
                <div class="contact-icon bg-purple-500">
                  <font-awesome-icon :icon="['fas', 'map-marker-alt']" />
                </div>
                <div class="contact-details">
                  <div class="contact-label">Visit Us</div>
                  <div class="contact-value">Dubai, UAE</div>
                </div>
              </div>

              <div class="contact-item">
                <div class="contact-icon bg-orange-500">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                </div>
                <div class="contact-details">
                  <div class="contact-label">Business Hours</div>
                  <div class="contact-value">Sun-Thu: 9AM-6PM GST</div>
                </div>
              </div>
            </div>
          </div>

          <!-- What Happens Next -->
          <div class="next-steps-card">
            <h4 class="next-steps-title">What Happens Next?</h4>
            <div class="steps-timeline">
              <div class="step-item">
                <div class="step-number">1</div>
                <div class="step-content">
                  <div class="step-name">Initial Consultation</div>
                  <div class="step-desc">We'll discuss your requirements within 24 hours</div>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">2</div>
                <div class="step-content">
                  <div class="step-name">Strategy Development</div>
                  <div class="step-desc">Custom recruitment plan tailored to your needs</div>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">3</div>
                <div class="step-content">
                  <div class="step-name">Candidate Sourcing</div>
                  <div class="step-desc">We'll start finding your perfect candidates</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick Benefits -->
          <div class="quick-benefits">
            <div class="benefit-tag">
              <font-awesome-icon :icon="['fas', 'check-circle']" class="benefit-check" />
              Free consultation
            </div>
            <div class="benefit-tag">
              <font-awesome-icon :icon="['fas', 'check-circle']" class="benefit-check" />
              No upfront costs
            </div>
            <div class="benefit-tag">
              <font-awesome-icon :icon="['fas', 'check-circle']" class="benefit-check" />
              Replacement guarantee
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
  name: 'RecruitmentContact',
  data() {
    return {
      isSubmitting: false,
      form: {
        companyName: '',
        contactName: '',
        jobTitle: '',
        email: '',
        phone: '',
        industryType: '',
        positionsToFill: '',
        urgency: 'normal',
        numberOfPositions: '1-2',
        message: ''
      }
    }
  },
  methods: {
    async submitForm() {
      this.isSubmitting = true
      
      // Simulate form submission
      try {
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Show success message (you can implement your own notification system)
        alert('Thank you for your submission! Our recruitment team will contact you within 24 hours.')
        
        // Reset form
        this.form = {
          companyName: '',
          contactName: '',
          jobTitle: '',
          email: '',
          phone: '',
          industryType: '',
          positionsToFill: '',
          urgency: 'normal',
          numberOfPositions: '1-2',
          message: ''
        }
      } catch (error) {
        alert('Something went wrong. Please try again or contact us directly.')
      } finally {
        this.isSubmitting = false
      }
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Form Container */
.contact-form-section {
  opacity: 0;
  transform: translateX(-30px);
  animation: slideInLeft 0.8s ease-out forwards;
}

.form-container {
  background: white;
  border-radius: 24px;
  padding: 3rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.form-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.form-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.75rem;
}

.form-subtitle {
  color: #6b7280;
  line-height: 1.5;
}

/* Form Elements */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-weight: 600;
  color: #374151;
  font-size: 0.9rem;
}

.form-input,
.form-select,
.form-textarea {
  padding: 0.875rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.2s ease;
  background: white;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #9333ea;
  box-shadow: 0 0 0 3px rgba(147, 51, 234, 0.1);
}

.form-input::placeholder {
  color: #9ca3af;
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.submit-btn {
  background: linear-gradient(135deg, #9333ea 0%, #ec4899 100%);
  color: white;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.1rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(147, 51, 234, 0.3);
}

.submit-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #7c3aed 0%, #db2777 100%);
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.4);
  transform: translateY(-2px);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.form-footer {
  text-align: center;
  margin-top: 1rem;
}

.privacy-note {
  color: #6b7280;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

/* Contact Information */
.contact-info-section {
  opacity: 0;
  transform: translateX(30px);
  animation: slideInRight 0.8s ease-out 0.2s forwards;
}

.contact-methods {
  background: white;
  border-radius: 20px;
  padding: 2.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.contact-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.contact-subtitle {
  color: #6b7280;
  margin-bottom: 2rem;
  line-height: 1.5;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: 12px;
  transition: all 0.2s ease;
  text-decoration: none;
  color: inherit;
}

.contact-item:hover {
  background: #f9fafb;
  transform: translateX(4px);
}

.contact-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 18px;
  flex-shrink: 0;
}

.contact-details {
  flex: 1;
}

.contact-label {
  font-size: 0.85rem;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.contact-value {
  font-weight: 600;
  color: #1f2937;
  font-size: 1rem;
}

/* Next Steps */
.next-steps-card {
  background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.next-steps-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1.5rem;
  text-align: center;
}

.steps-timeline {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.step-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.step-number {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #9333ea, #ec4899);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
  padding-top: 0.25rem;
}

.step-name {
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.25rem;
}

.step-desc {
  color: #6b7280;
  font-size: 0.9rem;
  line-height: 1.4;
}

/* Quick Benefits */
.quick-benefits {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.benefit-tag {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #dcfce7;
  color: #166534;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
}

.benefit-check {
  font-size: 0.8rem;
}

/* Animations */
@keyframes slideInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Responsive Design */
@media (max-width: 1024px) {
  .grid.grid-cols-1.lg\\:grid-cols-2 {
    gap: 3rem;
  }
}

@media (max-width: 768px) {
  .recruitment-contact {
    padding-top: 3rem;
    padding-bottom: 3rem;
  }

  .text-center.mb-16 {
    margin-bottom: 2rem;
  }

  .grid.grid-cols-1.lg\\:grid-cols-2 {
    gap: 2rem;
  }

  .form-container {
    padding: 2rem;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .contact-methods {
    padding: 2rem;
  }

  .next-steps-card {
    padding: 1.5rem;
  }

  .steps-timeline {
    gap: 1rem;
  }

  .step-item {
    gap: 0.75rem;
  }

  .step-number {
    width: 28px;
    height: 28px;
    font-size: 0.8rem;
  }
}

@media (max-width: 640px) {
  .form-container {
    padding: 1.5rem;
  }

  .form-title {
    font-size: 1.5rem;
  }

  .contact-methods {
    padding: 1.5rem;
  }

  .contact-item {
    padding: 0.75rem;
  }

  .contact-icon {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }

  .quick-benefits {
    flex-direction: column;
    align-items: stretch;
  }

  .benefit-tag {
    justify-content: center;
  }
}
</style>