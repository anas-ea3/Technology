<template>
  <div class="contact-form">
    <div class="mb-8">
      <h2 class="text-3xl font-bold mb-4">
        Talk to our 
        <span style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important; background-clip: text !important;">experts</span>
      </h2>
      <p class="text-gray-600 text-lg">
        All you need to do is complete the form below and we'll get back to you within 24 hours.
      </p>
    </div>

    <form action="#" class="space-y-6" @submit.prevent="submitForm">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="form-group">
          <label class="form-label">First Name *</label>
          <input
            type="text"
            class="form-input"
            placeholder="Enter your first name"
            v-model="form.firstName"
            required
          />
        </div>
        <div class="form-group">
          <label class="form-label">Last Name *</label>
          <input
            type="text"
            class="form-input"
            placeholder="Enter your last name"
            v-model="form.lastName"
            required
          />
        </div>
      </div>
      
      <div class="form-group">
        <label class="form-label">Company Name *</label>
        <input
          type="text"
          class="form-input"
          placeholder="Enter your company name"
          v-model="form.companyName"
          required
        />
      </div>
      
      <div class="form-group">
        <label class="form-label">Company Email Address *</label>
        <input
          type="email"
          class="form-input"
          placeholder="company@example.com"
          v-model="form.companyMail"
          required
        />
      </div>

      <div class="form-group">
        <label class="form-label">Contact Number *</label>
        <input
          type="tel"
          class="form-input"
          placeholder="+971 50 123 4567"
          v-model="form.phone"
          required
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="form-group">
          <label class="form-label">Company Size *</label>
          <select class="form-select" v-model="form.companySize" required>
            <option value="">Select company size</option>
            <option value="1-50">1-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-500">201-500 employees</option>
            <option value="501-1000">501-1000 employees</option>
            <option value="1001-2000">1001-2000 employees</option>
            <option value=">2000">2000+ employees</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Country *</label>
          <select class="form-select" v-model="form.country" required>
            <option value="">Select your country</option>
            <option value="UAE">United Arab Emirates</option>
            <option value="KSA">Saudi Arabia</option>
            <option value="USA">United States</option>
            <option value="UK">United Kingdom</option>
            <option value="Belgium">Belgium</option>
            <option value="Germany">Germany</option>
            <option value="Italy">Italy</option>
            <option value="France">France</option>
            <option value="Others">Others</option>
          </select>
        </div>
      </div>
      
      <div class="form-group">
        <label class="form-label">Your Message</label>
        <textarea
          class="form-textarea"
          placeholder="Tell us about your requirements and how we can help you..."
          rows="5"
          v-model="form.message"
        ></textarea>
      </div>
      
      <div class="form-group">
        <button
          type="submit"
          class="submit-btn w-full"
          :disabled="loading"
        >
          <font-awesome-icon
            class="mr-2"
            :icon="['fas', 'envelope']"
          />
          {{ loading ? 'Sending Message...' : 'Send Message' }}
        </button>
        <p class="text-sm text-gray-500 mt-3 text-center">
          By submitting this form, you agree to our privacy policy and terms of service.
        </p>
      </div>
    </form>
  </div>
</template>

<script>
import Vue from 'vue'

export default Vue.extend({
  name: 'ContactForm',
  data() {
    return {
      form: {
        firstName: '',
        lastName: '',
        phone: '',
        companyName: '',
        companyMail: '',
        companySize: '',
        country: '',
        message: '',
      },
      loading: false,
    }
  },
  methods: {
    async submitForm() {
      let errors = []
      
      // Validate required fields
      const requiredFields = ['firstName', 'lastName', 'companyName', 'companyMail', 'phone', 'companySize', 'country']
      requiredFields.forEach(field => {
        if (!this.form[field]) {
          errors.push({ key: field })
        }
      })

      if (errors.length > 0) {
        alert('Please fill all required fields')
        return
      }

      this.loading = true
      
      try {
        const response = await fetch(
          'https://radixhr.in/core/contact-us/send-mail',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(this.form),
          }
        )

        if (response.status === 201) {
          alert(
            'Thank you for submitting your details. You will hear from us soon'
          )
          this.resetForm()
        } else {
          alert('Something went wrong. Please try again.')
        }
      } catch (error) {
        alert('Network error. Please check your connection and try again.')
      }

      this.loading = false
    },
    resetForm() {
      this.form = {
        firstName: '',
        lastName: '',
        phone: '',
        companyName: '',
        companyMail: '',
        companySize: '',
        country: '',
        message: '',
      }
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Form Styles */
.form-group {
  @apply mb-6;
}

.form-label {
  @apply block text-sm font-semibold text-gray-700 mb-2;
}

.form-input,
.form-select,
.form-textarea {
  @apply w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-700 leading-tight transition-all duration-300;
  @apply focus:outline-none focus:ring-2 focus:border-primary;
  @apply hover:border-gray-400;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  box-shadow: 0 0 0 3px rgba(112, 58, 149, 0.1);
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-btn {
  @apply px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform;
  @apply hover:scale-105 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed;
  background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;
  @apply text-white border-none shadow-xl;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.4);
}

.submit-btn:hover:not(:disabled) {
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.6);
}

@media screen and (max-width: 768px) {
  .contact-form {
    padding: 0.5rem;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    overflow-x: hidden;
  }
  
  .contact-form h2 {
    font-size: 1.75rem !important;
    margin-bottom: 1rem !important;
    word-wrap: break-word;
  }
  
  .contact-form p {
    font-size: 1rem !important;
    margin-bottom: 1.5rem !important;
    word-wrap: break-word;
  }
  
  .submit-btn {
    width: 100%;
    justify-content: center;
    padding: 1rem 2rem;
    font-size: 1rem;
    box-sizing: border-box;
  }
  
  .grid.md\\:grid-cols-2 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1rem;
  }
  
  .form-input,
  .form-select,
  .form-textarea {
    padding: 0.875rem 1rem;
    font-size: 1rem;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }
  
  .form-group {
    margin-bottom: 1.25rem;
    width: 100%;
    box-sizing: border-box;
  }
}

@media screen and (max-width: 640px) {
  .contact-form {
    padding: 0.25rem;
  }
  
  .contact-form h2 {
    font-size: 1.5rem !important;
  }
  
  .form-input,
  .form-select,
  .form-textarea {
    padding: 0.75rem;
    font-size: 0.9rem;
  }
  
  .submit-btn {
    padding: 0.875rem 1.5rem;
    font-size: 0.95rem;
  }
}

@media screen and (max-width: 480px) {
  .contact-form h2 {
    font-size: 1.25rem !important;
  }
  
  .form-label {
    font-size: 0.875rem;
  }
  
  .form-input,
  .form-select,
  .form-textarea {
    padding: 0.625rem;
    font-size: 0.875rem;
  }
}
</style>