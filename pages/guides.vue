<template>
  <div class="guides-page">
    <!-- Hero Section with Navigation -->
    <GuidesBanner />

    <!-- Quick Navigation Cards -->
    <GuidesQuickNavigation />

    <!-- Featured Guides Section -->
    <GuidesFeatured />

    <!-- Categories Section -->
    <GuidesCategories />

    <!-- Search & Filter Section -->
    <GuidesSearchFilter />

    <!-- Quick Tips Section -->
    <GuidesQuickTips />

    <!-- Call to Action Section -->
    <GuidesCallToAction />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Footer from '~/components/Footer.vue';

export default Vue.extend({
  name: 'GuidesPage',
  layout: 'IndexLayout',
  head() {
    return {
      title: 'HR Guides & Resources | RadixHR - Expert HR Knowledge Hub',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Access comprehensive HR guides, templates, and best practices. From recruitment to compliance, find expert resources to transform your HR operations with RadixHR.'
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'HR guides, HR resources, HR templates, employee management, recruitment guides, payroll guides, compliance guides, performance management, HR best practices'
        },
        {
          property: 'og:title',
          content: 'HR Guides & Resources | RadixHR - Expert HR Knowledge Hub'
        },
        {
          property: 'og:description',
          content: 'Access comprehensive HR guides, templates, and best practices. From recruitment to compliance, find expert resources to transform your HR operations with RadixHR.'
        },
        {
          property: 'og:type',
          content: 'website'
        },
        {
          property: 'og:url',
          content: 'https://radixhr.com/guides'
        },
        {
          name: 'twitter:card',
          content: 'summary_large_image'
        },
        {
          name: 'twitter:title',
          content: 'HR Guides & Resources | RadixHR - Expert HR Knowledge Hub'
        },
        {
          name: 'twitter:description',
          content: 'Access comprehensive HR guides, templates, and best practices. From recruitment to compliance, find expert resources to transform your HR operations with RadixHR.'
        }
      ],
      link: [
        {
          rel: 'canonical',
          href: 'https://radixhr.com/guides'
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Page-specific styles */
.guides-page {
  @apply min-h-screen;
}

/* Ensure smooth scrolling between sections */
.guides-page * {
  scroll-behavior: smooth;
}

/* Page transitions */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s;
}

.page-enter,
.page-leave-to {
  opacity: 0;
}
</style>