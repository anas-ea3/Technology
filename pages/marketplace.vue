<template>
  <div class="marketplace-page">
    <!-- Hero Section -->
    <MarketplaceHero />

    <!-- Search & Filters -->
    <MarketplaceSearch />

    <!-- Categories Grid -->
    <MarketplaceCategories />

    <!-- Featured Solutions -->
    <MarketplaceFeatured />

    <!-- Partners & Integrations -->
    <MarketplacePartners />

    <!-- Customer Reviews -->
    <!-- <MarketplaceTestimonials /> -->

    <!-- Call to Action -->
    <MarketplaceCTA />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface MarketplaceStats {
  totalIntegrations: number
  activeUsers: number
  companiesServed: number
  categoriesAvailable: number
  newThisMonth: number
  avgRating: number
}

interface MarketplaceData {
  marketplaceStats: MarketplaceStats
  trendingNow: string[]
  contentRefreshInterval: NodeJS.Timeout | null
  lastUpdated: Date
}

// Auto-generate dynamic meta tags based on current trends
const generateDynamicMeta = () => {
  const currentDate = new Date()
  const currentYear = currentDate.getFullYear()
  const currentMonth = currentDate.toLocaleDateString('en-US', {
    month: 'long',
  })

  // Trending HR topics (simulated API data)
  const trendingTopics = [
    'AI-Powered Recruitment',
    'Remote Work Management',
    'Employee Wellbeing Solutions',
    'Performance Analytics',
    'Digital Transformation',
  ]

  const randomTopic =
    trendingTopics[Math.floor(Math.random() * trendingTopics.length)]

  return {
    title: `HR Marketplace ${currentYear} | ${randomTopic} & More | RadixHR`,
    description: `Discover the latest HR technology solutions in our comprehensive marketplace. Featuring ${randomTopic.toLowerCase()} and 500+ integrations for modern workplaces in ${currentMonth} ${currentYear}.`,
    keywords: `HR marketplace, ${randomTopic.toLowerCase()}, HR technology, workplace solutions, ${currentYear} HR trends, RadixHR integrations`,
  }
}

export default Vue.extend({
  name: 'MarketplacePage',
  layout: 'IndexLayout',
  head() {
    const dynamicMeta = generateDynamicMeta()

    return {
      title: dynamicMeta.title,
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: dynamicMeta.description,
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: dynamicMeta.keywords,
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: dynamicMeta.title,
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: dynamicMeta.description,
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/marketplace',
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: 'https://radixhr.com/marketplace-og-image.jpg',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: dynamicMeta.title,
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: dynamicMeta.description,
        },
        {
          hid: 'twitter:image',
          name: 'twitter:image',
          content: 'https://radixhr.com/marketplace-twitter-image.jpg',
        },
      ],
      // Add real-time refresh for dynamic content
      script: [
        {
          hid: 'json-ld-website',
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: dynamicMeta.title,
            description: dynamicMeta.description,
            url: 'https://radixhr.com/marketplace',
            mainEntity: {
              '@type': 'SoftwareApplication',
              name: 'RadixHR Marketplace',
              description:
                'Comprehensive HR technology marketplace with 500+ integrations',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                description: 'Free access to HR marketplace',
              },
            },
          }),
        },
        {
          hid: 'json-ld-breadcrumb',
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'house',
                item: 'https://radixhr.com',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Marketplace',
                item: 'https://radixhr.com/marketplace',
              },
            ],
          }),
        },
      ],
    }
  },
  data() {
    return {
      // Real-time marketplace stats (simulated API data)
      marketplaceStats: {
        totalIntegrations: 523,
        activeUsers: 12847,
        companiesServed: 1250,
        categoriesAvailable: 28,
        newThisMonth: 15,
        avgRating: 4.8,
      },
      // Live trending data
      trendingNow: [
        'AI Recruitment Tools',
        'Performance Management',
        'Employee Engagement',
        'Payroll Automation',
        'Learning & Development',
      ],
      // Dynamic content refresh interval
      contentRefreshInterval: null,
      lastUpdated: new Date(),
    }
  },
  mounted() {
    // @ts-ignore
    this.initializeRealTimeData()
    // @ts-ignore  
    this.startContentRefresh()
  },
  beforeDestroy() {
    // @ts-ignore
    if (this.contentRefreshInterval) {
      // @ts-ignore
      clearInterval(this.contentRefreshInterval)
    }
  },
  methods: {
    initializeRealTimeData() {
      // Simulate real-time data fetching
      // @ts-ignore
      this.fetchMarketplaceStats()
      // @ts-ignore
      this.fetchTrendingCategories()
    },

    startContentRefresh() {
      // Refresh dynamic content every 5 minutes
      // @ts-ignore
      this.contentRefreshInterval = setInterval(() => {
        // @ts-ignore
        this.fetchMarketplaceStats()
        // @ts-ignore
        this.fetchTrendingCategories()
        // @ts-ignore
        this.lastUpdated = new Date()
      }, 300000) // 5 minutes
    },

    async fetchMarketplaceStats() {
      // Simulate API call to get real-time marketplace statistics
      try {
        // In a real implementation, this would be an actual API call
        const simulatedGrowth = Math.floor(Math.random() * 10) + 1
        // @ts-ignore
        this.marketplaceStats.totalIntegrations += simulatedGrowth
        // @ts-ignore
        this.marketplaceStats.activeUsers += Math.floor(Math.random() * 50) + 10
        // @ts-ignore
        this.marketplaceStats.companiesServed +=
          Math.floor(Math.random() * 5) + 1
      } catch (error) {
        console.warn('Failed to fetch marketplace stats:', error)
      }
    },

    async fetchTrendingCategories() {
      // Simulate API call to get trending HR categories
      try {
        const allCategories = [
          'AI Recruitment Tools',
          'Performance Management',
          'Employee Engagement',
          'Payroll Automation',
          'Learning & Development',
          'Time & Attendance',
          'Benefits Administration',
          'Compliance Management',
          'Analytics & Reporting',
          'Employee Onboarding',
        ]

        // Randomly shuffle and select top 5 trending
        const shuffled = allCategories.sort(() => 0.5 - Math.random())
        // @ts-ignore
        this.trendingNow = shuffled.slice(0, 5)
      } catch (error) {
        console.warn('Failed to fetch trending categories:', error)
      }
    },
  },
  // Provide data to child components via provide/inject pattern
  provide() {
    return {
      // @ts-ignore
      marketplaceStats: this.marketplaceStats,
      // @ts-ignore
      trendingNow: this.trendingNow,
      // @ts-ignore
      lastUpdated: this.lastUpdated,
    }
  },
})
</script>

<style lang="postcss" scoped>
.marketplace-page {
  @apply flex flex-col;
  min-height: 100vh;
}

/* Global marketplace styling variables */
.marketplace-page {
  --marketplace-primary: #6366f1;
  --marketplace-secondary: #8b5cf6;
  --marketplace-accent: #06b6d4;
  --marketplace-success: #10b981;
  --marketplace-warning: #f59e0b;
  --marketplace-error: #ef4444;

  /* Glassmorphism variables */
  --glass-bg: rgba(255, 255, 255, 0.1);
  --glass-border: rgba(255, 255, 255, 0.2);
  --glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

  /* Animation variables */
  --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-bounce: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);

  /* Spacing consistency */
  --section-padding: 5rem 0;
  --container-padding: 0 1rem;
  --card-padding: 2rem;
  --element-gap: 1.5rem;
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .marketplace-page {
    --glass-bg: rgba(0, 0, 0, 0.1);
    --glass-border: rgba(255, 255, 255, 0.1);
    --glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  }
}

/* Smooth scroll behavior for marketplace navigation */
.marketplace-page {
  scroll-behavior: smooth;
}

/* Loading states for dynamic content */
.marketplace-page.loading {
  pointer-events: none;
}

.marketplace-page.loading * {
  transition: opacity 0.3s ease;
  opacity: 0.7;
}

/* Performance optimizations */
.marketplace-page {
  /* Enable hardware acceleration for smooth animations */
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}

/* Accessibility improvements */
@media (prefers-reduced-motion: reduce) {
  .marketplace-page {
    --transition-smooth: none;
    --transition-bounce: none;
  }

  .marketplace-page * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Print styles */
@media print {
  .marketplace-page {
    background: white !important;
    color: black !important;
  }
}
</style>
