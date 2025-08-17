<template>
  <div class="statutory-wiki">
    <WikiHeroSection />
    <StatutoryCategories />
    <SearchWikiSection />
    <FeaturedArticles />
    <WikiStats />
    <ContributeSection />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import WikiHeroSection from '~/components/statutory-wiki/WikiHeroSection.vue'
import StatutoryCategories from '~/components/statutory-wiki/StatutoryCategories.vue'
import SearchWikiSection from '~/components/statutory-wiki/SearchWikiSection.vue'
import FeaturedArticles from '~/components/statutory-wiki/FeaturedArticles.vue'
import WikiStats from '~/components/statutory-wiki/WikiStats.vue'
import ContributeSection from '~/components/statutory-wiki/ContributeSection.vue'

export default Vue.extend({
  name: 'StatutoryWikiPage',
  layout: 'IndexLayout',
  components: {
    WikiHeroSection,
    StatutoryCategories,
    SearchWikiSection,
    FeaturedArticles,
    WikiStats,
    ContributeSection,
  },
  head() {
    return {
      title: 'Statutory Knowledge Base - Legal & Compliance Wiki | RadixHR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Comprehensive statutory knowledge base covering UAE labor laws, compliance regulations, tax requirements, and HR policies. Expert-curated legal content for HR professionals.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'statutory compliance, UAE labor law, legal knowledge base, HR policies, tax regulations, employment acts, compliance wiki',
        },
        {
          property: 'og:title',
          content:
            'Statutory Knowledge Base - Legal & Compliance Wiki | RadixHR',
        },
        {
          property: 'og:description',
          content:
            'Comprehensive statutory knowledge base covering UAE labor laws, compliance regulations, tax requirements, and HR policies.',
        },
        { property: 'og:type', content: 'website' },
        { property: 'twitter:card', content: 'summary_large_image' },
        {
          property: 'twitter:title',
          content:
            'Statutory Knowledge Base - Legal & Compliance Wiki | RadixHR',
        },
        {
          property: 'twitter:description',
          content:
            'Comprehensive statutory knowledge base covering UAE labor laws, compliance regulations, tax requirements, and HR policies.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.statutory-wiki {
  @apply min-h-screen;
}
</style>
