<template>
  <div class="podcasts-page">
    <!-- Podcasts Hero Section with integrated navbar -->
    <PodcastsBanner />

    <!-- Podcast Categories Section -->
    <PodcastsCategories />

    <!-- Latest Episodes -->
    <PodcastsLatestEpisodes />

    <!-- Featured Shows -->
    <PodcastsFeaturedShows />

    <!-- Podcast Library -->
    <PodcastsLibrary />

    <!-- Host Spotlight -->
    <PodcastsHosts />

    <!-- Statistics & Social Proof -->
    <PodcastsStats />

    <!-- Subscription & Newsletter -->
    <PodcastsSubscription />
    
    <!-- Footer -->
    <Footer />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Footer from '~/components/Footer.vue'
import PodcastsBanner from '~/components/podcasts/PodcastsBanner.vue'
import PodcastsCategories from '~/components/podcasts/PodcastsCategories.vue'
import PodcastsLatestEpisodes from '~/components/podcasts/PodcastsLatestEpisodes.vue'
import PodcastsFeaturedShows from '~/components/podcasts/PodcastsFeaturedShows.vue'
import PodcastsLibrary from '~/components/podcasts/PodcastsLibrary.vue'
import PodcastsHosts from '~/components/podcasts/PodcastsHosts.vue'
import PodcastsStats from '~/components/podcasts/PodcastsStats.vue'
import PodcastsSubscription from '~/components/podcasts/PodcastsSubscription.vue'

export default Vue.extend({
  name: 'PodcastsPage',
  layout: 'default',
  components: {
    Footer,
    PodcastsBanner,
    PodcastsCategories,
    PodcastsLatestEpisodes,
    PodcastsFeaturedShows,
    PodcastsLibrary,
    PodcastsHosts,
    PodcastsStats,
    PodcastsSubscription
  },
  head() {
    return {
      title: 'HR Podcasts | RadixHR - Expert Insights & Industry Discussions',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Listen to expert HR podcasts covering UAE labor law, workforce management, recruitment strategies, and industry insights. Stay informed with RadixHR\'s podcast series.'
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'HR podcasts, UAE labor law, workforce management, recruitment strategies, HR insights, employee engagement, payroll compliance, HR technology'
        },
        {
          property: 'og:title',
          content: 'HR Podcasts | RadixHR - Expert Insights & Industry Discussions'
        },
        {
          property: 'og:description',
          content: 'Listen to expert HR podcasts covering UAE labor law, workforce management, and industry insights from RadixHR.'
        },
        {
          property: 'og:type',
          content: 'website'
        },
        {
          property: 'og:url',
          content: 'https://radixhr.com/podcasts'
        },
        {
          property: 'og:image',
          content: 'https://radixhr.com/og-podcasts.jpg'
        }
      ],
      link: [
        {
          rel: 'canonical',
          href: 'https://radixhr.com/podcasts'
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
.podcasts-page {
  min-height: 100vh;
}

/* Component spacing */
.podcasts-page > * + * {
  margin-top: 0;
}

/* Audio Player Styles (if needed for future) */
.audio-player {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background: white;
  border-top: 1px solid #e5e7eb;
  box-shadow: 0 -4px 6px -1px rgba(0, 0, 0, 0.1);
}

.audio-player-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.episode-thumbnail {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  object-fit: cover;
}

.episode-info {
  flex: 1;
  min-width: 0;
}

.episode-title {
  font-weight: 600;
  color: #111827;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.episode-host {
  font-size: 0.875rem;
  color: #6b7280;
}

.player-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.play-pause-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
  color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s;
}

.play-pause-btn:hover {
  transform: scale(1.05);
}

.progress-container {
  flex: 1;
  max-width: 200px;
  margin: 0 1rem;
}

.progress-bar {
  width: 100%;
  height: 4px;
  background: #e5e7eb;
  border-radius: 2px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
  transition: width 0.3s;
}

.time-display {
  font-size: 0.75rem;
  color: #6b7280;
  white-space: nowrap;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .audio-player-content {
    padding: 0.75rem;
    gap: 0.75rem;
  }
  
  .episode-thumbnail {
    width: 40px;
    height: 40px;
  }
  
  .progress-container {
    max-width: 120px;
    margin: 0 0.5rem;
  }
  
  .time-display {
    display: none;
  }
}
</style>