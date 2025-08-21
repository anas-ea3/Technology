<template>
  <div class="contact-page">
    <!-- Hero Section -->
    <ContactHero />

    <!-- Main Contact Section -->
    <div class="contact-section">
      <div class="container mx-auto px-4 -mt-32 relative z-30">
        <div class="contact-form-section bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div class="lg:flex">
            <!-- Left Side - Contact Form -->
            <div class="lg:w-1/2 p-8 lg:p-12 mobile-form-container">
              <ContactForm />
            </div>
            
            <!-- Right Side - Contact Info -->
            <ContactInfo />
          </div>
        </div>
      </div>
    </div>

    <!-- Contact Offices Section -->
    <ContactOffices />
  </div>
</template>

<script>
import Vue from 'vue'
import ContactHero from '~/components/contact/ContactHero.vue'
import ContactForm from '~/components/contact/ContactForm.vue'
import ContactInfo from '~/components/contact/ContactInfo.vue'
import ContactOffices from '~/components/contact/ContactOffices.vue'

export default Vue.extend({
  layout: 'IndexLayout',
  components: { 
    ContactHero,
    ContactForm,
    ContactInfo,
    ContactOffices
  }
})
</script>

<style lang="postcss">
/* Contact Page Styles */
.contact-page {
  @apply bg-gray-50;
  overflow-x: hidden;
  width: 100%;
  min-height: 100vh;
}

/* Contact Section Spacing */
.contact-section {
  @apply relative;
  overflow-x: hidden;
  width: 100%;
}

/* Form Section */
.contact-form-section {
  @apply relative z-10;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .contact-section .container {
    margin-top: -8rem;
    max-width: 100%;
    overflow-x: hidden;
  }
}

@media screen and (max-width: 768px) {
  .contact-section .container {
    margin-top: -4rem;
    margin-left: 0.5rem;
    margin-right: 0.5rem;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    max-width: calc(100vw - 1rem);
    box-sizing: border-box;
  }
  
  .contact-form-section {
    border-radius: 1rem;
    margin-bottom: 2rem;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }
  
  .contact-form-section .lg\\:flex {
    flex-direction: column;
  }
}

@media screen and (max-width: 640px) {
  .contact-section .container {
    margin-top: -2rem;
    margin-left: 0.25rem;
    margin-right: 0.25rem;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    max-width: calc(100vw - 0.5rem);
  }
  
  .contact-form-section {
    border-radius: 0.75rem;
    margin-left: 0;
    margin-right: 0;
  }
}

@media screen and (max-width: 480px) {
  .contact-section .container {
    margin-top: -1rem;
    margin-left: 0.125rem;
    margin-right: 0.125rem;
    padding-left: 0.25rem;
    padding-right: 0.25rem;
    max-width: calc(100vw - 0.25rem);
  }
  
  .contact-form-section {
    width: 100%;
    max-width: 100%;
  }
}

/* Mobile Form Container */
.mobile-form-container {
  width: 100%;
  box-sizing: border-box;
  overflow-x: hidden;
}

@media screen and (max-width: 768px) {
  .mobile-form-container {
    padding: 1rem !important;
  }
}

@media screen and (max-width: 640px) {
  .mobile-form-container {
    padding: 0.75rem !important;
  }
}

@media screen and (max-width: 480px) {
  .mobile-form-container {
    padding: 0.5rem !important;
  }
}

/* Legacy support for old classes */
input,
select,
textarea {
  @apply p-3 rounded-xl;
  box-sizing: border-box;
  max-width: 100%;
}
</style>
