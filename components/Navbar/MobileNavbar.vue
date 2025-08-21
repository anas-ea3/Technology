<template>
  <div>
    <!-- Mobile Menu Overlay -->
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-transparent z-30"
      @click="closeMobileMenu"
    />
    
    <!-- Mobile Menu Dropdown -->
    <div
      :class="`fixed left-4 right-4 top-full bg-white/95 backdrop-blur-md shadow-xl rounded-lg border border-gray-200/30 z-40 transition-all duration-300 ${
        isOpen ? 'opacity-100 translate-y-2' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`"
      @click.stop
    >
      <!-- Mobile Menu Content -->
      <div class="max-h-80 overflow-y-auto">
        <nav class="p-3 space-y-1">
          <!-- Simple Links -->
          <NuxtLink
            v-for="(item, index) in simpleNavItems"
            :key="index"
            :to="item.url"
            class="mobile-nav-link block w-full py-2"
            @click="closeMobileMenu"
          >
            {{ item.name }}
          </NuxtLink>

          <!-- Dropdown Items -->
          <div
            v-for="(dropdown, index) in dropdownNavItems"
            :key="`dropdown-${index}`"
            class="mobile-dropdown"
          >
            <button
              @click="toggleMobileDropdown(index)"
              class="mobile-nav-link mobile-dropdown-trigger w-full text-left block py-2"
              :aria-expanded="activeDropdown === index"
            >
              {{ dropdown.name }}
              <font-awesome-icon
                :icon="['fas', 'chevron-down']"
                class="ml-auto text-sm transition-transform duration-200"
                :class="{ 'rotate-180': activeDropdown === index }"
              />
            </button>
            
            <!-- Mobile Dropdown Content -->
            <div
              :class="`mobile-dropdown-content ${
                activeDropdown === index ? 'open' : ''
              }`"
            >
              <div class="py-1 pl-3 space-y-1">
                <div v-for="(item, itemIndex) in dropdown.items" :key="itemIndex" class="block w-full">
                  <!-- Regular Item -->
                  <NuxtLink
                    v-if="!item.submenu"
                    :to="item.url"
                    class="mobile-sub-link block w-full py-2"
                    @click="closeMobileMenu"
                  >
                    {{ item.name }}
                  </NuxtLink>
                  
                  <!-- Item with Submenu -->
                  <div v-else class="mobile-submenu">
                    <button
                      @click="toggleMobileSubmenu(index, itemIndex)"
                      class="mobile-sub-link mobile-submenu-trigger w-full text-left block py-2"
                      :aria-expanded="activeSubmenu[index] === itemIndex"
                    >
                      {{ item.name }}
                      <font-awesome-icon
                        :icon="['fas', 'chevron-down']"
                        class="ml-auto text-xs transition-transform duration-200"
                        :class="{ 'rotate-180': activeSubmenu[index] === itemIndex }"
                      />
                    </button>
                    
                    <!-- Mobile Submenu Content -->
                    <div
                      :class="`mobile-submenu-content ${
                        activeSubmenu[index] === itemIndex ? 'open' : ''
                      }`"
                    >
                      <div class="py-1 pl-3 space-y-1">
                        <NuxtLink
                          v-for="(subItem, subIndex) in item.submenu"
                          :key="subIndex"
                          :to="subItem.url"
                          class="mobile-subsub-link block w-full py-2"
                          @click="closeMobileMenu"
                        >
                          {{ subItem.name }}
                        </NuxtLink>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <!-- Mobile CTA Section -->
        <div class="p-3 border-t border-gray-200/50 space-y-2 bg-gray-50/80">
          <a
            href="tel:+971528621714"
            class="mobile-cta-phone"
            @click="closeMobileMenu"
          >
            <font-awesome-icon :icon="['fas', 'phone']" class="mr-3" />
            +971 52 86 21714
          </a>
          <NuxtLink
            to="/contact"
            class="mobile-cta-demo"
            @click="closeMobileMenu"
          >
            <font-awesome-icon :icon="['fas', 'circle-play']" class="mr-3" />
            Book Demo
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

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

export default Vue.extend({
  name: 'MobileNavbar',
  props: {
    isOpen: {
      type: Boolean,
      default: false,
    },
    navigationData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      activeDropdown: -1,
      activeSubmenu: {} as { [key: number]: number },
    }
  },
  computed: {
    simpleNavItems(): NavItem[] {
      const items: NavItem[] = []
      Object.entries(this.navigationData).forEach(([key, value]) => {
        if (typeof value === 'string') {
          items.push({ name: key, url: value })
        }
      })
      return items
    },
    dropdownNavItems(): DropdownNav[] {
      const items: DropdownNav[] = []
      Object.entries(this.navigationData).forEach(([key, value]) => {
        if (typeof value === 'object' && value !== null && (value as any).dropdown) {
          items.push({ name: key, items: (value as any).items })
        }
      })
      return items
    },
  },
  watch: {
    isOpen(newVal) {
      if (newVal) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
        this.resetMobileMenu()
      }
    },
    '$route'() {
      // Close mobile menu when route changes
      this.closeMobileMenu()
    },
  },
  beforeDestroy() {
    document.body.style.overflow = ''
  },
  methods: {
    closeMobileMenu() {
      this.$emit('close')
    },
    toggleMobileDropdown(index: number) {
      this.activeDropdown = this.activeDropdown === index ? -1 : index
      if (this.activeDropdown !== index) {
        this.$set(this.activeSubmenu, index, -1)
      }
    },
    toggleMobileSubmenu(dropdownIndex: number, itemIndex: number) {
      const currentSubmenu = this.activeSubmenu[dropdownIndex] || -1
      this.$set(
        this.activeSubmenu,
        dropdownIndex,
        currentSubmenu === itemIndex ? -1 : itemIndex
      )
    },
    resetMobileMenu() {
      this.activeDropdown = -1
      this.activeSubmenu = {}
    },
  },
})
</script>

<style lang="postcss" scoped>
.mobile-nav-link {
  @apply block px-3 py-2.5 text-gray-800 font-medium rounded-md hover:bg-gray-50/80 hover:text-purple-600 transition-all duration-200 text-sm;
  min-height: 40px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid rgba(229, 231, 235, 0.2);
}

.mobile-nav-link.nuxt-link-exact-active {
  background: linear-gradient(90deg, rgba(112, 58, 149, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%) !important;
  color: #703a95 !important;
  font-weight: 600;
}

.mobile-dropdown-trigger {
  @apply flex items-center justify-between;
}

.mobile-dropdown-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
}

.mobile-dropdown-content.open {
  max-height: 500px;
}

.mobile-sub-link {
  @apply block px-3 py-2 text-gray-600 text-sm font-medium rounded-md hover:bg-gray-50/60 hover:text-purple-600 transition-all duration-200;
  min-height: 36px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid rgba(229, 231, 235, 0.15);
}

.mobile-sub-link.nuxt-link-exact-active {
  background: linear-gradient(90deg, rgba(112, 58, 149, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%) !important;
  color: #703a95 !important;
}

.mobile-submenu-trigger {
  @apply flex items-center justify-between;
}

.mobile-submenu-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
}

.mobile-submenu-content.open {
  max-height: 300px;
}

.mobile-subsub-link {
  @apply block px-3 py-1.5 text-gray-500 text-sm rounded-md hover:bg-gray-50/40 hover:text-purple-600 transition-all duration-200;
  min-height: 32px;
  display: flex;
  align-items: center;
  margin-left: 0.75rem;
  border-bottom: 1px solid rgba(229, 231, 235, 0.1);
}

.mobile-subsub-link.nuxt-link-exact-active {
  background: linear-gradient(90deg, rgba(112, 58, 149, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%) !important;
  color: #703a95 !important;
}

.mobile-cta-phone {
  @apply flex items-center w-full px-3 py-2.5 text-gray-700 bg-gray-100/60 rounded-lg hover:bg-gray-200/60 transition-all duration-200 text-sm;
}

.mobile-cta-demo {
  @apply flex items-center justify-center w-full px-3 py-2.5 text-white rounded-lg transition-all duration-200 transform hover:scale-105 text-sm;
  background: linear-gradient(90deg, #703a95 0%, #9333ea 100%) !important;
}

.mobile-cta-demo:hover {
  background: linear-gradient(90deg, #5d2d7a 0%, #7c3aed 100%) !important;
}

/* Smooth scrolling for mobile menu */
.mobile-navbar-content {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.mobile-navbar-content::-webkit-scrollbar {
  display: none;
}
</style>