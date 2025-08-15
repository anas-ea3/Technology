<template>
  <div class="statutory-compliance">
    <!-- Navigation -->
    <div class="navbar-container sticky top-0 z-50">
      <Navbar />
    </div>

    <!-- Hero Section -->
    <StatutoryComplianceHero />

    <!-- Main Content Section -->
    <StatutoryComplianceContent />

    <!-- Features Section -->
    <StatutoryComplianceFeatures />

    <!-- Call-to-Action Section -->
    <StatutoryComplianceCTA />

    <Footer />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Navbar from '~/components/Navbar/index.vue'
import StatutoryComplianceHero from '~/components/statutoryCompliance/StatutoryComplianceHero.vue'
import StatutoryComplianceContent from '~/components/statutoryCompliance/StatutoryComplianceContent.vue'
import StatutoryComplianceFeatures from '~/components/statutoryCompliance/StatutoryComplianceFeatures.vue'
import StatutoryComplianceCTA from '~/components/statutoryCompliance/StatutoryComplianceCTA.vue'
import Footer from '~/components/Footer.vue'

export default Vue.extend({
  name: 'StatutoryCompliance',
  components: {
    Navbar,
    StatutoryComplianceHero,
    StatutoryComplianceContent,
    StatutoryComplianceFeatures,
    StatutoryComplianceCTA,
    Footer,
  },
  head() {
    return {
      title:
        'What is Statutory Compliance? Complete Guide to Legal Requirements | RadixHR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Comprehensive guide to Statutory Compliance - Learn what statutory compliance means, key requirements, implementation strategies, and how to ensure your business meets all legal obligations in the UAE.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'statutory compliance, legal compliance, regulatory requirements, UAE compliance, business compliance, labor law compliance, tax compliance, data protection, corporate governance, compliance management',
        },
        {
          property: 'og:title',
          content:
            'What is Statutory Compliance? Complete Guide to Legal Requirements',
        },
        {
          property: 'og:description',
          content:
            'Understanding statutory compliance is essential for every business. Learn about legal requirements, compliance frameworks, and how to ensure your organization meets all regulatory obligations.',
        },
        {
          property: 'og:type',
          content: 'article',
        },
        {
          property: 'og:url',
          content: 'https://radixhr.com/statutory-compliance',
        },
        {
          property: 'og:image',
          content: 'https://radixhr.com/og-image-compliance.jpg',
        },
        {
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          name: 'twitter:title',
          content: 'What is Statutory Compliance? Complete Guide | RadixHR',
        },
        {
          name: 'twitter:description',
          content: 'Comprehensive guide covering statutory compliance requirements, implementation strategies, and best practices for businesses in the UAE.',
        },
      ],
      link: [
        {
          rel: 'canonical',
          href: 'https://radixhr.com/statutory-compliance',
        },
      ],
      script: [
        {
          type: 'application/ld+json',
          json: {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'What is Statutory Compliance? Complete Guide to Legal Requirements',
            description: 'Comprehensive guide to statutory compliance covering legal requirements, implementation strategies, and best practices for businesses.',
            author: {
              '@type': 'Organization',
              name: 'RadixHR',
              url: 'https://radixhr.com'
            },
            publisher: {
              '@type': 'Organization',
              name: 'RadixHR',
              logo: {
                '@type': 'ImageObject',
                url: 'https://radixhr.com/logo.png'
              }
            },
            datePublished: new Date().toISOString(),
            dateModified: new Date().toISOString(),
          }
        }
      ]
    }
  },
})
</script>

<style lang="postcss" scoped>
.statutory-compliance {
  @apply min-h-screen;
}

.navbar-container {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

/* Production-safe gradient text fallbacks (matching home page) */
.text-gradient-safe {
  /* Primary fallback color for all browsers */
  color: #8b5cf6 !important;
  
  /* Gradient implementation with multiple fallbacks */
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  -moz-background-clip: text !important;
  -moz-text-fill-color: transparent !important;
}

/* Force fallback for production environments */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
    -webkit-text-fill-color: initial !important;
    -moz-text-fill-color: initial !important;
  }
}

/* Additional production fallback */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
  }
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