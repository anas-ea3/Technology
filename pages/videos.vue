<template>
  <div class="videos-page">
    <VideoHeroSection />
    <VideoCategories />
    <VideoFeatured />
    <VideoGrid />
    <VideoStats />
    <VideoSubscription />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import VideoHeroSection from '~/components/videos/VideoHeroSection.vue'
import VideoCategories from '~/components/videos/VideoCategories.vue'
import VideoFeatured from '~/components/videos/VideoFeatured.vue'
import VideoGrid from '~/components/videos/VideoGrid.vue'
import VideoStats from '~/components/videos/VideoStats.vue'
import VideoSubscription from '~/components/videos/VideoSubscription.vue'

export default Vue.extend({
  name: 'VideosPage',
  layout: 'IndexLayout',
  components: {
    VideoHeroSection,
    VideoCategories,
    VideoFeatured,
    VideoGrid,
    VideoStats,
    VideoSubscription,
  },
})
</script>

<style lang="postcss" scoped>
.videos-page {
  @apply min-h-screen;
}
</style>
