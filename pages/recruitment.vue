<template>
  <div class="recruitment-page">
    <!-- Navigation -->
    <div class="navbar-container sticky top-0 z-50">
      <Navbar />
    </div>
    
    <RecruitmentBanner />
    <RecruitmentServices />
    <RecruitmentProcess />
    <IndustriesWeServe />
    <WhyChooseUs />
    <RecruitmentContact />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Navbar from '~/components/Navbar/index.vue'
import RecruitmentBanner from '~/components/recruitment/RecruitmentBanner.vue'
import RecruitmentServices from '~/components/recruitment/RecruitmentServices.vue'
import RecruitmentProcess from '~/components/recruitment/RecruitmentProcess.vue'
import IndustriesWeServe from '~/components/recruitment/IndustriesWeServe.vue'
import WhyChooseUs from '~/components/recruitment/WhyChooseUs.vue'
import RecruitmentContact from '~/components/recruitment/RecruitmentContact.vue'

export default Vue.extend({
  name: 'RecruitmentPage',
  layout: 'IndexLayout',
  components: {
    Navbar,
    RecruitmentBanner,
    RecruitmentServices,
    RecruitmentProcess,
    IndustriesWeServe,
    WhyChooseUs,
    RecruitmentContact,
  },
  head() {
    return {
      title: 'Recruitment Services | RadixHR - Expert Talent Acquisition Solutions',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Transform your hiring process with RadixHR\'s comprehensive recruitment services. Expert talent acquisition, end-to-end recruitment solutions, and industry-specific hiring strategies for UAE businesses.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'recruitment services, talent acquisition, hiring solutions, recruitment agency UAE, Dubai recruitment, software recruitment, IT recruitment, executive search, candidate screening, UAE hiring',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Recruitment Services | RadixHR - Expert Talent Acquisition Solutions',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'Transform your hiring process with RadixHR\'s comprehensive recruitment services. Expert talent acquisition and industry-specific hiring strategies for UAE businesses.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/recruitment',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Recruitment Services | RadixHR - Expert Talent Acquisition Solutions',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: 'Transform your hiring process with RadixHR\'s comprehensive recruitment services. Expert talent acquisition for UAE businesses.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss" scoped>
.recruitment-page {
  @apply flex flex-col min-h-screen;
}

.navbar-container {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

/* Gradient text fallbacks for production */
.text-gradient-safe {
  background: linear-gradient(135deg, #2563eb, #8b5cf6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #2563eb !important; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #2563eb !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #2563eb !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #2563eb !important;
  background: linear-gradient(135deg, #2563eb, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Badge styling with gradient fallbacks */
.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  background: linear-gradient(135deg, #2563eb, #8b5cf6) !important;
  color: white !important;
}

/* Button consistency */
.btn-primary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(139, 92, 246, 0.4);
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-gray-700 border-2 transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-color: rgba(139, 92, 246, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(139, 92, 246, 0.4);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Ensure consistent typography with home page */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Rubik', sans-serif;
}

p, span, div {
  font-family: 'Asap', sans-serif;
}

/* Mobile responsive navbar */
@media (max-width: 768px) {
  .navbar-container {
    background: rgba(255, 255, 255, 0.98);
  }
}
</style>