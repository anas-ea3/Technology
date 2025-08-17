<template>
  <div class="webinars-page">
    <!-- Webinars Hero Section with integrated navbar -->
    <WebinarsBanner @scroll-to-webinars="scrollToWebinars" />

    <!-- Webinar Categories Section -->
    <WebinarsCategories @browse-category="browseCategory" />

    <!-- Upcoming Live Sessions -->
    <WebinarsUpcoming 
      @register-webinar="registerWebinar"
      @view-details="viewWebinarDetails"
    />

    <!-- On-Demand Library -->
    <WebinarsOnDemand 
      @watch-webinar="watchWebinar"
      @filter-webinars="filterWebinars"
    />

    <!-- Featured Speaker Spotlight -->
    <WebinarsSpeakers @view-speaker="viewSpeakerProfile" />

    <!-- Webinar Calendar -->
    <WebinarsCalendar 
      @date-selected="selectDate"
      @view-schedule="viewFullSchedule"
    />

    <!-- Learning Paths -->
    <WebinarsLearningPaths @start-path="startLearningPath" />

    <!-- Statistics & Social Proof -->
    <WebinarsStats />

    <!-- Newsletter Signup -->
    <WebinarsNewsletter @subscribe="handleNewsletterSubscribe" />
    
    <!-- Footer -->
    <Footer />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Footer from '~/components/Footer.vue'
import WebinarsBanner from '~/components/webinars/WebinarsBanner.vue'
import WebinarsCategories from '~/components/webinars/WebinarsCategories.vue'
import WebinarsUpcoming from '~/components/webinars/WebinarsUpcoming.vue'
import WebinarsOnDemand from '~/components/webinars/WebinarsOnDemand.vue'
import WebinarsSpeakers from '~/components/webinars/WebinarsSpeakers.vue'
import WebinarsCalendar from '~/components/webinars/WebinarsCalendar.vue'
import WebinarsLearningPaths from '~/components/webinars/WebinarsLearningPaths.vue'
import WebinarsStats from '~/components/webinars/WebinarsStats.vue'
import WebinarsNewsletter from '~/components/webinars/WebinarsNewsletter.vue'

interface Webinar {
  id: number
  title: string
  speaker: string
  date: string
  time: string
  duration: string
  description: string
  category: string
  registeredCount: number
  isLive: boolean
  recordingUrl?: string
}

interface LearningPath {
  id: number
  title: string
  description: string
  webinarCount: number
  duration: string
  level: string
}

export default Vue.extend({
  name: 'WebinarsPage',
  components: {
    Footer,
    WebinarsBanner,
    WebinarsCategories,
    WebinarsUpcoming,
    WebinarsOnDemand,
    WebinarsSpeakers,
    WebinarsCalendar,
    WebinarsLearningPaths,
    WebinarsStats,
    WebinarsNewsletter
  },
  head() {
    return {
      title: 'HR Webinars & Training | RadixHR - Expert-Led Learning Sessions',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Join RadixHR\'s expert-led webinars and training sessions. Master HR best practices, stay compliant with UAE laws, and advance your career with our comprehensive learning programs.'
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'HR webinars, HR training, professional development, compliance training, leadership development, HR best practices, UAE employment law, online learning, HR certification'
        },
        {
          property: 'og:title',
          content: 'HR Webinars & Training | RadixHR'
        },
        {
          property: 'og:description',
          content: 'Expert-led HR webinars and training sessions to advance your career and master best practices.'
        },
        {
          property: 'og:type',
          content: 'website'
        }
      ]
    }
  },
  data() {
    return {
      selectedDate: null as Date | null,
      selectedCategory: '',
      selectedFilter: 'recent'
    }
  },
  methods: {
    scrollToWebinars() {
      const element = document.getElementById('webinars')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    },
    
    browseCategory(category: string) {
      this.selectedCategory = category
      console.log('Browsing category:', category)
    },
    
    registerWebinar(webinar: Webinar) {
      console.log('Registering for webinar:', webinar.title)
    },
    
    viewWebinarDetails(webinar: Webinar) {
      console.log('Viewing webinar details:', webinar.title)
    },
    
    watchWebinar(webinar: Webinar) {
      console.log('Watching webinar:', webinar.title)
    },
    
    filterWebinars(filter: string) {
      this.selectedFilter = filter
      console.log('Filtering webinars by:', filter)
    },
    
    viewSpeakerProfile(speakerId: number) {
      console.log('Viewing speaker profile:', speakerId)
    },
    
    selectDate(date: Date) {
      this.selectedDate = date
      console.log('Selected date:', date)
    },
    
    viewFullSchedule() {
      console.log('Viewing full schedule')
    },
    
    startLearningPath(path: LearningPath) {
      console.log('Starting learning path:', path.title)
    },
    
    handleNewsletterSubscribe(data: { email: string; categories: string[] }) {
      console.log('Newsletter subscription:', data)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Main webinars page styles - components handle their own styling */
.webinars-page {
  /* Any global page styles if needed */
}
</style>