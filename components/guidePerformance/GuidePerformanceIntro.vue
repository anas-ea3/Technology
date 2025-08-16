<template>
  <section id="guide-content" class="performance-intro-section">
    <div class="container mx-auto px-4 xl:px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="badge bg-purple-100 text-purple-800 px-4 py-2 rounded-full inline-block mb-6"
          >
            <h5 class="text-sm font-semibold">Introduction to Performance Management</h5>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            What is <span class="text-gradient-safe">Performance Management</span>?
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Performance management is a strategic approach to creating a work environment 
            where employees can perform to the best of their abilities and contribute 
            effectively to organizational goals.
          </p>
        </div>

        <!-- Key Benefits Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div class="benefit-card">
            <div class="benefit-icon productivity-icon">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Increased Productivity
            </h3>
            <p class="text-gray-600">
              Aligned goals and regular feedback help employees focus on high-impact 
              activities and improve their overall performance.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon engagement-icon">
              <font-awesome-icon :icon="['fas', 'heart']" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Better Engagement
            </h3>
            <p class="text-gray-600">
              Regular recognition and development opportunities increase employee 
              satisfaction and commitment to the organization.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon retention-icon">
              <font-awesome-icon :icon="['fas', 'users']" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Higher Retention
            </h3>
            <p class="text-gray-600">
              Clear career paths and continuous feedback reduce turnover and 
              help retain top talent within the organization.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon growth-icon">
              <font-awesome-icon :icon="['fas', 'seedling']" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Skill Development
            </h3>
            <p class="text-gray-600">
              Identifies skill gaps and provides targeted development opportunities 
              to enhance employee capabilities and career growth.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon alignment-icon">
              <font-awesome-icon :icon="['fas', 'bullseye']" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Goal Alignment
            </h3>
            <p class="text-gray-600">
              Ensures individual objectives are aligned with organizational 
              strategy and business outcomes for maximum impact.
            </p>
          </div>

          <div class="benefit-card">
            <div class="benefit-icon communication-icon">
              <font-awesome-icon :icon="['fas', 'comments']" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">
              Better Communication
            </h3>
            <p class="text-gray-600">
              Regular check-ins and feedback sessions improve communication 
              between managers and team members.
            </p>
          </div>
        </div>

        <!-- Key Statistics -->
        <div class="stats-section rounded-2xl p-8 mb-16" style="background: linear-gradient(90deg, #faf5ff 0%, #fdf2f8 100%) !important;">
          <div class="text-center mb-8">
            <h3 class="text-3xl font-bold text-gray-900 mb-4">
              Performance Management Impact
            </h3>
            <p class="text-gray-600">
              Organizations with effective performance management see significant improvements
            </p>
          </div>
          
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div class="stat-item text-center">
              <div class="text-4xl font-bold text-purple-600 mb-2">14%</div>
              <div class="text-gray-600 text-sm">Higher Employee Engagement</div>
            </div>
            <div class="stat-item text-center">
              <div class="text-4xl font-bold text-purple-600 mb-2">18%</div>
              <div class="text-gray-600 text-sm">Increase in Productivity</div>
            </div>
            <div class="stat-item text-center">
              <div class="text-4xl font-bold text-green-600 mb-2">30%</div>
              <div class="text-gray-600 text-sm">Reduction in Turnover</div>
            </div>
            <div class="stat-item text-center">
              <div class="text-4xl font-bold text-pink-600 mb-2">25%</div>
              <div class="text-gray-600 text-sm">Improvement in Quality</div>
            </div>
          </div>
        </div>

        <!-- Modern Approach -->
        <div class="approach-section">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 class="text-3xl font-bold text-gray-900 mb-6">
                Modern Performance Management Approach
              </h3>
              <div class="space-y-4">
                <div class="approach-item">
                  <div class="approach-icon">
                    <font-awesome-icon :icon="['fas', 'sync-alt']" />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900 mb-1">Continuous Feedback</h4>
                    <p class="text-gray-600 text-sm">
                      Replace annual reviews with ongoing conversations and real-time feedback.
                    </p>
                  </div>
                </div>
                
                <div class="approach-item">
                  <div class="approach-icon">
                    <font-awesome-icon :icon="['fas', 'chart-bar']" />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900 mb-1">Data-Driven Insights</h4>
                    <p class="text-gray-600 text-sm">
                      Use analytics and metrics to make informed performance decisions.
                    </p>
                  </div>
                </div>
                
                <div class="approach-item">
                  <div class="approach-icon">
                    <font-awesome-icon :icon="['fas', 'rocket']" />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900 mb-1">Development Focus</h4>
                    <p class="text-gray-600 text-sm">
                      Emphasize growth and development rather than just evaluation.
                    </p>
                  </div>
                </div>
                
                <div class="approach-item">
                  <div class="approach-icon">
                    <font-awesome-icon :icon="['fas', 'mobile-alt']" />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900 mb-1">Technology Integration</h4>
                    <p class="text-gray-600 text-sm">
                      Leverage HR technology platforms for streamlined processes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="visual-container">
              <div class="performance-cycle">
                <div class="cycle-step">
                  <div class="step-number">1</div>
                  <div class="step-content">
                    <h5 class="font-semibold text-gray-900">Goal Setting</h5>
                    <p class="text-xs text-gray-600">Define clear objectives</p>
                  </div>
                </div>
                <div class="cycle-step">
                  <div class="step-number">2</div>
                  <div class="step-content">
                    <h5 class="font-semibold text-gray-900">Ongoing Feedback</h5>
                    <p class="text-xs text-gray-600">Regular check-ins</p>
                  </div>
                </div>
                <div class="cycle-step">
                  <div class="step-number">3</div>
                  <div class="step-content">
                    <h5 class="font-semibold text-gray-900">Performance Review</h5>
                    <p class="text-xs text-gray-600">Formal evaluation</p>
                  </div>
                </div>
                <div class="cycle-step">
                  <div class="step-number">4</div>
                  <div class="step-content">
                    <h5 class="font-semibold text-gray-900">Development Planning</h5>
                    <p class="text-xs text-gray-600">Growth opportunities</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuidePerformanceIntro',
})
</script>

<style lang="postcss" scoped>
.performance-intro-section {
  @apply bg-white;
}

.badge {
  @apply font-medium;
}

.benefit-card {
  @apply bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.benefit-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4;
}

.productivity-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.engagement-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.retention-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.growth-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.alignment-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.communication-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.stats-section {
  border: 1px solid rgba(168, 85, 247, 0.1);
}

.approach-item {
  @apply flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm;
}

.approach-icon {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
}

.performance-cycle {
  position: relative;
  border-radius: 1rem;
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  background: linear-gradient(90deg, #faf5ff 0%, #fdf2f8 100%) !important;
}

.cycle-step {
  @apply bg-white rounded-xl p-6 shadow-lg;
  @apply flex items-center space-x-4;
}

.step-number {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  color: white;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
}

.step-content {
  @apply flex-1;
}

/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #a855f7, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #a855f7;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #a855f7 !important;
    background: none !important;
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .performance-cycle {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .cycle-step {
    @apply flex-col space-x-0 space-y-3 text-center;
  }
  
  .approach-item {
    @apply flex-col space-x-0 space-y-3 text-center;
  }
}
</style>