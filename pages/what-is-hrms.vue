<template>
  <div class="what-is-hrms">
    <!-- Navigation -->
    <div class="navbar-container sticky top-0 z-50">
      <Navbar />
    </div>

    <!-- Hero Section -->
    <HrmsHero />

    <!-- HRMS Definition Section -->
    <HrmsDefinition />

    <!-- Core HRMS Modules Section -->
    <HrmsModules />

    <!-- How HRMS Works Section -->
    <HrmsWorkflow />

    <!-- Benefits Section -->
    <HrmsBenefits />

    <!-- FAQ Section -->
    <HrmsFaq />

    <!-- Call-to-Action Section -->
    <HrmsCta />

    <Footer />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Navbar from '~/components/Navbar/index.vue'
import HrmsHero from '~/components/hrms/HrmsHero.vue'
import HrmsDefinition from '~/components/hrms/HrmsDefinition.vue'
import HrmsModules from '~/components/hrms/HrmsModules.vue'
import HrmsWorkflow from '~/components/hrms/HrmsWorkflow.vue'
import HrmsBenefits from '~/components/hrms/HrmsBenefits.vue'
import HrmsFaq from '~/components/hrms/HrmsFaq.vue'
import HrmsCta from '~/components/hrms/HrmsCta.vue'
import Footer from '~/components/Footer.vue'

export default Vue.extend({
  name: 'WhatIsHrms',
  components: {
    Navbar,
    HrmsHero,
    HrmsDefinition,
    HrmsModules,
    HrmsWorkflow,
    HrmsBenefits,
    HrmsFaq,
    HrmsCta,
    Footer
  },
  head() {
    return {
      title: 'What is HRMS? Complete Guide to Human Resource Management Systems | RadixHR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Comprehensive guide to HRMS - Learn what Human Resource Management Systems are, their benefits, types, and how they transform workforce management. Expert insights from RadixHR.'
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'HRMS, Human Resource Management System, HR software, payroll management, employee management, HR automation, workforce management, UAE'
        },
        {
          property: 'og:title',
          content: 'What is HRMS? Complete Guide to Human Resource Management Systems'
        },
        {
          property: 'og:description',
          content: 'Discover how HRMS transforms workforce management with automation, analytics, and streamlined processes. Complete guide with benefits, types, and implementation tips.'
        },
        {
          property: 'og:type',
          content: 'article'
        }
      ],
      link: [
        {
          rel: 'canonical',
          href: 'https://radixhr.com/what-is-hrms'
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
.what-is-hrms {
  @apply min-h-screen;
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