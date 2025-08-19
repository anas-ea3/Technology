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
            <div class="lg:w-1/2 p-8 lg:p-12">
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
}

/* Contact Section Spacing */
.contact-section {
  @apply relative;
}

/* Form Section */
.contact-form-section {
  @apply relative z-10;
  max-width: 1200px;
  margin: 0 auto;
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .contact-section .container {
    margin-top: -12rem;
  }
}

@media screen and (max-width: 768px) {
  .contact-section .container {
    margin-top: -8rem;
    margin-left: 1rem;
    margin-right: 1rem;
  }
  
  .contact-form-section .lg\\:flex {
    flex-direction: column;
  }
}

@media screen and (max-width: 640px) {
  .contact-section .container {
    margin-top: -6rem;
  }
}

/* Legacy support for old classes */
input,
select,
textarea {
  @apply p-3 rounded-xl;
}
</style>
