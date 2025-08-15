<template>
  <div class="what-is-payroll">
    <!-- Navigation -->
    <div class="navbar-container sticky top-0 z-50">
      <Navbar />
    </div>

    <!-- Hero Section -->
    <PayrollHero />

    <!-- Payroll Definition Section -->
    <PayrollDefinition />

    <!-- Core Payroll Features Section -->
    <PayrollFeaturesList />

    <!-- How Payroll Works Section -->
    <PayrollProcess />

    <!-- Benefits Section -->
    <PayrollAdvantages />

    <!-- FAQ Section -->
    <PayrollFAQ />

    <!-- Call-to-Action Section -->
    <PayrollCallToAction />

    <Footer />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Navbar from '~/components/Navbar/index.vue'
import PayrollHero from '~/components/whatIsPayroll/PayrollHero.vue'
import PayrollDefinition from '~/components/whatIsPayroll/PayrollDefinition.vue'
import PayrollFeaturesList from '~/components/whatIsPayroll/PayrollFeaturesList.vue'
import PayrollProcess from '~/components/whatIsPayroll/PayrollProcess.vue'
import PayrollAdvantages from '~/components/whatIsPayroll/PayrollAdvantages.vue'
import PayrollFAQ from '~/components/whatIsPayroll/PayrollFAQ.vue'
import PayrollCallToAction from '~/components/whatIsPayroll/PayrollCallToAction.vue'
import Footer from '~/components/Footer.vue'

export default Vue.extend({
  name: 'WhatIsPayroll',
  components: {
    Navbar,
    PayrollHero,
    PayrollDefinition,
    PayrollFeaturesList,
    PayrollProcess,
    PayrollAdvantages,
    PayrollFAQ,
    PayrollCallToAction,
    Footer,
  },
  head() {
    return {
      title:
        'What is Payroll? Complete Guide to Payroll Management Systems | RadixHR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Comprehensive guide to Payroll Management - Learn what payroll systems are, their benefits, types, and how they streamline salary processing. Expert insights from RadixHR.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'payroll management, payroll software, salary processing, employee payroll, payroll automation, UAE payroll, Dubai payroll solutions, payroll systems',
        },
        {
          property: 'og:title',
          content:
            'What is Payroll? Complete Guide to Payroll Management Systems',
        },
        {
          property: 'og:description',
          content:
            'Discover how payroll management systems transform salary processing with automation, compliance, and streamlined workflows. Complete guide with benefits and implementation tips.',
        },
        {
          property: 'og:type',
          content: 'article',
        },
      ],
      link: [
        {
          rel: 'canonical',
          href: 'https://radixhr.com/what-is-payroll',
        },
      ],
    }
  },
})
</script>

<style lang="postcss" scoped>
.what-is-payroll {
  @apply min-h-screen;
}

.navbar-container {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

/* Purple gradient text fallbacks for production (matching home page) */
.text-gradient-safe {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #8b5cf6 !important; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #8b5cf6 !important;
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Badge styling with gradient fallbacks */
.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  color: white !important;
}

/* Button consistency with home page */
.btn-primary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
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
h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: 'Rubik', sans-serif;
}

p,
span,
div {
  font-family: 'Asap', sans-serif;
}

/* Mobile responsive navbar */
@media (max-width: 768px) {
  .navbar-container {
    background: rgba(255, 255, 255, 0.98);
  }
}
</style>
