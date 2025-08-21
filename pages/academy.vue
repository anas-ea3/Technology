<template>
  <div class="academy-page">
    <!-- Academy Hero Section with integrated navbar -->
    <AcademyBanner />

    <!-- Features Overview Section -->
    <AcademyFeatures />

    <!-- Course Categories Section -->
    <AcademyCategories />

    <!-- Learning Path Visualization -->
    <AcademyLearningPath />

    <!-- Statistics & Testimonials -->
    <AcademyTestimonials />

    <!-- CTA Section -->
    <AcademyCTA />
    
    <!-- Footer -->
    <Footer />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Footer from '~/components/Footer.vue'
import AcademyBanner from '~/components/academy/AcademyBanner.vue'
import AcademyFeatures from '~/components/academy/AcademyFeatures.vue'
import AcademyCategories from '~/components/academy/AcademyCategories.vue'
import AcademyLearningPath from '~/components/academy/AcademyLearningPath.vue'
import AcademyTestimonials from '~/components/academy/AcademyTestimonials.vue'
import AcademyCTA from '~/components/academy/AcademyCTA.vue'

export default Vue.extend({
  name: 'AcademyPage',
  layout: 'IndexLayout',
  components: {
    Footer,
    AcademyBanner,
    AcademyFeatures,
    AcademyCategories,
    AcademyLearningPath,
    AcademyTestimonials,
    AcademyCTA
  },
  head() {
    return {
      title: 'RadixHR Academy | Professional HR Training & Certification',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Master HR excellence with RadixHR Academy. Comprehensive courses, expert insights, and industry certifications for HR professionals in the UAE and beyond.'
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'HR training, HR certification, HR academy, professional development, UAE labor law training, HR courses, HR education, workforce management training'
        },
        {
          property: 'og:title',
          content: 'RadixHR Academy | Professional HR Training & Certification'
        },
        {
          property: 'og:description',
          content: 'Master HR excellence with comprehensive courses, expert insights, and industry certifications from RadixHR Academy.'
        },
        {
          property: 'og:type',
          content: 'website'
        },
        {
          property: 'og:url',
          content: 'https://radixhr.com/academy'
        },
        {
          property: 'og:image',
          content: 'https://radixhr.com/og-academy.jpg'
        }
      ],
      link: [
        {
          rel: 'canonical',
          href: 'https://radixhr.com/academy'
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
.academy-page {
  min-height: 100vh;
}

/* Component spacing */
.academy-page > * + * {
  margin-top: 0;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .academy-page {
    padding: 0;
  }
}
</style>