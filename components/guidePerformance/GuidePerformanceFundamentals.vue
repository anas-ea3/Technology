<template>
  <section class="performance-fundamentals-section">
    <div class="container mx-auto px-4 xl:px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="badge bg-purple-100 text-purple-800 px-4 py-2 rounded-full inline-block mb-6"
          >
            <h5 class="text-sm font-semibold">Core Concepts</h5>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Performance Management Fundamentals
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Understanding the core concepts and principles that form the foundation 
            of effective performance management systems.
          </p>
        </div>

        <!-- Core Components Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div class="fundamental-card">
            <div class="card-header">
              <div class="icon-wrapper" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;">
                <font-awesome-icon :icon="['fas', 'bullseye']" />
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Goal Setting & Alignment</h3>
            </div>
            <div class="card-content">
              <p class="text-gray-600 mb-4">
                Clear, measurable goals that align individual objectives with organizational strategy.
              </p>
              <ul class="checklist">
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>SMART goal framework</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Cascading objectives</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Regular goal review</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Progress tracking</li>
              </ul>
            </div>
          </div>

          <div class="fundamental-card">
            <div class="card-header">
              <div class="icon-wrapper" style="background: linear-gradient(135deg, #06b6d4, #0891b2) !important;">
                <font-awesome-icon :icon="['fas', 'comments']" />
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Continuous Feedback</h3>
            </div>
            <div class="card-content">
              <p class="text-gray-600 mb-4">
                Ongoing communication that provides timely recognition and development guidance.
              </p>
              <ul class="checklist">
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Regular one-on-ones</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Real-time feedback</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>360-degree reviews</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Peer feedback</li>
              </ul>
            </div>
          </div>

          <div class="fundamental-card">
            <div class="card-header">
              <div class="icon-wrapper" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
                <font-awesome-icon :icon="['fas', 'graduation-cap']" />
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Employee Development</h3>
            </div>
            <div class="card-content">
              <p class="text-gray-600 mb-4">
                Identifying growth opportunities and providing resources for skill enhancement.
              </p>
              <ul class="checklist">
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Skills assessment</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Learning plans</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Career pathing</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Mentoring programs</li>
              </ul>
            </div>
          </div>

          <div class="fundamental-card">
            <div class="card-header">
              <div class="icon-wrapper" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
                <font-awesome-icon :icon="['fas', 'award']" />
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Recognition & Rewards</h3>
            </div>
            <div class="card-content">
              <p class="text-gray-600 mb-4">
                Acknowledging achievements and providing meaningful rewards for exceptional performance.
              </p>
              <ul class="checklist">
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Performance bonuses</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Public recognition</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Career advancement</li>
                <li><span class="check-icon"><font-awesome-icon :icon="['fas', 'check']" /></span>Non-monetary rewards</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Performance Management Cycle -->
        <div class="cycle-section rounded-2xl p-8 mb-16" style="background: linear-gradient(90deg, #faf5ff 0%, #eff6ff 100%) !important;">
          <div class="text-center mb-8">
            <h3 class="text-3xl font-bold text-gray-900 mb-4">
              Performance Management Cycle
            </h3>
            <p class="text-gray-600">
              A continuous process that drives employee engagement and organizational success
            </p>
          </div>
          
          <div class="cycle-visual">
            <div class="cycle-steps">
              <div class="cycle-step">
                <div class="step-circle" style="background: linear-gradient(90deg, #9333ea 0%, #3b82f6 100%) !important;">
                  <font-awesome-icon :icon="['fas', 'flag']" />
                </div>
                <h4 class="step-title">Planning</h4>
                <p class="step-description">Set goals and expectations</p>
              </div>
              
              <div class="cycle-arrow">
                <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </div>
              
              <div class="cycle-step">
                <div class="step-circle" style="background: linear-gradient(90deg, #9333ea 0%, #3b82f6 100%) !important;">
                  <font-awesome-icon :icon="['fas', 'eye']" />
                </div>
                <h4 class="step-title">Monitoring</h4>
                <p class="step-description">Track progress and provide feedback</p>
              </div>
              
              <div class="cycle-arrow">
                <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </div>
              
              <div class="cycle-step">
                <div class="step-circle" style="background: linear-gradient(90deg, #9333ea 0%, #3b82f6 100%) !important;">
                  <font-awesome-icon :icon="['fas', 'chart-bar']" />
                </div>
                <h4 class="step-title">Reviewing</h4>
                <p class="step-description">Evaluate performance and outcomes</p>
              </div>
              
              <div class="cycle-arrow">
                <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </div>
              
              <div class="cycle-step">
                <div class="step-circle" style="background: linear-gradient(90deg, #9333ea 0%, #3b82f6 100%) !important;">
                  <font-awesome-icon :icon="['fas', 'trophy']" />
                </div>
                <h4 class="step-title">Rewarding</h4>
                <p class="step-description">Recognize and develop talent</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Key Principles -->
        <div class="principles-section">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-12">
            Key Principles for Success
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="principle-card">
              <div class="principle-icon" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
                <font-awesome-icon :icon="['fas', 'eye']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Transparency</h4>
              <p class="text-sm text-gray-600">
                Open communication about expectations, criteria, and decisions builds trust and engagement.
              </p>
            </div>
            
            <div class="principle-card">
              <div class="principle-icon" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;">
                <font-awesome-icon :icon="['fas', 'scale-balanced']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Fairness</h4>
              <p class="text-sm text-gray-600">
                Consistent application of standards and criteria across all employees and departments.
              </p>
            </div>
            
            <div class="principle-card">
              <div class="principle-icon" style="background: linear-gradient(135deg, #ef4444, #dc2626) !important;">
                <font-awesome-icon :icon="['fas', 'bullseye']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Relevance</h4>
              <p class="text-sm text-gray-600">
                Performance measures should be directly related to job responsibilities and business goals.
              </p>
            </div>
            
            <div class="principle-card">
              <div class="principle-icon" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
                <font-awesome-icon :icon="['fas', 'seedling']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Development Focus</h4>
              <p class="text-sm text-gray-600">
                Emphasis on growth and improvement rather than just evaluation and ranking.
              </p>
            </div>
            
            <div class="principle-card">
              <div class="principle-icon" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
                <font-awesome-icon :icon="['fas', 'clock']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Timeliness</h4>
              <p class="text-sm text-gray-600">
                Regular, frequent feedback is more effective than annual performance reviews.
              </p>
            </div>
            
            <div class="principle-card">
              <div class="principle-icon" style="background: linear-gradient(135deg, #06b6d4, #0891b2) !important;">
                <font-awesome-icon :icon="['fas', 'handshake']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Collaboration</h4>
              <p class="text-sm text-gray-600">
                Joint goal setting and performance planning between managers and employees.
              </p>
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
  name: 'GuidePerformanceFundamentals',
})
</script>

<style lang="postcss" scoped>
.performance-fundamentals-section {
  @apply bg-gray-50;
}

.badge {
  @apply font-medium;
}

.fundamental-card {
  @apply bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.card-header {
  @apply mb-6;
}

.icon-wrapper {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4;
}

.goals-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.feedback-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.development-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.recognition-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.checklist {
  @apply space-y-2;
}

.checklist li {
  @apply flex items-center text-gray-700;
}

.check-icon {
  @apply w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3 flex-shrink-0;
}

.cycle-section {
  border: 1px solid rgba(139, 92, 246, 0.1);
}

.cycle-visual {
  @apply flex justify-center;
}

.cycle-steps {
  @apply flex items-center space-x-8;
}

.cycle-step {
  @apply text-center;
}

.step-circle {
  @apply w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white flex items-center justify-center text-xl mb-3 mx-auto;
}

.step-title {
  @apply font-semibold text-gray-900 mb-1;
}

.step-description {
  @apply text-sm text-gray-600;
  max-width: 6rem;
}

.cycle-arrow {
  @apply text-gray-400 text-xl;
}

.principle-card {
  @apply bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-all duration-300;
}

.principle-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-lg mb-4 mx-auto;
}

.transparency-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.fairness-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.relevance-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.development-focus-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.timeliness-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.collaboration-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .cycle-steps {
    @apply flex-col space-x-0 space-y-6;
  }
  
  .cycle-arrow {
    @apply transform rotate-90;
  }
  
  .step-description {
    @apply max-w-none;
  }
}
</style>