<template>
  <div class="ai-insights-section py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 relative overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0">
      <!-- Animated Background Shapes -->
      <div class="absolute top-20 left-10 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div class="absolute bottom-20 right-10 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
      
      <!-- Data Flow Background -->
      <div class="data-flow-bg absolute inset-0 opacity-5">
        <svg class="w-full h-full" viewBox="0 0 1000 1000">
          <defs>
            <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#8B5CF6;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#3B82F6;stop-opacity:1" />
            </linearGradient>
          </defs>
          <path d="M 50,200 Q 250,100 450,200 T 850,200" stroke="url(#flowGradient)" stroke-width="2" fill="none" opacity="0.3">
            <animate attributeName="stroke-dasharray" values="0,1000;1000,0;0,1000" dur="8s" repeatCount="indefinite"/>
          </path>
          <path d="M 50,400 Q 250,300 450,400 T 850,400" stroke="url(#flowGradient)" stroke-width="2" fill="none" opacity="0.3">
            <animate attributeName="stroke-dasharray" values="0,1000;1000,0;0,1000" dur="10s" repeatCount="indefinite"/>
          </path>
          <path d="M 50,600 Q 250,500 450,600 T 850,600" stroke="url(#flowGradient)" stroke-width="2" fill="none" opacity="0.3">
            <animate attributeName="stroke-dasharray" values="0,1000;1000,0;0,1000" dur="12s" repeatCount="indefinite"/>
          </path>
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="badge bg-gradient-to-r from-purple-100 to-blue-100 text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200">
          <div class="flex items-center justify-center">
            <font-awesome-icon :icon="['fas', 'chart-bar']" class="mr-2 text-purple-600" />
            <span class="font-semibold">AI-Powered Analytics</span>
          </div>
        </div>
        
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Transform Data into
          <span class="text-gradient bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Intelligent Decisions
          </span>
        </h2>
        
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          RadixHR's AI doesn't just collect data – it understands it. Get predictive insights, 
          automated recommendations, and strategic guidance that helps you make smarter HR decisions.
        </p>
      </div>

      <!-- Main Content -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
        
        <!-- Left Column - Interactive Dashboard -->
        <div class="dashboard-container">
          <div class="dashboard-wrapper">
            <div class="dashboard-header">
              <div class="dashboard-title">
                <h3>AI Analytics Dashboard</h3>
                <div class="ai-status">
                  <div class="ai-indicator"></div>
                  <span>AI Processing</span>
                </div>
              </div>
              <div class="dashboard-controls">
                <button class="control-btn" :class="{ active: activeTab === 'insights' }" @click="setActiveTab('insights')">
                  <font-awesome-icon :icon="['fas', 'lightbulb']" />
                  Insights
                </button>
                <button class="control-btn" :class="{ active: activeTab === 'predictions' }" @click="setActiveTab('predictions')">
                  <font-awesome-icon :icon="['fas', 'crystal-ball']" />
                  Predictions
                </button>
                <button class="control-btn" :class="{ active: activeTab === 'recommendations' }" @click="setActiveTab('recommendations')">
                  <font-awesome-icon :icon="['fas', 'magic-wand-sparkles']" />
                  Actions
                </button>
              </div>
            </div>

            <div class="dashboard-content">
              <!-- Insights Tab -->
              <div class="tab-content" :class="{ active: activeTab === 'insights' }">
                <div class="insights-grid">
                  <div class="insight-card trending">
                    <div class="insight-header">
                      <div class="insight-icon">
                        <font-awesome-icon :icon="['fas', 'trending-up']" />
                      </div>
                      <div class="insight-trend positive">↗ +15%</div>
                    </div>
                    <h4 class="insight-title">Employee Satisfaction</h4>
                    <p class="insight-description">Satisfaction scores improved across all departments this quarter</p>
                    <div class="insight-chart">
                      <div class="mini-line-chart">
                        <div class="chart-line" style="animation-delay: 0.5s;"></div>
                      </div>
                    </div>
                  </div>

                  <div class="insight-card warning">
                    <div class="insight-header">
                      <div class="insight-icon">
                        <font-awesome-icon :icon="['fas', 'exclamation-triangle']" />
                      </div>
                      <div class="insight-trend negative">⚠ Alert</div>
                    </div>
                    <h4 class="insight-title">Overtime Risk</h4>
                    <p class="insight-description">5 employees approaching overtime limits in Engineering dept</p>
                    <div class="risk-indicators">
                      <div class="risk-bar" style="width: 78%"></div>
                    </div>
                  </div>

                  <div class="insight-card neutral">
                    <div class="insight-header">
                      <div class="insight-icon">
                        <font-awesome-icon :icon="['fas', 'users']" />
                      </div>
                      <div class="insight-trend neutral">📊 Data</div>
                    </div>
                    <h4 class="insight-title">Recruitment Pipeline</h4>
                    <p class="insight-description">42 candidates in various stages, 8 ready for final interviews</p>
                    <div class="pipeline-visual">
                      <div class="pipeline-stage" v-for="stage in recruitmentStages" :key="stage.name">
                        <div class="stage-bar" :style="{ width: stage.width + '%', backgroundColor: stage.color }"></div>
                        <span class="stage-count">{{ stage.count }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Predictions Tab -->
              <div class="tab-content" :class="{ active: activeTab === 'predictions' }">
                <div class="predictions-container">
                  <div class="prediction-item" v-for="prediction in aiPredictions" :key="prediction.id">
                    <div class="prediction-header">
                      <div class="prediction-icon" :class="prediction.type">
                        <font-awesome-icon :icon="prediction.icon" />
                      </div>
                      <div class="prediction-confidence">
                        {{ prediction.confidence }}% confidence
                      </div>
                    </div>
                    <h4 class="prediction-title">{{ prediction.title }}</h4>
                    <p class="prediction-description">{{ prediction.description }}</p>
                    <div class="prediction-timeline">
                      <span class="timeline-label">Expected timeframe:</span>
                      <span class="timeline-value">{{ prediction.timeframe }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Recommendations Tab -->
              <div class="tab-content" :class="{ active: activeTab === 'recommendations' }">
                <div class="recommendations-list">
                  <div class="recommendation-item" v-for="recommendation in aiRecommendations" :key="recommendation.id">
                    <div class="recommendation-header">
                      <div class="recommendation-priority" :class="recommendation.priority">
                        {{ recommendation.priority }}
                      </div>
                      <div class="recommendation-impact">
                        Impact: {{ recommendation.impact }}
                      </div>
                    </div>
                    <h4 class="recommendation-title">{{ recommendation.title }}</h4>
                    <p class="recommendation-description">{{ recommendation.description }}</p>
                    <div class="recommendation-actions">
                      <button class="action-btn primary">Implement</button>
                      <button class="action-btn secondary">Review</button>
                      <button class="action-btn tertiary">Dismiss</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column - AI Features List -->
        <div class="ai-features-list">
          <h3 class="features-title">AI-Powered Capabilities</h3>
          <p class="features-subtitle">Our AI employee continuously analyzes your HR data to provide actionable insights</p>
          
          <div class="features-grid">
            <div class="feature-item" v-for="feature in aiFeatures" :key="feature.id" :class="{ active: activeFeature === feature.id }" @mouseenter="setActiveFeature(feature.id)">
              <div class="feature-icon-container">
                <div class="feature-icon" :class="feature.iconClass">
                  <font-awesome-icon :icon="feature.icon" />
                </div>
                <div class="feature-badge">AI</div>
              </div>
              <div class="feature-content">
                <h4 class="feature-title">{{ feature.title }}</h4>
                <p class="feature-description">{{ feature.description }}</p>
                <div class="feature-metrics">
                  <div class="metric" v-for="metric in feature.metrics" :key="metric.label">
                    <span class="metric-value">{{ metric.value }}</span>
                    <span class="metric-label">{{ metric.label }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- AI Insights Statistics -->
      <div class="ai-stats-section">
        <div class="stats-header text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">
            AI-Driven Results
          </h3>
          <p class="text-lg text-gray-600">
            See how our AI transforms HR operations with measurable outcomes
          </p>
        </div>

        <div class="stats-grid">
          <div class="stat-card impressive">
            <div class="stat-visual">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'rocket']" />
              </div>
              <div class="stat-glow"></div>
            </div>
            <div class="stat-content">
              <div class="stat-number">85%</div>
              <div class="stat-label">Faster Decision Making</div>
              <div class="stat-sublabel">With AI-powered insights</div>
            </div>
          </div>

          <div class="stat-card impressive">
            <div class="stat-visual">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'bullseye']" />
              </div>
              <div class="stat-glow"></div>
            </div>
            <div class="stat-content">
              <div class="stat-number">92%</div>
              <div class="stat-label">Prediction Accuracy</div>
              <div class="stat-sublabel">For turnover and performance</div>
            </div>
          </div>

          <div class="stat-card impressive">
            <div class="stat-visual">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'clock']" />
              </div>
              <div class="stat-glow"></div>
            </div>
            <div class="stat-content">
              <div class="stat-number">40hrs</div>
              <div class="stat-label">Time Saved Weekly</div>
              <div class="stat-sublabel">Through automation</div>
            </div>
          </div>

          <div class="stat-card impressive">
            <div class="stat-visual">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'chart-line']" />
              </div>
              <div class="stat-glow"></div>
            </div>
            <div class="stat-content">
              <div class="stat-number">60%</div>
              <div class="stat-label">Improved Efficiency</div>
              <div class="stat-sublabel">In HR processes</div>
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
  name: 'AIInsightsAnalytics',
  data() {
    return {
      activeTab: 'insights',
      activeFeature: 1,
      recruitmentStages: [
        { name: 'Applied', count: 42, width: 100, color: '#e5e7eb' },
        { name: 'Screening', count: 28, width: 67, color: '#fbbf24' },
        { name: 'Interview', count: 15, width: 36, color: '#60a5fa' },
        { name: 'Final', count: 8, width: 19, color: '#34d399' }
      ],
      aiPredictions: [
        {
          id: 1,
          icon: ['fas', 'user-minus'],
          type: 'warning',
          title: 'Potential Turnover Risk',
          description: 'AI predicts 3 employees in Sales dept may consider leaving based on engagement patterns',
          confidence: 87,
          timeframe: '2-3 months'
        },
        {
          id: 2,
          icon: ['fas', 'chart-bar'],
          type: 'success',
          title: 'Performance Improvement',
          description: 'Marketing team productivity expected to increase by 25% with current training initiatives',
          confidence: 94,
          timeframe: '4-6 weeks'
        },
        {
          id: 3,
          icon: ['fas', 'exclamation-triangle'],
          type: 'warning',
          title: 'Overtime Spike Predicted',
          description: 'Engineering department likely to exceed overtime budget by 15% next quarter',
          confidence: 91,
          timeframe: '6-8 weeks'
        }
      ],
      aiRecommendations: [
        {
          id: 1,
          priority: 'high',
          impact: 'High',
          title: 'Implement Flexible Work Schedule',
          description: 'Based on attendance patterns, 73% of employees would benefit from flexible hours, potentially increasing satisfaction by 20%'
        },
        {
          id: 2,
          priority: 'medium',
          impact: 'Medium',
          title: 'Enhance Onboarding Process',
          description: 'New hire feedback suggests improving day-1 experience could reduce early turnover by 35%'
        },
        {
          id: 3,
          priority: 'low',
          impact: 'Medium',
          title: 'Team Building Initiative',
          description: 'Cross-department collaboration metrics indicate potential for 15% productivity boost with team activities'
        }
      ],
      aiFeatures: [
        {
          id: 1,
          icon: ['fas', 'brain'],
          iconClass: 'predictive-icon',
          title: 'Predictive Analytics',
          description: 'Forecast turnover, performance trends, and organizational changes before they happen',
          metrics: [
            { value: '95%', label: 'Accuracy' },
            { value: '6 months', label: 'Forecast' }
          ]
        },
        {
          id: 2,
          icon: ['fas', 'magic-wand-sparkles'],
          iconClass: 'automated-icon',
          title: 'Automated Insights',
          description: 'Generate comprehensive reports and identify patterns without manual intervention',
          metrics: [
            { value: '500+', label: 'Data Points' },
            { value: 'Real-time', label: 'Updates' }
          ]
        },
        {
          id: 3,
          icon: ['fas', 'lightbulb'],
          iconClass: 'recommendations-icon',
          title: 'Smart Recommendations',
          description: 'Get personalized action items and strategic guidance based on your unique data',
          metrics: [
            { value: '87%', label: 'Success Rate' },
            { value: 'Instant', label: 'Delivery' }
          ]
        },
        {
          id: 4,
          icon: ['fas', 'chart-line'],
          iconClass: 'performance-icon',
          title: 'Performance Optimization',
          description: 'Continuously analyze and suggest improvements for maximum organizational efficiency',
          metrics: [
            { value: '40%', label: 'Efficiency Gain' },
            { value: '24/7', label: 'Monitoring' }
          ]
        }
      ]
    }
  },
  mounted() {
    // Auto-cycle through tabs
    setInterval(() => {
      const tabs = ['insights', 'predictions', 'recommendations']
      const currentIndex = tabs.indexOf(this.activeTab)
      this.activeTab = tabs[(currentIndex + 1) % tabs.length]
    }, 6000)

    // Auto-cycle through features
    setInterval(() => {
      this.activeFeature = (this.activeFeature % 4) + 1
    }, 4000)
  },
  methods: {
    setActiveTab(tab: string) {
      this.activeTab = tab
    },
    setActiveFeature(featureId: number) {
      this.activeFeature = featureId
    }
  }
})
</script>

<style lang="postcss" scoped>
.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
}

.animation-delay-2000 {
  animation-delay: 2s;
}

/* Dashboard */
.dashboard-container {
  animation: fadeInLeft 1s ease-out;
}

.dashboard-wrapper {
  @apply bg-white rounded-3xl overflow-hidden;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(139, 92, 246, 0.1);
}

.dashboard-header {
  @apply p-6 border-b border-gray-200 flex items-center justify-between;
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
}

.dashboard-title h3 {
  @apply text-xl font-bold text-gray-800;
}

.ai-status {
  @apply flex items-center space-x-2 mt-1;
}

.ai-indicator {
  @apply w-2 h-2 rounded-full bg-blue-500;
  animation: pulse 2s infinite;
}

.ai-status span {
  @apply text-sm text-blue-600 font-medium;
}

.dashboard-controls {
  @apply flex items-center space-x-2;
}

.control-btn {
  @apply px-4 py-2 rounded-lg border border-gray-300 text-gray-600 text-sm font-medium transition-all duration-300 flex items-center space-x-2;
}

.control-btn:hover,
.control-btn.active {
  @apply border-purple-500 bg-purple-50 text-purple-600;
}

.dashboard-content {
  @apply p-6;
  min-height: 24rem;
}

/* Tab Content */
.tab-content {
  @apply opacity-0 absolute inset-0 p-6 transition-all duration-500;
  pointer-events: none;
}

.tab-content.active {
  @apply opacity-100 relative;
  pointer-events: auto;
}

/* Insights Grid */
.insights-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4;
}

.insight-card {
  @apply p-4 rounded-xl border transition-all duration-300;
  background: linear-gradient(135deg, #ffffff, #fafbfc);
}

.insight-card.trending {
  border-color: #22c55e;
  box-shadow: 0 4px 20px rgba(34, 197, 94, 0.1);
}

.insight-card.warning {
  border-color: #f59e0b;
  box-shadow: 0 4px 20px rgba(245, 158, 11, 0.1);
}

.insight-card.neutral {
  border-color: #6b7280;
  box-shadow: 0 4px 20px rgba(107, 114, 128, 0.1);
}

.insight-header {
  @apply flex items-center justify-between mb-3;
}

.insight-icon {
  @apply w-8 h-8 rounded-full flex items-center justify-center text-white;
}

.insight-card.trending .insight-icon {
  background: linear-gradient(135deg, #22c55e, #16a34a);
}

.insight-card.warning .insight-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.insight-card.neutral .insight-icon {
  background: linear-gradient(135deg, #6b7280, #4b5563);
}

.insight-trend {
  @apply text-xs font-medium px-2 py-1 rounded-full;
}

.insight-trend.positive {
  @apply bg-green-100 text-green-700;
}

.insight-trend.negative {
  @apply bg-orange-100 text-orange-700;
}

.insight-trend.neutral {
  @apply bg-gray-100 text-gray-700;
}

.insight-title {
  @apply font-semibold text-gray-800 mb-2;
}

.insight-description {
  @apply text-sm text-gray-600 mb-3;
}

.mini-line-chart {
  @apply h-8 relative overflow-hidden;
}

.chart-line {
  @apply absolute inset-0 bg-gradient-to-r from-green-400 to-green-600 rounded-full;
  height: 2px;
  top: 50%;
  animation: chartGrow 2s ease-out;
}

@keyframes chartGrow {
  from { width: 0; }
  to { width: 100%; }
}

.risk-indicators {
  @apply h-2 bg-gray-200 rounded-full overflow-hidden;
}

.risk-bar {
  @apply h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full;
  animation: riskGrow 2s ease-out;
}

@keyframes riskGrow {
  from { width: 0; }
}

.pipeline-visual {
  @apply space-y-1;
}

.pipeline-stage {
  @apply flex items-center space-x-2;
}

.stage-bar {
  @apply h-1 rounded-full;
  animation: stageGrow 2s ease-out;
}

@keyframes stageGrow {
  from { width: 0; }
}

.stage-count {
  @apply text-xs font-medium text-gray-600;
}

/* Predictions */
.predictions-container {
  @apply space-y-4;
}

.prediction-item {
  @apply p-4 rounded-xl border border-gray-200 transition-all duration-300;
  background: linear-gradient(135deg, #ffffff, #fafbfc);
}

.prediction-item:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.prediction-header {
  @apply flex items-center justify-between mb-3;
}

.prediction-icon {
  @apply w-8 h-8 rounded-full flex items-center justify-center text-white;
}

.prediction-icon.warning {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.prediction-icon.success {
  background: linear-gradient(135deg, #22c55e, #16a34a);
}

.prediction-confidence {
  @apply text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-700;
}

.prediction-title {
  @apply font-semibold text-gray-800 mb-2;
}

.prediction-description {
  @apply text-sm text-gray-600 mb-3;
}

.prediction-timeline {
  @apply flex items-center space-x-2 text-sm;
}

.timeline-label {
  @apply text-gray-500;
}

.timeline-value {
  @apply font-medium text-gray-800;
}

/* Recommendations */
.recommendations-list {
  @apply space-y-4;
}

.recommendation-item {
  @apply p-4 rounded-xl border border-gray-200 transition-all duration-300;
  background: linear-gradient(135deg, #ffffff, #fafbfc);
}

.recommendation-header {
  @apply flex items-center justify-between mb-3;
}

.recommendation-priority {
  @apply px-2 py-1 rounded-full text-xs font-medium;
}

.recommendation-priority.high {
  @apply bg-red-100 text-red-700;
}

.recommendation-priority.medium {
  @apply bg-yellow-100 text-yellow-700;
}

.recommendation-priority.low {
  @apply bg-green-100 text-green-700;
}

.recommendation-impact {
  @apply text-xs text-gray-500;
}

.recommendation-title {
  @apply font-semibold text-gray-800 mb-2;
}

.recommendation-description {
  @apply text-sm text-gray-600 mb-4;
}

.recommendation-actions {
  @apply flex items-center space-x-2;
}

.action-btn {
  @apply px-3 py-1 rounded-lg text-xs font-medium transition-all duration-300;
}

.action-btn.primary {
  @apply bg-purple-600 text-white hover:bg-purple-700;
}

.action-btn.secondary {
  @apply bg-gray-100 text-gray-700 hover:bg-gray-200;
}

.action-btn.tertiary {
  @apply border border-gray-300 text-gray-600 hover:bg-gray-50;
}

/* AI Features List */
.ai-features-list {
  animation: fadeInRight 1s ease-out;
}

.features-title {
  @apply text-3xl font-bold text-gray-800 mb-4;
}

.features-subtitle {
  @apply text-lg text-gray-600 mb-8;
}

.features-grid {
  @apply space-y-6;
}

.feature-item {
  @apply p-6 rounded-2xl border border-gray-200 transition-all duration-300 cursor-pointer;
  background: linear-gradient(135deg, #ffffff, #fafbfc);
}

.feature-item:hover,
.feature-item.active {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(139, 92, 246, 0.15);
  border-color: rgba(139, 92, 246, 0.3);
}

.feature-icon-container {
  @apply flex items-center justify-between mb-4;
}

.feature-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-xl;
}

.predictive-icon { background: linear-gradient(135deg, #8b5cf6, #7c3aed); }
.automated-icon { background: linear-gradient(135deg, #3b82f6, #2563eb); }
.recommendations-icon { background: linear-gradient(135deg, #f59e0b, #d97706); }
.performance-icon { background: linear-gradient(135deg, #10b981, #059669); }

.feature-badge {
  @apply px-2 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full;
}

.feature-title {
  @apply text-xl font-bold text-gray-800 mb-3;
}

.feature-description {
  @apply text-gray-600 mb-4;
}

.feature-metrics {
  @apply flex items-center space-x-6;
}

.metric {
  @apply text-center;
}

.metric-value {
  @apply block text-lg font-bold text-purple-600;
}

.metric-label {
  @apply text-xs text-gray-500;
}

/* AI Statistics */
.ai-stats-section {
  animation: fadeInUp 1s ease-out;
  animation-delay: 0.5s;
}

.stats-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6;
}

.stat-card.impressive {
  @apply p-8 rounded-3xl transition-all duration-500 text-center relative overflow-hidden;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
}

.stat-card.impressive:hover {
  transform: translateY(-8px) scale(1.05);
  box-shadow: 0 20px 50px rgba(139, 92, 246, 0.3);
}

.stat-visual {
  @apply relative mb-6;
}

.stat-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mx-auto relative z-10;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}

.stat-glow {
  @apply absolute inset-0 rounded-full opacity-50;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%);
  animation: statGlow 3s ease-in-out infinite;
}

@keyframes statGlow {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.2); opacity: 0.8; }
}

.stat-number {
  @apply text-4xl font-bold mb-2;
}

.stat-label {
  @apply text-lg font-semibold mb-1;
}

.stat-sublabel {
  @apply text-sm opacity-80;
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

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .insights-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
  
  .stats-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
  
  .dashboard-header {
    @apply flex-col items-start space-y-4;
  }
  
  .dashboard-controls {
    @apply w-full justify-between;
  }
}

@media (max-width: 768px) {
  .insights-grid {
    @apply grid-cols-1;
  }
  
  .stats-grid {
    @apply grid-cols-1;
  }
  
  .feature-metrics {
    @apply flex-col space-x-0 space-y-2;
  }
  
  .dashboard-content {
    @apply p-4;
  }
  
  .stat-card.impressive {
    @apply p-6;
  }
}
</style>