<template>
  <div class="ai-insights-compact py-16 bg-gradient-to-r from-purple-50 to-blue-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Compact Section Header -->
      <div class="text-center mb-12">
        <div class="inline-flex items-center space-x-3 px-6 py-3 rounded-full mb-6 bg-white/60 backdrop-blur-sm border border-purple-200">
          <font-awesome-icon :icon="['fas', 'brain']" class="text-purple-600" />
          <span class="font-semibold text-purple-700">AI Analytics</span>
        </div>
        
        <h2 class="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          Transform Data into 
          <span class="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Intelligent Decisions
          </span>
        </h2>
        
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Get predictive insights and automated recommendations that help you make smarter HR decisions.
        </p>
      </div>

      <!-- Compact AI Features Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Predictive Analytics -->
        <div class="ai-feature-card">
          <div class="feature-icon-wrapper">
            <div class="feature-icon predictive">
              <font-awesome-icon :icon="['fas', 'chart-simple']" />
            </div>
          </div>
          <h3 class="feature-title">Predictive Analytics</h3>
          <p class="feature-desc">Forecast turnover and performance trends before they happen</p>
          <div class="feature-stat">
            <span class="stat-number">95%</span>
            <span class="stat-label">Accuracy</span>
          </div>
        </div>

        <!-- Smart Insights -->
        <div class="ai-feature-card">
          <div class="feature-icon-wrapper">
            <div class="feature-icon insights">
              <font-awesome-icon :icon="['fas', 'lightbulb']" />
            </div>
          </div>
          <h3 class="feature-title">Smart Insights</h3>
          <p class="feature-desc">Automated pattern recognition and anomaly detection</p>
          <div class="feature-stat">
            <span class="stat-number">24/7</span>
            <span class="stat-label">Monitoring</span>
          </div>
        </div>

        <!-- Automated Reports -->
        <div class="ai-feature-card">
          <div class="feature-icon-wrapper">
            <div class="feature-icon reports">
              <font-awesome-icon :icon="['fas', 'file']" />
            </div>
          </div>
          <h3 class="feature-title">Auto Reports</h3>
          <p class="feature-desc">Generate comprehensive reports with actionable recommendations</p>
          <div class="feature-stat">
            <span class="stat-number">40hrs</span>
            <span class="stat-label">Saved Weekly</span>
          </div>
        </div>

        <!-- Decision Support -->
        <div class="ai-feature-card">
          <div class="feature-icon-wrapper">
            <div class="feature-icon decisions">
              <font-awesome-icon :icon="['fas', 'chess-king']" />
            </div>
          </div>
          <h3 class="feature-title">Decision Support</h3>
          <p class="feature-desc">Strategic guidance based on your unique organizational data</p>
          <div class="feature-stat">
            <span class="stat-number">85%</span>
            <span class="stat-label">Faster Decisions</span>
          </div>
        </div>
      </div>

      <!-- Key Benefits -->
      <div class="benefits-section mt-12">
        <div class="benefits-container">
          <div class="benefit-item">
            <font-awesome-icon :icon="['fas', 'bullseye']" class="benefit-icon" />
            <span class="benefit-text">92% prediction accuracy for employee turnover</span>
          </div>
          
          <div class="benefit-item">
            <font-awesome-icon :icon="['fas', 'rocket']" class="benefit-icon" />
            <span class="benefit-text">Real-time alerts for critical HR metrics</span>
          </div>
          
          <div class="benefit-item">
            <font-awesome-icon :icon="['fas', 'hand-sparkles']" class="benefit-icon" />
            <span class="benefit-text">Automated insights from 500+ data points</span>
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
})
</script>

<style lang="postcss" scoped>
/* Compact AI Insights Section */
.ai-insights-compact {
  position: relative;
}

/* AI Feature Cards */
.ai-feature-card {
  @apply p-6 rounded-2xl bg-white transition-all duration-300 cursor-pointer;
  border: 1px solid rgba(139, 92, 246, 0.1);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.06);
}

.ai-feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 40px rgba(139, 92, 246, 0.15);
  border-color: rgba(139, 92, 246, 0.3);
}

/* Feature Icon */
.feature-icon-wrapper {
  @apply flex justify-center mb-4;
}

.feature-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.feature-icon.predictive {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.feature-icon.insights {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.feature-icon.reports {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
}

.feature-icon.decisions {
  background: linear-gradient(135deg, #10b981, #059669);
}

/* Feature Content */
.feature-title {
  @apply text-xl font-bold text-gray-800 mb-3 text-center;
}

.feature-desc {
  @apply text-gray-600 mb-4 text-center text-sm leading-relaxed;
}

/* Feature Stats */
.feature-stat {
  @apply flex items-center justify-center space-x-2 pt-4 border-t border-gray-100;
}

.stat-number {
  @apply text-2xl font-bold;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat-label {
  @apply text-sm font-medium text-gray-600;
}

/* Benefits Section */
.benefits-section {
  @apply text-center;
}

.benefits-container {
  @apply flex flex-wrap items-center justify-center gap-8 p-8 rounded-2xl;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139, 92, 246, 0.1);
}

.benefit-item {
  @apply flex items-center space-x-3 justify-center md:justify-center;
}

.benefit-icon {
  @apply w-6 h-6;
  color: #8b5cf6;
}

.benefit-text {
  @apply text-sm font-medium text-gray-700;
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .ai-insights-compact {
    @apply py-12;
  }

  .benefits-container {
    @apply flex-col gap-4 items-start;
  }
  
  .benefit-item {
    @apply w-full justify-start;
  }
}

@media (max-width: 768px) {
  .ai-insights-compact {
    @apply py-10;
  }
  
  .feature-title {
    @apply text-lg;
  }

  .feature-desc {
    @apply text-xs;
  }

  .ai-feature-card {
    @apply p-4;
  }

  .feature-icon {
    @apply w-12 h-12 text-xl;
  }

  .benefits-container {
    @apply p-6 items-start;
  }
  
  .benefit-item {
    @apply w-full justify-start;
  }
}

@media (max-width: 480px) {
  .ai-feature-card {
    @apply p-3;
  }

  .stat-number {
    @apply text-lg;
  }
}
</style>
