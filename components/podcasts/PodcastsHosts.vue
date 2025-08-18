<template>
  <section class="py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center justify-center p-2 bg-indigo-100 rounded-full mb-4">
          <font-awesome-icon :icon="['fas', 'microphone']" class="text-indigo-600 text-lg" />
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Meet Our Hosts
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Get to know the expert voices behind our podcasts - industry leaders sharing their knowledge and insights.
        </p>
      </div>

      <!-- Hosts Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="host in hosts"
          :key="host.id"
          class="host-card group cursor-pointer"
          @click="viewHost(host.id)"
        >
          <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center flex flex-col">
            <!-- Host Photo -->
            <div class="relative mb-6">
              <img 
                :src="host.photoUrl" 
                :alt="host.name"
                class="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <!-- Online Indicator -->
              <div class="absolute bottom-2 right-1/2 transform translate-x-6">
                <div class="w-6 h-6 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                  <font-awesome-icon :icon="['fas', 'microphone']" class="text-white text-xs" />
                </div>
              </div>
            </div>
            
            <!-- Host Info -->
            <div class="mb-6">
              <h3 class="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                {{ host.name }}
              </h3>
              <p class="text-purple-600 font-medium text-sm mb-3">
                {{ host.title }}
              </p>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                {{ host.bio }}
              </p>
            </div>

            <!-- Expertise Tags -->
            <div class="mb-6">
              <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Expertise</p>
              <div class="flex flex-wrap justify-center gap-2">
                <span
                  v-for="expertise in host.expertise.slice(0, 3)"
                  :key="expertise"
                  class="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-medium rounded-full"
                >
                  {{ expertise }}
                </span>
              </div>
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-2 gap-4 mb-6 py-4 border-t border-gray-100">
              <div>
                <div class="text-2xl font-bold text-gray-900">{{ host.episodeCount }}</div>
                <div class="text-xs text-gray-500">Episodes</div>
              </div>
              <div>
                <div class="text-2xl font-bold text-gray-900">{{ formatNumber(host.totalListeners) }}</div>
                <div class="text-xs text-gray-500">Total Plays</div>
              </div>
            </div>

            <!-- Social Links & Action -->
            <div class="flex items-center justify-between mt-auto">
              <div class="flex items-center space-x-3">
                <a
                  v-if="host.socialLinks.linkedin"
                  :href="host.socialLinks.linkedin"
                  target="_blank"
                  class="text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <font-awesome-icon :icon="['fab', 'linkedin']" />
                </a>
                <a
                  v-if="host.socialLinks.twitter"
                  :href="host.socialLinks.twitter"
                  target="_blank"
                  class="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  <font-awesome-icon :icon="['fab', 'twitter']" />
                </a>
              </div>
              
              <button
                class="px-4 py-2 text-purple-600 text-sm font-medium hover:text-purple-700 transition-colors"
                @click.stop="viewHost(host.id)"
              >
                View Profile
                <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1 text-xs" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Become a Host CTA -->
      <div class="text-center mt-16">
        <div class="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
          <div class="mb-6">
            <div class="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #9333ea, #ec4899) !important;">
              <font-awesome-icon :icon="['fas', 'microphone-alt']" class="text-white text-xl" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-3">Become a Guest Host</h3>
            <p class="text-gray-600 mb-6">
              Share your expertise with our community. Join our roster of industry experts and thought leaders.
            </p>
          </div>
          
          <button
            class="inline-flex items-center px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            style="background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important; color: white !important;"
            @click="applyToHost"
          >
            <font-awesome-icon :icon="['fas', 'user-plus']" class="mr-2" />
            Apply to Host
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface Host {
  id: number
  name: string
  title: string
  bio: string
  expertise: string[]
  episodeCount: number
  totalListeners: number
  photoUrl: string
  socialLinks: {
    linkedin?: string
    twitter?: string
  }
}

export default Vue.extend({
  name: 'PodcastsHosts',
  data() {
    return {
      hosts: [
        {
          id: 1,
          name: 'Sarah Al-Mahmoud',
          title: 'Senior HR Director & Leadership Coach',
          bio: 'With over 15 years of HR leadership experience across the UAE and GCC region, Sarah brings deep insights into modern workforce management.',
          expertise: ['Leadership Development', 'Cultural Transformation', 'Strategic HR', 'Team Building'],
          episodeCount: 28,
          totalListeners: 125000,
          photoUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b977?w=200&h=200&fit=crop&crop=face',
          socialLinks: {
            linkedin: 'https://linkedin.com/in/sarah-al-mahmoud',
            twitter: 'https://twitter.com/sarah_hr_leader'
          }
        },
        {
          id: 2,
          name: 'Dr. Ahmed Hassan',
          title: 'Labor Law Expert & Legal Consultant',
          bio: 'A renowned legal expert specializing in UAE labor law, helping organizations navigate complex compliance requirements.',
          expertise: ['UAE Labor Law', 'Legal Compliance', 'Employment Contracts', 'Dispute Resolution'],
          episodeCount: 22,
          totalListeners: 98000,
          photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
          socialLinks: {
            linkedin: 'https://linkedin.com/in/dr-ahmed-hassan'
          }
        },
        {
          id: 3,
          name: 'Fatima Al-Zahra',
          title: 'Global Talent Acquisition Leader',
          bio: 'Leading recruitment strategies for Fortune 500 companies, Fatima shares cutting-edge talent acquisition insights.',
          expertise: ['Talent Acquisition', 'Recruitment Strategy', 'Employer Branding', 'Global Hiring'],
          episodeCount: 35,
          totalListeners: 87000,
          photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
          socialLinks: {
            linkedin: 'https://linkedin.com/in/fatima-al-zahra',
            twitter: 'https://twitter.com/fatima_recruits'
          }
        },
        {
          id: 4,
          name: 'Mohammed Rashid',
          title: 'Employee Experience Strategist',
          bio: 'Passionate about creating exceptional employee experiences, Mohammed helps organizations build engaging workplace cultures.',
          expertise: ['Employee Engagement', 'Culture Design', 'Change Management', 'Digital Workplace'],
          episodeCount: 19,
          totalListeners: 72000,
          photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
          socialLinks: {
            linkedin: 'https://linkedin.com/in/mohammed-rashid-hr'
          }
        },
        {
          id: 5,
          name: 'Dr. Amina Khalil',
          title: 'Workplace Wellness & Psychology Expert',
          bio: 'A clinical psychologist specializing in workplace mental health and employee wellbeing initiatives.',
          expertise: ['Mental Health', 'Employee Wellbeing', 'Work-Life Balance', 'Stress Management'],
          episodeCount: 16,
          totalListeners: 65000,
          photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
          socialLinks: {
            linkedin: 'https://linkedin.com/in/dr-amina-khalil',
            twitter: 'https://twitter.com/dr_amina_wellness'
          }
        },
        {
          id: 6,
          name: 'Omar Al-Rashid',
          title: 'HR Technology & Digital Transformation Expert',
          bio: 'Leading digital transformation initiatives in HR, Omar helps organizations leverage technology for better people management.',
          expertise: ['HR Technology', 'Digital Transformation', 'HRMS Implementation', 'AI in HR'],
          episodeCount: 24,
          totalListeners: 58000,
          photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
          socialLinks: {
            linkedin: 'https://linkedin.com/in/omar-al-rashid-tech'
          }
        }
      ] as Host[]
    }
  },
  methods: {
    viewHost(hostId: number) {
      this.$emit('view-host', hostId)
    },
    
    applyToHost() {
      this.$router.push('/podcasts/apply-host')
    },
    
    formatNumber(num: number): string {
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M'
      } else if (num >= 1000) {
        return (num / 1000).toFixed(0) + 'K'
      }
      return num.toString()
    }
  }
})
</script>

<style lang="postcss" scoped>
.host-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  height: 100%;
}

.host-card:hover {
  transform: translateY(-8px);
}

.host-card:hover .bg-white {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
}

/* Staggered animation */
.host-card:nth-child(1) { animation: fadeInUp 0.6s ease-out 0.1s both; }
.host-card:nth-child(2) { animation: fadeInUp 0.6s ease-out 0.2s both; }
.host-card:nth-child(3) { animation: fadeInUp 0.6s ease-out 0.3s both; }
.host-card:nth-child(4) { animation: fadeInUp 0.6s ease-out 0.4s both; }
.host-card:nth-child(5) { animation: fadeInUp 0.6s ease-out 0.5s both; }
.host-card:nth-child(6) { animation: fadeInUp 0.6s ease-out 0.6s both; }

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
  .host-card:hover {
    transform: translateY(-4px);
  }
}
</style>