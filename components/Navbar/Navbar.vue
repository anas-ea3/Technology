<template>
  <nav
    :class="navbarClasses"
    :style="navbarStyles"
  >
    <div class="container mx-auto px-4 xl:px-6">
      <div class="flex items-center justify-between py-3">
        <!-- Left Section: Logo (moved closer to left edge) -->
        <div class="flex items-center flex-shrink-0">
          <NavbarLogo :scrolled="scrolled" />
        </div>

        <!-- Center Section: Navigation Links -->
        <div class="hidden lg:flex items-center justify-center flex-1 space-x-6 mx-6">
          <!-- Simple Navigation Links -->
          <NuxtLink
            v-for="(item, index) in simpleNavItems"
            :key="index"
            :to="item.url"
            :class="getNavLinkClass()"
          >
            <span :class="{'whitespace-nowrap': item.name === 'Why RadixHR'}" style="white-space: nowrap;">{{ item.name }}</span>
          </NuxtLink>

          <!-- Dropdown Navigation Items -->
          <NavbarDropdown
            v-for="(dropdown, index) in dropdownNavItems"
            :key="`desktop-dropdown-${index}`"
            :title="dropdown.name"
            :items="dropdown.items"
            :nav-link-class="getNavLinkClass()"
            :is-desktop="true"
          />
        </div>

        <!-- Right Section: CTA Buttons and Mobile Button (moved closer to right edge) -->
        <div class="flex items-center gap-2 flex-shrink-0">
          <!-- CTA Buttons (Desktop only) -->
          <div class="hidden lg:flex items-center gap-4">
            <a 
              href="tel:+971528621714" 
              class="cta-phone"
              :class="{ 'white-navbar': currentColorScheme.navbar === 'white' || scrolled }"
              :style="ctaPhoneStyles"
            >
              <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
              +971 52 86 21714
            </a>
            <NuxtLink 
              to="/contact" 
              class="cta-demo"
              :style="ctaDemoStyles"
            >
              <font-awesome-icon :icon="['fas', 'circle-play']" class="mr-2" />
              Book Demo
            </NuxtLink>
          </div>
          
          <!-- Mobile Menu Button -->
          <button
            class="lg:hidden mobile-menu-btn p-2 bg-white/10 rounded-md"
            :class="getMobileButtonClass()"
            @click="toggleMobileMenu"
            aria-label="Toggle mobile menu"
          >
            <font-awesome-icon :icon="['fas', 'bars']" class="text-xl" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation -->
    <MobileNavbar
      :is-open="mobileMenuOpen"
      :navigation-data="navigationStructure"
      @close="closeMobileMenu"
    />
  </nav>
</template>

<script lang="ts">
import Vue from 'vue'
import NavbarLogo from './NavbarLogo.vue'
import NavbarDropdown from './NavbarDropdown.vue'
import MobileNavbar from './MobileNavbar.vue'

interface NavItem {
  name: string
  url: string
}

interface DropdownItem {
  name: string
  url?: string
  submenu?: NavItem[]
}

interface DropdownNav {
  name: string
  items: DropdownItem[]
}

interface ColorScheme {
  navbar: string
  text: string
  ctaPhone: string
  ctaDemo: string
}

export default Vue.extend({
  name: 'Navbar',
  components: {
    NavbarLogo,
    NavbarDropdown,
    MobileNavbar,
  },
  data() {
    return {
      scrolled: false,
      mobileMenuOpen: false,
      navigationStructure: {
        "Home": "/",
        "Why RadixHR": "/why-radixhr",
        "Product": {
          dropdown: true,
          items: [
            //{ name: "People Management", url: "/product/people-management" },
            { name: "AI Employee", url: "/ai-employee" },
            { name: "Payroll", url: "/product/payroll" },
            { name: "Leave Management", url: "/product/leave-management" },
            { name: "Attendance", url: "/product/attendance" },
            { name: "Performance", url: "/product/performance" },
            { name: "Self-Service", url: "/product/self-service" },
            { name: "Engagement", url: "/product/engagement" },
            // { name: "Workflows & Automations", url: "/workflows-automations" },
            // { name: "Document Management", url: "/document-management" }
          ]
        },
        "Solutions": {
          dropdown: true,
          items: [
            { name: "HR Software", url: "/hr-software" },
            { name: "Recruitment", url: "/recruitment" },
            { name: "Marketplace", url: "/marketplace" },
            { name: "Statutory Compliance", url: "/statutory-compliance" }
          ]
        },
        "Resources": {
          dropdown: true,
          items: [
          { name: "Contact", url: "/contact" },
            { name: "Blogs", url: "/blogs" },
            { name: "Case Studies", url: "/case-studies" },
            { name: "About", url: "/about" },
            { name: "Customers", url: "/customers" },
            { 
              name: "Guides", 
              submenu: [
                // { name: "Payroll Guide", url: "/guides/payroll-guide" },
                { name: "Leave Management Guide", url: "/guide-leave-management" },
                { name: "Attendance Management Guide", url: "/guide-attendance-management" },
                { name: "Performance Management Guide", url: "/guide-performance-management" }
              ]
            }
          ]
        },
        // "Contact": "/contact"
      },
      pageColorSchemes: {
        "/": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/about": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/customers": { navbar: "transparent", text: "dark", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/hr-software": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/payroll": { navbar: "blue", text: "white", ctaPhone: "blue-bg", ctaDemo: "white" },
        // "/people-management": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/product/leave-management": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/product/attendance": { navbar: "transparent", text: "dark", ctaPhone: "purple-bg", ctaDemo: "gradient" },
        "/performance": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/product/self-service": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/engagement": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        // "/workflows-automations": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        // "/document-management": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/recruitment": { navbar: "transparent", text: "dark", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/marketplace": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/statutory-compliance": { navbar: "transparent", text: "dark", ctaPhone: "purple-bg", ctaDemo: "gradient" },
        "/contact": { navbar: "white", text: "dark", ctaPhone: "purple-bg", ctaDemo: "purple" },
        "/blogs": { navbar: "white", text: "dark", ctaPhone: "purple-bg", ctaDemo: "purple" },
        "/case-studies": { navbar: "transparent", text: "white", ctaPhone: "purple-bg", ctaDemo: "purple" },
        "/guide-attendance-management": { navbar: "transparent", text: "dark", ctaPhone: "purple-bg", ctaDemo: "purple" },
        "/guide-leave-management": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "gradient" },
        "/guide-performance-management": { navbar: "transparent", text: "white", ctaPhone: "white-bg", ctaDemo: "purple" },
        "/ai-employee": { navbar: "white", text: "dark", ctaPhone: "purple-bg", ctaDemo: "purple" },
        "/why-radixhr": { navbar: "white", text: "dark", ctaPhone: "purple-bg", ctaDemo: "purple" },
        "/what-is-payroll": { navbar: "white", text: "dark", ctaPhone: "purple-bg", ctaDemo: "purple" },
        "/academy": { navbar: "white", text: "dark", ctaPhone: "purple-bg", ctaDemo: "purple" }


      }
    }
  },
  computed: {
    currentRoute(): string {
      return this.$route.path
    },
    currentColorScheme(): ColorScheme {
      const scheme = (this.pageColorSchemes as any)[this.currentRoute] || (this.pageColorSchemes as any)["/"]
      return {
        navbar: scheme.navbar,
        text: scheme.text,
        ctaPhone: scheme.ctaPhone,
        ctaDemo: scheme.ctaDemo
      }
    },
    navbarClasses(): string {
      const baseClasses = 'hero-navbar fixed top-0 w-full z-50 transition-all duration-300'
      
      if (this.scrolled) {
        return `${baseClasses} bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/30 scrolled`
      }
      
      return `${baseClasses} bg-transparent backdrop-blur-sm`
    },
    navbarStyles(): any {
      if (this.scrolled) {
        return {}
      }

      const scheme = this.currentColorScheme
      const styles: any = {}

      switch (scheme.navbar) {
        case 'gradient':
          styles.background = 'linear-gradient(90deg, rgba(112, 58, 149, 0.9) 0%, rgba(147, 51, 234, 0.9) 100%) !important'
          break
        case 'blue':
          styles.background = 'rgba(59, 130, 246, 0.9) !important'
          break
        case 'white':
          styles.background = 'rgba(255, 255, 255, 0.95) !important'
          styles.backdropFilter = 'blur(10px) !important'
          break
        case 'dark':
          styles.background = 'rgba(17, 24, 39, 0.9) !important'
          break
        default:
          styles.background = 'transparent !important'
      }

      return styles
    },
    ctaPhoneStyles(): any {
      const scheme = this.currentColorScheme
      const baseStyles = {
        padding: '0.5rem 1rem',
        borderRadius: '0.5rem 0 0 0.5rem',
        transition: 'all 0.3s ease',
        fontSize: '0.875rem',
        fontWeight: '500'
      }

      // For scrolled state or white navbar pages, always use purple styling
      if (this.scrolled || scheme.navbar === 'white') {
        return {
          ...baseStyles,
          background: 'rgba(112, 58, 149, 0.1) !important',
          border: '1px solid rgba(112, 58, 149, 0.3) !important',
          color: '#703a95 !important'
        }
      }

      switch (scheme.ctaPhone) {
        case 'white-bg':
          return {
            ...baseStyles,
            background: 'rgba(255, 255, 255, 0.1) !important',
            border: '1px solid rgba(255, 255, 255, 0.2) !important',
            color: 'white !important',
            padding: '0.4rem 0.8rem',
            fontSize: '0.8rem'
          }
        case 'blue-bg':
          return {
            ...baseStyles,
            background: 'rgba(59, 130, 246, 0.2) !important',
            border: '1px solid rgba(59, 130, 246, 0.3) !important',
            color: 'white !important',
            padding: '0.4rem 0.8rem',
            fontSize: '0.8rem'
          }
        case 'purple-bg':
          return {
            ...baseStyles,
            background: 'rgba(112, 58, 149, 0.1) !important',
            border: '1px solid rgba(112, 58, 149, 0.3) !important',
            color: '#703a95 !important',
            padding: '0.4rem 0.8rem',
            fontSize: '0.8rem'
          }
        default:
          return {
            ...baseStyles,
            background: 'rgba(255, 255, 255, 0.1) !important',
            border: '1px solid rgba(255, 255, 255, 0.2) !important',
            color: 'white !important'
          }
      }
    },
    ctaDemoStyles(): any {
      const scheme = this.currentColorScheme
      const baseStyles = {
        padding: '0.4rem 0.8rem',
        borderRadius: '0 0.5rem 0.5rem 0',
        transition: 'all 0.3s ease',
        fontSize: '0.8rem',
        fontWeight: '500',
        transform: 'scale(1)'
      }

      switch (scheme.ctaDemo) {
        case 'gradient':
          return {
            ...baseStyles,
            background: 'linear-gradient(90deg, #703a95 0%, #9333ea 100%) !important',
            color: 'white !important'
          }
        case 'white':
          return {
            ...baseStyles,
            background: 'white !important',
            color: '#703a95 !important'
          }
        case 'purple':
          return {
            ...baseStyles,
            background: 'linear-gradient(90deg, #703a95 0%, #9333ea 100%) !important',
            color: 'white !important'
          }
        default:
          return baseStyles
      }
    },
    simpleNavItems(): NavItem[] {
      const items: NavItem[] = []
      Object.entries(this.navigationStructure).forEach(([key, value]) => {
        if (typeof value === 'string') {
          items.push({ name: key, url: value })
        }
      })
      return items
    },
    dropdownNavItems(): DropdownNav[] {
      const items: DropdownNav[] = []
      Object.entries(this.navigationStructure).forEach(([key, value]) => {
        if (typeof value === 'object' && value.dropdown) {
          items.push({ name: key, items: value.items })
        }
      })
      return items
    },
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    // Initialize scrolled state based on current scroll position
    this.handleScroll()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      // Change navbar from transparent to white after scrolling 50px
      this.scrolled = window.scrollY > 50
    },
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    closeMobileMenu() {
      this.mobileMenuOpen = false
    },
    getNavLinkClass(): string {
      const textColor = this.scrolled ? 'text-gray-800' : this.getTextColor()
      return `nav-link ${textColor} flex items-center h-full`
    },
    getMobileButtonClass(): string {
      return this.scrolled ? 'text-gray-800' : this.getTextColor()
    },
    getTextColor(): string {
      const scheme = this.currentColorScheme
      switch (scheme.text) {
        case 'white':
          return 'text-white'
        case 'dark':
          return 'text-gray-800'
        default:
          return 'text-white'
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Navigation Styles */
.hero-navbar {
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.nav-link {
  @apply font-medium transition-all duration-300;
  position: relative;
  text-decoration: none;
}

.nav-link:hover {
  color: #703a95 !important;
}

.nav-link:after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #703a95 0%, #9333ea 100%) !important;
  transition: width 0.3s ease;
}

.nav-link:hover:after,
.nav-link.nuxt-link-exact-active:after {
  width: 100%;
}

.nav-link.nuxt-link-exact-active {
  color: #703a95 !important;
  font-weight: 600;
}

/* CTA Buttons */
.cta-phone {
  text-decoration: none;
  display: flex;
  align-items: center;
  color: white; /* Fallback color */
}

/* Ensure visibility on white navbar - force purple text */
.hero-navbar.scrolled .cta-phone,
.hero-navbar[style*="white"] .cta-phone,
body .cta-phone[style*="white"],
.cta-phone.white-navbar {
  color: #703a95 !important;
  background: rgba(112, 58, 149, 0.1) !important;
  border: 1px solid rgba(112, 58, 149, 0.3) !important;
}

/* Even higher specificity for white navbar cases */
.hero-navbar .cta-phone.white-navbar {
  color: #703a95 !important;
  background: rgba(112, 58, 149, 0.1) !important;
  border: 1px solid rgba(112, 58, 149, 0.3) !important;
}

.cta-phone:hover {
  background: rgba(112, 58, 149, 0.2) !important;
  color: #703a95 !important;
  transform: scale(1.05);
}

.cta-demo {
  text-decoration: none;
  display: flex;
  align-items: center;
}

.cta-demo:hover {
  background: linear-gradient(90deg, #5d2d7a 0%, #7c3aed 100%) !important;
  transform: scale(1.05) !important;
}

/* Mobile Menu Button */
.mobile-menu-btn {
  @apply p-2 transition-all duration-300;
}

.mobile-menu-btn:hover {
  color: #703a95 !important;
  transform: scale(1.1);
}

/* Scrolled state adjustments */
.hero-navbar.scrolled .cta-phone:hover {
  background: rgba(112, 58, 149, 0.2) !important;
  color: #5d2d7a !important;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1023px) {
  .container {
    @apply px-3;
  }
  
  .py-3 {
    @apply py-2;
  }
  
  /* Ensure proper spacing on mobile */
  .flex.items-center.justify-between {
    gap: 0.75rem;
  }
}

@media screen and (max-width: 768px) {
  .container {
    @apply px-4;
  }
  
  .flex.items-center.justify-between {
    gap: 0.5rem;
  }
  
  /* Tighter mobile layout */
  .flex-shrink-0 {
    min-width: fit-content;
  }
}

@media screen and (max-width: 480px) {
  .container {
    @apply px-3;
  }
  
  .py-3 {
    @apply py-1.5;
  }
}
</style>