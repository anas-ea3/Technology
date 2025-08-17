<template>
  <section class="py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Main Subscription Section -->
      <div class="text-center mb-16">
        <div class="bg-white rounded-3xl shadow-2xl p-12 max-w-4xl mx-auto" style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;">
          <!-- Header -->
          <div class="mb-8">
            <div class="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center" style="background: linear-gradient(135deg, #9333ea, #ec4899) !important;">
              <font-awesome-icon :icon="['fas', 'bell']" class="text-white text-2xl" />
            </div>
            <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Never Miss an Episode
            </h2>
            <p class="text-xl text-gray-600 max-w-2xl mx-auto">
              Subscribe to get notified about new episodes, exclusive content, and special guest announcements.
            </p>
          </div>

          <!-- Subscription Options -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <!-- Email Subscription -->
            <div class="subscription-option bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div class="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center bg-blue-100">
                <font-awesome-icon :icon="['fas', 'envelope']" class="text-blue-600" />
              </div>
              <h3 class="text-lg font-bold text-gray-900 mb-2">Email Updates</h3>
              <p class="text-gray-600 text-sm mb-4">Get weekly episode summaries and exclusive HR insights delivered to your inbox.</p>
              <div class="space-y-3">
                <input
                  v-model="emailSubscription.email"
                  type="email"
                  placeholder="Enter your email"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                />
                <button
                  @click="subscribeEmail"
                  :disabled="emailLoading"
                  class="w-full px-4 py-2 text-white rounded-lg font-semibold text-sm transition-all duration-300"
                  style="background: linear-gradient(90deg, #3b82f6, #1d4ed8) !important;"
                >
                  <font-awesome-icon v-if="emailLoading" :icon="['fas', 'spinner']" class="animate-spin mr-2" />
                  {{ emailLoading ? 'Subscribing...' : 'Subscribe' }}
                </button>
              </div>
            </div>

            <!-- SMS Subscription -->
            <div class="subscription-option bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div class="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center bg-green-100">
                <font-awesome-icon :icon="['fas', 'sms']" class="text-green-600" />
              </div>
              <h3 class="text-lg font-bold text-gray-900 mb-2">SMS Alerts</h3>
              <p class="text-gray-600 text-sm mb-4">Instant notifications when new episodes are released, perfect for busy professionals.</p>
              <div class="space-y-3">
                <input
                  v-model="smsSubscription.phone"
                  type="tel"
                  placeholder="+971 XX XXX XXXX"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                />
                <button
                  @click="subscribeSMS"
                  :disabled="smsLoading"
                  class="w-full px-4 py-2 text-white rounded-lg font-semibold text-sm transition-all duration-300"
                  style="background: linear-gradient(90deg, #10b981, #059669) !important;"
                >
                  <font-awesome-icon v-if="smsLoading" :icon="['fas', 'spinner']" class="animate-spin mr-2" />
                  {{ smsLoading ? 'Subscribing...' : 'Subscribe' }}
                </button>
              </div>
            </div>

            <!-- Podcast Platforms -->
            <div class="subscription-option bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div class="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center bg-purple-100">
                <font-awesome-icon :icon="['fas', 'podcast']" class="text-purple-600" />
              </div>
              <h3 class="text-lg font-bold text-gray-900 mb-2">Podcast Apps</h3>
              <p class="text-gray-600 text-sm mb-4">Subscribe on your favorite podcast platform for automatic episode downloads.</p>
              <div class="space-y-2">
                <a
                  v-for="platform in podcastPlatforms"
                  :key="platform.name"
                  :href="platform.url"
                  target="_blank"
                  class="flex items-center w-full px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors text-sm"
                >
                  <font-awesome-icon :icon="platform.icon" :class="platform.color" class="mr-3" />
                  {{ platform.name }}
                  <font-awesome-icon :icon="['fas', 'external-link-alt']" class="ml-auto text-xs text-gray-400" />
                </a>
              </div>
            </div>
          </div>

          <!-- Benefits -->
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div
              v-for="benefit in benefits"
              :key="benefit.id"
              class="text-center"
            >
              <div class="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center" :style="`background: ${benefit.gradient} !important;`">
                <font-awesome-icon :icon="benefit.icon" class="text-white" />
              </div>
              <h4 class="font-semibold text-gray-900 text-sm mb-1">{{ benefit.title }}</h4>
              <p class="text-gray-600 text-xs">{{ benefit.description }}</p>
            </div>
          </div>

          <!-- Privacy Notice -->
          <div class="text-center">
            <p class="text-gray-500 text-xs mb-4">
              <font-awesome-icon :icon="['fas', 'shield-alt']" class="mr-1" />
              We respect your privacy. Unsubscribe at any time. No spam, ever.
            </p>
            
            <!-- Social Follow -->
            <div class="flex items-center justify-center space-x-4">
              <span class="text-gray-600 text-sm">Follow us:</span>
              <a
                v-for="social in socialLinks"
                :key="social.name"
                :href="social.url"
                target="_blank"
                class="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                :style="`background: ${social.gradient} !important;`"
              >
                <font-awesome-icon :icon="social.icon" class="text-white text-sm" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Success Modal -->
      <div v-if="showSuccessModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
        <div class="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
          <div class="text-center">
            <div class="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-green-100">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xl" />
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">Successfully Subscribed!</h3>
            <p class="text-gray-600 mb-6">{{ successMessage }}</p>
            <button
              @click="closeSuccessModal"
              class="px-6 py-2 text-white rounded-lg font-semibold transition-all duration-300"
              style="background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface Platform {
  name: string
  url: string
  icon: string[]
  color: string
}

interface Benefit {
  id: number
  title: string
  description: string
  icon: string[]
  gradient: string
}

interface SocialLink {
  name: string
  url: string
  icon: string[]
  gradient: string
}

export default Vue.extend({
  name: 'PodcastsSubscription',
  data() {
    return {
      emailSubscription: {
        email: ''
      },
      smsSubscription: {
        phone: ''
      },
      emailLoading: false,
      smsLoading: false,
      showSuccessModal: false,
      successMessage: '',
      
      podcastPlatforms: [
        {
          name: 'Apple Podcasts',
          url: 'https://podcasts.apple.com/radixhr',
          icon: ['fab', 'apple'],
          color: 'text-gray-800'
        },
        {
          name: 'Spotify',
          url: 'https://open.spotify.com/show/radixhr',
          icon: ['fab', 'spotify'],
          color: 'text-green-500'
        },
        {
          name: 'Google Podcasts',
          url: 'https://podcasts.google.com/radixhr',
          icon: ['fab', 'google'],
          color: 'text-blue-500'
        },
        {
          name: 'RSS Feed',
          url: 'https://radixhr.com/podcast/feed.xml',
          icon: ['fas', 'rss'],
          color: 'text-orange-500'
        }
      ] as Platform[],
      
      benefits: [
        {
          id: 1,
          title: 'Early Access',
          description: 'Get episodes 24 hours before public release',
          icon: ['fas', 'clock'],
          gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
        },
        {
          id: 2,
          title: 'Exclusive Content',
          description: 'Subscriber-only bonus episodes and interviews',
          icon: ['fas', 'star'],
          gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
        },
        {
          id: 3,
          title: 'Expert Insights',
          description: 'Weekly summaries and key takeaways',
          icon: ['fas', 'lightbulb'],
          gradient: 'linear-gradient(135deg, #10b981, #059669)'
        },
        {
          id: 4,
          title: 'Community Access',
          description: 'Join our private LinkedIn group for discussions',
          icon: ['fas', 'users'],
          gradient: 'linear-gradient(135deg, #ec4899, #be185d)'
        }
      ] as Benefit[],
      
      socialLinks: [
        {
          name: 'LinkedIn',
          url: 'https://linkedin.com/company/radixhr',
          icon: ['fab', 'linkedin'],
          gradient: 'linear-gradient(135deg, #0077b5, #005885)'
        },
        {
          name: 'Twitter',
          url: 'https://twitter.com/radixhr',
          icon: ['fab', 'twitter'],
          gradient: 'linear-gradient(135deg, #1da1f2, #0d8bd9)'
        },
        {
          name: 'Instagram',
          url: 'https://instagram.com/radixhr',
          icon: ['fab', 'instagram'],
          gradient: 'linear-gradient(135deg, #e4405f, #c13584)'
        },
        {
          name: 'YouTube',
          url: 'https://youtube.com/radixhr',
          icon: ['fab', 'youtube'],
          gradient: 'linear-gradient(135deg, #ff0000, #cc0000)'
        }
      ] as SocialLink[]
    }
  },
  methods: {
    async subscribeEmail() {
      if (!this.emailSubscription.email) return
      
      this.emailLoading = true
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        this.successMessage = `You'll receive weekly updates at ${this.emailSubscription.email}`
        this.showSuccessModal = true
        this.emailSubscription.email = ''
        
        this.$emit('subscribe', {
          type: 'email',
          value: this.emailSubscription.email
        })
        
        this.trackSubscription('email')
      } catch (error) {
        console.error('Email subscription failed:', error)
      } finally {
        this.emailLoading = false
      }
    },
    
    async subscribeSMS() {
      if (!this.smsSubscription.phone) return
      
      this.smsLoading = true
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        this.successMessage = `You'll receive SMS alerts at ${this.smsSubscription.phone}`
        this.showSuccessModal = true
        this.smsSubscription.phone = ''
        
        this.$emit('subscribe', {
          type: 'sms',
          value: this.smsSubscription.phone
        })
        
        this.trackSubscription('sms')
      } catch (error) {
        console.error('SMS subscription failed:', error)
      } finally {
        this.smsLoading = false
      }
    },
    
    closeSuccessModal() {
      this.showSuccessModal = false
    },
    
    trackSubscription(type: string) {
      // Analytics tracking
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'podcast_subscription', {
          event_category: 'Subscription',
          event_label: type
        })
      }
    }
  }
})
</script>

<style lang="postcss" scoped>
.subscription-option {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.subscription-option:hover {
  transform: translateY(-8px);
}

.subscription-option:hover {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

/* Staggered animation */
.subscription-option:nth-child(1) {
  animation: fadeInUp 0.6s ease-out 0.1s both;
}

.subscription-option:nth-child(2) {
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.subscription-option:nth-child(3) {
  animation: fadeInUp 0.6s ease-out 0.3s both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .subscription-option:hover {
    transform: translateY(-4px);
  }
}
</style>