<template>
  <div class="ai-showcase-section py-20 bg-gradient-to-br from-gray-50 via-primary/5 to-primary-light/20">
    <div class="container mx-auto px-4">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block px-6 py-3 rounded-full bg-primary/10 border border-primary/20 mb-6">
          <span class="text-primary font-medium flex items-center">
            <font-awesome-icon :icon="['fas', 'magic']" class="mr-2" />
            See AI Employee in Action
          </span>
        </div>
        <h2 class="text-4xl lg:text-6xl font-bold mb-6 text-gray-900">
          Advanced AI 
          <span class="bg-clip-text text-transparent" style="background: linear-gradient(135deg, #703a95 0%, #532b6e 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important;">Capabilities</span>
        </h2>
        <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Discover how our AI Employee transforms everyday HR tasks into intelligent, automated workflows that save time and eliminate errors.
        </p>
      </div>

      <!-- Interactive Demo Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
        <!-- Demo Card 1: Natural Language Processing -->
        <div class="demo-card group" @mouseenter="setActiveDemo('nlp')" :class="{ active: activeDemo === 'nlp' }">
          <div class="demo-header">
            <div class="demo-icon nlp-gradient">
              <font-awesome-icon :icon="['fas', 'comment-dots']" />
            </div>
            <h3 class="demo-title">Natural Language Queries</h3>
            <p class="demo-subtitle">Ask questions in plain English</p>
          </div>
          
          <div class="demo-content">
            <div class="chat-simulation">
              <div class="user-message">
                <div class="message-bubble user">
                  "Show me employees with more than 5 sick days this month"
                </div>
              </div>
              <div class="ai-message">
                <div class="message-bubble ai">
                  <div class="typing-indicator" v-if="isTyping && activeDemo === 'nlp'">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div v-else>
                    Found 12 employees. Here's the breakdown:
                    <div class="mini-chart mt-2">
                      <div class="chart-bar" style="height: 60%">Sales: 5</div>
                      <div class="chart-bar" style="height: 40%">IT: 3</div>
                      <div class="chart-bar" style="height: 55%">HR: 4</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Demo Card 2: Automated Workflows -->
        <div class="demo-card group" @mouseenter="setActiveDemo('workflow')" :class="{ active: activeDemo === 'workflow' }">
          <div class="demo-header">
            <div class="demo-icon workflow-gradient">
              <font-awesome-icon :icon="['fas', 'sitemap']" />
            </div>
            <h3 class="demo-title">Smart Automation</h3>
            <p class="demo-subtitle">Intelligent workflow processing</p>
          </div>
          
          <div class="demo-content">
            <div class="workflow-visualization">
              <div class="workflow-step" :class="{ active: workflowStep >= 1 }">
                <div class="step-icon">
                  <font-awesome-icon :icon="['fas', 'file']" />
                </div>
                <span>Leave Request</span>
              </div>
              <div class="workflow-arrow">→</div>
              <div class="workflow-step" :class="{ active: workflowStep >= 2 }">
                <div class="step-icon">
                  <font-awesome-icon :icon="['fas', 'brain']" />
                </div>
                <span>AI Analysis</span>
              </div>
              <div class="workflow-arrow">→</div>
              <div class="workflow-step" :class="{ active: workflowStep >= 3 }">
                <div class="step-icon">
                  <font-awesome-icon :icon="['fas', 'circle-check']" />
                </div>
                <span>Auto Approval</span>
              </div>
            </div>
            <div class="workflow-status" v-if="activeDemo === 'workflow'">
              <span class="status-dot"></span>
              Processing in 0.3 seconds
            </div>
          </div>
        </div>

        <!-- Demo Card 3: Predictive Analytics -->
        <div class="demo-card group" @mouseenter="setActiveDemo('analytics')" :class="{ active: activeDemo === 'analytics' }">
          <div class="demo-header">
            <div class="demo-icon analytics-gradient">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <h3 class="demo-title">Predictive Insights</h3>
            <p class="demo-subtitle">Future-focused analytics</p>
          </div>
          
          <div class="demo-content">
            <div class="analytics-dashboard">
              <div class="insight-card risk">
                <div class="insight-icon">⚠️</div>
                <div class="insight-text">
                  <span class="risk-level">Medium Risk</span>
                  <span class="employee-name">Sarah Johnson</span>
                </div>
                <div class="risk-percentage">75%</div>
              </div>
              <div class="insight-card success">
                <div class="insight-icon">🎯</div>
                <div class="insight-text">
                  <span class="success-level">High Performer</span>
                  <span class="employee-name">Mike Chen</span>
                </div>
                <div class="performance-score">95%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- AI Capabilities Matrix -->
      <div class="capabilities-matrix bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-primary/10">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-900 mb-4">Complete AI Capabilities</h3>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Your AI Employee comes equipped with industry-leading capabilities across all HR functions
          </p>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="capability-item" v-for="capability in capabilities" :key="capability.id">
            <div class="capability-icon-wrapper" :class="capability.colorClass">
              <font-awesome-icon :icon="capability.icon" class="capability-icon" />
            </div>
            <h4 class="capability-name">{{ capability.name }}</h4>
            <div class="capability-progress">
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: capability.accuracy + '%' }"></div>
              </div>
              <span class="accuracy-text">{{ capability.accuracy }}% accuracy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'AiEmployeeShowcase',
  data() {
    return {
      activeDemo: 'nlp',
      isTyping: true,
      workflowStep: 0,
      demoInterval: null as any,
      capabilities: [
        {
          id: 1,
          name: 'Language Processing',
          icon: ['fas', 'comment-dots'],
          accuracy: 99,
          colorClass: 'blue-gradient'
        },
        {
          id: 2,
          name: 'Document Analysis',
          icon: ['fas', 'file'],
          accuracy: 97,
          colorClass: 'green-gradient'
        },
        {
          id: 3,
          name: 'Pattern Recognition',
          icon: ['fas', 'eye'],
          accuracy: 95,
          colorClass: 'purple-gradient'
        },
        {
          id: 4,
          name: 'Predictive Modeling',
          icon: ['fas', 'brain'],
          accuracy: 93,
          colorClass: 'orange-gradient'
        },
        {
          id: 5,
          name: 'Workflow Automation',
          icon: ['fas', 'circle-check'],
          accuracy: 98,
          colorClass: 'red-gradient'
        },
        {
          id: 6,
          name: 'Data Visualization',
          icon: ['fas', 'chart-bar'],
          accuracy: 96,
          colorClass: 'teal-gradient'
        },
        {
          id: 7,
          name: 'Compliance Monitoring',
          icon: ['fas', 'shield'],
          accuracy: 94,
          colorClass: 'indigo-gradient'
        },
        {
          id: 8,
          name: 'Real-time Analytics',
          icon: ['fas', 'bolt'],
          accuracy: 97,
          colorClass: 'pink-gradient'
        }
      ]
    }
  },
  mounted() {
    this.startDemoAnimations()
  },
  beforeDestroy() {
    if (this.demoInterval) {
      clearInterval(this.demoInterval)
    }
  },
  methods: {
    setActiveDemo(demo: string) {
      this.activeDemo = demo
      if (demo === 'nlp') {
        this.isTyping = true
        setTimeout(() => {
          this.isTyping = false
        }, 1500)
      }
      if (demo === 'workflow') {
        this.workflowStep = 0
        this.animateWorkflow()
      }
    },
    animateWorkflow() {
      let step = 0
      const interval = setInterval(() => {
        step++
        this.workflowStep = step
        if (step >= 3) {
          clearInterval(interval)
        }
      }, 800)
    },
    startDemoAnimations() {
      // Auto-cycle through demos
      let currentIndex = 0
      const demos = ['nlp', 'workflow', 'analytics']
      
      this.demoInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % demos.length
        this.setActiveDemo(demos[currentIndex])
      }, 5000)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Demo Cards */
.demo-card {
  @apply bg-white rounded-3xl p-8 transition-all duration-500 cursor-pointer relative overflow-hidden;
  border: 1px solid rgba(112, 58, 149, 0.1);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.06);
}

.demo-card:hover,
.demo-card.active {
  transform: translateY(-8px);
  box-shadow: 0 20px 50px rgba(112, 58, 149, 0.15);
  border-color: rgba(112, 58, 149, 0.3);
}

.demo-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #703a95, #532b6e) !important;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.demo-card.active::before {
  opacity: 1;
}

/* Demo Header */
.demo-header {
  @apply text-center mb-8;
}

.demo-icon {
  @apply w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-2xl;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.nlp-gradient {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.workflow-gradient {
  background: linear-gradient(135deg, #10b981, #059669);
}

.analytics-gradient {
  background: linear-gradient(135deg, #703a95, #532b6e) !important;
}

.demo-title {
  @apply text-xl font-bold text-gray-900 mb-2;
}

.demo-subtitle {
  @apply text-gray-600 text-sm;
}

/* Chat Simulation */
.chat-simulation {
  @apply space-y-4;
}

.user-message, .ai-message {
  @apply flex;
}

.user-message {
  @apply justify-end;
}

.ai-message {
  @apply justify-start;
}

.message-bubble {
  @apply max-w-xs p-3 rounded-2xl text-sm;
}

.message-bubble.user {
  @apply bg-primary text-white;
}

.message-bubble.ai {
  @apply bg-gray-100 text-gray-800;
}

.typing-indicator {
  @apply flex gap-1;
}

.typing-indicator span {
  @apply w-2 h-2 bg-gray-400 rounded-full;
  animation: typing 1.4s infinite;
}

.typing-indicator span:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-indicator span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typing {
  0%, 60%, 100% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-10px);
  }
}

.mini-chart {
  @apply flex gap-2 mt-2;
}

.chart-bar {
  @apply text-xs p-1 rounded flex items-end justify-center;
  background-color: rgba(112, 58, 149, 0.2);
  min-height: 30px;
  flex: 1;
}

/* Workflow Visualization */
.workflow-visualization {
  @apply flex items-center justify-between mb-4;
}

.workflow-step {
  @apply flex flex-col items-center text-center opacity-50 transition-all duration-300;
}

.workflow-step.active {
  @apply opacity-100;
}

.step-icon {
  @apply w-10 h-10 rounded-xl bg-gray-200 flex items-center justify-center mb-2 transition-colors duration-300;
}

.workflow-step.active .step-icon {
  @apply bg-primary text-white;
}

.workflow-arrow {
  @apply text-gray-400 font-bold;
}

.workflow-status {
  @apply flex items-center justify-center text-sm text-primary;
}

.status-dot {
  @apply w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse;
}

/* Analytics Dashboard */
.analytics-dashboard {
  @apply space-y-3;
}

.insight-card {
  @apply flex items-center gap-3 p-3 rounded-xl;
}

.insight-card.risk {
  @apply bg-orange-50 border border-orange-200;
}

.insight-card.success {
  @apply bg-green-50 border border-green-200;
}

.insight-text {
  @apply flex-1;
}

.risk-level, .success-level {
  @apply block font-semibold text-xs;
}

.risk-level {
  @apply text-orange-600;
}

.success-level {
  @apply text-green-600;
}

.employee-name {
  @apply block text-gray-700 text-sm;
}

.risk-percentage, .performance-score {
  @apply font-bold text-lg;
}

.risk-percentage {
  @apply text-orange-600;
}

.performance-score {
  @apply text-green-600;
}

/* Capabilities Matrix */
.capability-item {
  @apply text-center p-6 rounded-2xl bg-gray-50 transition-all duration-300;
}

.capability-item:hover {
  @apply bg-white shadow-lg transform translate-y-2;
}

.capability-icon-wrapper {
  @apply w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center;
}

.blue-gradient { background: linear-gradient(135deg, #3b82f6, #1d4ed8); }
.green-gradient { background: linear-gradient(135deg, #10b981, #059669); }
.purple-gradient { background: linear-gradient(135deg, #703a95, #532b6e) !important; }
.orange-gradient { background: linear-gradient(135deg, #f59e0b, #d97706); }
.red-gradient { background: linear-gradient(135deg, #ef4444, #dc2626); }
.teal-gradient { background: linear-gradient(135deg, #14b8a6, #0d9488); }
.indigo-gradient { background: linear-gradient(135deg, #6366f1, #4f46e5); }
.pink-gradient { background: linear-gradient(135deg, #ec4899, #be185d); }

.capability-icon {
  @apply text-white text-lg;
}

.capability-name {
  @apply font-semibold text-gray-800 mb-3;
}

.capability-progress {
  @apply space-y-2;
}

.progress-bar {
  @apply w-full h-2 bg-gray-200 rounded-full overflow-hidden;
}

.progress-fill {
  @apply h-full bg-primary rounded-full transition-all duration-1000 ease-out;
}

.accuracy-text {
  @apply text-xs text-gray-600;
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .demo-card {
    padding: 1.5rem;
  }
  
  .capabilities-matrix {
    padding: 1.5rem;
  }
  
  .grid.grid-cols-2.lg\\:grid-cols-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media screen and (max-width: 768px) {
  .ai-showcase-section h2 {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
  
  .grid.grid-cols-1.lg\\:grid-cols-3 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1.5rem;
  }
  
  .demo-card {
    padding: 1rem;
  }
  
  .workflow-visualization {
    flex-direction: column;
    gap: 1rem;
  }
  
  .workflow-arrow {
    transform: rotate(90deg);
  }
  
  .grid.grid-cols-2.lg\\:grid-cols-4 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
}
</style>