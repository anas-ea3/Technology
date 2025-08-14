<template>
  <div class="marketplace-hero-wrapper">
    <!-- Sticky Navbar integrated in hero -->
    <nav
      :class="
        'hero-navbar fixed top-0 w-full z-50 transition-all duration-300' +
        (scrolled
          ? ' bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/30 scrolled'
          : ' bg-transparent')
      "
    >
      <div class="container mx-auto px-4 xl:px-6">
        <div class="flex justify-between items-center py-4">
          <!-- Logo -->
          <div class="navbar-brand">
            <NuxtLink to="/" class="block">
              <img
                class="h-10 w-auto transition-all duration-300"
                :class="scrolled ? 'h-8' : 'h-10'"
                src="~/assets/logo.svg"
                alt="RadixHR Logo"
              />
            </NuxtLink>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden lg:flex items-center space-x-8">
            <NuxtLink
              to="/"
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-white')"
            >
              Home
            </NuxtLink>
            <NuxtLink
              to="/why-radixhr"
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-white')"
            >
              Why RadixHR
            </NuxtLink>
            <div class="relative group">
              <button
                :class="
                  'nav-link flex items-center ' +
                  (scrolled ? 'text-gray-800' : 'text-white')
                "
              >
                Product
                <font-awesome-icon
                  :icon="['fas', 'chevron-down']"
                  class="ml-1 text-xs"
                />
              </button>
              <div
                class="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300"
              >
                <div class="py-2">
                  <NuxtLink
                    to="/product/people-management"
                    class="dropdown-link"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'users-gear']"
                      class="mr-3"
                    />
                    People Management
                  </NuxtLink>
                  <NuxtLink to="/product/payroll" class="dropdown-link">
                    <font-awesome-icon
                      :icon="['fas', 'money-check-dollar']"
                      class="mr-3"
                    />
                    Payroll
                  </NuxtLink>
                  <NuxtLink to="/product/attendance" class="dropdown-link">
                    <font-awesome-icon
                      :icon="['fas', 'calendar']"
                      class="mr-3"
                    />
                    Attendance
                  </NuxtLink>
                </div>
              </div>
            </div>
            <NuxtLink
              to="/blogs"
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-white')"
            >
              Blogs
            </NuxtLink>
            <NuxtLink
              to="/contact"
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-white')"
            >
              Contact
            </NuxtLink>
          </div>

          <!-- CTA Buttons -->
          <div class="hidden lg:flex items-center space-x-4">
            <a href="tel:+971528621714" class="cta-phone">
              <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
              +971 52 86 21714
            </a>
            <NuxtLink to="/contact" class="cta-demo">
              <font-awesome-icon :icon="['fas', 'circle-play']" class="mr-2" />
              Schedule Demo
            </NuxtLink>
          </div>

          <!-- Mobile Menu Button -->
          <button
            class="lg:hidden mobile-menu-btn"
            :class="scrolled ? 'text-gray-800' : 'text-white'"
            @click="toggleMobileMenu"
          >
            <font-awesome-icon :icon="['fas', 'bars']" class="text-xl" />
          </button>
        </div>
      </div>
    </nav>

    <section
      class="marketplace-hero relative min-h-screen flex items-center justify-center overflow-hidden"
    >
    <!-- AI-Generated Background -->
    <div class="absolute inset-0 z-0">
      <div class="hero-background">
        <!-- Simulated AI-generated office environment -->
        <div class="ai-office-scene">
          <!-- Office setting with glassmorphism overlay -->
          <div class="office-layer layer-1"></div>
          <div class="office-layer layer-2"></div>
          <div class="office-layer layer-3"></div>
        </div>

        <!-- Digital transformation visualization -->
        <div class="digital-elements">
          <div class="data-stream stream-1"></div>
          <div class="data-stream stream-2"></div>
          <div class="data-stream stream-3"></div>
          <div class="connection-network">
            <div class="network-node node-1"></div>
            <div class="network-node node-2"></div>
            <div class="network-node node-3"></div>
            <div class="network-node node-4"></div>
            <svg class="connection-lines" viewBox="0 0 800 600">
              <g stroke="rgba(99, 102, 241, 0.3)" stroke-width="2" fill="none">
                <path
                  d="M100 150 L300 100 L500 180 L700 120"
                  class="animate-draw"
                />
                <path
                  d="M150 300 L350 250 L550 330 L750 270"
                  class="animate-draw"
                />
                <path
                  d="M80 450 L280 400 L480 480 L680 420"
                  class="animate-draw"
                />
              </g>
            </svg>
          </div>
        </div>

        <!-- Floating HR solution icons -->
        <div class="floating-solutions">
          
          <div class="solution-bubble bubble-3">
            <font-awesome-icon :icon="['fas', 'robot']" />
            <span class="bubble-label">AI Tools</span>
          </div>
        </div>
      </div>

      <!-- Modern gradient overlay -->
      <div class="hero-overlay"></div>
    </div>

    <!-- Sticky Navbar -->
    <nav
      class="hero-navbar fixed top-0 w-full z-50 transition-all duration-300"
      :class="scrolled ? 'navbar-scrolled' : 'navbar-transparent'"
    >
      <div class="container mx-auto px-4 xl:px-6">
        <div class="flex justify-between items-center py-4">
          <!-- Logo -->
          <div class="navbar-brand">
            <NuxtLink to="/" class="block">
              <img
                class="h-10 w-auto transition-all duration-300"
                :class="scrolled ? 'h-8' : 'h-10'"
                src="~/assets/logo.svg"
                alt="RadixHR Logo"
              />
            </NuxtLink>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden lg:flex items-center space-x-8">
            <NuxtLink to="/" class="nav-link">Home</NuxtLink>
            <NuxtLink to="/why-radixhr" class="nav-link">Why RadixHR</NuxtLink>
            <div class="relative group">
              <button class="nav-link flex items-center">
                Product
                <font-awesome-icon
                  :icon="['fas', 'chevron-down']"
                  class="ml-1 text-xs"
                />
              </button>
              <div class="dropdown-menu">
                <div class="py-2">
                  <NuxtLink
                    to="/product/people-management"
                    class="dropdown-link"
                  >
                    <font-awesome-icon :icon="['fas', 'users']" class="mr-3" />
                    People Management
                  </NuxtLink>
                  <NuxtLink to="/product/payroll" class="dropdown-link">
                    <font-awesome-icon
                      :icon="['fas', 'money-check-dollar']"
                      class="mr-3"
                    />
                    Payroll
                  </NuxtLink>
                  <NuxtLink to="/product/performance" class="dropdown-link">
                    <font-awesome-icon
                      :icon="['fas', 'chart-bar']"
                      class="mr-3"
                    />
                    Performance
                  </NuxtLink>
                  <NuxtLink to="/product/engagement" class="dropdown-link">
                    <font-awesome-icon :icon="['fas', 'heart']" class="mr-3" />
                    Engagement
                  </NuxtLink>
                </div>
              </div>
            </div>
            <NuxtLink to="/blogs" class="nav-link">Blogs</NuxtLink>
            <NuxtLink to="/contact" class="nav-link">Contact</NuxtLink>
          </div>

          <!-- CTA Buttons -->
          <div class="hidden lg:flex items-center space-x-4">
            <a href="tel:+971528621714" class="cta-phone">
              <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
              +971 52 86 21714
            </a>
            <NuxtLink to="/contact" class="cta-demo">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Explore Now
            </NuxtLink>
          </div>

          <!-- Mobile Menu Button -->
          <button class="lg:hidden mobile-menu-btn" @click="toggleMobileMenu">
            <font-awesome-icon :icon="['fas', 'bars']" class="text-xl" />
          </button>
        </div>
      </div>
    </nav>

    <!-- Hero Content -->
    <div class="relative z-20 container mx-auto px-4 xl:px-6 pt-20">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Left Column - Dynamic Content -->
        <div class="text-white hero-content">
          <div class="content-view marketplace-content view-active">
            <!-- Dynamic Badge with Real-time Stats -->
            <div
              class="badge glassmorphism px-6 py-3 rounded-full inline-block mb-6"
            >
              <div class="flex items-center justify-center">
                <div
                  class="w-2 h-2 bg-green-400 rounded-full mr-2 pulse-animation"
                ></div>
                <span class="font-medium"
                  >{{ dynamicStats.totalSolutions }}+ Live Solutions</span
                >
                <div
                  class="ml-3 px-2 py-1 bg-green-400/20 rounded-full text-xs"
                >
                  +{{ dynamicStats.newThisWeek }} This Week
                </div>
              </div>
            </div>

            <!-- Dynamic Hero Title -->
            <h1
              class="hero-title text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6"
            >
              {{ dynamicContent.title }}
              <span
                class="text-gradient-safe bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent"
              >
                {{ dynamicContent.highlight }}
              </span>
            </h1>

            <!-- Dynamic Description -->
            <p
              class="hero-description text-xl text-gray-200 mb-8 max-w-lg leading-relaxed"
            >
              {{ dynamicContent.description }}
            </p>

            <!-- Real-time Trending Tags -->
            <div class="trending-tags mb-8">
              <div class="text-sm text-gray-300 mb-3">🔥 Trending Now:</div>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="(tag, index) in trendingTags"
                  :key="index"
                  class="trending-tag"
                  :style="{ animationDelay: `${index * 0.1}s` }"
                >
                  {{ tag }}
                </span>
              </div>
            </div>

            <!-- Interactive CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4">
              <button class="btn btn-primary group" @click="exploreMarketplace">
                <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                Explore Marketplace
                <font-awesome-icon
                  :icon="['fas', 'arrow-right']"
                  class="ml-2 group-hover:translate-x-1 transition-transform"
                />
              </button>
              <button class="btn btn-secondary" @click="watchDemo">
                <font-awesome-icon
                  :icon="['fas', 'play-circle']"
                  class="mr-2"
                />
                Watch Demo
                <span class="ml-2 text-xs bg-white/20 px-2 py-1 rounded-full"
                  >2 min</span
                >
              </button>
            </div>

            <!-- Live Stats Counter -->
            <div
              class="live-stats grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/20"
            >
              <div class="stat-item text-center">
                <div class="stat-number" ref="solutionsCounter">
                  {{ animatedStats.solutions }}
                </div>
                <div class="stat-label">Solutions</div>
              </div>
              <div class="stat-item text-center">
                <div class="stat-number" ref="usersCounter">
                  {{ animatedStats.users }}K
                </div>
                <div class="stat-label">Active Users</div>
              </div>
              <div class="stat-item text-center">
                <div class="stat-number" ref="ratingCounter">
                  {{ animatedStats.rating }}
                </div>
                <div class="stat-label">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column - Interactive Marketplace Preview -->
        <div class="hidden lg:block hero-visual mb-2">
          <div class="marketplace-preview">
            <!-- Simulated Marketplace Interface -->
            <div class="preview-container glassmorphism">
              <div class="preview-header">
                <div class="header-controls">
                  <div class="control-dots">
                    <div class="dot red"></div>
                    <div class="dot yellow"></div>
                    <div class="dot green"></div>
                  </div>
                  <div class="header-title">
                    <font-awesome-icon :icon="['fas', 'store']" class="mr-2" />
                    HR Marketplace
                  </div>
                  <div class="header-badge">Live</div>
                </div>
              </div>

              <div class="preview-content">
                <!-- Search Bar Simulation -->
                <div class="search-preview">
                  <div class="search-input">
                    <font-awesome-icon
                      :icon="['fas', 'search']"
                      class="search-icon"
                    />
                    <div class="search-text typing-effect">
                      {{ currentSearchText }}
                    </div>
                  </div>
                  <div class="search-suggestions">
                    <div
                      class="suggestion"
                      v-for="(suggestion, index) in searchSuggestions"
                      :key="index"
                    >
                      {{ suggestion }}
                    </div>
                  </div>
                </div>

                <!-- Category Cards Preview -->
                <div class="categories-preview">
                  <div class="category-grid">
                    <div
                      v-for="(category, index) in previewCategories"
                      :key="index"
                      class="category-card"
                      :style="{ animationDelay: `${index * 0.1}s` }"
                    >
                      <div class="category-icon">
                        <font-awesome-icon :icon="category.icon" />
                      </div>
                      <div class="category-name">{{ category.name }}</div>
                      <div class="category-count">{{ category.count }}+</div>
                    </div>
                  </div>
                </div>

                <!-- Popular Solutions Preview -->
                <div class="solutions-preview">
                  <div class="preview-title">Popular This Week</div>
                  <div class="solution-items">
                    <div
                      v-for="(solution, index) in popularSolutions"
                      :key="index"
                      class="solution-item"
                    >
                      <div class="solution-logo">
                        <div class="logo-placeholder">
                          {{ solution.name.charAt(0) }}
                        </div>
                      </div>
                      <div class="solution-info">
                        <div class="solution-name">{{ solution.name }}</div>
                        <div class="solution-rating">
                          <div class="stars">
                            <font-awesome-icon
                              v-for="i in 5"
                              :key="i"
                              :icon="['fas', 'star']"
                            />
                          </div>
                          <span class="rating-text">{{ solution.rating }}</span>
                        </div>
                      </div>
                      <div class="solution-badge trending">
                        <font-awesome-icon :icon="['fas', 'fire']" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div class="scroll-indicator">
          <div class="mouse">
            <div class="wheel"></div>
          </div>
          <div class="text-white text-sm mt-2">Explore</div>
        </div>
      </div>
    </div>
    </section>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'MarketplaceHero',
  data() {
    return {
      scrolled: false,
      mobileMenuOpen: false,
      currentSearchText: '',
      searchIndex: 0,
      animatedStats: {
        solutions: 0,
        users: 0,
        rating: '0.0' as string,
      },
      dynamicStats: {
        totalSolutions: 523,
        newThisWeek: 12,
        activeUsers: 12847,
        avgRating: 4.8,
      },
      dynamicContent: {
        title: 'Discover the Future of',
        highlight: 'HR Technology',
        description:
          'Explore 500+ cutting-edge HR solutions, from AI-powered recruitment to advanced analytics. Transform your workplace with the latest tools trusted by industry leaders.',
      },
      trendingTags: [
        'AI Recruitment',
        'Remote Work Tools',
        'Employee Analytics',
        'Performance Management',
        'Compliance Automation',
      ],
      searchTexts: [
        'AI recruitment tools...',
        'Performance management...',
        'Employee engagement...',
        'Payroll automation...',
        'Analytics dashboard...',
      ],
      searchSuggestions: [
        'AI-Powered Screening',
        'Talent Analytics',
        'Remote Onboarding',
        'Performance Reviews',
      ],
      previewCategories: [
        { name: 'Recruitment', icon: ['fas', 'user-plus'], count: 85 },
        { name: 'Analytics', icon: ['fas', 'chart-bar'], count: 62 },
        { name: 'Payroll', icon: ['fas', 'dollar-sign'], count: 74 },
        { name: 'Learning', icon: ['fas', 'graduation-cap'], count: 91 },
      ],
      popularSolutions: [
        { name: 'TalentFlow AI', rating: '4.9' },
        { name: 'PayrollPlus', rating: '4.8' },
        { name: 'EngageMeter', rating: '4.7' },
      ],
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    this.animateStats()
    this.startTypingEffect()
    this.generateDynamicContent()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      const scrollY = window.scrollY || document.documentElement.scrollTop
      this.scrolled = scrollY > 50
      // Debug: You can uncomment this to test if scroll is working
      // console.log('Scroll Y:', scrollY, 'Scrolled state:', this.scrolled)
    },

    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },

    generateDynamicContent() {
      // Simulate API call for dynamic content generation
      const currentHour = new Date().getHours()
      const isBusinessHours = currentHour >= 9 && currentHour <= 17

      if (isBusinessHours) {
        this.dynamicContent.title = "Discover Today's Top"
        this.dynamicContent.highlight = 'HR Solutions'
        this.dynamicContent.description =
          'Live marketplace with 500+ solutions. Join 12K+ companies already transforming their HR operations with cutting-edge technology.'
      } else {
        this.dynamicContent.title = "Explore Tomorrow's"
        this.dynamicContent.highlight = 'HR Innovation'
        this.dynamicContent.description =
          'Round-the-clock access to the latest HR technology. Discover solutions that work across global teams and time zones.'
      }

      // Update trending tags based on current data
      this.updateTrendingTags()
    },

    updateTrendingTags() {
      const allTags = [
        'AI Recruitment',
        'Remote Work Tools',
        'Employee Analytics',
        'Performance Management',
        'Compliance Automation',
        'Learning Platforms',
        'Benefits Administration',
        'Time Tracking',
        'Survey Tools',
        'Onboarding',
      ]

      // Randomly select 5 trending tags
      const shuffled = allTags.sort(() => 0.5 - Math.random())
      this.trendingTags = shuffled.slice(0, 5)
    },

    animateStats() {
      // Animate the statistics counters
      const duration = 2000
      const steps = 60
      const interval = duration / steps

      const targets = {
        solutions: this.dynamicStats.totalSolutions,
        users: Math.floor(this.dynamicStats.activeUsers / 1000),
        rating: this.dynamicStats.avgRating,
      }

      let currentStep = 0

      const timer = setInterval(() => {
        currentStep++
        const progress = currentStep / steps

        this.animatedStats.solutions = Math.floor(targets.solutions * progress)
        this.animatedStats.users = Math.floor(targets.users * progress)
        this.animatedStats.rating = (targets.rating * progress).toFixed(1)

        if (currentStep >= steps) {
          clearInterval(timer)
          this.animatedStats.solutions = targets.solutions
          this.animatedStats.users = targets.users
          this.animatedStats.rating = targets.rating.toFixed(1)
        }
      }, interval)
    },

    startTypingEffect() {
      const typeNextChar = () => {
        const currentText = this.searchTexts[this.searchIndex]
        if (this.currentSearchText.length < currentText.length) {
          this.currentSearchText += currentText.charAt(
            this.currentSearchText.length
          )
          setTimeout(typeNextChar, 100)
        } else {
          setTimeout(() => {
            this.currentSearchText = ''
            this.searchIndex = (this.searchIndex + 1) % this.searchTexts.length
            setTimeout(typeNextChar, 500)
          }, 2000)
        }
      }

      setTimeout(typeNextChar, 1000)
    },

    exploreMarketplace() {
      // Scroll to marketplace sections with smooth animation
      const searchSection = document.querySelector('.marketplace-search')
      if (searchSection) {
        searchSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },

    watchDemo() {
      // Trigger demo modal or video
      console.log('Demo requested')
      // In a real implementation, this would open a demo modal
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Navigation Styles */
.hero-navbar {
  backdrop-filter: blur(10px);
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  z-index: 9999 !important;
  display: block !important;
  visibility: visible !important;
  opacity: 1 !important;
}

.nav-link {
  @apply font-medium transition-all duration-300;
  position: relative;
}

.nav-link:hover {
  color: #a855f7 !important;
}

.nav-link:after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #a855f7, #ec4899);
  transition: width 0.3s ease;
}

.nav-link:hover:after,
.nav-link.nuxt-link-exact-active:after {
  width: 100%;
}

.nav-link.nuxt-link-exact-active {
  color: #a855f7 !important;
  font-weight: 600;
}

.dropdown-link {
  @apply block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-purple-600 transition-colors duration-200;
}

.cta-phone {
  @apply px-4 py-2 backdrop-blur-sm border rounded-l-lg transition-all duration-300;
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  color: white !important;
}

.cta-phone:hover {
  background: rgba(255, 255, 255, 0.2);
  color: white !important;
}

/* Ensure phone number stays visible when scrolled */
.hero-navbar.scrolled .cta-phone {
  background: rgba(168, 85, 247, 0.1);
  border-color: rgba(168, 85, 247, 0.3);
  color: #8b5cf6 !important;
}

.hero-navbar.scrolled .cta-phone:hover {
  background: rgba(168, 85, 247, 0.2);
  color: #7c3aed !important;
}

.cta-demo {
  @apply px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-r-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105;
}

/* Mobile responsiveness */
@media (max-width: 1024px) {
  .marketplace-hero-wrapper {
    background-attachment: scroll;
  }

  .hero-content {
    padding-top: 5rem;
  }
}

@media (max-width: 768px) {
  .hero-content {
    padding-top: 4rem;
  }

  .hero-navbar {
    padding: 0.5rem 0;
  }
}

/* Text gradient fallback styles for marketplace hero colors */
.text-gradient-safe {
  background: linear-gradient(135deg, #22d3ee, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #0891b2; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #0891b2 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #0891b2 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #0891b2 !important;
  background: linear-gradient(135deg, #22d3ee, #3b82f6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Marketplace Hero Wrapper */
.marketplace-hero-wrapper {
  position: relative;
  min-height: 100vh;
}

/* Hero Section Base */
.marketplace-hero {
  background: linear-gradient(
    135deg,
    #1e1b4b 0%,
    #3730a3 25%,
    #6366f1 50%,
    #8b5cf6 75%,
    #a855f7 100%
  );
  position: relative;
  z-index: 1;
}

/* AI-Generated Background Simulation */
.hero-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 1;
}

.ai-office-scene {
  position: absolute;
  inset: 0;
}

.office-layer {
  position: absolute;
  inset: 0;
  opacity: 0.1;
}

.layer-1 {
  background: radial-gradient(
    circle at 20% 30%,
    rgba(99, 102, 241, 0.3) 0%,
    transparent 50%
  );
  animation: layerFloat 20s ease-in-out infinite;
}

.layer-2 {
  background: radial-gradient(
    circle at 80% 70%,
    rgba(139, 92, 246, 0.2) 0%,
    transparent 50%
  );
  animation: layerFloat 25s ease-in-out infinite reverse;
}

.layer-3 {
  background: radial-gradient(
    circle at 50% 50%,
    rgba(168, 85, 247, 0.15) 0%,
    transparent 50%
  );
  animation: layerFloat 30s ease-in-out infinite;
}

@keyframes layerFloat {
  0%,
  100% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(30px, -30px) scale(1.05);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.95);
  }
}

/* Digital Elements */
.digital-elements {
  position: absolute;
  inset: 0;
}

.data-stream {
  position: absolute;
  width: 2px;
  height: 100px;
  background: linear-gradient(to bottom, transparent, #6366f1, transparent);
  animation: streamFlow 3s ease-in-out infinite;
}

.stream-1 {
  left: 20%;
  top: 10%;
  animation-delay: 0s;
}

.stream-2 {
  left: 60%;
  top: 30%;
  animation-delay: 1s;
}

.stream-3 {
  left: 80%;
  top: 60%;
  animation-delay: 2s;
}

@keyframes streamFlow {
  0%,
  100% {
    opacity: 0.3;
    transform: translateY(0px);
  }
  50% {
    opacity: 1;
    transform: translateY(50px);
  }
}

.connection-network {
  position: absolute;
  inset: 0;
}

.network-node {
  position: absolute;
  width: 12px;
  height: 12px;
  background: #6366f1;
  border-radius: 50%;
  animation: nodeGlow 3s ease-in-out infinite;
}

.node-1 {
  top: 20%;
  left: 15%;
  animation-delay: 0s;
}
.node-2 {
  top: 40%;
  right: 25%;
  animation-delay: 0.5s;
}
.node-3 {
  bottom: 30%;
  left: 30%;
  animation-delay: 1s;
}
.node-4 {
  bottom: 20%;
  right: 20%;
  animation-delay: 1.5s;
}

@keyframes nodeGlow {
  0%,
  100% {
    opacity: 0.6;
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.4);
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
    box-shadow: 0 0 0 8px rgba(99, 102, 241, 0);
  }
}

.connection-lines {
  position: absolute;
  inset: 0;
  opacity: 0.6;
}

.animate-draw {
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  animation: drawLine 4s ease-in-out infinite;
}

@keyframes drawLine {
  0% {
    stroke-dashoffset: 1000;
  }
  50% {
    stroke-dashoffset: 0;
  }
  100% {
    stroke-dashoffset: -1000;
  }
}

/* Floating Solutions */
.floating-solutions {
  position: absolute;
  inset: 0;
}

.solution-bubble {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  animation: bubbleFloat 6s ease-in-out infinite;
  color: white;
  font-size: 0.75rem;
  font-weight: 500;
}

.bubble-1 {
  top: 15%;
  left: 10%;
  animation-delay: 0s;
}

.bubble-2 {
  top: 25%;
  right: 15%;
  animation-delay: 1s;
}

.bubble-3 {
  bottom: 35%;
  left: 15%;
  animation-delay: 2s;
}

.bubble-4 {
  bottom: 25%;
  right: 25%;
  animation-delay: 3s;
}

.bubble-5 {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation-delay: 4s;
}

@keyframes bubbleFloat {
  0%,
  100% {
    transform: translateY(0px) scale(1);
  }
  50% {
    transform: translateY(-20px) scale(1.05);
  }
}

/* Hero Overlay */
.hero-overlay {
  background: linear-gradient(
    135deg,
    rgba(30, 27, 75, 0.8) 0%,
    rgba(55, 48, 163, 0.6) 25%,
    rgba(99, 102, 241, 0.4) 50%,
    rgba(139, 92, 246, 0.6) 75%,
    rgba(168, 85, 247, 0.8) 100%
  );
}

/* Navigation */
.hero-navbar {
  backdrop-filter: blur(10px);
}

.navbar-transparent {
  background: transparent;
}

.navbar-scrolled {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.navbar-scrolled .nav-link {
  color: #374151 !important;
}

.navbar-scrolled .nav-link:hover {
  color: #6366f1 !important;
}

.nav-link {
  color: white;
  font-weight: 500;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link:hover,
.nav-link.active {
  color: #fbbf24;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #fbbf24, #f59e0b);
  transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  mt: 2;
  w: 64;
  background: white;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.3s ease;
}

.group:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-link {
  display: block;
  padding: 12px 16px;
  color: #374151;
  text-decoration: none;
  transition: all 0.2s ease;
  border-radius: 8px;
  margin: 4px 8px;
}

.dropdown-link:hover {
  background: #f3f4f6;
  color: #6366f1;
}

.cta-phone {
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px 0 0 8px;
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.cta-phone:hover {
  background: rgba(255, 255, 255, 0.2);
}

.cta-demo {
  padding: 8px 16px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 0 8px 8px 0;
  color: white;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  transform: perspective(1px) translateZ(0);
}

.cta-demo:hover {
  background: linear-gradient(135deg, #5b5af5, #7c3aed);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
}

/* Hero Content */
.hero-content {
  animation: fadeInUp 1s ease-out;
  position: relative;
  z-index: 10;
  padding-top: 6rem; /* Account for fixed navbar */
}

.content-view {
  opacity: 0;
  transform: translateY(30px);
  transition: all 1s ease-out;
}

.view-active {
  opacity: 1;
  transform: translateY(0);
}

.view-active > * {
  opacity: 0;
  transform: translateY(20px);
  animation: slideInUp 0.8s ease-out forwards;
}

.view-active .badge {
  animation-delay: 0.1s;
}
.view-active .hero-title {
  animation-delay: 0.2s;
}
.view-active .hero-description {
  animation-delay: 0.3s;
}
.view-active .trending-tags {
  animation-delay: 0.4s;
}
.view-active .btn {
  animation-delay: 0.5s;
}
.view-active .live-stats {
  animation-delay: 0.6s;
}

@keyframes slideInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Glassmorphism Badge */
.glassmorphism {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.pulse-animation {
  animation: pulse 2s infinite;
}

/* Hero Title */
.hero-title {
  font-family: 'Rubik', sans-serif;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.text-gradient {
  background-size: 200% 200%;
  animation: gradientShift 3s ease-in-out infinite;
}

@keyframes gradientShift {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

/* Trending Tags */
.trending-tags {
  animation: fadeIn 1s ease-out;
}

.trending-tag {
  display: inline-block;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 500;
  backdrop-filter: blur(5px);
  animation: tagFloat 0.8s ease-out forwards;
  opacity: 0;
  transform: translateY(20px);
}

@keyframes tagFloat {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.trending-tag:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
  transition: all 0.3s ease;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  padding: 12px 24px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-decoration: none;
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    45deg,
    transparent,
    rgba(255, 255, 255, 0.1),
    transparent
  );
  transform: translateX(-100%);
  transition: transform 0.6s ease;
}

.btn:hover::before {
  transform: translateX(100%);
}

.btn-primary {
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  color: #92400e;
  box-shadow: 0 4px 15px rgba(251, 191, 36, 0.3);
}

.btn-primary:hover {
  background: linear-gradient(135deg, #f59e0b, #d97706);
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(251, 191, 36, 0.4);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  backdrop-filter: blur(10px);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.2);
}

/* Live Stats */
.live-stats {
  animation: fadeInUp 1s ease-out 0.8s both;
}

.stat-item {
  padding: 1rem 0;
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: #fbbf24;
  font-family: 'JetBrains Mono', monospace;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Marketplace Preview */
.marketplace-preview {
  animation: fadeInRight 1s ease-out 0.6s both;
}

.preview-container {
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

.preview-header {
  background: rgba(255, 255, 255, 0.1);
  padding: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.header-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.control-dots {
  display: flex;
  gap: 0.5rem;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.dot.red {
  background: #ef4444;
}
.dot.yellow {
  background: #fbbf24;
}
.dot.green {
  background: #10b981;
}

.header-title {
  color: white;
  font-weight: 600;
  display: flex;
  align-items: center;
}

.header-badge {
  background: #10b981;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.preview-content {
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
}

/* Search Preview */
.search-preview {
  margin-bottom: 1.5rem;
}

.search-input {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.search-icon {
  color: rgba(255, 255, 255, 0.6);
}

.search-text {
  color: white;
  flex-grow: 1;
}

.typing-effect::after {
  content: '|';
  animation: blink 1s infinite;
}

@keyframes blink {
  0%,
  50% {
    opacity: 1;
  }
  51%,
  100% {
    opacity: 0;
  }
}

.search-suggestions {
  display: flex;
  flex-wrap: gap;
  gap: 0.5rem;
}

.suggestion {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 4px 8px;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.8);
}

/* Categories Preview */
.categories-preview {
  margin-bottom: 1.5rem;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}

.category-card {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 1rem;
  text-align: center;
  animation: categoryFadeIn 0.8s ease-out forwards;
  opacity: 0;
  transform: translateY(20px);
}

@keyframes categoryFadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.category-icon {
  color: #fbbf24;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.category-name {
  color: white;
  font-weight: 500;
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.category-count {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.75rem;
}

/* Solutions Preview */
.solutions-preview {
}

.preview-title {
  color: white;
  font-weight: 600;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.solution-items {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.solution-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 0.75rem;
  position: relative;
}

.solution-logo {
  flex-shrink: 0;
}

.logo-placeholder {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.25rem;
}

.solution-info {
  flex-grow: 1;
}

.solution-name {
  color: white;
  font-weight: 500;
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.solution-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.stars {
  display: flex;
  gap: 1px;
  color: #fbbf24;
  font-size: 0.75rem;
}

.rating-text {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.75rem;
}

.solution-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: #ef4444;
  color: white;
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 0.625rem;
  font-weight: 600;
}

.solution-badge.trending {
  background: #ef4444;
  animation: pulse 2s infinite;
}

/* Scroll Indicator */
.scroll-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  animation: bounce 2s infinite;
}

.mouse {
  position: relative;
  width: 24px;
  height: 40px;
  border: 2px solid rgba(255, 255, 255, 0.5);
  border-radius: 12px;
}

.wheel {
  position: absolute;
  width: 4px;
  height: 8px;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 2px;
  left: 50%;
  top: 8px;
  transform: translateX(-50%);
  animation: scroll-wheel 2s infinite;
}

@keyframes scroll-wheel {
  0% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  50% {
    opacity: 0.5;
    transform: translate(-50%, 8px);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@keyframes bounce {
  0%,
  20%,
  53%,
  80%,
  100% {
    transform: translateY(0);
  }
  40%,
  43% {
    transform: translateY(-8px);
  }
  70% {
    transform: translateY(-4px);
  }
  90% {
    transform: translateY(-2px);
  }
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .hero-title {
    font-size: 3rem;
  }

  .marketplace-preview {
    display: none;
  }

  .floating-solutions {
    display: none;
  }
}

@media screen and (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-description {
    font-size: 1.125rem;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }

  .trending-tags {
    text-align: center;
  }

  .live-stats {
    gap: 1rem;
  }

  .stat-number {
    font-size: 1.5rem;
  }
}

/* Animation Keyframes */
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

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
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
</style>
