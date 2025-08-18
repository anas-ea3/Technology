<template>
  <div class="speakers-section py-20" style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-white/80 backdrop-blur-sm text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'users']"
              class="mr-2 text-purple-600"
            />
            <span class="font-semibold">Expert Speakers</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Learn from
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Industry Leaders
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Our webinars feature renowned HR experts, thought leaders, and industry practitioners sharing their knowledge and insights.
        </p>
      </div>

      <!-- Featured Speakers Grid -->
      <div class="speakers-grid">
        <div
          class="speaker-card"
          v-for="speaker in featuredSpeakers"
          :key="speaker.id"
          @click="viewSpeakerProfile(speaker.id)"
        >
          <div class="speaker-card-header">
            <div class="speaker-avatar">
              <img :src="speaker.avatar" :alt="speaker.name" />
              <div class="speaker-status" :class="speaker.statusClass">
                <div class="status-dot"></div>
              </div>
            </div>
            <div class="speaker-rating">
              <div class="stars">
                <font-awesome-icon
                  :icon="['fas', 'star']"
                  v-for="star in 5"
                  :key="star"
                  class="star"
                  :class="{ active: star <= speaker.rating }"
                />
              </div>
              <span class="rating-count">({{ speaker.ratingCount }} reviews)</span>
            </div>
          </div>

          <div class="speaker-card-content">
            <h4 class="speaker-card-name">{{ speaker.name }}</h4>
            <div class="speaker-title">{{ speaker.title }}</div>
            <div class="speaker-company">{{ speaker.company }}</div>
            
            <p class="speaker-bio">{{ speaker.bio }}</p>
            
            <div class="speaker-expertise">
              <h5>Expertise Areas</h5>
              <div class="expertise-tags">
                <div
                  class="expertise-tag"
                  v-for="area in speaker.expertise"
                  :key="area"
                >
                  {{ area }}
                </div>
              </div>
            </div>

            <div class="speaker-stats">
              <div class="stat-item">
                <div class="stat-number">{{ speaker.webinarsCount }}</div>
                <div class="stat-label">Webinars</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">{{ speaker.participantsCount }}</div>
                <div class="stat-label">Participants</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">{{ speaker.experience }}</div>
                <div class="stat-label">Years Exp.</div>
              </div>
            </div>

            <div class="upcoming-sessions" v-if="speaker.upcomingSessions.length > 0">
              <h5>Upcoming Sessions</h5>
              <div class="session-list">
                <div
                  class="session-item"
                  v-for="session in speaker.upcomingSessions"
                  :key="session.id"
                >
                  <div class="session-title">{{ session.title }}</div>
                  <div class="session-date">{{ session.date }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="speaker-card-actions">
            <button class="speaker-btn profile-btn" @click.stop="viewSpeakerProfile(speaker.id)">
              <font-awesome-icon :icon="['fas', 'user']" />
              View Profile
            </button>
            <button class="speaker-btn follow-btn" @click.stop="followSpeaker(speaker.id)">
              <font-awesome-icon :icon="['fas', 'bell']" />
              Follow
            </button>
          </div>

          <div class="speaker-card-overlay">
            <div class="overlay-content">
              <button class="overlay-btn" @click.stop="viewSpeakerProfile(speaker.id)">
                <font-awesome-icon :icon="['fas', 'user']" />
                View Full Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center mt-12">
        <button class="view-all-speakers-btn">
          <font-awesome-icon :icon="['fas', 'users']" class="mr-2" />
          View All Speakers
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface UpcomingSession {
  id: number
  title: string
  date: string
}

interface Speaker {
  id: number
  name: string
  title: string
  company: string
  bio: string
  avatar: string
  rating: number
  ratingCount: number
  expertise: string[]
  webinarsCount: number
  participantsCount: string
  experience: number
  upcomingSessions: UpcomingSession[]
  statusClass: string
  isFollowed: boolean
}

export default Vue.extend({
  name: 'WebinarsSpeakers',
  data() {
    return {
      featuredSpeakers: [
        {
          id: 1,
          name: 'Dr. Sarah Ahmed',
          title: 'Senior HR Strategy Consultant',
          company: 'Global HR Solutions',
          bio: 'Leading HR transformation expert with over 15 years of experience in organizational development and strategic HR management across the Middle East.',
          avatar: '/images/speakers/sarah-ahmed.jpg',
          rating: 5,
          ratingCount: 127,
          expertise: ['Performance Management', 'Organizational Development', 'HR Strategy'],
          webinarsCount: 23,
          participantsCount: '5.2K',
          experience: 15,
          upcomingSessions: [
            {
              id: 1,
              title: 'Performance Reviews in Digital Age',
              date: 'Dec 20, 2024'
            },
            {
              id: 2,
              title: 'Building High-Performance Teams',
              date: 'Jan 8, 2025'
            }
          ],
          statusClass: 'active-speaker',
          isFollowed: false
        },
        {
          id: 2,
          name: 'Mohammed Al-Rashid',
          title: 'Employment Law Specialist',
          company: 'Legal Advisory Partners',
          bio: 'Expert in UAE employment law and compliance with extensive experience in labor disputes, regulatory compliance, and employment contract drafting.',
          avatar: '/images/speakers/mohammed-al-rashid.jpg',
          rating: 5,
          ratingCount: 89,
          expertise: ['UAE Labor Law', 'Compliance', 'Legal Risk Management'],
          webinarsCount: 18,
          participantsCount: '3.8K',
          experience: 12,
          upcomingSessions: [
            {
              id: 3,
              title: 'UAE Employment Law Updates 2024',
              date: 'Dec 22, 2024'
            }
          ],
          statusClass: 'active-speaker',
          isFollowed: false
        },
        {
          id: 3,
          name: 'Lisa Thompson',
          title: 'Leadership Development Expert',
          company: 'Executive Leadership Institute',
          bio: 'International leadership coach and organizational psychologist specializing in inclusive leadership, team dynamics, and executive development programs.',
          avatar: '/images/speakers/lisa-thompson.jpg',
          rating: 5,
          ratingCount: 156,
          expertise: ['Leadership Development', 'Diversity & Inclusion', 'Executive Coaching'],
          webinarsCount: 31,
          participantsCount: '7.1K',
          experience: 18,
          upcomingSessions: [
            {
              id: 4,
              title: 'Building Inclusive Leadership Teams',
              date: 'Dec 25, 2024'
            },
            {
              id: 5,
              title: 'Executive Presence & Communication',
              date: 'Jan 12, 2025'
            }
          ],
          statusClass: 'featured-speaker',
          isFollowed: false
        }
      ] as Speaker[]
    }
  },
  methods: {
    viewSpeakerProfile(speakerId: number) {
      this.$emit('view-speaker', speakerId)
    },
    
    followSpeaker(speakerId: number) {
      const speaker = this.featuredSpeakers.find(s => s.id === speakerId)
      if (speaker) {
        speaker.isFollowed = !speaker.isFollowed
      }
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

/* Speakers Section */
.speakers-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8;
}

.speaker-card {
  @apply bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden;
  @apply transition-all duration-300 cursor-pointer relative flex flex-col;
  min-height: 600px;
}

.speaker-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.speaker-card-header {
  @apply p-6 pb-0 text-center;
}

.speaker-avatar {
  @apply relative w-24 h-24 mx-auto mb-4;
}

.speaker-avatar img {
  @apply w-full h-full rounded-full object-cover border-4 border-white shadow-lg;
}

.speaker-status {
  @apply absolute bottom-2 right-2 w-6 h-6 rounded-full border-2 border-white;
  @apply flex items-center justify-center;
}

.active-speaker {
  @apply bg-green-500;
}

.featured-speaker {
  @apply bg-purple-500;
}

.status-dot {
  @apply w-2 h-2 bg-white rounded-full;
}

.speaker-rating {
  @apply flex flex-col items-center space-y-1;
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
  @apply text-xs text-gray-500;
}

.speaker-card-content {
  @apply p-6 flex-1 flex flex-col;
}

.speaker-card-name {
  @apply text-xl font-bold text-gray-800 mb-2 text-center;
}

.speaker-title {
  @apply text-purple-600 font-semibold text-center mb-1;
}

.speaker-company {
  @apply text-gray-600 text-center mb-4;
}

.speaker-bio {
  @apply text-gray-600 text-sm leading-relaxed mb-4;
}

.speaker-expertise h5 {
  @apply text-sm font-semibold text-gray-800 mb-2;
}

.expertise-tags {
  @apply flex flex-wrap gap-2 mb-4;
}

.expertise-tag {
  @apply px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-700;
}

.speaker-stats {
  @apply flex justify-between bg-gray-50 rounded-lg p-3 mb-4;
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply text-lg font-bold text-gray-800;
}

.stat-label {
  @apply text-xs text-gray-600;
}

.upcoming-sessions h5 {
  @apply text-sm font-semibold text-gray-800 mb-2;
}

.session-list {
  @apply space-y-2;
}

.session-item {
  @apply bg-blue-50 rounded-lg p-2;
}

.session-title {
  @apply text-sm font-medium text-blue-800;
}

.session-date {
  @apply text-xs text-blue-600;
}

.speaker-card-actions {
  @apply flex space-x-3 p-6 pt-0 mt-auto;
}

.speaker-btn {
  @apply flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-300;
  @apply flex items-center justify-center space-x-2;
}

.profile-btn {
  @apply bg-gray-100 text-gray-700 hover:bg-gray-200;
}

.follow-btn {
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
  color: white !important;
  transform: scale(1);
  transition: all 0.3s ease;
}

.follow-btn:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
  transform: scale(1.05);
}

.speaker-card-overlay {
  @apply absolute inset-0 bg-black/80 opacity-0 transition-opacity duration-300;
  @apply flex items-center justify-center;
}

.speaker-card:hover .speaker-card-overlay {
  opacity: 1;
}

.overlay-content {
  @apply text-center;
}

.overlay-btn {
  @apply px-6 py-3 bg-white text-gray-800 rounded-lg font-semibold;
  @apply flex items-center space-x-2 transition-transform hover:scale-105;
}

.view-all-speakers-btn {
  @apply px-8 py-4 text-white rounded-full;
  @apply font-semibold transition-all duration-300 transform hover:scale-105;
  @apply flex items-center;
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.3);
}

.view-all-speakers-btn:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.5);
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .speakers-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
}

@media screen and (max-width: 768px) {
  .speakers-grid {
    @apply grid-cols-1;
  }
  
  .speaker-card-content {
    @apply p-4;
  }
  
  .speaker-card-actions {
    @apply p-4 pt-0;
  }
  
  .view-all-speakers-btn {
    @apply w-full justify-center;
  }
}

@media screen and (max-width: 480px) {
  .speaker-stats {
    @apply flex-col space-y-2;
  }
  
  .stat-item {
    @apply flex justify-between;
  }
}</style>