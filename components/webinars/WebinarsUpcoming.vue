<template>
  <div class="upcoming-webinars-section py-20" style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-white/80 backdrop-blur-sm text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <div class="w-2 h-2 bg-red-500 rounded-full mr-2 pulse-animation"></div>
            <span class="font-semibold">Live Sessions</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Upcoming
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Live Sessions
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Join our expert-led live webinars and interactive training sessions. Register now to secure your spot.
        </p>
      </div>

      <!-- Upcoming Webinars Grid -->
      <div class="upcoming-webinars-grid">
        <div
          class="webinar-card"
          v-for="webinar in upcomingWebinars"
          :key="webinar.id"
          @click="viewWebinarDetails(webinar)"
        >
          <div class="webinar-card-header">
            <div class="webinar-badge" :class="webinar.badgeClass">
              {{ webinar.badge }}
            </div>
            <div class="webinar-category">
              <font-awesome-icon :icon="['fas', 'tag']" />
              <span>{{ webinar.category }}</span>
            </div>
          </div>

          <div class="webinar-card-content">
            <h4 class="webinar-card-title">{{ webinar.title }}</h4>
            <div class="webinar-speaker">
              <div class="speaker-avatar">
                <img :src="webinar.speakerAvatar" :alt="webinar.speaker" />
              </div>
              <div class="speaker-info">
                <div class="speaker-name">{{ webinar.speaker }}</div>
                <div class="speaker-title">{{ webinar.speakerTitle }}</div>
              </div>
            </div>
            
            <p class="webinar-card-description">{{ webinar.description }}</p>
            
            <div class="webinar-meta">
              <div class="webinar-datetime">
                <div class="datetime-item">
                  <font-awesome-icon :icon="['fas', 'calendar']" />
                  <span>{{ webinar.date }}</span>
                </div>
                <div class="datetime-item">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                  <span>{{ webinar.time }} ({{ webinar.duration }})</span>
                </div>
              </div>
              <div class="webinar-attendees">
                <font-awesome-icon :icon="['fas', 'users']" />
                <span>{{ webinar.registeredCount }} registered</span>
              </div>
            </div>

            <div class="webinar-features">
              <div class="feature-tag" v-for="feature in webinar.features" :key="feature">
                {{ feature }}
              </div>
            </div>
          </div>

          <div class="webinar-card-actions">
            <button class="webinar-btn preview-btn" @click.stop="viewWebinarDetails(webinar)">
              <font-awesome-icon :icon="['fas', 'info-circle']" />
              Details
            </button>
            <button class="webinar-btn register-btn" @click.stop="registerWebinar(webinar)">
              <font-awesome-icon :icon="['fas', 'user-plus']" />
              Register Now
            </button>
          </div>

          <div class="webinar-card-overlay">
            <div class="overlay-content">
              <button class="overlay-btn" @click.stop="registerWebinar(webinar)">
                <font-awesome-icon :icon="['fas', 'user-plus']" />
                Quick Register
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center mt-12">
        <button class="view-all-btn">
          <font-awesome-icon :icon="['fas', 'calendar-alt']" class="mr-2" />
          View Full Schedule
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface Webinar {
  id: number
  title: string
  speaker: string
  speakerTitle: string
  speakerAvatar: string
  date: string
  time: string
  duration: string
  description: string
  category: string
  registeredCount: number
  badge: string
  badgeClass: string
  features: string[]
  isLive: boolean
}

export default Vue.extend({
  name: 'WebinarsUpcoming',
  data() {
    return {
      upcomingWebinars: [
        {
          id: 1,
          title: 'Mastering Performance Reviews in the Digital Age',
          speaker: 'Dr. Sarah Ahmed',
          speakerTitle: 'HR Strategy Consultant',
          speakerAvatar: '/images/speakers/sarah-ahmed.jpg',
          date: 'Dec 20, 2024',
          time: '2:00 PM - 3:30 PM',
          duration: '90 min',
          description: 'Learn modern approaches to performance management, including digital tools, continuous feedback systems, and data-driven evaluation methods.',
          category: 'Performance Management',
          registeredCount: 89,
          badge: 'Popular',
          badgeClass: 'popular-badge',
          features: ['Certificate Included', 'Q&A Session', 'Recording Access'],
          isLive: false
        },
        {
          id: 2,
          title: 'UAE Employment Law Updates 2024',
          speaker: 'Mohammed Al-Rashid',
          speakerTitle: 'Employment Lawyer',
          speakerAvatar: '/images/speakers/mohammed-al-rashid.jpg',
          date: 'Dec 22, 2024',
          time: '10:00 AM - 11:00 AM',
          duration: '60 min',
          description: 'Stay compliant with the latest changes in UAE employment regulations, including new labor law amendments and compliance requirements.',
          category: 'Legal & Compliance',
          registeredCount: 156,
          badge: 'Hot Topic',
          badgeClass: 'hot-badge',
          features: ['Legal Updates', 'Compliance Checklist', 'Expert Q&A'],
          isLive: false
        },
        {
          id: 3,
          title: 'Building Inclusive Leadership Teams',
          speaker: 'Lisa Thompson',
          speakerTitle: 'Leadership Development Expert',
          speakerAvatar: '/images/speakers/lisa-thompson.jpg',
          date: 'Dec 25, 2024',
          time: '3:00 PM - 5:00 PM',
          duration: '120 min',
          description: 'Develop inclusive leadership strategies that foster diversity, equity, and belonging in your organization while driving business results.',
          category: 'Leadership Development',
          registeredCount: 73,
          badge: 'Workshop',
          badgeClass: 'workshop-badge',
          features: ['Interactive Workshop', 'Group Activities', 'Action Plan'],
          isLive: false
        },
        {
          id: 4,
          title: 'AI-Powered Recruitment: Future of Hiring',
          speaker: 'James Park',
          speakerTitle: 'HR Technology Specialist',
          speakerAvatar: '/images/speakers/james-park.jpg',
          date: 'Dec 28, 2024',
          time: '11:00 AM - 12:15 PM',
          duration: '75 min',
          description: 'Explore how artificial intelligence is transforming recruitment processes, from candidate screening to interview automation and bias reduction.',
          category: 'HR Technology',
          registeredCount: 112,
          badge: 'Trending',
          badgeClass: 'trending-badge',
          features: ['Tech Demo', 'Tool Recommendations', 'Implementation Guide'],
          isLive: false
        }
      ] as Webinar[]
    }
  },
  methods: {
    viewWebinarDetails(webinar: Webinar) {
      this.$emit('view-details', webinar)
    },
    
    registerWebinar(webinar: Webinar) {
      this.$emit('register-webinar', webinar)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Pulse Animation */
.pulse-animation {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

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

/* Upcoming Webinars Section */
.upcoming-webinars-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-8;
}

.webinar-card {
  @apply bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden;
  @apply transition-all duration-300 cursor-pointer relative;
}

.webinar-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.webinar-card-header {
  @apply p-6 pb-0 flex items-center justify-between;
}

.webinar-badge {
  @apply px-3 py-1 rounded-full text-xs font-semibold;
}

.popular-badge {
  @apply bg-green-100 text-green-700;
}

.hot-badge {
  @apply bg-red-100 text-red-700;
}

.workshop-badge {
  @apply bg-blue-100 text-blue-700;
}

.trending-badge {
  @apply bg-purple-100 text-purple-700;
}

.webinar-category {
  @apply flex items-center space-x-2 text-sm text-gray-500;
}

.webinar-card-content {
  @apply p-6;
}

.webinar-card-title {
  @apply text-xl font-bold text-gray-800 mb-4 leading-tight;
}

.webinar-speaker {
  @apply flex items-center space-x-3 mb-4;
}

.speaker-avatar {
  @apply w-12 h-12 rounded-full overflow-hidden bg-gray-200;
}

.speaker-avatar img {
  @apply w-full h-full object-cover;
}

.speaker-name {
  @apply font-semibold text-gray-800;
}

.speaker-title {
  @apply text-sm text-gray-600;
}

.webinar-card-description {
  @apply text-gray-600 leading-relaxed mb-4;
}

.webinar-meta {
  @apply space-y-3 mb-4;
}

.webinar-datetime {
  @apply space-y-2;
}

.datetime-item {
  @apply flex items-center space-x-2 text-sm text-gray-600;
}

.webinar-attendees {
  @apply flex items-center space-x-2 text-sm text-gray-500;
}

.webinar-features {
  @apply flex flex-wrap gap-2 mb-4;
}

.feature-tag {
  @apply px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700;
}

.webinar-card-actions {
  @apply flex space-x-3 p-6 pt-0;
}

.webinar-btn {
  @apply flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-300;
  @apply flex items-center justify-center space-x-2;
}

.preview-btn {
  @apply bg-gray-100 text-gray-700 hover:bg-gray-200;
}

.register-btn {
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
  color: white !important;
  transform: scale(1);
  transition: all 0.3s ease;
}

.register-btn:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
  transform: scale(1.05);
}

.webinar-card-overlay {
  @apply absolute inset-0 bg-black/80 opacity-0 transition-opacity duration-300;
  @apply flex items-center justify-center;
}

.webinar-card:hover .webinar-card-overlay {
  opacity: 1;
}

.overlay-content {
  @apply text-center;
}

.overlay-btn {
  @apply px-6 py-3 bg-white text-gray-800 rounded-lg font-semibold;
  @apply flex items-center space-x-2 transition-transform hover:scale-105;
}

.view-all-btn {
  @apply px-8 py-4 text-white rounded-full;
  @apply font-semibold transition-all duration-300 transform hover:scale-105;
  @apply flex items-center;
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.3);
}

.view-all-btn:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.5);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .upcoming-webinars-grid {
    @apply grid-cols-1;
  }
  
  .webinar-card-header {
    @apply flex-col items-start space-y-2;
  }
  
  .webinar-card-content {
    @apply p-4;
  }
  
  .webinar-card-actions {
    @apply p-4 pt-0 flex-col space-x-0 space-y-3;
  }
}

@media screen and (max-width: 480px) {
  .webinar-speaker {
    @apply flex-col items-start space-x-0 space-y-2;
  }
  
  .view-all-btn {
    @apply w-full justify-center;
  }
}
</style>