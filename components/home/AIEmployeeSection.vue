<template>
  <div class="ai-employee-section relative py-20 bg-gradient-to-br from-slate-50 to-purple-50 overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute top-10 left-10 w-32 h-32 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
      <div class="absolute bottom-10 right-10 w-40 h-40 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="badge bg-purple-100 text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200">
          <div class="flex items-center justify-center">
            <font-awesome-icon :icon="['fas', 'robot']" class="mr-2 text-purple-600" />
            <span class="font-semibold">AI Employee</span>
          </div>
        </div>
        
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Your AI Employee is
          <span class="text-gradient bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Always Available
          </span>
        </h2>
        
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Meet your virtual HR assistant that works 24/7 across all your favorite platforms. 
          From Slack conversations to joining team meetings, your AI employee is always ready to help.
        </p>
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <!-- Left Column - Platform Showcase -->
        <div class="platform-showcase">
          <h3 class="text-2xl font-bold text-gray-800 mb-8">Available Everywhere You Work</h3>
          
          <!-- Platform Cards Grid -->
          <div class="grid grid-cols-2 gap-6">
            
            <!-- Slack Platform -->
            <div class="platform-card slack-card" @mouseenter="setActivePlatform('slack')" :class="{ active: activePlatform === 'slack' }">
              <div class="platform-header">
                <div class="platform-icon slack-icon">
                  <font-awesome-icon :icon="['fab', 'slack']" />
                </div>
                <div class="platform-status online">
                  <span class="status-dot"></span>
                  <span class="status-text">Online</span>
                </div>
              </div>
              <h4 class="platform-name">Slack Integration</h4>
              <p class="platform-desc">Instant responses in your Slack channels and DMs</p>
              <div class="platform-stats">
                <span class="stat">24/7 Available</span>
                <span class="stat">Instant Response</span>
              </div>
            </div>

            <!-- Microsoft Teams Platform -->
            <div class="platform-card teams-card" @mouseenter="setActivePlatform('teams')" :class="{ active: activePlatform === 'teams' }">
              <div class="platform-header">
                <div class="platform-icon teams-icon">
                  <font-awesome-icon :icon="['fab', 'microsoft']" />
                </div>
                <div class="platform-status online">
                  <span class="status-dot"></span>
                  <span class="status-text">Online</span>
                </div>
              </div>
              <h4 class="platform-name">Microsoft Teams</h4>
              <p class="platform-desc">Joins meetings, takes notes, and provides summaries</p>
              <div class="platform-stats">
                <span class="stat">Auto-join meetings</span>
                <span class="stat">Meeting notes</span>
              </div>
            </div>

            <!-- WhatsApp Platform -->
            <div class="platform-card whatsapp-card" @mouseenter="setActivePlatform('whatsapp')" :class="{ active: activePlatform === 'whatsapp' }">
              <div class="platform-header">
                <div class="platform-icon whatsapp-icon">
                  <font-awesome-icon :icon="['fab', 'whatsapp']" />
                </div>
                <div class="platform-status online">
                  <span class="status-dot"></span>
                  <span class="status-text">Online</span>
                </div>
              </div>
              <h4 class="platform-name">WhatsApp Business</h4>
              <p class="platform-desc">HR queries and quick employee assistance</p>
              <div class="platform-stats">
                <span class="stat">Quick queries</span>
                <span class="stat">Instant help</span>
              </div>
            </div>

            <!-- Email Platform -->
            <div class="platform-card email-card" @mouseenter="setActivePlatform('email')" :class="{ active: activePlatform === 'email' }">
              <div class="platform-header">
                <div class="platform-icon email-icon">
                  <font-awesome-icon :icon="['fas', 'envelope']" />
                </div>
                <div class="platform-status online">
                  <span class="status-dot"></span>
                  <span class="status-text">Online</span>
                </div>
              </div>
              <h4 class="platform-name">Email Assistant</h4>
              <p class="platform-desc">Automated email responses and smart routing</p>
              <div class="platform-stats">
                <span class="stat">Smart routing</span>
                <span class="stat">Auto-response</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column - Chat Interface Demo -->
        <div class="chat-demo-container">
          <div class="chat-interface">
            <div class="chat-header">
              <div class="chat-avatar">
                <font-awesome-icon :icon="['fas', 'robot']" />
              </div>
              <div class="chat-info">
                <h4 class="chat-name">RadixHR AI Employee</h4>
                <p class="chat-status">
                  <span class="online-indicator"></span>
                  Always Online
                </p>
              </div>
            </div>

            <div class="chat-messages">
              <!-- User Message -->
              <div class="message user-message">
                <div class="message-bubble user-bubble">
                  How many employees are on leave today?
                </div>
                <div class="message-time">10:30 AM</div>
              </div>

              <!-- AI Response -->
              <div class="message ai-message" :class="{ visible: showAIResponse }">
                <div class="message-avatar">
                  <font-awesome-icon :icon="['fas', 'robot']" />
                </div>
                <div class="message-content">
                  <div class="message-bubble ai-bubble">
                    Currently, 12 employees are on leave today:
                    <div class="leave-breakdown">
                      <div class="leave-item">
                        <span class="leave-type">Sick Leave:</span>
                        <span class="leave-count">7 employees</span>
                      </div>
                      <div class="leave-item">
                        <span class="leave-type">Annual Leave:</span>
                        <span class="leave-count">5 employees</span>
                      </div>
                    </div>
                    <div class="quick-actions">
                      <button class="action-btn">View Details</button>
                      <button class="action-btn">Export Report</button>
                    </div>
                  </div>
                  <div class="message-time">10:30 AM</div>
                </div>
              </div>

              <!-- Typing Indicator -->
              <div class="message ai-message typing" :class="{ visible: showTyping }">
                <div class="message-avatar">
                  <font-awesome-icon :icon="['fas', 'robot']" />
                </div>
                <div class="typing-indicator">
                  <div class="typing-dots">
                    <div class="dot"></div>
                    <div class="dot"></div>
                    <div class="dot"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Chat Input -->
            <div class="chat-input">
              <input 
                type="text" 
                placeholder="Ask your AI Employee anything..."
                class="input-field"
                @focus="startTypingDemo"
              />
              <button class="send-button">
                <font-awesome-icon :icon="['fas', 'paper-plane']" />
              </button>
            </div>
          </div>

          <!-- AI Capabilities Sidebar -->
          <div class="ai-capabilities">
            <h4 class="capabilities-title">AI Capabilities</h4>
            <div class="capability-list">
              <div class="capability-item" v-for="capability in aiCapabilities" :key="capability.id">
                <div class="capability-icon">
                  <font-awesome-icon :icon="capability.icon" />
                </div>
                <div class="capability-content">
                  <h5 class="capability-name">{{ capability.name }}</h5>
                  <p class="capability-desc">{{ capability.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Statistics -->
      <div class="ai-stats-section mt-20">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="stat-card">
            <div class="stat-icon">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
            <div class="stat-number">24/7</div>
            <div class="stat-label">Always Available</div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">
              <font-awesome-icon :icon="['fas', 'bolt']" />
            </div>
            <div class="stat-number">&lt; 2s</div>
            <div class="stat-label">Response Time</div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">
              <font-awesome-icon :icon="['fas', 'language']" />
            </div>
            <div class="stat-number">10+</div>
            <div class="stat-label">Languages</div>
          </div>
          
          <div class="stat-card">
            <div class="stat-icon">
              <font-awesome-icon :icon="['fas', 'tasks']" />
            </div>
            <div class="stat-number">500+</div>
            <div class="stat-label">HR Tasks Automated</div>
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
      showTyping: false,
      showAIResponse: false,
      aiCapabilities: [
        {
          id: 1,
          icon: ['fas', 'comments'],
          name: 'Natural Conversations',
          description: 'Understands context and provides human-like responses'
        },
        {
          id: 2,
          icon: ['fas', 'video'],
          name: 'Meeting Integration',
          description: 'Joins meetings, records, and creates summaries'
        },
        {
          id: 3,
          icon: ['fas', 'file-alt'],
          name: 'Document Processing',
          description: 'Reads and processes any document instantly'
        },
        {
          id: 4,
          icon: ['fas', 'chart-bar'],
          name: 'Smart Analytics',
          description: 'Provides insights and data-driven recommendations'
        }
      ]
    }
  },
  mounted() {
    // Auto-cycle through platforms
    setInterval(() => {
      const platforms = ['slack', 'teams', 'whatsapp', 'email']
      const currentIndex = platforms.indexOf(this.activePlatform)
      this.activePlatform = platforms[(currentIndex + 1) % platforms.length]
    }, 4000)

    // Show AI response after delay
    setTimeout(() => {
      this.showAIResponse = true
    }, 2000)
  },
  methods: {
    setActivePlatform(platform: string) {
      this.activePlatform = platform
    },
    startTypingDemo() {
      this.showTyping = true
      setTimeout(() => {
        this.showTyping = false
        this.showAIResponse = true
      }, 2000)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Section Base */
.ai-employee-section {
  position: relative;
}

.badge {
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  backdrop-filter: blur(10px);
}

.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Platform Showcase */
.platform-showcase {
  animation: fadeInLeft 0.8s ease-out;
}

.platform-card {
  @apply p-6 rounded-2xl border transition-all duration-300 cursor-pointer;
  background: white;
  border-color: rgba(139, 92, 246, 0.1);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.platform-card:hover,
.platform-card.active {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(139, 92, 246, 0.15);
  border-color: rgba(139, 92, 246, 0.3);
}

.platform-header {
  @apply flex items-center justify-between mb-4;
}

.platform-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-xl;
}

.slack-icon { background: linear-gradient(135deg, #4a154b, #611f69); }
.teams-icon { background: linear-gradient(135deg, #6264a7, #464775); }
.whatsapp-icon { background: linear-gradient(135deg, #25d366, #1da851); }
.email-icon { background: linear-gradient(135deg, #ea4335, #d33b2c); }

.platform-status {
  @apply flex items-center space-x-2;
}

.status-dot {
  @apply w-2 h-2 rounded-full bg-green-400;
  animation: pulse 2s infinite;
}

.status-text {
  @apply text-xs text-green-600 font-medium;
}

.platform-name {
  @apply text-lg font-semibold text-gray-800 mb-2;
}

.platform-desc {
  @apply text-sm text-gray-600 mb-4;
}

.platform-stats {
  @apply flex flex-wrap gap-2;
}

.stat {
  @apply px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full;
}

/* Chat Interface */
.chat-demo-container {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-6;
  animation: fadeInRight 0.8s ease-out;
}

.chat-interface {
  @apply lg:col-span-2 bg-white rounded-2xl border border-gray-200 overflow-hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.chat-header {
  @apply p-4 border-b border-gray-200 flex items-center space-x-3;
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
}

.chat-avatar {
  @apply w-10 h-10 rounded-full flex items-center justify-center text-white;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.chat-info h4 {
  @apply font-semibold text-gray-800;
}

.chat-status {
  @apply text-sm text-gray-500 flex items-center;
}

.online-indicator {
  @apply w-2 h-2 rounded-full bg-green-400 mr-2;
  animation: pulse 2s infinite;
}

.chat-messages {
  @apply p-4 h-80 overflow-y-auto space-y-4;
}

.message {
  @apply flex items-end space-x-2;
}

.user-message {
  @apply justify-end;
}

.message-bubble {
  @apply px-4 py-3 rounded-2xl max-w-xs;
}

.user-bubble {
  @apply bg-purple-600 text-white;
}

.ai-bubble {
  @apply bg-gray-100 text-gray-800;
}

.message-time {
  @apply text-xs text-gray-500 mt-1;
}

.ai-message {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.5s ease-out;
}

.ai-message.visible {
  opacity: 1;
  transform: translateY(0);
}

.message-avatar {
  @apply w-8 h-8 rounded-full flex items-center justify-center text-white text-sm;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.leave-breakdown {
  @apply mt-3 space-y-2;
}

.leave-item {
  @apply flex justify-between text-sm;
}

.leave-type {
  @apply text-gray-600;
}

.leave-count {
  @apply font-semibold text-gray-800;
}

.quick-actions {
  @apply mt-3 space-x-2;
}

.action-btn {
  @apply px-3 py-1 bg-purple-600 text-white text-xs rounded-lg hover:bg-purple-700 transition-colors;
}

/* Typing Indicator */
.typing {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.3s ease-out;
}

.typing.visible {
  opacity: 1;
  transform: translateY(0);
}

.typing-indicator {
  @apply bg-gray-100 px-4 py-3 rounded-2xl;
}

.typing-dots {
  @apply flex space-x-1;
}

.dot {
  @apply w-2 h-2 bg-gray-400 rounded-full;
  animation: typingDot 1.5s infinite;
}

.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes typingDot {
  0%, 60%, 100% { opacity: 0.3; }
  30% { opacity: 1; }
}

/* Chat Input */
.chat-input {
  @apply p-4 border-t border-gray-200 flex items-center space-x-3;
  background: #fafafa;
}

.input-field {
  @apply flex-1 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent;
}

.send-button {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white transition-all;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.send-button:hover {
  transform: scale(1.1);
}

/* AI Capabilities Sidebar */
.ai-capabilities {
  @apply bg-white rounded-2xl border border-gray-200 p-6;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
}

.capabilities-title {
  @apply text-lg font-semibold text-gray-800 mb-6;
}

.capability-list {
  @apply space-y-4;
}

.capability-item {
  @apply flex items-start space-x-3;
}

.capability-icon {
  @apply w-10 h-10 rounded-full flex items-center justify-center text-purple-600;
  background: rgba(139, 92, 246, 0.1);
}

.capability-name {
  @apply font-semibold text-gray-800 text-sm mb-1;
}

.capability-desc {
  @apply text-xs text-gray-600;
}

/* Statistics Section */
.ai-stats-section {
  animation: fadeInUp 0.8s ease-out;
  animation-delay: 0.3s;
}

.stat-card {
  @apply text-center p-6 bg-white rounded-2xl border border-gray-200 transition-all duration-300 hover:shadow-lg;
}

.stat-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.stat-number {
  @apply text-3xl font-bold text-gray-800 mb-2;
}

.stat-label {
  @apply text-sm text-gray-600;
}

/* Animations */
@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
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

.animation-delay-2000 {
  animation-delay: 2s;
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .chat-demo-container {
    @apply grid-cols-1 gap-8;
  }
  
  .chat-interface {
    @apply col-span-1;
  }
}

@media (max-width: 768px) {
  .platform-showcase .grid {
    @apply grid-cols-1 gap-4;
  }
  
  .ai-stats-section .grid {
    @apply grid-cols-2 gap-4;
  }
  
  .chat-messages {
    @apply h-60;
  }
}
</style>