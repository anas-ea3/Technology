<template>
  <div class="relative group flex items-center">
    <button
      :class="buttonClasses"
      @click="toggleDropdown"
      @keydown.enter="toggleDropdown"
      @keydown.space="toggleDropdown"
      :aria-expanded="isOpen"
      :aria-haspopup="true"
    >
      {{ title }}
      <font-awesome-icon
        :icon="['fas', 'chevron-down']"
        class="ml-1 text-xs transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
      />
    </button>
    
    <!-- Dropdown Menu -->
    <div
      :class="`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white rounded-lg shadow-xl transition-all duration-300 z-50 border border-gray-200 ${
        isDesktop 
          ? 'w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible' 
          : 'w-80'
      }`"
      :style="dropdownStyle"
      role="menu"
      @mouseleave="isDesktop ? null : closeDropdown()"
    >
      <div class="py-2">
        <div v-for="(item, index) in items" :key="index">
          <!-- Regular Item -->
          <NuxtLink
            v-if="!item.submenu"
            :to="item.url"
            class="dropdown-link"
            active-class="dropdown-link-active"
            exact-active-class="dropdown-link-exact-active"
            role="menuitem"
            @click="closeDropdown"
          >
            <font-awesome-icon
              v-if="item.icon"
              :icon="item.icon"
              class="mr-3 text-gray-500"
            />
            {{ item.name }}
          </NuxtLink>
          
          <!-- Item with Submenu -->
          <div v-else class="relative submenu-container">
            <button
              class="dropdown-link submenu-trigger w-full text-left"
              @click="toggleSubmenu(index)"
              @mouseover="showSubmenu(index)"
              @mouseleave="hideSubmenu(index)"
              :aria-expanded="activeSubmenu === index"
              :aria-haspopup="true"
            >
              <font-awesome-icon
                v-if="item.icon"
                :icon="item.icon"
                class="mr-3 text-gray-500"
              />
              {{ item.name }}
              <font-awesome-icon
                :icon="['fas', 'chevron-right']"
                class="ml-auto text-xs"
              />
            </button>
            
            <!-- Submenu -->
            <div
              :class="`absolute left-full top-0 mt-0 ml-1 w-56 bg-white rounded-lg shadow-xl transition-all duration-300 z-60 ${
                activeSubmenu === index 
                  ? 'opacity-100 visible' 
                  : 'opacity-0 invisible'
              }`"
              role="menu"
              @mouseenter="isDesktop ? showSubmenu(index) : null"
              @mouseleave="isDesktop ? hideSubmenu(index) : null"
            >
              <div class="py-2">
                <NuxtLink
                  v-for="(subItem, subIndex) in item.submenu"
                  :key="subIndex"
                  :to="subItem.url"
                  class="dropdown-link"
                  active-class="dropdown-link-active"
                  exact-active-class="dropdown-link-exact-active"
                  role="menuitem"
                  @click="closeDropdown"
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
</template>

<script lang="ts">
import Vue from 'vue'

interface DropdownItem {
  name: string
  url?: string
  icon?: string[]
  submenu?: DropdownItem[]
}

export default Vue.extend({
  name: 'NavbarDropdown',
  props: {
    title: {
      type: String,
      required: true,
    },
    items: {
      type: Array as () => DropdownItem[],
      required: true,
    },
    navLinkClass: {
      type: String,
      default: 'nav-link flex items-center',
    },
    isDesktop: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      isOpen: false,
      activeSubmenu: -1,
      submenuTimeout: null as NodeJS.Timeout | null,
    }
  },
  computed: {
    dropdownStyle(): any {
      if (this.isDesktop) {
        return {}
      }
      // Access isOpen directly since it's defined in data()
      return {
        opacity: this.isOpen ? '1' : '0',
        visibility: this.isOpen ? 'visible' : 'hidden',
        transform: this.isOpen ? 'translateY(0)' : 'translateY(-10px)',
      }
    },
    hasActiveChild(): boolean {
      const currentPath = this.$route.path
      return this.items.some((item: any) => {
        if (item.url && currentPath === item.url) {
          return true
        }
        if (item.submenu) {
          return item.submenu.some((subItem: any) => currentPath === subItem.url)
        }
        return false
      })
    },
    buttonClasses(): string {
      const baseClasses = this.navLinkClass
      return this.hasActiveChild ? `${baseClasses} dropdown-parent-active` : baseClasses
    },
  },
  methods: {
    toggleDropdown() {
      if (!this.isDesktop) {
        this.isOpen = !this.isOpen
      }
    },
    closeDropdown() {
      this.isOpen = false
      this.activeSubmenu = -1
      this.clearSubmenuTimeout()
    },
    toggleSubmenu(index: number) {
      if (!this.isDesktop) {
        this.activeSubmenu = this.activeSubmenu === index ? -1 : index
      }
    },
    showSubmenu(index: number) {
      if (this.isDesktop) {
        this.clearSubmenuTimeout()
        this.activeSubmenu = index
      }
    },
    hideSubmenu(index: number) {
      if (this.isDesktop) {
        this.submenuTimeout = setTimeout(() => {
          if (this.activeSubmenu === index) {
            this.activeSubmenu = -1
          }
        }, 300)
      }
    },
    clearSubmenuTimeout() {
      if (this.submenuTimeout) {
        clearTimeout(this.submenuTimeout)
        this.submenuTimeout = null
      }
    },
  },
  beforeDestroy() {
    this.clearSubmenuTimeout()
  },
})
</script>

<style lang="postcss" scoped>
.nav-link {
  @apply font-medium transition-all duration-300 cursor-pointer;
  position: relative;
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

.nav-link.nuxt-link-exact-active,
.nav-link.dropdown-parent-active {
  color: #703a95 !important;
  font-weight: 600;
}

.nav-link.dropdown-parent-active:after {
  width: 100%;
}

.dropdown-link {
  @apply block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-purple-600 transition-colors duration-200;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.dropdown-link:last-child {
  border-bottom: none;
}

.dropdown-link:hover {
  background: linear-gradient(90deg, rgba(112, 58, 149, 0.05) 0%, rgba(147, 51, 234, 0.05) 100%) !important;
}

.dropdown-link-active,
.dropdown-link-exact-active {
  background: linear-gradient(90deg, rgba(112, 58, 149, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%) !important;
  color: #703a95 !important;
  font-weight: 600;
  border-left: 3px solid #703a95;
  padding-left: calc(1rem - 3px);
}

.dropdown-link-active:hover,
.dropdown-link-exact-active:hover {
  background: linear-gradient(90deg, rgba(112, 58, 149, 0.15) 0%, rgba(147, 51, 234, 0.15) 100%) !important;
}

.submenu-container:hover .submenu-trigger {
  background: linear-gradient(90deg, rgba(112, 58, 149, 0.05) 0%, rgba(147, 51, 234, 0.05) 100%) !important;
  color: #703a95 !important;
}

/* Submenu positioning */
.submenu-container:hover .absolute {
  opacity: 1;
  visibility: visible;
}

/* Mobile responsive adjustments */
@media screen and (max-width: 1023px) {
  .absolute.left-full {
    position: relative;
    left: 0;
    top: 0;
    margin: 0;
    box-shadow: none;
    border-left: 2px solid #703a95;
    margin-left: 1rem;
    border-radius: 0;
  }
}
</style>