<template>
  <div
    class="ai-employee-section relative py-20 bg-gradient-to-br from-slate-50 via-[#703a95]/10 to-blue-50 overflow-hidden"
  >
    <!-- Animated Background -->
    <div class="absolute inset-0">
      <!-- Floating Elements -->
      <div class="floating-elements">
        <div class="floating-circle circle-1"></div>
        <div class="floating-circle circle-2"></div>
        <div class="floating-circle circle-3"></div>
      </div>

      <!-- Neural Network Background -->
      <div class="neural-network">
        <svg
          class="w-full h-full absolute inset-0 opacity-5"
          viewBox="0 0 1000 1000"
        >
          <defs>
            <linearGradient
              id="neural-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" style="stop-color: #703a95; stop-opacity: 1" />
              <stop
                offset="100%"
                style="stop-color: #3b82f6; stop-opacity: 1"
              />
            </linearGradient>
          </defs>
          <!-- Animated neural connections -->
          <g class="neural-connections">
            <line
              x1="100"
              y1="100"
              x2="300"
              y2="200"
              stroke="url(#neural-gradient)"
              stroke-width="2"
              opacity="0.3"
            >
              <animate
                attributeName="opacity"
                values="0.1;0.5;0.1"
                dur="3s"
                repeatCount="indefinite"
              />
            </line>
            <line
              x1="300"
              y1="200"
              x2="500"
              y2="150"
              stroke="url(#neural-gradient)"
              stroke-width="2"
              opacity="0.3"
            >
              <animate
                attributeName="opacity"
                values="0.1;0.5;0.1"
                dur="4s"
                repeatCount="indefinite"
              />
            </line>
          </g>
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Main Hero Section -->
      <div class="text-center mb-16">
        <div class="ai-badge-hero">
          <div class="badge-glow"></div>
          <font-awesome-icon :icon="['fas', 'robot']" class="text-lg mr-3" />
          <span class="font-bold">Meet Your AI Employee</span>
          <div class="badge-pulse"></div>
        </div>

        <h1
          class="text-4xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight"
        >
          Your
          <span class="ai-text-gradient">AI Employee</span>
          <br />
          <span class="typing-text">{{ currentCapability }}</span>
        </h1>

        <p
          class="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8"
        >
          Meet the most advanced AI workforce member that integrates seamlessly
          into your organization. With computer access, internet browsing, and
          human-like interactions.
        </p>

        <!-- Advanced AI Avatar System -->
        <div class="ai-avatar-ecosystem mb-12">
          <div class="ecosystem-container">
            <!-- Left Communication Block -->
            <div class="comm-block left-block">
              <div class="block-inner">
                <div class="block-icon">
                  <font-awesome-icon :icon="['fas', 'comments']" />
                </div>
                <h4 class="block-title">Natural Conversations</h4>
                <p class="block-desc">Engages in human-like dialogue</p>
                <div class="block-activity">
                  <div class="activity-dot"></div>
                  <span>Active</span>
                </div>
              </div>
              <div class="connection-line to-avatar"></div>
            </div>

            <!-- Center Avatar Section -->
            <div class="avatar-center">
              <!-- Animated Background Rings -->
              <div class="avatar-rings">
                <div class="ring ring-1"></div>
                <div class="ring ring-2"></div>
                <div class="ring ring-3"></div>
              </div>

              <!-- Human Avatar -->
              <div class="human-avatar">
                <div class="avatar-glow"></div>
                <div class="avatar-image">
                  <!-- Professional Smiling Avatar -->
                  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient
                        id="skinGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          style="stop-color: #fdbcb4; stop-opacity: 1"
                        />
                        <stop
                          offset="100%"
                          style="stop-color: #f4a09c; stop-opacity: 1"
                        />
                      </linearGradient>
                      <linearGradient
                        id="hairGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          style="stop-color: #4a5568; stop-opacity: 1"
                        />
                        <stop
                          offset="100%"
                          style="stop-color: #2d3748; stop-opacity: 1"
                        />
                      </linearGradient>
                      <linearGradient
                        id="shirtGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          style="stop-color: #703a95; stop-opacity: 1"
                        />
                        <stop
                          offset="100%"
                          style="stop-color: #703a95; stop-opacity: 1"
                        />
                      </linearGradient>
                    </defs>

                    <!-- Background Circle -->
                    <circle
                      cx="100"
                      cy="100"
                      r="95"
                      fill="#f3f4f6"
                      opacity="0.5"
                    />

                    <!-- Shirt/Shoulders -->
                    <path
                      d="M 40 180 Q 100 160 160 180 L 160 200 L 40 200 Z"
                      fill="url(#shirtGradient)"
                    />

                    <!-- Neck -->
                    <rect
                      x="85"
                      y="140"
                      width="30"
                      height="25"
                      fill="url(#skinGradient)"
                    />

                    <!-- Face -->
                    <ellipse
                      cx="100"
                      cy="90"
                      rx="45"
                      ry="55"
                      fill="url(#skinGradient)"
                    />

                    <!-- Hair -->
                    <path
                      d="M 55 65 Q 100 40 145 65 L 145 55 Q 100 25 55 55 Z"
                      fill="url(#hairGradient)"
                    />

                    <!-- Eyes -->
                    <ellipse cx="80" cy="85" rx="5" ry="7" fill="#2d3748">
                      <animate
                        attributeName="ry"
                        values="7;1;7"
                        dur="4s"
                        repeatCount="indefinite"
                      />
                    </ellipse>
                    <ellipse cx="120" cy="85" rx="5" ry="7" fill="#2d3748">
                      <animate
                        attributeName="ry"
                        values="7;1;7"
                        dur="4s"
                        repeatCount="indefinite"
                      />
                    </ellipse>

                    <!-- Eye pupils -->
                    <circle cx="80" cy="85" r="2" fill="#1a202c" />
                    <circle cx="120" cy="85" r="2" fill="#1a202c" />

                    <!-- Eye reflections -->
                    <circle cx="82" cy="83" r="1" fill="white" opacity="0.8" />
                    <circle cx="122" cy="83" r="1" fill="white" opacity="0.8" />

                    <!-- Eyebrows -->
                    <path
                      d="M 70 75 Q 80 72 90 75"
                      stroke="#4a5568"
                      stroke-width="2"
                      fill="none"
                      stroke-linecap="round"
                    />
                    <path
                      d="M 110 75 Q 120 72 130 75"
                      stroke="#4a5568"
                      stroke-width="2"
                      fill="none"
                      stroke-linecap="round"
                    />

                    <!-- Smiling Mouth -->
                    <path
                      d="M 80 110 Q 100 120 120 110"
                      stroke="#e53e3e"
                      stroke-width="2.5"
                      fill="none"
                      stroke-linecap="round"
                    >
                      <animate
                        attributeName="d"
                        values="M 80 110 Q 100 120 120 110;M 80 108 Q 100 122 120 108;M 80 110 Q 100 120 120 110"
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </path>

                    <!-- Cheek highlights -->
                    <ellipse
                      cx="65"
                      cy="100"
                      rx="8"
                      ry="5"
                      fill="#ff6b6b"
                      opacity="0.3"
                    />
                    <ellipse
                      cx="135"
                      cy="100"
                      rx="8"
                      ry="5"
                      fill="#ff6b6b"
                      opacity="0.3"
                    />
                  </svg>
                </div>

                <!-- Floating Icons Around Avatar -->
                <div class="floating-icons">
                  <div class="float-icon icon-1">
                    <font-awesome-icon :icon="['fas', 'brain']" />
                  </div>
                  <div class="float-icon icon-2">
                    <font-awesome-icon :icon="['fas', 'lightbulb']" />
                  </div>
                  <div class="float-icon icon-3">
                    <font-awesome-icon :icon="['fas', 'chart-line']" />
                  </div>
                  <div class="float-icon icon-4">
                    <font-awesome-icon :icon="['fas', 'users']" />
                  </div>
                </div>
              </div>

              <!-- Bottom Communication Block -->
              <div class="comm-block bottom-block">
                <div class="block-inner">
                  <div class="block-icon">
                    <font-awesome-icon :icon="['fas', 'brain']" />
                  </div>
                  <h4 class="block-title">Deep Learning</h4>
                  <p class="block-desc">Continuously improving intelligence</p>
                  <div class="block-activity">
                    <div class="activity-dot"></div>
                    <span>Processing</span>
                  </div>
                </div>
                <div class="connection-line from-avatar"></div>
              </div>
            </div>

            <!-- Right Status Block -->
            <div class="status-block right-block">
              <div class="status-header">
                <div class="status-indicator">
                  <div class="indicator-ring"></div>
                  <div class="indicator-core"></div>
                </div>
                <div class="status-title">
                  <h3>AI Agent Online</h3>
                  <p>Processing & Learning</p>
                </div>
              </div>

              <div class="status-metrics">
                <div class="metric">
                  <span class="metric-label">Response Time</span>
                  <span class="metric-value">&lt;0.5s</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Accuracy</span>
                  <span class="metric-value">99.9%</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Tasks Today</span>
                  <span class="metric-value">1,247</span>
                </div>
              </div>

              <div class="activity-waves">
                <div class="wave wave-1"></div>
                <div class="wave wave-2"></div>
                <div class="wave wave-3"></div>
                <div class="wave wave-4"></div>
                <div class="wave wave-5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Core Capabilities - Modern Design -->
      <div class="capabilities-section-modern mb-16">
        <div class="text-center mb-12">
          <div class="section-badge-new">
            <div class="badge-particle particle-1"></div>
            <div class="badge-particle particle-2"></div>
            <div class="badge-particle particle-3"></div>
            <div class="badge-icon-new">
              <font-awesome-icon :icon="['fas', 'microchip']" />
            </div>
            <span class="badge-text-new">Core Capabilities</span>
          </div>

          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Advanced AI
            <span class="capabilities-gradient-text"> Capabilities </span>
          </h2>
          <p class="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Cutting-edge AI capabilities that make it your perfect digital
            workforce member
          </p>
        </div>

        <div class="capabilities-row-grid">
          <!-- Organization Data -->
          <div
            class="capability-card-new"
            :class="{ active: activeCapability === 'data' }"
            @mouseenter="setActiveCapability('data')"
          >
            <div class="card-glow-effect"></div>
            <div class="card-inner">
              <div class="card-icon-wrapper">
                <div class="icon-gradient-bg blue-gradient">
                  <font-awesome-icon :icon="['fas', 'database']" />
                </div>
                <div class="icon-badge">AI Powered</div>
              </div>

              <h3 class="card-title">Organization Data</h3>
              <p class="card-description">
                Complete access to HR systems and employee records with
                intelligent data processing
              </p>

              <div class="card-stats">
                <div class="stat-block">
                  <span class="stat-value">100%</span>
                  <span class="stat-name">Coverage</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-block">
                  <span class="stat-value">&lt;0.1s</span>
                  <span class="stat-name">Query Time</span>
                </div>
              </div>

              <div class="card-footer">
                <div class="progress-bar-new">
                  <div class="progress-fill" style="width: 100%"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Meeting Integration -->
          <div
            class="capability-card-new"
            :class="{ active: activeCapability === 'meeting' }"
            @mouseenter="setActiveCapability('meeting')"
          >
            <div class="card-glow-effect"></div>
            <div class="card-inner">
              <div class="card-icon-wrapper">
                <div class="icon-gradient-bg orange-gradient">
                  <font-awesome-icon :icon="['fas', 'video']" />
                </div>
                <div class="icon-badge">Real-time</div>
              </div>

              <h3 class="card-title">Meeting Integration</h3>
              <p class="card-description">
                Joins meetings with avatar, takes notes, and provides real-time
                insights
              </p>

              <div class="card-stats">
                <div class="stat-block">
                  <span class="stat-value">24/7</span>
                  <span class="stat-name">Available</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-block">
                  <span class="stat-value">98%</span>
                  <span class="stat-name">Accuracy</span>
                </div>
              </div>

              <div class="card-footer">
                <div class="live-indicator">
                  <span class="live-dot"></span>
                  <span>Currently in 3 meetings</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Employee Knowledge -->
          <div
            class="capability-card-new"
            :class="{ active: activeCapability === 'knowledge' }"
            @mouseenter="setActiveCapability('knowledge')"
          >
            <div class="card-glow-effect"></div>
            <div class="card-inner">
              <div class="card-icon-wrapper">
                <div class="icon-gradient-bg pink-gradient">
                  <font-awesome-icon :icon="['fas', 'users']" />
                </div>
                <div class="icon-badge">Personalized</div>
              </div>

              <h3 class="card-title">Employee Knowledge</h3>
              <p class="card-description">
                Knows every employee personally with full context and
                relationship mapping
              </p>

              <div class="card-stats">
                <div class="stat-block">
                  <span class="stat-value">1,247</span>
                  <span class="stat-name">Profiles</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-block">
                  <span class="stat-value">360°</span>
                  <span class="stat-name">View</span>
                </div>
              </div>

              <div class="card-footer">
                <div class="avatar-stack">
                  <div class="avatar" v-for="n in 4" :key="n"></div>
                  <div class="avatar-count">+1,243</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Custom Personality -->
          <div
            class="capability-card-new"
            :class="{ active: activeCapability === 'personality' }"
            @mouseenter="setActiveCapability('personality')"
          >
            <div class="card-glow-effect"></div>
            <div class="card-inner">
              <div class="card-icon-wrapper">
                <div class="icon-gradient-bg green-gradient">
                  <font-awesome-icon :icon="['fas', 'sliders']" />
                </div>
                <div class="icon-badge">Adaptive</div>
              </div>

              <h3 class="card-title">Custom Personality</h3>
              <p class="card-description">
                Fine-tune behavior and communication style to match your company
                culture
              </p>

              <div class="card-stats">
                <div class="stat-block">
                  <span class="stat-value">50+</span>
                  <span class="stat-name">Traits</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-block">
                  <span class="stat-value">∞</span>
                  <span class="stat-name">Combinations</span>
                </div>
              </div>

              <div class="card-footer">
                <div class="trait-bars">
                  <div class="trait-bar">
                    <div class="trait-fill" style="width: 75%"></div>
                  </div>
                  <div class="trait-bar">
                    <div class="trait-fill" style="width: 60%"></div>
                  </div>
                  <div class="trait-bar">
                    <div class="trait-fill" style="width: 90%"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Platform Integration -->
      <div class="platforms-section mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Available
            <span
              class="text-gradient bg-gradient-to-r from-[#703a95] to-pink-600 bg-clip-text text-transparent"
            >
              Everywhere
            </span>
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Seamlessly integrates with all the tools your team already uses
          </p>
        </div>

        <!-- Platform Icons Grid -->
        <div class="platforms-grid">
          <!-- Communication Platforms -->
          <div class="platform-category">
            <h3 class="category-title">Communication</h3>
            <div class="platform-icons">
              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('slack')"
                :class="{ active: activePlatform === 'slack' }"
              >
                <div class="platform-icon slack-icon">
                  <font-awesome-icon :icon="['fab', 'slack']" />
                </div>
                <span class="platform-name">Slack</span>
                <div class="status-dot"></div>
              </div>

              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('teams')"
                :class="{ active: activePlatform === 'teams' }"
              >
                <div class="platform-icon teams-icon">
                  <font-awesome-icon :icon="['fab', 'microsoft']" />
                </div>
                <span class="platform-name">Teams</span>
                <div class="status-dot"></div>
              </div>

              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('discord')"
                :class="{ active: activePlatform === 'discord' }"
              >
                <div class="platform-icon discord-icon">
                  <font-awesome-icon :icon="['fab', 'discord']" />
                </div>
                <span class="platform-name">Discord</span>
                <div class="status-dot"></div>
              </div>

              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('whatsapp')"
                :class="{ active: activePlatform === 'whatsapp' }"
              >
                <div class="platform-icon whatsapp-icon">
                  <font-awesome-icon :icon="['fab', 'whatsapp']" />
                </div>
                <span class="platform-name">WhatsApp</span>
                <div class="status-dot"></div>
              </div>
            </div>
          </div>

          <!-- Productivity Platforms -->
          <div class="platform-category">
            <h3 class="category-title">Productivity</h3>
            <div class="platform-icons">
              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('notion')"
                :class="{ active: activePlatform === 'notion' }"
              >
                <div class="platform-icon notion-icon">
                  <font-awesome-icon :icon="['fas', 'book']" />
                </div>
                <span class="platform-name">Notion</span>
                <div class="status-dot"></div>
              </div>

              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('google')"
                :class="{ active: activePlatform === 'google' }"
              >
                <div class="platform-icon google-icon">
                  <font-awesome-icon :icon="['fab', 'google']" />
                </div>
                <span class="platform-name">Google</span>
                <div class="status-dot"></div>
              </div>

              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('trello')"
                :class="{ active: activePlatform === 'trello' }"
              >
                <div class="platform-icon trello-icon">
                  <font-awesome-icon :icon="['fab', 'trello']" />
                </div>
                <span class="platform-name">Trello</span>
                <div class="status-dot"></div>
              </div>

              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('asana')"
                :class="{ active: activePlatform === 'asana' }"
              >
                <div class="platform-icon asana-icon">
                  <font-awesome-icon :icon="['fas', 'shield']" />
                </div>
                <span class="platform-name">Asana</span>
                <div class="status-dot"></div>
              </div>
            </div>
          </div>

          <!-- System Access -->
          <div class="platform-category">
            <h3 class="category-title">System Access</h3>
            <div class="platform-icons">
              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('email')"
                :class="{ active: activePlatform === 'email' }"
              >
                <div class="platform-icon email-icon">
                  <font-awesome-icon :icon="['fas', 'envelope']" />
                </div>
                <span class="platform-name">Email</span>
                <div class="status-dot"></div>
              </div>

              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('browser')"
                :class="{ active: activePlatform === 'browser' }"
              >
                <div class="platform-icon browser-icon">
                  <font-awesome-icon :icon="['fas', 'globe']" />
                </div>
                <span class="platform-name">Browser</span>
                <div class="status-dot"></div>
              </div>

              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('computer')"
                :class="{ active: activePlatform === 'computer' }"
              >
                <div class="platform-icon computer-icon">
                  <font-awesome-icon :icon="['fas', 'desktop']" />
                </div>
                <span class="platform-name">Computer</span>
                <div class="status-dot"></div>
              </div>

              <div
                class="platform-icon-wrapper"
                @mouseenter="setActivePlatform('api')"
                :class="{ active: activePlatform === 'api' }"
              >
                <div class="platform-icon api-icon">
                  <font-awesome-icon :icon="['fas', 'code']" />
                </div>
                <span class="platform-name">API</span>
                <div class="status-dot"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Statistics & CTA -->
      <div class="bottom-section">
        <!-- Quick Stats -->
        <div class="quick-stats mb-12">
          <div class="stat-item">
            <div class="stat-number">99.9%</div>
            <div class="stat-label">Uptime</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">&lt; 0.5s</div>
            <div class="stat-label">Response</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">15+</div>
            <div class="stat-label">Languages</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">1000+</div>
            <div class="stat-label">Daily Tasks</div>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="cta-section text-center">
          <h3 class="text-2xl font-bold text-gray-800 mb-4">
            Ready to Meet Your AI Employee?
          </h3>
          <p class="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover how our AI Employee can transform your organization with
            advanced capabilities, seamless integrations, and human-like
            interactions.
          </p>
          <div class="cta-buttons">
            <NuxtLink to="/ai-employee" class="btn-primary">
              <font-awesome-icon :icon="['fas', 'robot']" class="mr-2" />
              Learn More About AI Employee
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
            </NuxtLink>
            <NuxtLink to="/contact" class="btn-secondary">
              <font-awesome-icon :icon="['fas', 'calendar']" class="mr-2" />
              Schedule Demo
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'AIEmployeeSection',
  data() {
    return {
      activePlatform: 'slack',
      activeCapability: 'data',
      currentCapability: 'Works Everywhere',
      capabilities: [
        'Works Everywhere',
        'Knows Everyone',
        'Learns Continuously',
        'Adapts Instantly',
      ],
      capabilityIndex: 0,
    }
  },
  mounted() {
    // Auto-cycle through platforms
    setInterval(() => {
      const platforms = [
        'slack',
        'teams',
        'discord',
        'whatsapp',
        'notion',
        'google',
        'trello',
        'asana',
        'email',
        'browser',
        'computer',
        'api',
      ]
      const currentIndex = platforms.indexOf(this.activePlatform)
      this.activePlatform = platforms[(currentIndex + 1) % platforms.length]
    }, 3000)

    // Auto-cycle through capabilities text
    setInterval(() => {
      this.capabilityIndex =
        (this.capabilityIndex + 1) % this.capabilities.length
      this.currentCapability = this.capabilities[this.capabilityIndex]
    }, 3000)

    // Auto-cycle through capability cards
    setInterval(() => {
      const capabilities = ['data', 'meeting', 'knowledge', 'personality']
      const currentIndex = capabilities.indexOf(this.activeCapability)
      this.activeCapability =
        capabilities[(currentIndex + 1) % capabilities.length]
    }, 4000)
  },
  methods: {
    setActivePlatform(platform: string) {
      this.activePlatform = platform
    },
    setActiveCapability(capability: string) {
      this.activeCapability = capability
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Base Styles */
.ai-employee-section {
  position: relative;
}

/* Animated Background */
.floating-elements {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.floating-circle {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.1),
    rgba(59, 130, 246, 0.1)
  );
  animation: float 6s ease-in-out infinite;
}

.circle-1 {
  width: 60px;
  height: 60px;
  top: 10%;
  left: 10%;
  animation-delay: 0s;
}
.circle-2 {
  width: 80px;
  height: 80px;
  top: 20%;
  right: 15%;
  animation-delay: 2s;
}
.circle-3 {
  width: 100px;
  height: 100px;
  bottom: 25%;
  left: 20%;
  animation-delay: 4s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
    opacity: 0.6;
  }
}

/* Hero Section */
.ai-badge-hero {
  @apply relative inline-flex items-center px-6 py-3 rounded-full mb-6;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.1),
    rgba(59, 130, 246, 0.1)
  );
  border: 2px solid rgba(139, 92, 246, 0.2);
  backdrop-filter: blur(20px);
  color: #703a95;
  animation: badgeGlow 3s ease-in-out infinite;
}

.badge-glow {
  position: absolute;
  inset: -2px;
  background: linear-gradient(135deg, #703a95, #3b82f6);
  border-radius: inherit;
  opacity: 0.3;
  animation: badgeGlowPulse 2s ease-in-out infinite;
}

.badge-pulse {
  position: absolute;
  inset: -8px;
  border-radius: inherit;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.2),
    rgba(59, 130, 246, 0.2)
  );
  animation: badgePulse 4s ease-in-out infinite;
}

@keyframes badgeGlow {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

@keyframes badgeGlowPulse {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.5;
  }
}

@keyframes badgePulse {
  0%,
  100% {
    opacity: 0;
    transform: scale(1);
  }
  50% {
    opacity: 0.1;
    transform: scale(1.2);
  }
}

.ai-text-gradient {
  background: linear-gradient(135deg, #703a95, #3b82f6, #ec4899);
  background-size: 300% 300%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 4s ease-in-out infinite;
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

.typing-text {
  display: inline-block;
  position: relative;
  color: #3b82f6;
}

.typing-text::after {
  content: '';
  position: absolute;
  right: -5px;
  top: 0;
  bottom: 0;
  width: 3px;
  background: currentColor;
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

/* Advanced AI Avatar Ecosystem */
.ai-avatar-ecosystem {
  @apply relative py-12;
  min-height: 500px;
}

.ecosystem-container {
  @apply relative max-w-6xl mx-auto;
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 40px;
  align-items: center;
}

/* Communication Blocks */
.comm-block {
  @apply relative;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.95),
    rgba(249, 250, 251, 0.95)
  );
  backdrop-filter: blur(20px);
  border: 1px solid rgba(139, 92, 246, 0.1);
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.comm-block:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(139, 92, 246, 0.15);
  border-color: rgba(139, 92, 246, 0.2);
}

.left-block {
  animation: slideInLeft 1s ease-out;
}

.bottom-block {
  position: absolute;
  bottom: -80px;
  left: 50%;
  transform: translateX(-50%);
  width: 280px;
  animation: slideInBottom 1.2s ease-out;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInBottom {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

.block-inner {
  @apply relative z-10;
}

.block-icon {
  @apply w-12 h-12 rounded-xl mb-4 flex items-center justify-center text-white;
  background: linear-gradient(135deg, #703a95, #3b82f6);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
}

.block-title {
  @apply text-lg font-bold text-gray-800 mb-2;
}

.block-desc {
  @apply text-sm text-gray-600 mb-4;
}

.block-activity {
  @apply flex items-center gap-2 text-xs text-gray-500;
}

.activity-dot {
  @apply w-2 h-2 rounded-full bg-green-500;
  animation: dotPulse 2s infinite;
}

@keyframes dotPulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.5);
  }
}

/* Connection Lines */
.connection-line {
  position: absolute;
  width: 100px;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(139, 92, 246, 0.3),
    rgba(139, 92, 246, 0.6),
    rgba(139, 92, 246, 0.3),
    transparent
  );
  background-size: 200% 100%;
  animation: dataFlow 3s linear infinite;
}

.to-avatar {
  right: -100px;
  top: 50%;
  transform: translateY(-50%);
}

.from-avatar {
  top: -40px;
  left: 50%;
  transform: translateX(-50%) rotate(90deg);
  width: 80px;
}

@keyframes dataFlow {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Center Avatar Section */
.avatar-center {
  @apply relative flex justify-center items-center;
  padding: 80px 0;
}

.avatar-rings {
  @apply absolute inset-0 flex items-center justify-center;
}

.ring {
  @apply absolute rounded-full border;
  border-color: rgba(139, 92, 246, 0.1);
}

.ring-1 {
  width: 320px;
  height: 320px;
  animation: ringRotate 30s linear infinite;
}

.ring-2 {
  width: 280px;
  height: 280px;
  border-color: rgba(59, 130, 246, 0.08);
  animation: ringRotate 40s linear infinite reverse;
}

.ring-3 {
  width: 240px;
  height: 240px;
  border-color: rgba(236, 72, 153, 0.06);
  animation: ringRotate 50s linear infinite;
}

@keyframes ringRotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Human Avatar */
.human-avatar {
  @apply relative z-10;
  width: 200px;
  height: 200px;
  animation: avatarFloat 6s ease-in-out infinite;
}

@keyframes avatarFloat {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.avatar-glow {
  @apply absolute inset-0 rounded-full;
  background: radial-gradient(
    circle,
    rgba(139, 92, 246, 0.2) 0%,
    transparent 70%
  );
  filter: blur(30px);
  animation: glowPulse 4s ease-in-out infinite;
}

@keyframes glowPulse {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.1);
  }
}

.avatar-image {
  @apply relative w-full h-full rounded-full overflow-hidden;
  background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.avatar-image svg {
  @apply w-full h-full;
}

/* Floating Icons */
.floating-icons {
  @apply absolute inset-0 pointer-events-none;
}

.float-icon {
  @apply absolute w-10 h-10 rounded-full flex items-center justify-center text-white text-sm;
  background: linear-gradient(135deg, #703a95, #3b82f6);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
}

.icon-1 {
  top: -20px;
  left: 20px;
  animation: iconFloat1 8s ease-in-out infinite;
}

.icon-2 {
  top: 40px;
  right: -30px;
  animation: iconFloat2 10s ease-in-out infinite;
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.icon-3 {
  bottom: 20px;
  right: 10px;
  animation: iconFloat3 12s ease-in-out infinite;
  background: linear-gradient(135deg, #ec4899, #be185d);
}

.icon-4 {
  bottom: 50px;
  left: -20px;
  animation: iconFloat4 9s ease-in-out infinite;
  background: linear-gradient(135deg, #10b981, #059669);
}

@keyframes iconFloat1 {
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(10px, -10px) rotate(120deg);
  }
  66% {
    transform: translate(-5px, 5px) rotate(240deg);
  }
}

@keyframes iconFloat2 {
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(-10px, 10px) rotate(-120deg);
  }
  66% {
    transform: translate(5px, -5px) rotate(-240deg);
  }
}

@keyframes iconFloat3 {
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(5px, 10px) rotate(180deg);
  }
  66% {
    transform: translate(-10px, -5px) rotate(360deg);
  }
}

@keyframes iconFloat4 {
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(-5px, -10px) rotate(-180deg);
  }
  66% {
    transform: translate(10px, 5px) rotate(-360deg);
  }
}

/* Right Status Block */
.status-block {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.98),
    rgba(249, 250, 251, 0.98)
  );
  backdrop-filter: blur(20px);
  border: 1px solid rgba(139, 92, 246, 0.1);
  border-radius: 20px;
  padding: 28px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
  animation: slideInRight 1s ease-out;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.status-header {
  @apply flex items-center gap-4 mb-6;
}

.status-indicator {
  @apply relative w-12 h-12;
}

.indicator-ring {
  @apply absolute inset-0 rounded-full border-2;
  border-color: rgba(16, 185, 129, 0.3);
  animation: indicatorRing 3s ease-in-out infinite;
}

@keyframes indicatorRing {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.6;
  }
}

.indicator-core {
  @apply absolute inset-2 rounded-full;
  background: linear-gradient(135deg, #10b981, #059669);
  box-shadow: 0 2px 8px rgba(16, 185, 129, 0.4);
  animation: indicatorPulse 2s ease-in-out infinite;
}

@keyframes indicatorPulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(0.95);
  }
}

.status-title h3 {
  @apply text-lg font-bold text-gray-800;
}

.status-title p {
  @apply text-sm text-gray-500;
}

.status-metrics {
  @apply space-y-3 mb-6;
}

.metric {
  @apply flex justify-between items-center py-2 border-b border-gray-100;
}

.metric-label {
  @apply text-sm text-gray-600;
}

.metric-value {
  @apply text-sm font-bold;
  background: linear-gradient(135deg, #703a95, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.activity-waves {
  @apply flex items-end justify-between gap-1 h-8;
}

.wave {
  @apply flex-1;
  background: linear-gradient(to top, #703a95, #3b82f6);
  border-radius: 2px;
  animation: waveAnimation 2s ease-in-out infinite;
}

.wave-1 {
  height: 40%;
  animation-delay: 0s;
}
.wave-2 {
  height: 60%;
  animation-delay: 0.2s;
}
.wave-3 {
  height: 80%;
  animation-delay: 0.4s;
}
.wave-4 {
  height: 55%;
  animation-delay: 0.6s;
}
.wave-5 {
  height: 70%;
  animation-delay: 0.8s;
}

@keyframes waveAnimation {
  0%,
  100% {
    opacity: 0.3;
    transform: scaleY(0.8);
  }
  50% {
    opacity: 1;
    transform: scaleY(1);
  }
}

.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Capabilities Section */
.capabilities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.capability-card {
  @apply p-6 rounded-2xl border transition-all duration-500 cursor-pointer relative overflow-hidden text-center;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(139, 92, 246, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
}

.capability-card:hover,
.capability-card.active {
  transform: translateY(-6px);
  box-shadow: 0 20px 50px rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.3);
}

.capability-icon {
  position: relative;
  width: 60px;
  height: 60px;
  margin: 0 auto 16px;
  border-radius: 16px;
  background: linear-gradient(135deg, #703a95, #3b82f6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
}

.icon-glow {
  position: absolute;
  inset: -4px;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.3),
    rgba(59, 130, 246, 0.3)
  );
  border-radius: inherit;
  animation: iconGlow 3s ease-in-out infinite;
}

@keyframes iconGlow {
  0%,
  100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.1);
  }
}

.capability-card h3 {
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 8px;
}

.capability-card p {
  color: #6b7280;
  font-size: 14px;
  margin-bottom: 12px;
  line-height: 1.5;
}

.capability-stat {
  font-size: 14px;
  font-weight: 600;
  color: #703a95;
  background: rgba(139, 92, 246, 0.1);
  padding: 4px 12px;
  border-radius: 12px;
  display: inline-block;
}

/* Platforms Section */
.platforms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
}

.platform-category {
  text-align: center;
}

.category-title {
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 20px;
}

.platform-icons {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.platform-icon-wrapper {
  @apply p-4 rounded-xl border transition-all duration-300 cursor-pointer relative;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(139, 92, 246, 0.1);
  text-align: center;
}

.platform-icon-wrapper:hover,
.platform-icon-wrapper.active {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(139, 92, 246, 0.15);
  border-color: rgba(139, 92, 246, 0.3);
}

.platform-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: white;
  margin: 0 auto 8px;
}

.slack-icon {
  background: linear-gradient(135deg, #4a154b, #611f69);
}
.teams-icon {
  background: linear-gradient(135deg, #6264a7, #464775);
}
.discord-icon {
  background: linear-gradient(135deg, #5865f2, #3c45a5);
}
.whatsapp-icon {
  background: linear-gradient(135deg, #25d366, #1da851);
}
.notion-icon {
  background: linear-gradient(135deg, #000000, #37352f);
}
.google-icon {
  background: linear-gradient(135deg, #4285f4, #1a73e8);
}
.trello-icon {
  background: linear-gradient(135deg, #0079bf, #005a8b);
}
.asana-icon {
  background: linear-gradient(135deg, #f06a6a, #e24444);
}
.email-icon {
  background: linear-gradient(135deg, #ea4335, #d33b2c);
}
.browser-icon {
  background: linear-gradient(135deg, #4285f4, #1a73e8);
}
.computer-icon {
  background: linear-gradient(135deg, #6b7280, #374151);
}
.api-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.platform-name {
  font-size: 12px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 4px;
}

.platform-icon-wrapper .status-dot {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 6px;
  height: 6px;
  background: #10b981;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

/* Bottom Section */
.quick-stats {
  display: flex;
  justify-content: center;
  gap: 48px;
  flex-wrap: wrap;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 28px;
  font-weight: 700;
  color: #703a95;
  display: block;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
  font-weight: 600;
}

/* CTA Section */
.cta-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300;
  background: linear-gradient(135deg, #703a95, #3b82f6);
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(139, 92, 246, 0.4);
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-gray-700 border-2 transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-color: rgba(139, 92, 246, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(139, 92, 246, 0.4);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Modern Capabilities Section - New Design */
.capabilities-section-modern {
  position: relative;
}

.section-badge-new {
  @apply relative inline-flex items-center gap-3 px-8 py-4 rounded-full mb-8;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.95),
    rgba(249, 250, 251, 0.95)
  );
  border: 1px solid rgba(139, 92, 246, 0.1);
  backdrop-filter: blur(20px);
  box-shadow: 0 4px 24px rgba(139, 92, 246, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.badge-particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: linear-gradient(135deg, #703a95, #3b82f6);
  border-radius: 50%;
  animation: badgeParticleFloat 8s ease-in-out infinite;
}

.particle-1 {
  top: 10px;
  left: 20%;
  animation-delay: 0s;
}
.particle-2 {
  bottom: 10px;
  left: 50%;
  animation-delay: 2s;
}
.particle-3 {
  top: 15px;
  right: 25%;
  animation-delay: 4s;
}

@keyframes badgeParticleFloat {
  0%,
  100% {
    transform: translateY(0) scale(0.8);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-10px) scale(1.2);
    opacity: 0.8;
  }
}

.badge-icon-new {
  @apply w-8 h-8 rounded-xl flex items-center justify-center relative z-10;
  background: linear-gradient(135deg, #703a95, #3b82f6);
  color: white;
  font-size: 14px;
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
}

.badge-text-new {
  @apply font-semibold text-gray-700 relative z-10;
  font-size: 14px;
  letter-spacing: 0.025em;
}

.capabilities-gradient-text {
  background: linear-gradient(135deg, #703a95 0%, #3b82f6 50%, #ec4899 100%);
  background-size: 200% 200%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientFlow 4s ease infinite;
}

@keyframes gradientFlow {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.capabilities-row-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

/* New Capability Cards Design */
.capability-card-new {
  position: relative;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.95),
    rgba(249, 250, 251, 0.95)
  );
  backdrop-filter: blur(20px);
  border: 1px solid rgba(139, 92, 246, 0.08);
  border-radius: 24px;
  padding: 32px 24px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  overflow: hidden;
}

.capability-card-new:hover,
.capability-card-new.active {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 24px 48px rgba(139, 92, 246, 0.15),
    0 12px 24px rgba(0, 0, 0, 0.05);
  border-color: rgba(139, 92, 246, 0.2);
}

.capability-card-new:hover .card-glow-effect,
.capability-card-new.active .card-glow-effect {
  opacity: 1;
}

.card-glow-effect {
  position: absolute;
  inset: -2px;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.2),
    rgba(59, 130, 246, 0.2),
    rgba(236, 72, 153, 0.2)
  );
  border-radius: inherit;
  opacity: 0;
  transition: opacity 0.4s ease;
  z-index: 0;
  filter: blur(20px);
}

.card-inner {
  position: relative;
  z-index: 1;
}

.card-icon-wrapper {
  @apply mb-6 text-center;
}

.icon-gradient-bg {
  @apply w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center text-white text-2xl;
  position: relative;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.capability-card-new:hover .icon-gradient-bg {
  transform: translateY(-4px) rotate(5deg);
}

.blue-gradient {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}
.orange-gradient {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}
.pink-gradient {
  background: linear-gradient(135deg, #ec4899, #be185d);
}
.green-gradient {
  background: linear-gradient(135deg, #10b981, #059669);
}

.icon-badge {
  @apply inline-block px-3 py-1 rounded-full text-xs font-bold;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.1),
    rgba(59, 130, 246, 0.1)
  );
  color: #703a95;
  letter-spacing: 0.025em;
}

.card-title {
  @apply text-xl font-bold text-gray-900 mb-3 text-center;
}

.card-description {
  @apply text-sm text-gray-600 mb-6 text-center leading-relaxed;
  min-height: 48px;
}

.card-stats {
  @apply flex items-center justify-center gap-4 mb-6;
  padding: 16px;
  background: linear-gradient(
    135deg,
    rgba(249, 250, 251, 0.8),
    rgba(243, 244, 246, 0.8)
  );
  border-radius: 16px;
}

.stat-block {
  @apply text-center;
}

.stat-value {
  @apply block text-2xl font-bold mb-1;
  background: linear-gradient(135deg, #703a95, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat-name {
  @apply text-xs text-gray-500 uppercase tracking-wider;
}

.stat-divider {
  width: 1px;
  height: 32px;
  background: linear-gradient(
    to bottom,
    transparent,
    rgba(139, 92, 246, 0.2),
    transparent
  );
}

.card-footer {
  @apply pt-4 border-t border-gray-100;
}

.progress-bar-new {
  @apply w-full h-2 bg-gray-200 rounded-full overflow-hidden;
}

.progress-fill {
  @apply h-full rounded-full;
  background: linear-gradient(90deg, #703a95, #3b82f6);
  animation: progressSlide 2s ease-out;
}

@keyframes progressSlide {
  from {
    width: 0%;
  }
}

.live-indicator {
  @apply flex items-center justify-center gap-2 text-sm text-gray-600;
}

.live-dot {
  @apply w-2 h-2 rounded-full bg-green-500;
  animation: livePulse 2s infinite;
}

@keyframes livePulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.5);
  }
}

.avatar-stack {
  @apply flex items-center justify-center gap-1;
}

.avatar {
  @apply w-8 h-8 rounded-full border-2 border-white;
  background: linear-gradient(135deg, #703a95, #ec4899);
  margin-left: -8px;
}

.avatar:first-child {
  margin-left: 0;
}

.avatar-count {
  @apply ml-2 text-sm font-semibold text-gray-600;
}

.trait-bars {
  @apply space-y-2;
}

.trait-bar {
  @apply w-full h-1 bg-gray-200 rounded-full overflow-hidden;
}

.trait-fill {
  @apply h-full rounded-full;
  background: linear-gradient(90deg, #10b981, #059669);
  animation: traitSlide 1.5s ease-out;
}

@keyframes traitSlide {
  from {
    width: 0%;
  }
}

.capability-modern-card {
  position: relative;
  @apply p-8 rounded-3xl transition-all duration-500 cursor-pointer overflow-hidden;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(139, 92, 246, 0.1);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.capability-modern-card:hover,
.capability-modern-card.active {
  transform: translateY(-8px);
  box-shadow: 0 25px 60px rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.3);
}

.card-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
}

.gradient-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  animation: orbFloat 8s ease-in-out infinite;
}

.data-card .orb-1 {
  width: 120px;
  height: 120px;
  top: -20px;
  right: -20px;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.2),
    rgba(59, 130, 246, 0.2)
  );
  animation-delay: 0s;
}

.data-card .orb-2 {
  width: 80px;
  height: 80px;
  bottom: -10px;
  left: -10px;
  background: linear-gradient(
    135deg,
    rgba(16, 185, 129, 0.15),
    rgba(5, 150, 105, 0.15)
  );
  animation-delay: 2s;
}

.meeting-card .orb-1 {
  width: 100px;
  height: 100px;
  top: -15px;
  left: -15px;
  background: linear-gradient(
    135deg,
    rgba(245, 158, 11, 0.2),
    rgba(217, 119, 6, 0.2)
  );
  animation-delay: 1s;
}

.meeting-card .orb-2 {
  width: 90px;
  height: 90px;
  bottom: -20px;
  right: -20px;
  background: linear-gradient(
    135deg,
    rgba(59, 130, 246, 0.15),
    rgba(29, 78, 216, 0.15)
  );
  animation-delay: 3s;
}

.knowledge-card .orb-1 {
  width: 110px;
  height: 110px;
  top: -25px;
  right: -25px;
  background: linear-gradient(
    135deg,
    rgba(236, 72, 153, 0.2),
    rgba(190, 24, 93, 0.2)
  );
  animation-delay: 0.5s;
}

.knowledge-card .orb-2 {
  width: 70px;
  height: 70px;
  bottom: -5px;
  left: -5px;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.15),
    rgba(124, 58, 237, 0.15)
  );
  animation-delay: 2.5s;
}

.personality-card .orb-1 {
  width: 95px;
  height: 95px;
  top: -10px;
  left: -10px;
  background: linear-gradient(
    135deg,
    rgba(16, 185, 129, 0.2),
    rgba(5, 150, 105, 0.2)
  );
  animation-delay: 1.5s;
}

.personality-card .orb-2 {
  width: 85px;
  height: 85px;
  bottom: -15px;
  right: -15px;
  background: linear-gradient(
    135deg,
    rgba(245, 158, 11, 0.15),
    rgba(217, 119, 6, 0.15)
  );
  animation-delay: 3.5s;
}

@keyframes orbFloat {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.6;
  }
  50% {
    transform: translateY(-10px) rotate(180deg);
    opacity: 0.9;
  }
}

.card-header {
  @apply flex items-center justify-between mb-6 relative z-10;
}

.modern-icon {
  position: relative;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-bg {
  @apply w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl relative z-10;
}

.data-icon .icon-bg {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}
.meeting-icon .icon-bg {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}
.knowledge-icon .icon-bg {
  background: linear-gradient(135deg, #ec4899, #be185d);
}
.personality-icon .icon-bg {
  background: linear-gradient(135deg, #10b981, #059669);
}

.icon-ring {
  position: absolute;
  inset: 0;
  border: 2px solid;
  border-radius: 50%;
  animation: iconRingRotate 10s linear infinite;
}

.data-icon .icon-ring {
  border-color: rgba(59, 130, 246, 0.3);
}
.meeting-icon .icon-ring {
  border-color: rgba(245, 158, 11, 0.3);
}
.knowledge-icon .icon-ring {
  border-color: rgba(236, 72, 153, 0.3);
}
.personality-icon .icon-ring {
  border-color: rgba(16, 185, 129, 0.3);
}

.icon-pulse {
  position: absolute;
  inset: -6px;
  border: 1px solid;
  border-radius: 50%;
  animation: iconPulse 3s ease-in-out infinite;
}

.data-icon .icon-pulse {
  border-color: rgba(59, 130, 246, 0.2);
}
.meeting-icon .icon-pulse {
  border-color: rgba(245, 158, 11, 0.2);
}
.knowledge-icon .icon-pulse {
  border-color: rgba(236, 72, 153, 0.2);
}
.personality-icon .icon-pulse {
  border-color: rgba(16, 185, 129, 0.2);
}

@keyframes iconRingRotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes iconPulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.6;
  }
}

.capability-badge {
  @apply px-3 py-1 rounded-full text-xs font-bold;
}

.data-card .capability-badge {
  background: rgba(59, 130, 246, 0.1);
  color: #1d4ed8;
}
.meeting-card .capability-badge {
  background: rgba(245, 158, 11, 0.1);
  color: #d97706;
}
.knowledge-card .capability-badge {
  background: rgba(236, 72, 153, 0.1);
  color: #be185d;
}
.personality-card .capability-badge {
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
}

.card-content {
  position: relative;
  z-index: 10;
}

.capability-title {
  @apply text-xl font-bold text-gray-800 mb-3;
}

.capability-desc {
  @apply text-gray-600 mb-6 leading-relaxed;
}

.stats-row {
  @apply flex justify-between items-center mb-4;
}

.stat-item {
  text-align: center;
}

.stat-number {
  @apply text-lg font-bold block mb-1;
}

.data-card .stat-number {
  color: #1d4ed8;
}
.meeting-card .stat-number {
  color: #d97706;
}
.knowledge-card .stat-number {
  color: #be185d;
}
.personality-card .stat-number {
  color: #059669;
}

.stat-label {
  @apply text-xs text-gray-500 uppercase tracking-wide;
}

.progress-indicator {
  @apply w-full h-2 bg-gray-200 rounded-full overflow-hidden;
}

.progress-bar {
  @apply h-full rounded-full transition-all duration-1000;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  animation: progressFill 3s ease-out;
}

@keyframes progressFill {
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
}

.meeting-status {
  @apply flex items-center gap-2 text-sm text-gray-600;
}

.status-dot {
  @apply w-2 h-2 rounded-full;
  background: #10b981;
  animation: pulse 2s infinite;
}

.employee-indicators {
  @apply flex items-center gap-2;
}

.employee-avatar {
  @apply w-6 h-6 rounded-full;
  background: linear-gradient(135deg, #703a95, #3b82f6, #ec4899);
  animation: avatarPulse 2s ease-in-out infinite;
}

.employee-avatar:nth-child(2) {
  animation-delay: 0.3s;
}
.employee-avatar:nth-child(3) {
  animation-delay: 0.6s;
}
.employee-avatar:nth-child(4) {
  animation-delay: 0.9s;
}

@keyframes avatarPulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.1);
    opacity: 1;
  }
}

.more-indicator {
  @apply text-xs font-medium text-gray-500 ml-1;
}

.personality-sliders {
  @apply space-y-2;
}

.slider-mini {
  position: relative;
  @apply h-2;
}

.slider-track {
  @apply w-full h-1 bg-gray-200 rounded-full;
}

.slider-fill {
  position: absolute;
  top: 0;
  left: 0;
  @apply h-1 rounded-full;
  background: linear-gradient(135deg, #10b981, #059669);
  animation: sliderFill 2s ease-out;
}

@keyframes sliderFill {
  from {
    width: 0%;
  }
}

/* Responsive Design for Avatar Ecosystem */
@media (max-width: 1280px) {
  .ecosystem-container {
    grid-template-columns: 1fr 2fr 1fr;
    gap: 30px;
  }

  .human-avatar {
    width: 180px;
    height: 180px;
  }

  .ring-1 {
    width: 280px;
    height: 280px;
  }
  .ring-2 {
    width: 240px;
    height: 240px;
  }
  .ring-3 {
    width: 200px;
    height: 200px;
  }
}

@media (max-width: 1024px) {
  .ecosystem-container {
    grid-template-columns: 1fr;
    gap: 40px;
    padding: 0 20px;
  }

  .left-block {
    position: relative;
    max-width: 400px;
    margin: 0 auto;
  }

  .bottom-block {
    position: relative;
    bottom: auto;
    left: auto;
    transform: none;
    width: 100%;
    max-width: 400px;
    margin: 20px auto 0;
  }

  .status-block {
    max-width: 400px;
    margin: 0 auto;
  }

  .connection-line {
    display: none;
  }

  .avatar-center {
    padding: 40px 0;
  }
}

@media (max-width: 768px) {
  .ai-avatar-ecosystem {
    padding: 30px 0;
  }

  .human-avatar {
    width: 150px;
    height: 150px;
  }

  .ring-1 {
    width: 220px;
    height: 220px;
  }
  .ring-2 {
    width: 190px;
    height: 190px;
  }
  .ring-3 {
    width: 160px;
    height: 160px;
  }

  .float-icon {
    width: 32px;
    height: 32px;
    font-size: 12px;
  }

  .icon-1 {
    top: -10px;
    left: 10px;
  }
  .icon-2 {
    top: 30px;
    right: -20px;
  }
  .icon-3 {
    bottom: 10px;
    right: 5px;
  }
  .icon-4 {
    bottom: 30px;
    left: -10px;
  }

  .comm-block {
    padding: 20px;
  }

  .status-block {
    padding: 20px;
  }
}

/* Responsive Design for Other Sections */
@media (max-width: 1280px) {
  .capabilities-row-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }

  .capability-card-new {
    padding: 24px 16px;
  }

  .card-title {
    font-size: 18px;
  }

  .card-description {
    font-size: 13px;
  }

  .stat-value {
    font-size: 20px;
  }
}

@media (max-width: 1024px) {
  .capabilities-row-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .capability-card-new {
    padding: 28px 20px;
  }

  .capabilities-grid {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }

  .platforms-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .quick-stats {
    gap: 32px;
  }
}

@media (max-width: 768px) {
  .ai-employee-section {
    padding: 60px 0;
  }

  h1 {
    font-size: 2.5rem;
  }

  .capabilities-row-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .capability-card-new {
    padding: 24px 20px;
  }

  .icon-gradient-bg {
    width: 56px;
    height: 56px;
    font-size: 20px;
  }

  .card-stats {
    padding: 12px;
  }

  .stat-value {
    font-size: 18px;
  }

  .capabilities-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .platform-icons {
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }

  .platform-icon-wrapper {
    padding: 12px;
  }

  .platform-icon {
    width: 32px;
    height: 32px;
  }

  .quick-stats {
    gap: 24px;
  }

  .stat-number {
    font-size: 24px;
  }

  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }

  .btn-primary,
  .btn-secondary {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
}
</style>
