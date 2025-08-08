<template>
  <div class="ai-employee-section relative py-20 bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50 overflow-hidden">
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
        <svg class="w-full h-full absolute inset-0 opacity-5" viewBox="0 0 1000 1000">
          <defs>
            <linearGradient id="neural-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#3b82f6;stop-opacity:1" />
            </linearGradient>
          </defs>
          <!-- Animated neural connections -->
          <g class="neural-connections">
            <line x1="100" y1="100" x2="300" y2="200" stroke="url(#neural-gradient)" stroke-width="2" opacity="0.3">
              <animate attributeName="opacity" values="0.1;0.5;0.1" dur="3s" repeatCount="indefinite" />
            </line>
            <line x1="300" y1="200" x2="500" y2="150" stroke="url(#neural-gradient)" stroke-width="2" opacity="0.3">
              <animate attributeName="opacity" values="0.1;0.5;0.1" dur="4s" repeatCount="indefinite" />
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
        
        <h1 class="text-4xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight">
          Your
          <span class="ai-text-gradient">AI Employee</span>
          <br />
          <span class="typing-text">{{ currentCapability }}</span>
        </h1>
        
        <p class="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
          Meet the most advanced AI workforce member that integrates seamlessly into your organization. 
          With computer access, internet browsing, and human-like interactions.
        </p>

        <!-- AI Avatar -->
        <div class="ai-avatar-container mb-12">
          <div class="ai-avatar">
            <div class="avatar-face">
              <div class="avatar-eyes">
                <div class="eye left-eye">
                  <div class="pupil"></div>
                </div>
                <div class="eye right-eye">
                  <div class="pupil"></div>
                </div>
              </div>
              <div class="avatar-mouth"></div>
            </div>
            <div class="avatar-pulse"></div>
            <div class="avatar-rings">
              <div class="ring ring-1"></div>
              <div class="ring ring-2"></div>
            </div>
          </div>
          <div class="status-indicator">
            <div class="status-dot"></div>
            <span>Always Active</span>
          </div>
        </div>
      </div>

      <!-- Core Capabilities -->
      <div class="capabilities-section mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Core
            <span class="text-gradient bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Capabilities
            </span>
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Advanced AI capabilities that make it your perfect digital workforce member
          </p>
        </div>

        <div class="capabilities-grid">
          <div class="capability-card" :class="{ active: activeCapability === 'data' }" @mouseenter="setActiveCapability('data')">
            <div class="capability-icon">
              <font-awesome-icon :icon="['fas', 'database']" />
              <div class="icon-glow"></div>
            </div>
            <h3>Organization Data</h3>
            <p>Complete access to HR systems and employee records</p>
            <div class="capability-stat">100% Coverage</div>
          </div>

          <div class="capability-card" :class="{ active: activeCapability === 'meeting' }" @mouseenter="setActiveCapability('meeting')">
            <div class="capability-icon">
              <font-awesome-icon :icon="['fas', 'video']" />
              <div class="icon-glow"></div>
            </div>
            <h3>Meeting Integration</h3>
            <p>Joins meetings with avatar and provides insights</p>
            <div class="capability-stat">24/7 Available</div>
          </div>

          <div class="capability-card" :class="{ active: activeCapability === 'knowledge' }" @mouseenter="setActiveCapability('knowledge')">
            <div class="capability-icon">
              <font-awesome-icon :icon="['fas', 'users']" />
              <div class="icon-glow"></div>
            </div>
            <h3>Employee Knowledge</h3>
            <p>Knows every employee personally with full context</p>
            <div class="capability-stat">1,247 Profiles</div>
          </div>

          <div class="capability-card" :class="{ active: activeCapability === 'personality' }" @mouseenter="setActiveCapability('personality')">
            <div class="capability-icon">
              <font-awesome-icon :icon="['fas', 'sliders']" />
              <div class="icon-glow"></div>
            </div>
            <h3>Custom Personality</h3>
            <p>Fine-tune behavior to match company culture</p>
            <div class="capability-stat">50+ Traits</div>
          </div>
        </div>
      </div>

      <!-- Platform Integration -->
      <div class="platforms-section mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Available
            <span class="text-gradient bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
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
              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('slack')" :class="{ active: activePlatform === 'slack' }">
                <div class="platform-icon slack-icon">
                  <font-awesome-icon :icon="['fab', 'slack']" />
                </div>
                <span class="platform-name">Slack</span>
                <div class="status-dot"></div>
              </div>

              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('teams')" :class="{ active: activePlatform === 'teams' }">
                <div class="platform-icon teams-icon">
                  <font-awesome-icon :icon="['fab', 'microsoft']" />
                </div>
                <span class="platform-name">Teams</span>
                <div class="status-dot"></div>
              </div>

              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('discord')" :class="{ active: activePlatform === 'discord' }">
                <div class="platform-icon discord-icon">
                  <font-awesome-icon :icon="['fab', 'discord']" />
                </div>
                <span class="platform-name">Discord</span>
                <div class="status-dot"></div>
              </div>

              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('whatsapp')" :class="{ active: activePlatform === 'whatsapp' }">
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
              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('notion')" :class="{ active: activePlatform === 'notion' }">
                <div class="platform-icon notion-icon">
                  <font-awesome-icon :icon="['fas', 'book']" />
                </div>
                <span class="platform-name">Notion</span>
                <div class="status-dot"></div>
              </div>

              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('google')" :class="{ active: activePlatform === 'google' }">
                <div class="platform-icon google-icon">
                  <font-awesome-icon :icon="['fab', 'google']" />
                </div>
                <span class="platform-name">Google</span>
                <div class="status-dot"></div>
              </div>

              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('trello')" :class="{ active: activePlatform === 'trello' }">
                <div class="platform-icon trello-icon">
                  <font-awesome-icon :icon="['fab', 'trello']" />
                </div>
                <span class="platform-name">Trello</span>
                <div class="status-dot"></div>
              </div>

              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('asana')" :class="{ active: activePlatform === 'asana' }">
                <div class="platform-icon asana-icon">
                  <font-awesome-icon :icon="['fas', 'tasks']" />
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
              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('email')" :class="{ active: activePlatform === 'email' }">
                <div class="platform-icon email-icon">
                  <font-awesome-icon :icon="['fas', 'envelope']" />
                </div>
                <span class="platform-name">Email</span>
                <div class="status-dot"></div>
              </div>

              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('browser')" :class="{ active: activePlatform === 'browser' }">
                <div class="platform-icon browser-icon">
                  <font-awesome-icon :icon="['fas', 'globe']" />
                </div>
                <span class="platform-name">Browser</span>
                <div class="status-dot"></div>
              </div>

              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('computer')" :class="{ active: activePlatform === 'computer' }">
                <div class="platform-icon computer-icon">
                  <font-awesome-icon :icon="['fas', 'desktop']" />
                </div>
                <span class="platform-name">Computer</span>
                <div class="status-dot"></div>
              </div>

              <div class="platform-icon-wrapper" @mouseenter="setActivePlatform('api')" :class="{ active: activePlatform === 'api' }">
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
            Discover how our AI Employee can transform your organization with advanced capabilities, 
            seamless integrations, and human-like interactions.
          </p>
          <div class="cta-buttons">
            <NuxtLink 
              to="/ai-employee" 
              class="btn-primary"
            >
              <font-awesome-icon :icon="['fas', 'robot']" class="mr-2" />
              Learn More About AI Employee
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
            </NuxtLink>
            <button class="btn-secondary">
              <font-awesome-icon :icon="['fas', 'calendar']" class="mr-2" />
              Schedule Demo
            </button>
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
        'Adapts Instantly'
      ],
      capabilityIndex: 0
    }
  },
  mounted() {
    // Auto-cycle through platforms
    setInterval(() => {
      const platforms = ['slack', 'teams', 'discord', 'whatsapp', 'notion', 'google', 'trello', 'asana', 'email', 'browser', 'computer', 'api']
      const currentIndex = platforms.indexOf(this.activePlatform)
      this.activePlatform = platforms[(currentIndex + 1) % platforms.length]
    }, 3000)

    // Auto-cycle through capabilities text
    setInterval(() => {
      this.capabilityIndex = (this.capabilityIndex + 1) % this.capabilities.length
      this.currentCapability = this.capabilities[this.capabilityIndex]
    }, 3000)

    // Auto-cycle through capability cards
    setInterval(() => {
      const capabilities = ['data', 'meeting', 'knowledge', 'personality']
      const currentIndex = capabilities.indexOf(this.activeCapability)
      this.activeCapability = capabilities[(currentIndex + 1) % capabilities.length]
    }, 4000)
  },
  methods: {
    setActivePlatform(platform: string) {
      this.activePlatform = platform
    },
    setActiveCapability(capability: string) {
      this.activeCapability = capability
    }
  }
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
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1));
  animation: float 6s ease-in-out infinite;
}

.circle-1 { width: 60px; height: 60px; top: 10%; left: 10%; animation-delay: 0s; }
.circle-2 { width: 80px; height: 80px; top: 20%; right: 15%; animation-delay: 2s; }
.circle-3 { width: 100px; height: 100px; bottom: 25%; left: 20%; animation-delay: 4s; }

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
  50% { transform: translateY(-20px) rotate(180deg); opacity: 0.6; }
}

/* Hero Section */
.ai-badge-hero {
  @apply relative inline-flex items-center px-6 py-3 rounded-full mb-6;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1));
  border: 2px solid rgba(139, 92, 246, 0.2);
  backdrop-filter: blur(20px);
  color: #8b5cf6;
  animation: badgeGlow 3s ease-in-out infinite;
}

.badge-glow {
  position: absolute;
  inset: -2px;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  border-radius: inherit;
  opacity: 0.3;
  animation: badgeGlowPulse 2s ease-in-out infinite;
}

.badge-pulse {
  position: absolute;
  inset: -8px;
  border-radius: inherit;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2));
  animation: badgePulse 4s ease-in-out infinite;
}

@keyframes badgeGlow {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

@keyframes badgeGlowPulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.5; }
}

@keyframes badgePulse {
  0%, 100% { opacity: 0; transform: scale(1); }
  50% { opacity: 0.1; transform: scale(1.2); }
}

.ai-text-gradient {
  background: linear-gradient(135deg, #8b5cf6, #3b82f6, #ec4899);
  background-size: 300% 300%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 4s ease-in-out infinite;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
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
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

/* AI Avatar */
.ai-avatar-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.ai-avatar {
  position: relative;
  width: 120px;
  height: 120px;
  margin-bottom: 12px;
}

.avatar-face {
  position: absolute;
  inset: 20px;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 20px 40px rgba(139, 92, 246, 0.3);
}

.avatar-eyes {
  display: flex;
  gap: 12px;
  margin-bottom: 6px;
}

.eye {
  width: 12px;
  height: 12px;
  background: white;
  border-radius: 50%;
  position: relative;
  animation: blink 4s infinite;
}

.pupil {
  width: 8px;
  height: 8px;
  background: #1f2937;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: 2px;
  animation: lookAround 6s infinite;
}

.avatar-mouth {
  width: 20px;
  height: 10px;
  border: 2px solid white;
  border-top: none;
  border-radius: 0 0 20px 20px;
  animation: smile 3s ease-in-out infinite;
}

@keyframes blink {
  0%, 90%, 100% { transform: scaleY(1); }
  95% { transform: scaleY(0.1); }
}

@keyframes lookAround {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-2px); }
  75% { transform: translateX(2px); }
}

@keyframes smile {
  0%, 100% { transform: scaleX(1); }
  50% { transform: scaleX(1.2); }
}

.avatar-pulse {
  position: absolute;
  inset: 10px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2));
  animation: avatarPulse 2s ease-in-out infinite;
}

.avatar-rings {
  position: absolute;
  inset: 0;
}

.ring {
  position: absolute;
  border: 2px solid;
  border-color: rgba(139, 92, 246, 0.3);
  border-radius: 50%;
  animation: ringRotate 8s linear infinite;
}

.ring-1 { inset: 5px; animation-delay: 0s; }
.ring-2 { inset: 15px; animation-delay: 2s; animation-direction: reverse; }

@keyframes avatarPulse {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.1); }
}

@keyframes ringRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #10b981;
  font-weight: 600;
  font-size: 14px;
}

.status-dot {
  width: 8px;
  height: 8px;
  background: #10b981;
  border-radius: 50%;
  animation: pulse 2s infinite;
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
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
}

.icon-glow {
  position: absolute;
  inset: -4px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(59, 130, 246, 0.3));
  border-radius: inherit;
  animation: iconGlow 3s ease-in-out infinite;
}

@keyframes iconGlow {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.1); }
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
  color: #8b5cf6;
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

.slack-icon { background: linear-gradient(135deg, #4a154b, #611f69); }
.teams-icon { background: linear-gradient(135deg, #6264a7, #464775); }
.discord-icon { background: linear-gradient(135deg, #5865f2, #3c45a5); }
.whatsapp-icon { background: linear-gradient(135deg, #25d366, #1da851); }
.notion-icon { background: linear-gradient(135deg, #000000, #37352f); }
.google-icon { background: linear-gradient(135deg, #4285f4, #1a73e8); }
.trello-icon { background: linear-gradient(135deg, #0079bf, #005a8b); }
.asana-icon { background: linear-gradient(135deg, #f06a6a, #e24444); }
.email-icon { background: linear-gradient(135deg, #ea4335, #d33b2c); }
.browser-icon { background: linear-gradient(135deg, #4285f4, #1a73e8); }
.computer-icon { background: linear-gradient(135deg, #6b7280, #374151); }
.api-icon { background: linear-gradient(135deg, #10b981, #059669); }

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
  color: #8b5cf6;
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
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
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

/* Responsive Design */
@media (max-width: 1024px) {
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