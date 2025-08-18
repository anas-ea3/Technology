<template>
  <div class="ondemand-webinars-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100 to-blue-100 text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'play']"
              class="mr-2 text-purple-600"
            />
            <span class="font-semibold">On-Demand Library</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Watch
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Anytime
          </span>
          Anywhere
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Access our extensive library of recorded webinars and training sessions. Learn at your own pace with high-quality content.
        </p>
      </div>

      <!-- Filter Tabs -->
      <div class="filter-tabs mb-12">
        <div class="filter-tabs-container">
          <button
            class="filter-tab"
            :class="{ active: activeFilter === 'recent' }"
            @click="setActiveFilter('recent')"
          >
            Recent
          </button>
          <button
            class="filter-tab"
            :class="{ active: activeFilter === 'popular' }"
            @click="setActiveFilter('popular')"
          >
            Most Viewed
          </button>
          <button
            class="filter-tab"
            :class="{ active: activeFilter === 'category' }"
            @click="setActiveFilter('category')"
          >
            By Category
          </button>
          <button
            class="filter-tab"
            :class="{ active: activeFilter === 'duration' }"
            @click="setActiveFilter('duration')"
          >
            Quick Sessions
          </button>
        </div>
      </div>

      <!-- On-Demand Webinars Grid -->
      <div class="ondemand-webinars-grid">
        <div
          class="ondemand-card"
          v-for="webinar in filteredWebinars"
          :key="webinar.id"
          @click="watchWebinar(webinar)"
        >
          <div class="ondemand-card-thumbnail">
            <img :src="webinar.thumbnail" :alt="webinar.title" />
            <div class="play-overlay">
              <div class="play-button">
                <font-awesome-icon :icon="['fas', 'play']" />
              </div>
            </div>
            <div class="duration-badge">{{ webinar.duration }}</div>
            <div class="quality-badge">HD</div>
          </div>

          <div class="ondemand-card-content">
            <div class="ondemand-card-header">
              <h4 class="ondemand-card-title">{{ webinar.title }}</h4>
              <div class="webinar-rating">
                <div class="stars">
                  <font-awesome-icon
                    :icon="['fas', 'star']"
                    v-for="star in 5"
                    :key="star"
                    class="star"
                    :class="{ active: star <= webinar.rating }"
                  />
                </div>
                <span class="rating-count">({{ webinar.ratingCount }})</span>
              </div>
            </div>

            <div class="speaker-info">
              <div class="speaker-avatar">
                <img :src="webinar.speakerAvatar" :alt="webinar.speaker" />
              </div>
              <div class="speaker-details">
                <div class="speaker-name">{{ webinar.speaker }}</div>
                <div class="recording-date">{{ webinar.recordingDate }}</div>
              </div>
            </div>
            
            <div class="webinar-meta">
              <div class="webinar-category">
                <font-awesome-icon :icon="['fas', 'tag']" />
                <span>{{ webinar.category }}</span>
              </div>
              <div class="view-count">
                <font-awesome-icon :icon="['fas', 'eye']" />
                <span>{{ webinar.viewCount }} views</span>
              </div>
            </div>

            <div class="webinar-topics">
              <div class="topic-tag" v-for="topic in webinar.topics" :key="topic">
                {{ topic }}
              </div>
            </div>
          </div>

          <div class="ondemand-card-actions">
            <button class="ondemand-btn bookmark-btn" @click.stop="bookmarkWebinar(webinar)">
              <font-awesome-icon :icon="['far', 'bookmark']" />
              Save
            </button>
            <button class="ondemand-btn watch-btn" @click.stop="watchWebinar(webinar)">
              <font-awesome-icon :icon="['fas', 'play']" />
              Watch Now
            </button>
          </div>

          <div class="ondemand-card-overlay">
            <div class="overlay-content">
              <button class="overlay-btn" @click.stop="watchWebinar(webinar)">
                <font-awesome-icon :icon="['fas', 'play']" />
                Start Watching
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Load More -->
      <div class="text-center mt-12">
        <button class="load-more-btn" @click="loadMoreWebinars">
          <font-awesome-icon :icon="['fas', 'plus']" class="mr-2" />
          Load More Webinars
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface OnDemandWebinar {
  id: number
  title: string
  speaker: string
  speakerAvatar: string
  thumbnail: string
  duration: string
  recordingDate: string
  category: string
  viewCount: string
  rating: number
  ratingCount: number
  topics: string[]
  description: string
  isBookmarked: boolean
}

export default Vue.extend({
  name: 'WebinarsOnDemand',
  data() {
    return {
      activeFilter: 'recent',
      
      onDemandWebinars: [
        {
          id: 1,
          title: 'Complete Guide to Employee Onboarding',
          speaker: 'Dr. Sarah Ahmed',
          speakerAvatar: '/images/speakers/sarah-ahmed.jpg',
          thumbnail: '/images/webinars/onboarding-guide.jpg',
          duration: '45 min',
          recordingDate: 'Nov 15, 2024',
          category: 'HR Fundamentals',
          viewCount: '2.1K',
          rating: 5,
          ratingCount: 89,
          topics: ['Onboarding', 'Employee Experience', 'Best Practices'],
          description: 'Learn how to create an effective onboarding process that improves employee retention and engagement.',
          isBookmarked: false
        },
        {
          id: 2,
          title: 'Advanced Performance Management Strategies',
          speaker: 'Michael Chen',
          speakerAvatar: '/images/speakers/michael-chen.jpg',
          thumbnail: '/images/webinars/performance-management.jpg',
          duration: '60 min',
          recordingDate: 'Nov 8, 2024',
          category: 'Performance Management',
          viewCount: '1.8K',
          rating: 5,
          ratingCount: 67,
          topics: ['Performance Reviews', 'Goal Setting', 'Feedback'],
          description: 'Master modern performance management techniques and create a culture of continuous improvement.',
          isBookmarked: false
        },
        {
          id: 3,
          title: 'Digital Transformation in HR',
          speaker: 'James Park',
          speakerAvatar: '/images/speakers/james-park.jpg',
          thumbnail: '/images/webinars/digital-transformation.jpg',
          duration: '75 min',
          recordingDate: 'Oct 28, 2024',
          category: 'HR Technology',
          viewCount: '1.5K',
          rating: 4,
          ratingCount: 45,
          topics: ['Digital HR', 'Automation', 'Technology Trends'],
          description: 'Explore how technology is reshaping HR practices and learn to implement digital solutions effectively.',
          isBookmarked: false
        },
        {
          id: 4,
          title: 'Building Diverse and Inclusive Teams',
          speaker: 'Lisa Thompson',
          speakerAvatar: '/images/speakers/lisa-thompson.jpg',
          thumbnail: '/images/webinars/diversity-inclusion.jpg',
          duration: '90 min',
          recordingDate: 'Oct 20, 2024',
          category: 'Leadership Development',
          viewCount: '1.9K',
          rating: 5,
          ratingCount: 78,
          topics: ['Diversity', 'Inclusion', 'Team Building'],
          description: 'Create inclusive workplace cultures that leverage diversity for better business outcomes.',
          isBookmarked: false
        },
        {
          id: 5,
          title: 'UAE Employment Law Essentials',
          speaker: 'Mohammed Al-Rashid',
          speakerAvatar: '/images/speakers/mohammed-al-rashid.jpg',
          thumbnail: '/images/webinars/uae-employment-law.jpg',
          duration: '50 min',
          recordingDate: 'Oct 12, 2024',
          category: 'Legal & Compliance',
          viewCount: '2.3K',
          rating: 5,
          ratingCount: 112,
          topics: ['UAE Labor Law', 'Compliance', 'Legal Requirements'],
          description: 'Stay compliant with UAE employment regulations and understand your legal obligations.',
          isBookmarked: false
        },
        {
          id: 6,
          title: 'Remote Work Management Best Practices',
          speaker: 'Emma Wilson',
          speakerAvatar: '/images/speakers/emma-wilson.jpg',
          thumbnail: '/images/webinars/remote-work.jpg',
          duration: '55 min',
          recordingDate: 'Oct 5, 2024',
          category: 'Leadership Development',
          viewCount: '1.7K',
          rating: 4,
          ratingCount: 56,
          topics: ['Remote Work', 'Virtual Teams', 'Productivity'],
          description: 'Learn effective strategies for managing remote teams and maintaining productivity.',
          isBookmarked: false
        }
      ] as OnDemandWebinar[]
    }
  },
  computed: {
    filteredWebinars(): OnDemandWebinar[] {
      switch (this.activeFilter) {
        case 'popular':
          return [...this.onDemandWebinars].sort((a, b) => parseInt(b.viewCount) - parseInt(a.viewCount))
        case 'category':
          return [...this.onDemandWebinars].sort((a, b) => a.category.localeCompare(b.category))
        case 'duration':
          return this.onDemandWebinars.filter(w => parseInt(w.duration) <= 60)
        default:
          return this.onDemandWebinars
      }
    }
  },
  methods: {
    setActiveFilter(filter: string) {
      this.activeFilter = filter
      this.$emit('filter-webinars', filter)
    },
    
    watchWebinar(webinar: OnDemandWebinar) {
      this.$emit('watch-webinar', webinar)
    },
    
    bookmarkWebinar(webinar: OnDemandWebinar) {
      webinar.isBookmarked = !webinar.isBookmarked
    },
    
    loadMoreWebinars() {
      console.log('Loading more webinars...')
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Text Gradient */
.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #9333ea;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #9333ea !important;
    background: none !important;
  }
}

/* Badge */
.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
}

/* Filter Tabs */
.filter-tabs {
  @apply flex justify-center;
}

.filter-tabs-container {
  @apply flex space-x-2 bg-gray-100 rounded-xl p-2;
}

.filter-tab {
  @apply px-6 py-3 rounded-lg font-medium transition-all duration-300;
  @apply text-gray-600 hover:text-gray-800;
}

.filter-tab.active {
  @apply bg-white text-purple-600 shadow-md;
}

/* On-Demand Webinars Section */
.ondemand-webinars-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8;
}

.ondemand-card {
  @apply bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden;
  @apply transition-all duration-300 cursor-pointer relative flex flex-col;
}

.ondemand-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.ondemand-card-thumbnail {
  @apply relative h-48 overflow-hidden;
}

.ondemand-card-thumbnail img {
  @apply w-full h-full object-cover;
}

.play-overlay {
  @apply absolute inset-0 bg-black/20 flex items-center justify-center;
  @apply opacity-100 transition-opacity duration-300;
}

.ondemand-card:hover .play-overlay {
  @apply bg-black/40;
}

.play-button {
  @apply w-16 h-16 bg-white/90 rounded-full flex items-center justify-center;
  @apply text-purple-600 text-2xl;
}

.duration-badge {
  @apply absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-sm;
}

.quality-badge {
  @apply absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold;
}

.ondemand-card-content {
  @apply p-6 flex-1 flex flex-col;
}

.ondemand-card-header {
  @apply mb-4;
}

.ondemand-card-title {
  @apply text-lg font-bold text-gray-800 mb-2 leading-tight;
}

.webinar-rating {
  @apply flex items-center space-x-2;
}

.stars {
  @apply flex space-x-1;
}

.star {
  @apply text-gray-300 text-sm;
}

.star.active {
  @apply text-yellow-400;
}

.rating-count {
  @apply text-sm text-gray-500;
}

.speaker-info {
  @apply flex items-center space-x-3 mb-4;
}

.speaker-avatar {
  @apply w-10 h-10 rounded-full overflow-hidden bg-gray-200;
}

.speaker-avatar img {
  @apply w-full h-full object-cover;
}

.speaker-name {
  @apply font-semibold text-gray-800 text-sm;
}

.recording-date {
  @apply text-xs text-gray-600;
}

.webinar-meta {
  @apply flex items-center justify-between mb-4 text-sm text-gray-500;
}

.webinar-category,
.view-count {
  @apply flex items-center space-x-1;
}

.webinar-topics {
  @apply flex flex-wrap gap-2 mt-auto;
}

.topic-tag {
  @apply px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700;
}

.ondemand-card-actions {
  @apply flex space-x-3 p-6 pt-0 mt-auto;
}

.ondemand-btn {
  @apply flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-300;
  @apply flex items-center justify-center space-x-2;
}

.bookmark-btn {
  @apply bg-gray-100 text-gray-700 hover:bg-gray-200;
}

.watch-btn {
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
  color: white !important;
  transform: scale(1);
  transition: all 0.3s ease;
}

.watch-btn:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
  transform: scale(1.05);
}

.ondemand-card-overlay {
  @apply absolute inset-0 bg-black/80 opacity-0 transition-opacity duration-300;
  @apply flex items-center justify-center;
}

.ondemand-card:hover .ondemand-card-overlay {
  opacity: 1;
}

.overlay-content {
  @apply text-center;
}

.overlay-btn {
  @apply px-6 py-3 bg-white text-gray-800 rounded-lg font-semibold;
  @apply flex items-center space-x-2 transition-transform hover:scale-105;
}

.load-more-btn {
  @apply px-8 py-4 text-white rounded-full;
  @apply font-semibold transition-all duration-300 transform hover:scale-105;
  @apply flex items-center;
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.3);
}

.load-more-btn:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.5);
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .ondemand-webinars-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
}

@media screen and (max-width: 768px) {
  .ondemand-webinars-grid {
    @apply grid-cols-1;
  }
  
  .filter-tabs-container {
    @apply flex-wrap justify-center space-x-1 space-y-2;
  }
  
  .filter-tab {
    @apply px-4 py-2 text-sm;
  }
  
  .ondemand-card-content {
    @apply p-4;
  }
  
  .ondemand-card-actions {
    @apply p-4 pt-0;
  }
  
  .load-more-btn {
    @apply w-full justify-center;
  }
}

@media screen and (max-width: 480px) {
  .speaker-info {
    @apply flex-col items-start space-x-0 space-y-2;
  }
  
  .webinar-meta {
    @apply flex-col items-start space-y-2;
  }
}
</style>