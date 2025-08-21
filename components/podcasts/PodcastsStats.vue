<template>
  <section class="py-20" style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center justify-center p-2 bg-white/10 rounded-full mb-4">
          <font-awesome-icon :icon="['fas', 'chart-line']" class="text-white text-lg" />
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-white mb-4">
          Podcast Impact
        </h2>
        <p class="text-xl text-gray-300 max-w-3xl mx-auto">
          Join thousands of HR professionals who trust our podcasts for industry insights and expert knowledge.
        </p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <div
          v-for="(stat, index) in stats"
          :key="stat.id"
          class="stat-card text-center"
          :style="`animation-delay: ${index * 0.1}s`"
        >
          <div class="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
            <!-- Icon -->
            <div class="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center"
                 :style="`background: ${stat.gradient} !important;`">
              <font-awesome-icon :icon="stat.icon" class="text-white text-2xl" />
            </div>
            
            <!-- Number -->
            <div class="text-4xl font-bold text-white mb-2 counter-animation" :data-target="stat.value">
              {{ stat.displayValue }}
            </div>
            
            <!-- Label -->
            <p class="text-gray-300 font-medium">{{ stat.label }}</p>
            
            <!-- Trend -->
            <div v-if="stat.trend" class="flex items-center justify-center mt-3">
              <font-awesome-icon 
                :icon="['fas', stat.trend.direction === 'up' ? 'arrow-up' : 'arrow-down']" 
                :class="stat.trend.direction === 'up' ? 'text-green-400' : 'text-red-400'"
                class="text-xs mr-1"
              />
              <span :class="stat.trend.direction === 'up' ? 'text-green-400' : 'text-red-400'" class="text-sm">
                {{ stat.trend.percentage }}% this month
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Testimonials Section -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div
          v-for="(testimonial, index) in testimonials"
          :key="testimonial.id"
          class="testimonial-card"
          :style="`animation-delay: ${(index + 4) * 0.1}s`"
        >
          <div class="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 h-full">
            <!-- Quote -->
            <div class="mb-6">
              <font-awesome-icon :icon="['fas', 'quote-left']" class="text-purple-400 text-2xl mb-4" />
              <p class="text-gray-200 leading-relaxed">
                "{{ testimonial.quote }}"
              </p>
            </div>
            
            <!-- Author -->
            <div class="flex items-center">
              <img 
                :src="testimonial.avatar" 
                :alt="testimonial.name"
                class="w-12 h-12 rounded-full object-cover mr-4"
              />
              <div>
                <p class="text-white font-semibold">{{ testimonial.name }}</p>
                <p class="text-gray-400 text-sm">{{ testimonial.title }}</p>
                <p class="text-gray-500 text-xs">{{ testimonial.company }}</p>
              </div>
            </div>
            
            <!-- Rating -->
            <div class="flex items-center mt-4">
              <div class="flex text-yellow-400 mr-2">
                <font-awesome-icon 
                  v-for="star in 5" 
                  :key="star"
                  :icon="['fas', star <= testimonial.rating ? 'star' : 'star']"
                  :class="star <= testimonial.rating ? 'text-yellow-400' : 'text-gray-600'"
                />
              </div>
              <span class="text-gray-300 text-sm">{{ testimonial.rating }}/5</span>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="text-center mt-16">
        <div class="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 max-w-2xl mx-auto">
          <h3 class="text-2xl font-bold text-white mb-4">
            Ready to Start Your HR Learning Journey?
          </h3>
          <p class="text-gray-300 mb-6">
            Join our community of HR professionals and get access to exclusive content, early episode releases, and expert insights.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              class="px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              style="background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important; color: white !important;"
              @click="subscribeNow"
            >
              <font-awesome-icon :icon="['fas', 'headphones']" class="mr-2" />
              Start Listening Now
            </button>
            
            <button
              class="px-8 py-4 bg-white/10 text-white rounded-full font-semibold text-lg hover:bg-white/20 transition-colors"
              @click="viewAllEpisodes"
            >
              <font-awesome-icon :icon="['fas', 'list']" class="mr-2" />
              Browse All Episodes
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface Stat {
  id: number
  value: number
  displayValue: string
  label: string
  icon: string[]
  gradient: string
  trend?: {
    direction: 'up' | 'down'
    percentage: number
  }
}

interface Testimonial {
  id: number
  quote: string
  name: string
  title: string
  company: string
  avatar: string
  rating: number
}

export default Vue.extend({
  name: 'PodcastsStats',
  data() {
    return {
      stats: [
        {
          id: 1,
          value: 150,
          displayValue: '150+',
          label: 'Episodes Published',
          icon: ['fas', 'podcast'],
          gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
          trend: { direction: 'up', percentage: 12 }
        },
        {
          id: 2,
          value: 25000,
          displayValue: '25K+',
          label: 'Monthly Listeners',
          icon: ['fas', 'users'],
          gradient: 'linear-gradient(135deg, #10b981, #059669)',
          trend: { direction: 'up', percentage: 18 }
        },
        {
          id: 3,
          value: 500,
          displayValue: '500+',
          label: 'Expert Guests',
          icon: ['fas', 'microphone'],
          gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
          trend: { direction: 'up', percentage: 8 }
        },
        {
          id: 4,
          value: 95,
          displayValue: '4.8',
          label: 'Average Rating',
          icon: ['fas', 'star'],
          gradient: 'linear-gradient(135deg, #ec4899, #be185d)',
          trend: { direction: 'up', percentage: 3 }
        }
      ] as Stat[],
      
      testimonials: [
        {
          id: 1,
          quote: 'The UAE Labor Law episodes have been invaluable for our compliance team. Expert insights delivered in an accessible format.',
          name: 'Aisha Mohammed',
          title: 'HR Director',
          company: 'Emirates Group',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b977?w=100&h=100&fit=crop&crop=face',
          rating: 5
        },
        {
          id: 2,
          quote: 'As a startup founder, these podcasts have helped me build better HR practices from day one. Highly recommended!',
          name: 'Omar Al-Rashid',
          title: 'CEO & Founder',
          company: 'TechVenture DMCC',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
          rating: 5
        },
        {
          id: 3,
          quote: 'The recruitment strategies shared here transformed our hiring process. We reduced time-to-hire by 40%.',
          name: 'Sarah Hassan',
          title: 'Talent Acquisition Manager',
          company: 'ADNOC',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
          rating: 5
        }
      ] as Testimonial[]
    }
  },
  
  mounted() {
    this.startCounterAnimation()
  },
  
  methods: {
    subscribeNow() {
      this.$router.push('/podcasts/subscribe')
    },
    
    viewAllEpisodes() {
      this.$router.push('/podcasts/episodes')
    },
    
    startCounterAnimation() {
      setTimeout(() => {
        const counters = document.querySelectorAll('.counter-animation')
        counters.forEach((counter) => {
          const target = parseInt(counter.getAttribute('data-target') || '0')
          let current = 0
          const increment = target / 60 // 60 frames for 1 second
          
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              // Handle different display formats
              if (target === 95) { // Rating
                counter.textContent = '4.8'
              } else if (target >= 25000) {
                counter.textContent = Math.floor(target / 1000) + 'K+'
              } else {
                counter.textContent = target + (target >= 100 ? '+' : '')
              }
              clearInterval(timer)
            } else {
              if (target === 95) { // Rating
                counter.textContent = (current * 4.8 / 95).toFixed(1)
              } else if (target >= 25000) {
                counter.textContent = Math.floor(current / 1000) + 'K+'
              } else {
                counter.textContent = Math.floor(current) + (target >= 100 ? '+' : '')
              }
            }
          }, 16) // 60fps
        })
      }, 500)
    }
  }
})
</script>

<style lang="postcss" scoped>
.stat-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.testimonial-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Hover effects */
.stat-card:hover .bg-white\/5 {
  background: rgba(255, 255, 255, 0.1) !important;
  transform: translateY(-4px);
}

.testimonial-card:hover .bg-white\/5 {
  background: rgba(255, 255, 255, 0.1) !important;
  transform: translateY(-4px);
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .stat-card:hover .bg-white\/5,
  .testimonial-card:hover .bg-white\/5 {
    transform: none;
  }
}
</style>