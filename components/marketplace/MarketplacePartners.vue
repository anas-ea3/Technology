<template>
  <section class="marketplace-partners">
    <div class="partners-container">
      <!-- Section Header -->
      <div class="partners-header">
        <div class="header-badge">
          <svg class="integration-icon" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M10.5 6L8.5 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2h-8l-2-2z"
            />
          </svg>
          <span>{{ dynamicBadgeText }}</span>
        </div>

        <h2 class="partners-title">
          {{ dynamicTitle }}
          <span class="title-accent">{{ integrationCount }}+ Integrations</span>
        </h2>

        <p class="partners-description">
          {{ dynamicDescription }}
        </p>

        <!-- Integration Statistics -->
        <div class="integration-stats">
          <div
            class="stat-card"
            v-for="stat in integrationStats"
            :key="stat.label"
          >
            <div class="stat-icon">
              <component :is="stat.icon" />
            </div>
            <div class="stat-content">
              <span class="stat-number">{{ stat.value }}</span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Partners Grid with Auto-Generated Logos -->
      <div class="partners-grid">
        <!-- Featured Partners Section -->
        <div class="featured-partners">
          <h3 class="section-subtitle">Enterprise Partners</h3>
          <div class="partners-showcase">
            <div
              v-for="partner in featuredPartners"
              :key="partner.id"
              :class="['partner-card', 'featured', partner.category]"
              @click="viewPartnerDetails(partner)"
              @mouseenter="startPartnerAnimation(partner)"
              @mouseleave="stopPartnerAnimation(partner)"
            >
              <div class="card-background">
                <div
                  class="gradient-overlay"
                  :style="{ background: partner.gradient }"
                ></div>
                <div class="particle-layer">
                  <div
                    v-for="i in 12"
                    :key="i"
                    class="particle"
                    :style="{
                      animationDelay: `${i * 0.3}s`,
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }"
                  ></div>
                </div>
              </div>

              <div class="partner-content">
                <div class="partner-logo">
                  <div
                    class="logo-container"
                    :style="{ backgroundColor: partner.primaryColor }"
                  >
                    <span class="logo-text">{{ partner.logoText }}</span>
                  </div>
                  <div
                    class="logo-glow"
                    :style="{ backgroundColor: partner.primaryColor }"
                  ></div>
                </div>

                <div class="partner-info">
                  <h4 class="partner-name">{{ partner.name }}</h4>
                  <p class="partner-category">{{ partner.category }}</p>
                  <div class="partner-metrics">
                    <span class="metric">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path
                          d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                        />
                      </svg>
                      {{ partner.activeIntegrations }} active
                    </span>
                    <span class="metric">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path
                          d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                        />
                      </svg>
                      {{ partner.rating }}/5
                    </span>
                  </div>
                </div>

                <div class="partner-actions">
                  <button
                    class="connect-btn"
                    @click.stop="connectPartner(partner)"
                  >
                    <span>Connect</span>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                    </svg>
                  </button>

                  <button
                    class="details-btn"
                    @click.stop="viewPartnerDetails(partner)"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path
                        d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Integration Status Indicator -->
              <div
                class="integration-status"
                :class="partner.integrationStatus"
              >
                <div class="status-dot"></div>
                <span class="status-text">{{ partner.integrationStatus }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Category-based Partners Grid -->
        <div class="category-partners">
          <div
            v-for="category in partnerCategories"
            :key="category.name"
            class="category-section"
          >
            <div class="category-header">
              <div class="category-icon">
                <component :is="category.icon" />
              </div>
              <h3 class="category-title">{{ category.name }}</h3>
              <span class="category-count"
                >{{ category.partners.length }} partners</span
              >

              <button
                @click="toggleCategoryExpansion(category)"
                class="expand-btn"
              >
                <svg
                  :class="{ 'rotate-180': category.expanded }"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"
                  />
                </svg>
              </button>
            </div>

            <transition name="slide-down">
              <div v-if="category.expanded" class="category-grid">
                <div
                  v-for="partner in category.partners"
                  :key="partner.id"
                  :class="['partner-mini-card', partner.status]"
                  @click="quickConnect(partner)"
                >
                  <div
                    class="mini-logo"
                    :style="{ backgroundColor: partner.color }"
                  >
                    {{ partner.name.substring(0, 2) }}
                  </div>

                  <div class="mini-info">
                    <span class="mini-name">{{ partner.name }}</span>
                    <span class="mini-type">{{ partner.type }}</span>
                  </div>

                  <div class="mini-actions">
                    <button
                      v-if="partner.status === 'available'"
                      class="mini-connect"
                      @click.stop="quickConnect(partner)"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                      </svg>
                    </button>

                    <div
                      v-else-if="partner.status === 'connected'"
                      class="mini-connected"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path
                          d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                        />
                      </svg>
                    </div>

                    <div v-else class="mini-coming-soon">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path
                          d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </transition>
          </div>
        </div>

        <!-- Integration Analytics -->
        <div class="integration-analytics">
          <h3 class="analytics-title">Integration Analytics</h3>

          <div class="analytics-grid">
            <div class="analytics-card">
              <div class="card-header">
                <h4>Most Popular Integrations</h4>
                <span class="period-badge">This month</span>
              </div>

              <div class="popularity-chart">
                <div
                  v-for="(item, index) in popularIntegrations"
                  :key="item.name"
                  class="chart-item"
                >
                  <div class="item-info">
                    <span class="item-rank">{{ index + 1 }}</span>
                    <span class="item-name">{{ item.name }}</span>
                  </div>
                  <div class="item-bar">
                    <div
                      class="bar-fill"
                      :style="{
                        width: `${item.percentage}%`,
                        backgroundColor: item.color,
                      }"
                    ></div>
                  </div>
                  <span class="item-percentage">{{ item.percentage }}%</span>
                </div>
              </div>
            </div>

            <div class="analytics-card">
              <div class="card-header">
                <h4>Recent Connections</h4>
                <span class="live-badge">
                  <div class="live-dot"></div>
                  Live
                </span>
              </div>

              <div class="recent-connections">
                <div
                  v-for="connection in recentConnections"
                  :key="connection.id"
                  class="connection-item"
                >
                  <div
                    class="connection-avatar"
                    :style="{ backgroundColor: connection.color }"
                  >
                    {{ connection.name.substring(0, 1) }}
                  </div>
                  <div class="connection-details">
                    <span class="connection-name">{{ connection.name }}</span>
                    <span class="connection-time">{{
                      connection.timeAgo
                    }}</span>
                  </div>
                  <div class="connection-status">
                    <div class="status-indicator success"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="analytics-card">
              <div class="card-header">
                <h4>Integration Health</h4>
                <span class="health-score" :class="healthScoreClass"
                  >{{ healthScore }}%</span
                >
              </div>

              <div class="health-metrics">
                <div class="health-item">
                  <span class="health-label">Active Connections</span>
                  <div class="health-bar">
                    <div
                      class="health-fill"
                      style="width: 92%; background: #10b981"
                    ></div>
                  </div>
                  <span class="health-value">92%</span>
                </div>

                <div class="health-item">
                  <span class="health-label">Sync Success Rate</span>
                  <div class="health-bar">
                    <div
                      class="health-fill"
                      style="width: 98%; background: #10b981"
                    ></div>
                  </div>
                  <span class="health-value">98%</span>
                </div>

                <div class="health-item">
                  <span class="health-label">Response Time</span>
                  <div class="health-bar">
                    <div
                      class="health-fill"
                      style="width: 85%; background: #f59e0b"
                    ></div>
                  </div>
                  <span class="health-value">85%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Integration Builder CTA -->
      <div class="integration-builder">
        <div class="builder-content">
          <div class="builder-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"
              />
            </svg>
          </div>

          <div class="builder-text">
            <h3>Custom Integration Builder</h3>
            <p>
              Don't see your favorite tool? Create custom integrations with our
              no-code builder.
            </p>
          </div>

          <button class="builder-btn" @click="openIntegrationBuilder">
            <span>Build Integration</span>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface Partner {
  id: string
  name: string
  category: string
  logoText: string
  primaryColor: string
  gradient: string
  rating: number
  activeIntegrations: number
  integrationStatus: 'connected' | 'available' | 'coming-soon'
}

interface CategoryPartner {
  id: string
  name: string
  type: string
  color: string
  status: 'available' | 'connected' | 'coming-soon'
}

interface PartnerCategory {
  name: string
  icon: string
  expanded: boolean
  partners: CategoryPartner[]
}

// Auto-generate partners data
const generateFeaturedPartners = (): Partner[] => {
  const categories = [
    'HRIS',
    'Analytics',
    'Productivity',
    'Communication',
    'Security',
    'Finance',
  ]
  const companies = [
    'TechCorp',
    'DataFlow',
    'ConnectLabs',
    'SecureBase',
    'CloudSync',
    'WorkPro',
  ]

  return Array.from({ length: 6 }, (_, index) => ({
    id: `partner-${index + 1}`,
    name: companies[index],
    category: categories[index],
    logoText: companies[index].substring(0, 2),
    primaryColor: `hsl(${(index * 60) % 360}, 70%, 60%)`,
    gradient: `linear-gradient(135deg, hsl(${
      (index * 60) % 360
    }, 70%, 60%) 0%, hsl(${(index * 60 + 40) % 360}, 70%, 70%) 100%)`,
    rating: Math.floor(Math.random() * 2) + 4,
    activeIntegrations: Math.floor(Math.random() * 500) + 100,
    integrationStatus: (['connected', 'available', 'coming-soon'] as const)[
      index % 3
    ],
  }))
}

const generateCategoryPartners = (): PartnerCategory[] => {
  const categories = [
    { name: 'Human Resources', icon: 'UsersIcon' },
    { name: 'Finance & Accounting', icon: 'CurrencyIcon' },
    { name: 'Project Management', icon: 'ClipboardIcon' },
    { name: 'Communication', icon: 'ChatIcon' },
    { name: 'Analytics & BI', icon: 'ChartIcon' },
    { name: 'Security & Compliance', icon: 'ShieldIcon' },
  ]

  return categories.map((category, categoryIndex) => ({
    ...category,
    expanded: categoryIndex < 2, // First 2 categories expanded by default
    partners: Array.from(
      { length: Math.floor(Math.random() * 8) + 4 },
      (_, index) => ({
        id: `${category.name.toLowerCase().replace(/ /g, '-')}-${index}`,
        name: `${category.name.split(' ')[0]}Tool ${index + 1}`,
        type: ['SaaS', 'Enterprise', 'API', 'Plugin'][index % 4],
        color: `hsl(${(categoryIndex * 60 + index * 20) % 360}, 60%, 50%)`,
        status: (['available', 'connected', 'coming-soon'] as const)[index % 3],
      })
    ),
  }))
}

export default Vue.extend({
  name: 'MarketplacePartners',
  data() {
    const currentDate = new Date()
    const isBusinessHours =
      currentDate.getHours() >= 9 && currentDate.getHours() <= 17

    return {
      // Dynamic content
      dynamicBadgeText: isBusinessHours
        ? 'Live Integrations'
        : 'Partner Network',
      dynamicTitle: isBusinessHours
        ? 'Connect & Integrate'
        : 'Seamless Partnerships',
      integrationCount: 523,
      dynamicDescription: `${
        isBusinessHours ? 'Real-time' : 'Comprehensive'
      } integrations with leading HR, productivity, and business tools. Connect your existing workflow in minutes, not months.`,

      // Integration statistics
      integrationStats: [
        { icon: 'ConnectIcon', label: 'Connected Apps', value: '150+' },
        { icon: 'SyncIcon', label: 'Data Syncs/Day', value: '2.5M' },
        { icon: 'SpeedIcon', label: 'Avg Setup Time', value: '5min' },
        { icon: 'ReliabilityIcon', label: 'Uptime', value: '99.9%' },
      ],

      // Partners data
      featuredPartners: generateFeaturedPartners(),
      partnerCategories: generateCategoryPartners(),

      // Analytics data
      popularIntegrations: [
        { name: 'Slack', percentage: 85, color: '#4A154B' },
        { name: 'Google Workspace', percentage: 78, color: '#4285F4' },
        { name: 'Microsoft Teams', percentage: 72, color: '#6264A7' },
        { name: 'Zoom', percentage: 65, color: '#2D8CFF' },
        { name: 'Salesforce', percentage: 58, color: '#00A1E0' },
      ],

      recentConnections: Array.from({ length: 5 }, (_, index) => ({
        id: `connection-${index}`,
        name: ['Slack', 'Teams', 'Zoom', 'Drive', 'Notion'][index],
        timeAgo: [
          '2 min ago',
          '5 min ago',
          '12 min ago',
          '1 hour ago',
          '3 hours ago',
        ][index],
        color: `hsl(${index * 70}, 60%, 50%)`,
      })),

      healthScore: 95,

      // Animation states
      animatingPartners: new Set<string>(),
    }
  },

  computed: {
    healthScoreClass() {
      if (this.healthScore >= 90) return 'excellent'
      if (this.healthScore >= 75) return 'good'
      if (this.healthScore >= 60) return 'fair'
      return 'poor'
    },
  },

  methods: {
    // Partner interactions
    viewPartnerDetails(partner: Partner) {
      console.log('Viewing partner details:', partner.name)
      this.$emit('view-partner', partner)
    },

    connectPartner(partner: Partner) {
      console.log('Connecting to partner:', partner.name)
      partner.integrationStatus = 'connected'
      this.$emit('connect-partner', partner)
    },

    quickConnect(partner: CategoryPartner) {
      if (partner.status === 'available') {
        partner.status = 'connected'
        console.log('Quick connected:', partner.name)
        this.$emit('quick-connect', partner)
      }
    },

    // Category management
    toggleCategoryExpansion(category: PartnerCategory) {
      category.expanded = !category.expanded
    },

    // Animation methods
    startPartnerAnimation(partner: Partner) {
      this.animatingPartners.add(partner.id)
    },

    stopPartnerAnimation(partner: Partner) {
      this.animatingPartners.delete(partner.id)
    },

    // Integration builder
    openIntegrationBuilder() {
      console.log('Opening integration builder')
      this.$emit('open-builder')
    },
  },
})
</script>

<style lang="postcss" scoped>
.marketplace-partners {
  @apply py-20 bg-gradient-to-br from-gray-50 via-white to-indigo-50;
  position: relative;
  overflow: hidden;
}

.marketplace-partners::before {
  content: '';
  position: absolute;
  top: -30%;
  left: -20%;
  width: 140%;
  height: 160%;
  background: radial-gradient(
    circle,
    rgba(139, 92, 246, 0.08) 0%,
    transparent 70%
  );
  animation: rotate 30s linear infinite;
}

.partners-container {
  @apply max-w-7xl mx-auto px-4;
  position: relative;
  z-index: 1;
}

/* Header Section */
.partners-header {
  @apply text-center mb-16;
}

.header-badge {
  @apply inline-flex items-center gap-2 px-4 py-2 mb-6;
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 2rem;
  color: #8b5cf6;
  font-weight: 600;
  font-size: 0.875rem;
}

.integration-icon {
  @apply w-4 h-4;
}

.partners-title {
  @apply text-4xl lg:text-6xl font-bold mb-6;
  background: linear-gradient(135deg, #1e293b 0%, #8b5cf6 50%, #06b6d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
}

.title-accent {
  @apply block mt-2;
  background: linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.partners-description {
  @apply text-lg text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed;
}

.integration-stats {
  @apply grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto;
}

.stat-card {
  @apply flex items-center gap-4 p-6 rounded-xl;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  @apply w-12 h-12 rounded-lg flex items-center justify-center;
  background: linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%);
  color: white;
}

.stat-content {
  @apply flex flex-col;
}

.stat-number {
  @apply text-2xl font-bold text-gray-900;
}

.stat-label {
  @apply text-sm text-gray-600 font-medium;
}

/* Featured Partners */
.featured-partners {
  @apply mb-16;
}

.section-subtitle {
  @apply text-2xl font-bold text-gray-900 mb-8;
}

.partners-showcase {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8;
}

.partner-card {
  @apply relative rounded-2xl overflow-hidden cursor-pointer;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.partner-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

.card-background {
  @apply absolute inset-0;
}

.gradient-overlay {
  @apply absolute inset-0 opacity-20;
}

.particle-layer {
  @apply absolute inset-0;
}

.particle {
  @apply absolute w-1 h-1 bg-white rounded-full opacity-30;
  animation: float 4s ease-in-out infinite;
}

.partner-content {
  @apply relative p-6 z-10;
}

.partner-logo {
  @apply relative mb-4;
}

.logo-container {
  @apply w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-xl;
  position: relative;
  z-index: 2;
}

.logo-glow {
  @apply absolute inset-0 rounded-xl opacity-20;
  filter: blur(8px);
  animation: pulse 2s ease-in-out infinite;
}

.partner-info {
  @apply mb-6;
}

.partner-name {
  @apply text-xl font-bold text-gray-900 mb-1;
}

.partner-category {
  @apply text-sm text-gray-600 font-medium mb-3;
}

.partner-metrics {
  @apply flex gap-4 text-sm text-gray-600;
}

.metric {
  @apply flex items-center gap-1;
}

.metric svg {
  @apply w-4 h-4;
}

.partner-actions {
  @apply flex gap-3;
}

.connect-btn {
  @apply flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold transition-all duration-300;
  background: linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%);
  color: white;
}

.connect-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(139, 92, 246, 0.4);
}

.connect-btn svg {
  @apply w-4 h-4;
}

.details-btn {
  @apply w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #8b5cf6;
}

.details-btn:hover {
  background: #8b5cf6;
  color: white;
  transform: scale(1.1);
}

.details-btn svg {
  @apply w-5 h-5;
}

.integration-status {
  @apply absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold;
}

.integration-status.connected {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.integration-status.available {
  background: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
  border: 1px solid rgba(59, 130, 246, 0.3);
}

.integration-status.coming-soon {
  background: rgba(107, 114, 128, 0.1);
  color: #6b7280;
  border: 1px solid rgba(107, 114, 128, 0.3);
}

.status-dot {
  @apply w-2 h-2 rounded-full;
}

.integration-status.connected .status-dot {
  background: #10b981;
  animation: pulse 2s ease-in-out infinite;
}

.integration-status.available .status-dot {
  background: #3b82f6;
}

.integration-status.coming-soon .status-dot {
  background: #6b7280;
}

/* Category Partners */
.category-partners {
  @apply mb-16 space-y-6;
}

.category-section {
  @apply rounded-2xl overflow-hidden;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
}

.category-header {
  @apply flex items-center justify-between p-6 cursor-pointer;
  transition: all 0.3s ease;
}

.category-header:hover {
  background: rgba(255, 255, 255, 0.5);
}

.category-icon {
  @apply w-10 h-10 rounded-lg flex items-center justify-center;
  background: linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%);
  color: white;
}

.category-title {
  @apply flex-1 ml-4 text-lg font-bold text-gray-900;
}

.category-count {
  @apply text-sm text-gray-500 font-medium mr-4;
}

.expand-btn {
  @apply w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300;
  background: rgba(139, 92, 246, 0.1);
  color: #8b5cf6;
}

.expand-btn svg {
  @apply w-5 h-5 transition-transform duration-300;
}

.expand-btn svg.rotate-180 {
  transform: rotate(180deg);
}

.category-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6 pt-0;
}

.partner-mini-card {
  @apply flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-all duration-300;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.partner-mini-card:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.mini-logo {
  @apply w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm;
}

.mini-info {
  @apply flex-1 flex flex-col;
}

.mini-name {
  @apply font-semibold text-gray-900;
}

.mini-type {
  @apply text-xs text-gray-500;
}

.mini-actions {
  @apply flex items-center;
}

.mini-connect {
  @apply w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300;
  background: linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%);
  color: white;
}

.mini-connect:hover {
  transform: scale(1.1);
}

.mini-connect svg {
  @apply w-4 h-4;
}

.mini-connected {
  @apply w-8 h-8 rounded-lg flex items-center justify-center;
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.mini-connected svg {
  @apply w-4 h-4;
}

.mini-coming-soon {
  @apply w-8 h-8 rounded-lg flex items-center justify-center;
  background: rgba(107, 114, 128, 0.1);
  color: #6b7280;
}

.mini-coming-soon svg {
  @apply w-4 h-4;
}

/* Integration Analytics */
.integration-analytics {
  @apply mb-16;
}

.analytics-title {
  @apply text-2xl font-bold text-gray-900 mb-8;
}

.analytics-grid {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-8;
}

.analytics-card {
  @apply p-6 rounded-2xl;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
}

.card-header {
  @apply flex justify-between items-center mb-6;
}

.card-header h4 {
  @apply text-lg font-bold text-gray-900;
}

.period-badge {
  @apply px-3 py-1 text-xs font-semibold rounded-full;
  background: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
}

.live-badge {
  @apply flex items-center gap-2 px-3 py-1 text-xs font-semibold rounded-full;
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.live-dot {
  @apply w-2 h-2 rounded-full bg-green-500;
  animation: pulse 2s ease-in-out infinite;
}

.health-score {
  @apply px-3 py-1 text-sm font-bold rounded-full;
}

.health-score.excellent {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.health-score.good {
  background: rgba(245, 158, 11, 0.1);
  color: #f59e0b;
}

.health-score.fair {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

/* Popularity Chart */
.popularity-chart {
  @apply space-y-4;
}

.chart-item {
  @apply flex items-center gap-4;
}

.item-info {
  @apply flex items-center gap-3 w-32;
}

.item-rank {
  @apply w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold;
  background: linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%);
  color: white;
}

.item-name {
  @apply font-medium text-gray-900;
}

.item-bar {
  @apply flex-1 h-3 bg-gray-200 rounded-full overflow-hidden;
}

.bar-fill {
  @apply h-full rounded-full transition-all duration-1000;
}

.item-percentage {
  @apply w-12 text-sm font-medium text-gray-600 text-right;
}

/* Recent Connections */
.recent-connections {
  @apply space-y-4;
}

.connection-item {
  @apply flex items-center gap-3;
}

.connection-avatar {
  @apply w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm;
}

.connection-details {
  @apply flex-1 flex flex-col;
}

.connection-name {
  @apply font-medium text-gray-900;
}

.connection-time {
  @apply text-xs text-gray-500;
}

.connection-status {
  @apply flex items-center;
}

.status-indicator {
  @apply w-2 h-2 rounded-full;
}

.status-indicator.success {
  background: #10b981;
  animation: pulse 2s ease-in-out infinite;
}

/* Health Metrics */
.health-metrics {
  @apply space-y-4;
}

.health-item {
  @apply flex items-center gap-4;
}

.health-label {
  @apply w-24 text-sm text-gray-600;
}

.health-bar {
  @apply flex-1 h-2 bg-gray-200 rounded-full overflow-hidden;
}

.health-fill {
  @apply h-full rounded-full transition-all duration-1000;
}

.health-value {
  @apply w-12 text-sm font-medium text-gray-600 text-right;
}

/* Integration Builder */
.integration-builder {
  @apply rounded-2xl p-8;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.1) 0%,
    rgba(6, 182, 212, 0.1) 100%
  );
  border: 1px solid rgba(139, 92, 246, 0.2);
}

.builder-content {
  @apply flex items-center gap-6;
}

.builder-icon {
  @apply w-16 h-16 rounded-xl flex items-center justify-center;
  background: linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%);
  color: white;
}

.builder-icon svg {
  @apply w-8 h-8;
}

.builder-text {
  @apply flex-1;
}

.builder-text h3 {
  @apply text-xl font-bold text-gray-900 mb-2;
}

.builder-text p {
  @apply text-gray-600;
}

.builder-btn {
  @apply flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300;
  background: linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%);
  color: white;
}

.builder-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(139, 92, 246, 0.4);
}

.builder-btn svg {
  @apply w-4 h-4;
}

/* Transitions */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.slide-down-enter,
.slide-down-leave-to {
  max-height: 0;
  opacity: 0;
}

.slide-down-enter-to,
.slide-down-leave {
  max-height: 1000px;
  opacity: 1;
}

/* Animations */
@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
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

/* Responsive Design */
@media (max-width: 768px) {
  .partners-title {
    @apply text-3xl;
  }

  .integration-stats {
    @apply grid-cols-2;
  }

  .partners-showcase {
    @apply grid-cols-1;
  }

  .analytics-grid {
    @apply grid-cols-1;
  }

  .builder-content {
    @apply flex-col text-center;
  }

  .category-header {
    @apply flex-wrap;
  }

  .category-title {
    @apply w-full mt-2;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .marketplace-partners {
    @apply bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900;
  }

  .partners-description {
    @apply text-gray-300;
  }

  .partner-card {
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .partner-name {
    @apply text-white;
  }

  .category-title {
    @apply text-white;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .partner-card {
    transition: none;
  }

  .particle {
    animation: none;
  }

  .logo-glow {
    animation: none;
  }

  .live-dot {
    animation: none;
  }
}
</style>
