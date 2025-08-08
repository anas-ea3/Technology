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

        <!-- Advanced AI Avatar -->
        <div class="ai-avatar-container mb-12">
          <div class="ai-avatar-advanced">
            <!-- Outer Energy Field -->
            <div class="energy-field">
              <div class="energy-wave wave-1"></div>
              <div class="energy-wave wave-2"></div>
              <div class="energy-wave wave-3"></div>
            </div>
            
            <!-- Orbital Rings with Data Points -->
            <div class="orbital-system">
              <div class="orbit-ring ring-1">
                <div class="data-node node-1">
                  <font-awesome-icon :icon="['fas', 'brain']" />
                </div>
              </div>
              <div class="orbit-ring ring-2">
                <div class="data-node node-2">
                  <font-awesome-icon :icon="['fas', 'network-wired']" />
                </div>
                <div class="data-node node-3">
                  <font-awesome-icon :icon="['fas', 'database']" />
                </div>
              </div>
              <div class="orbit-ring ring-3">
                <div class="data-node node-4">
                  <font-awesome-icon :icon="['fas', 'chart-line']" />
                </div>
                <div class="data-node node-5">
                  <font-awesome-icon :icon="['fas', 'users']" />
                </div>
                <div class="data-node node-6">
                  <font-awesome-icon :icon="['fas', 'gear']" />
                </div>
              </div>
            </div>
            
            <!-- Central AI Core -->
            <div class="ai-core">
              <!-- Core Shell -->
              <div class="core-shell">
                <div class="shell-layer layer-1"></div>
                <div class="shell-layer layer-2"></div>
                <div class="shell-layer layer-3"></div>
              </div>
              
              <!-- AI Face -->
              <div class="ai-face">
                <!-- Dynamic Eyes -->
                <div class="ai-eyes">
                  <div class="eye-container left-eye-container">
                    <div class="ai-eye">
                      <div class="eye-iris">
                        <div class="eye-pupil"></div>
                        <div class="eye-reflection"></div>
                      </div>
                    </div>
                  </div>
                  <div class="eye-container right-eye-container">
                    <div class="ai-eye">
                      <div class="eye-iris">
                        <div class="eye-pupil"></div>
                        <div class="eye-reflection"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- Dynamic Mouth -->
                <div class="ai-mouth">
                  <div class="mouth-line"></div>
                  <div class="mouth-dots">
                    <span class="dot dot-1"></span>
                    <span class="dot dot-2"></span>
                    <span class="dot dot-3"></span>
                  </div>
                </div>
              </div>
              
              <!-- Neural Activity Visualization -->
              <div class="neural-activity">
                <div class="neural-path path-1"></div>
                <div class="neural-path path-2"></div>
                <div class="neural-path path-3"></div>
                <div class="neural-path path-4"></div>
              </div>
              
              <!-- Core Glow Effect -->
              <div class="core-glow"></div>
            </div>
            
            <!-- Floating Particles -->
            <div class="particle-system">
              <div class="particle particle-1"></div>
              <div class="particle particle-2"></div>
              <div class="particle particle-3"></div>
              <div class="particle particle-4"></div>
              <div class="particle particle-5"></div>
              <div class="particle particle-6"></div>
            </div>
            
            <!-- Data Stream Effect -->
            <div class="data-streams">
              <div class="stream stream-1">
                <div class="stream-line"></div>
                <div class="stream-data">01010</div>
              </div>
              <div class="stream stream-2">
                <div class="stream-line"></div>
                <div class="stream-data">11001</div>
              </div>
              <div class="stream stream-3">
                <div class="stream-line"></div>
                <div class="stream-data">10110</div>
              </div>
            </div>
          </div>
          
          <!-- Enhanced Status Indicator -->
          <div class="ai-status-advanced">
            <div class="status-core">
              <div class="status-pulse"></div>
              <div class="status-ripple"></div>
            </div>
            <div class="status-info">
              <span class="status-text">AI Agent Online</span>
              <span class="status-subtext">Processing & Learning</span>
            </div>
            <div class="activity-indicators">
              <div class="activity-bar bar-1"></div>
              <div class="activity-bar bar-2"></div>
              <div class="activity-bar bar-3"></div>
              <div class="activity-bar bar-4"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Core Capabilities - Modern Design -->
      <div class="capabilities-section-modern mb-16">
        <div class="text-center mb-16">
          <div class="section-badge">
            <div class="badge-icon">
              <font-awesome-icon :icon="['fas', 'brain']" />
            </div>
            <span>Core Capabilities</span>
          </div>
          
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Advanced AI
            <span class="text-gradient bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Capabilities
            </span>
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Cutting-edge AI capabilities that make it your perfect digital workforce member
          </p>
        </div>

        <div class="capabilities-modern-grid">
          <!-- Organization Data -->
          <div class="capability-modern-card data-card" :class="{ active: activeCapability === 'data' }" @mouseenter="setActiveCapability('data')">
            <div class="card-background">
              <div class="gradient-orb orb-1"></div>
              <div class="gradient-orb orb-2"></div>
            </div>
            
            <div class="card-header">
              <div class="modern-icon data-icon">
                <div class="icon-bg">
                  <font-awesome-icon :icon="['fas', 'database']" />
                </div>
                <div class="icon-ring"></div>
                <div class="icon-pulse"></div>
              </div>
              <div class="capability-badge">
                <span class="badge-text">AI Powered</span>
              </div>
            </div>
            
            <div class="card-content">
              <h3 class="capability-title">Organization Data</h3>
              <p class="capability-desc">Complete access to HR systems and employee records with intelligent data processing</p>
              
              <div class="stats-row">
                <div class="stat-item">
                  <div class="stat-number">100%</div>
                  <div class="stat-label">Coverage</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">&lt;0.1s</div>
                  <div class="stat-label">Query Time</div>
                </div>
              </div>
              
              <div class="progress-indicator">
                <div class="progress-bar" style="width: 100%"></div>
              </div>
            </div>
          </div>

          <!-- Meeting Integration -->
          <div class="capability-modern-card meeting-card" :class="{ active: activeCapability === 'meeting' }" @mouseenter="setActiveCapability('meeting')">
            <div class="card-background">
              <div class="gradient-orb orb-1"></div>
              <div class="gradient-orb orb-2"></div>
            </div>
            
            <div class="card-header">
              <div class="modern-icon meeting-icon">
                <div class="icon-bg">
                  <font-awesome-icon :icon="['fas', 'video']" />
                </div>
                <div class="icon-ring"></div>
                <div class="icon-pulse"></div>
              </div>
              <div class="capability-badge">
                <span class="badge-text">Real-time</span>
              </div>
            </div>
            
            <div class="card-content">
              <h3 class="capability-title">Meeting Integration</h3>
              <p class="capability-desc">Joins meetings with avatar, takes notes, and provides real-time insights</p>
              
              <div class="stats-row">
                <div class="stat-item">
                  <div class="stat-number">24/7</div>
                  <div class="stat-label">Available</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">98%</div>
                  <div class="stat-label">Accuracy</div>
                </div>
              </div>
              
              <div class="meeting-status">
                <div class="status-dot active"></div>
                <span>Currently in 3 meetings</span>
              </div>
            </div>
          </div>

          <!-- Employee Knowledge -->
          <div class="capability-modern-card knowledge-card" :class="{ active: activeCapability === 'knowledge' }" @mouseenter="setActiveCapability('knowledge')">
            <div class="card-background">
              <div class="gradient-orb orb-1"></div>
              <div class="gradient-orb orb-2"></div>
            </div>
            
            <div class="card-header">
              <div class="modern-icon knowledge-icon">
                <div class="icon-bg">
                  <font-awesome-icon :icon="['fas', 'users']" />
                </div>
                <div class="icon-ring"></div>
                <div class="icon-pulse"></div>
              </div>
              <div class="capability-badge">
                <span class="badge-text">Personalized</span>
              </div>
            </div>
            
            <div class="card-content">
              <h3 class="capability-title">Employee Knowledge</h3>
              <p class="capability-desc">Knows every employee personally with full context and relationship mapping</p>
              
              <div class="stats-row">
                <div class="stat-item">
                  <div class="stat-number">1,247</div>
                  <div class="stat-label">Profiles</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">360°</div>
                  <div class="stat-label">View</div>
                </div>
              </div>
              
              <div class="employee-indicators">
                <div class="employee-avatar" v-for="n in 4" :key="n"></div>
                <div class="more-indicator">+1,243</div>
              </div>
            </div>
          </div>

          <!-- Custom Personality -->
          <div class="capability-modern-card personality-card" :class="{ active: activeCapability === 'personality' }" @mouseenter="setActiveCapability('personality')">
            <div class="card-background">
              <div class="gradient-orb orb-1"></div>
              <div class="gradient-orb orb-2"></div>
            </div>
            
            <div class="card-header">
              <div class="modern-icon personality-icon">
                <div class="icon-bg">
                  <font-awesome-icon :icon="['fas', 'sliders']" />
                </div>
                <div class="icon-ring"></div>
                <div class="icon-pulse"></div>
              </div>
              <div class="capability-badge">
                <span class="badge-text">Adaptive</span>
              </div>
            </div>
            
            <div class="card-content">
              <h3 class="capability-title">Custom Personality</h3>
              <p class="capability-desc">Fine-tune behavior and communication style to match your company culture</p>
              
              <div class="stats-row">
                <div class="stat-item">
                  <div class="stat-number">50+</div>
                  <div class="stat-label">Traits</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">∞</div>
                  <div class="stat-label">Combinations</div>
                </div>
              </div>
              
              <div class="personality-sliders">
                <div class="slider-mini">
                  <div class="slider-track"></div>
                  <div class="slider-fill" style="width: 75%"></div>
                </div>
                <div class="slider-mini">
                  <div class="slider-track"></div>
                  <div class="slider-fill" style="width: 60%"></div>
                </div>
                <div class="slider-mini">
                  <div class="slider-track"></div>
                  <div class="slider-fill" style="width: 90%"></div>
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

/* Advanced AI Avatar */
.ai-avatar-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.ai-avatar-advanced {
  position: relative;
  width: 300px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

/* Energy Field */
.energy-field {
  position: absolute;
  inset: 0;
}

.energy-wave {
  position: absolute;
  border-radius: 50%;
  border: 2px solid;
  animation: energyPulse 4s ease-in-out infinite;
}

.wave-1 {
  inset: 20px;
  border-color: rgba(139, 92, 246, 0.4);
  animation-delay: 0s;
}

.wave-2 {
  inset: 40px;
  border-color: rgba(59, 130, 246, 0.3);
  animation-delay: 1.3s;
}

.wave-3 {
  inset: 60px;
  border-color: rgba(236, 72, 153, 0.2);
  animation-delay: 2.6s;
}

@keyframes energyPulse {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.1); opacity: 0.7; }
}

/* Orbital System */
.orbital-system {
  position: absolute;
  inset: 0;
}

.orbit-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(139, 92, 246, 0.2);
}

.ring-1 {
  inset: 30px;
  animation: orbitRotate 20s linear infinite;
}

.ring-2 {
  inset: 50px;
  animation: orbitRotate 30s linear infinite reverse;
}

.ring-3 {
  inset: 70px;
  animation: orbitRotate 40s linear infinite;
}

@keyframes orbitRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.data-node {
  position: absolute;
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 8px;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
  animation: nodeGlow 3s ease-in-out infinite;
}

.node-1 { top: -12px; left: 50%; transform: translateX(-50%); animation-delay: 0s; }
.node-2 { top: -12px; right: 20%; animation-delay: 0.5s; }
.node-3 { bottom: -12px; left: 20%; animation-delay: 1s; }
.node-4 { top: -12px; left: 50%; transform: translateX(-50%); animation-delay: 1.5s; }
.node-5 { right: -12px; top: 50%; transform: translateY(-50%); animation-delay: 2s; }
.node-6 { bottom: -12px; right: 30%; animation-delay: 2.5s; }

@keyframes nodeGlow {
  0%, 100% { box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4); transform: scale(1); }
  50% { box-shadow: 0 6px 25px rgba(139, 92, 246, 0.8); transform: scale(1.2); }
}

/* AI Core */
.ai-core {
  position: relative;
  width: 120px;
  height: 120px;
  z-index: 10;
}

.core-shell {
  position: absolute;
  inset: 0;
  border-radius: 50%;
}

.shell-layer {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
}

.layer-1 {
  opacity: 0.9;
  animation: shellRotate 15s linear infinite;
}

.layer-2 {
  inset: 10px;
  opacity: 0.7;
  background: linear-gradient(45deg, #3b82f6, #ec4899);
  animation: shellRotate 20s linear infinite reverse;
}

.layer-3 {
  inset: 20px;
  opacity: 0.5;
  background: linear-gradient(225deg, #ec4899, #8b5cf6);
  animation: shellRotate 25s linear infinite;
}

@keyframes shellRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* AI Face */
.ai-face {
  position: absolute;
  inset: 25px;
  z-index: 15;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.ai-eyes {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
}

.eye-container {
  position: relative;
}

.ai-eye {
  width: 16px;
  height: 16px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  position: relative;
  overflow: hidden;
  animation: aiEyeBlink 5s infinite;
}

.eye-iris {
  position: absolute;
  inset: 2px;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  border-radius: 50%;
  animation: eyeMovement 8s infinite;
}

.eye-pupil {
  position: absolute;
  inset: 3px;
  background: #1f2937;
  border-radius: 50%;
}

.eye-reflection {
  position: absolute;
  top: 1px;
  left: 1px;
  width: 3px;
  height: 3px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
}

@keyframes aiEyeBlink {
  0%, 90%, 100% { transform: scaleY(1); }
  95% { transform: scaleY(0.1); }
}

@keyframes eyeMovement {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-2px); }
  75% { transform: translateX(2px); }
}

.ai-mouth {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.mouth-line {
  width: 20px;
  height: 2px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 2px;
  animation: mouthTalk 2s ease-in-out infinite;
}

.mouth-dots {
  display: flex;
  gap: 2px;
  margin-top: 4px;
}

.dot {
  width: 2px;
  height: 2px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  animation: dotFlash 1.5s ease-in-out infinite;
}

.dot-1 { animation-delay: 0s; }
.dot-2 { animation-delay: 0.3s; }
.dot-3 { animation-delay: 0.6s; }

@keyframes mouthTalk {
  0%, 100% { width: 20px; }
  50% { width: 24px; }
}

@keyframes dotFlash {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}

/* Neural Activity */
.neural-activity {
  position: absolute;
  inset: 15px;
  z-index: 5;
}

.neural-path {
  position: absolute;
  width: 1px;
  height: 30px;
  background: linear-gradient(to bottom, transparent, rgba(139, 92, 246, 0.8), transparent);
  animation: neuralFire 3s ease-in-out infinite;
}

.path-1 { top: 10%; left: 20%; transform: rotate(45deg); animation-delay: 0s; }
.path-2 { top: 20%; right: 15%; transform: rotate(-30deg); animation-delay: 0.8s; }
.path-3 { bottom: 20%; left: 30%; transform: rotate(60deg); animation-delay: 1.6s; }
.path-4 { bottom: 10%; right: 25%; transform: rotate(-45deg); animation-delay: 2.4s; }

@keyframes neuralFire {
  0%, 100% { opacity: 0; transform: scaleY(0.5); }
  50% { opacity: 1; transform: scaleY(1); }
}

/* Core Glow */
.core-glow {
  position: absolute;
  inset: -20px;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%);
  border-radius: 50%;
  animation: coreGlowPulse 4s ease-in-out infinite;
  z-index: 1;
}

@keyframes coreGlowPulse {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.2); }
}

/* Particle System */
.particle-system {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  border-radius: 50%;
  animation: particleFloat 6s ease-in-out infinite;
}

.particle-1 { top: 20%; left: 15%; animation-delay: 0s; }
.particle-2 { top: 30%; right: 20%; animation-delay: 1s; }
.particle-3 { bottom: 25%; left: 25%; animation-delay: 2s; }
.particle-4 { bottom: 35%; right: 15%; animation-delay: 3s; }
.particle-5 { top: 60%; left: 10%; animation-delay: 4s; }
.particle-6 { top: 40%; right: 10%; animation-delay: 5s; }

@keyframes particleFloat {
  0%, 100% { transform: translateY(0px) scale(0.8); opacity: 0.3; }
  50% { transform: translateY(-20px) scale(1.2); opacity: 1; }
}

/* Data Streams */
.data-streams {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.stream {
  position: absolute;
  font-family: 'JetBrains Mono', monospace;
}

.stream-line {
  width: 60px;
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(139, 92, 246, 0.8), transparent);
  animation: streamFlow 3s ease-in-out infinite;
}

.stream-data {
  font-size: 8px;
  color: rgba(139, 92, 246, 0.6);
  margin-top: 2px;
  animation: dataScroll 4s linear infinite;
}

.stream-1 { top: 15%; left: 20%; transform: rotate(15deg); animation-delay: 0s; }
.stream-2 { bottom: 20%; right: 25%; transform: rotate(-20deg); animation-delay: 1.5s; }
.stream-3 { top: 50%; left: 5%; transform: rotate(45deg); animation-delay: 3s; }

@keyframes streamFlow {
  0%, 100% { opacity: 0; transform: scaleX(0.3); }
  50% { opacity: 1; transform: scaleX(1); }
}

@keyframes dataScroll {
  0% { opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { opacity: 0; }
}

/* Advanced Status Indicator */
.ai-status-advanced {
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  padding: 16px 24px;
  border-radius: 20px;
  border: 1px solid rgba(139, 92, 246, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.status-core {
  position: relative;
  width: 40px;
  height: 40px;
}

.status-pulse {
  position: absolute;
  inset: 8px;
  background: linear-gradient(135deg, #10b981, #059669);
  border-radius: 50%;
  animation: statusPulse 2s ease-in-out infinite;
}

.status-ripple {
  position: absolute;
  inset: 0;
  border: 2px solid rgba(16, 185, 129, 0.3);
  border-radius: 50%;
  animation: statusRipple 3s ease-in-out infinite;
}

@keyframes statusPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.9); opacity: 0.8; }
}

@keyframes statusRipple {
  0% { transform: scale(1); opacity: 0.3; }
  100% { transform: scale(1.5); opacity: 0; }
}

.status-info {
  flex: 1;
}

.status-text {
  display: block;
  font-weight: 700;
  color: #1f2937;
  font-size: 16px;
  margin-bottom: 2px;
}

.status-subtext {
  display: block;
  font-size: 12px;
  color: #6b7280;
}

.activity-indicators {
  display: flex;
  gap: 4px;
  align-items: end;
}

.activity-bar {
  width: 3px;
  background: linear-gradient(to top, #8b5cf6, #3b82f6);
  border-radius: 2px;
  animation: activityPulse 2s ease-in-out infinite;
}

.bar-1 { height: 20px; animation-delay: 0s; }
.bar-2 { height: 25px; animation-delay: 0.2s; }
.bar-3 { height: 18px; animation-delay: 0.4s; }
.bar-4 { height: 30px; animation-delay: 0.6s; }

@keyframes activityPulse {
  0%, 100% { opacity: 0.3; transform: scaleY(0.7); }
  50% { opacity: 1; transform: scaleY(1); }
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

/* Modern Capabilities Section */
.capabilities-section-modern {
  position: relative;
}

.section-badge {
  @apply inline-flex items-center gap-3 px-6 py-3 rounded-full mb-6;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1));
  border: 2px solid rgba(139, 92, 246, 0.2);
  backdrop-filter: blur(20px);
  color: #8b5cf6;
}

.badge-icon {
  @apply w-6 h-6 rounded-full flex items-center justify-center;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: white;
  font-size: 12px;
}

.capabilities-modern-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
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
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.2));
  animation-delay: 0s;
}

.data-card .orb-2 {
  width: 80px;
  height: 80px;
  bottom: -10px;
  left: -10px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(5, 150, 105, 0.15));
  animation-delay: 2s;
}

.meeting-card .orb-1 {
  width: 100px;
  height: 100px;
  top: -15px;
  left: -15px;
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(217, 119, 6, 0.2));
  animation-delay: 1s;
}

.meeting-card .orb-2 {
  width: 90px;
  height: 90px;
  bottom: -20px;
  right: -20px;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(29, 78, 216, 0.15));
  animation-delay: 3s;
}

.knowledge-card .orb-1 {
  width: 110px;
  height: 110px;
  top: -25px;
  right: -25px;
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(190, 24, 93, 0.2));
  animation-delay: 0.5s;
}

.knowledge-card .orb-2 {
  width: 70px;
  height: 70px;
  bottom: -5px;
  left: -5px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(124, 58, 237, 0.15));
  animation-delay: 2.5s;
}

.personality-card .orb-1 {
  width: 95px;
  height: 95px;
  top: -10px;
  left: -10px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.2));
  animation-delay: 1.5s;
}

.personality-card .orb-2 {
  width: 85px;
  height: 85px;
  bottom: -15px;
  right: -15px;
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(217, 119, 6, 0.15));
  animation-delay: 3.5s;
}

@keyframes orbFloat {
  0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
  50% { transform: translateY(-10px) rotate(180deg); opacity: 0.9; }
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

.data-icon .icon-bg { background: linear-gradient(135deg, #3b82f6, #1d4ed8); }
.meeting-icon .icon-bg { background: linear-gradient(135deg, #f59e0b, #d97706); }
.knowledge-icon .icon-bg { background: linear-gradient(135deg, #ec4899, #be185d); }
.personality-icon .icon-bg { background: linear-gradient(135deg, #10b981, #059669); }

.icon-ring {
  position: absolute;
  inset: 0;
  border: 2px solid;
  border-radius: 50%;
  animation: iconRingRotate 10s linear infinite;
}

.data-icon .icon-ring { border-color: rgba(59, 130, 246, 0.3); }
.meeting-icon .icon-ring { border-color: rgba(245, 158, 11, 0.3); }
.knowledge-icon .icon-ring { border-color: rgba(236, 72, 153, 0.3); }
.personality-icon .icon-ring { border-color: rgba(16, 185, 129, 0.3); }

.icon-pulse {
  position: absolute;
  inset: -6px;
  border: 1px solid;
  border-radius: 50%;
  animation: iconPulse 3s ease-in-out infinite;
}

.data-icon .icon-pulse { border-color: rgba(59, 130, 246, 0.2); }
.meeting-icon .icon-pulse { border-color: rgba(245, 158, 11, 0.2); }
.knowledge-icon .icon-pulse { border-color: rgba(236, 72, 153, 0.2); }
.personality-icon .icon-pulse { border-color: rgba(16, 185, 129, 0.2); }

@keyframes iconRingRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes iconPulse {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.2); opacity: 0.6; }
}

.capability-badge {
  @apply px-3 py-1 rounded-full text-xs font-bold;
}

.data-card .capability-badge { background: rgba(59, 130, 246, 0.1); color: #1d4ed8; }
.meeting-card .capability-badge { background: rgba(245, 158, 11, 0.1); color: #d97706; }
.knowledge-card .capability-badge { background: rgba(236, 72, 153, 0.1); color: #be185d; }
.personality-card .capability-badge { background: rgba(16, 185, 129, 0.1); color: #059669; }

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

.data-card .stat-number { color: #1d4ed8; }
.meeting-card .stat-number { color: #d97706; }
.knowledge-card .stat-number { color: #be185d; }
.personality-card .stat-number { color: #059669; }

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
  from { width: 0%; }
  to { width: 100%; }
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
  background: linear-gradient(135deg, #8b5cf6, #3b82f6, #ec4899);
  animation: avatarPulse 2s ease-in-out infinite;
}

.employee-avatar:nth-child(2) { animation-delay: 0.3s; }
.employee-avatar:nth-child(3) { animation-delay: 0.6s; }
.employee-avatar:nth-child(4) { animation-delay: 0.9s; }

@keyframes avatarPulse {
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.1); opacity: 1; }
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
  from { width: 0%; }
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