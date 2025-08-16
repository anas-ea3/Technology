<template>
  <section class="performance-goals-section">
    <div class="container mx-auto px-4 xl:px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="badge bg-orange-100 text-orange-800 px-4 py-2 rounded-full inline-block mb-6"
          >
            <h5 class="text-sm font-semibold">Goal Setting & OKRs</h5>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Goal Setting and OKRs
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Effective goal setting methodologies that align individual performance 
            with organizational objectives through SMART goals and OKRs.
          </p>
        </div>

        <!-- SMART Goals Framework -->
        <div class="smart-goals-section mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            SMART Goals Framework
          </h3>
          
          <div class="smart-grid">
            <div class="smart-card specific">
              <div class="smart-letter">S</div>
              <h4 class="smart-title">Specific</h4>
              <p class="smart-description">
                Clear, well-defined goals that answer who, what, where, when, and why.
              </p>
              <div class="smart-example">
                <strong>Example:</strong> "Increase customer satisfaction scores by improving response time to under 2 hours."
              </div>
            </div>

            <div class="smart-card measurable">
              <div class="smart-letter">M</div>
              <h4 class="smart-title">Measurable</h4>
              <p class="smart-description">
                Quantifiable metrics that allow you to track progress and success.
              </p>
              <div class="smart-example">
                <strong>Example:</strong> "Achieve a 15% increase in quarterly sales revenue."
              </div>
            </div>

            <div class="smart-card achievable">
              <div class="smart-letter">A</div>
              <h4 class="smart-title">Achievable</h4>
              <p class="smart-description">
                Realistic goals that are challenging yet attainable with available resources.
              </p>
              <div class="smart-example">
                <strong>Example:</strong> "Complete professional certification within 6 months with company support."
              </div>
            </div>

            <div class="smart-card relevant">
              <div class="smart-letter">R</div>
              <h4 class="smart-title">Relevant</h4>
              <p class="smart-description">
                Goals that align with broader business objectives and individual role.
              </p>
              <div class="smart-example">
                <strong>Example:</strong> "Develop leadership skills to prepare for team lead promotion."
              </div>
            </div>

            <div class="smart-card time-bound">
              <div class="smart-letter">T</div>
              <h4 class="smart-title">Time-bound</h4>
              <p class="smart-description">
                Defined deadlines and timelines to create urgency and focus.
              </p>
              <div class="smart-example">
                <strong>Example:</strong> "Launch new product feature by Q3 2024."
              </div>
            </div>
          </div>
        </div>

        <!-- OKRs Section -->
        <div class="okrs-section rounded-2xl p-8 mb-16" style="background: linear-gradient(90deg, #fff7ed 0%, #fef2f2 100%) !important;">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Objectives and Key Results (OKRs)
          </h3>
          
          <div class="okr-explanation mb-8">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div class="okr-component">
                <h4 class="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <div class="component-icon objectives-icon">
                    <font-awesome-icon :icon="['fas', 'flag']" />
                  </div>
                  Objectives
                </h4>
                <p class="text-gray-600 mb-4">
                  Qualitative, inspirational descriptions of what you want to achieve.
                </p>
                <ul class="okr-characteristics">
                  <li>Meaningful and significant</li>
                  <li>Concrete and action-oriented</li>
                  <li>Inspirational and motivating</li>
                </ul>
              </div>

              <div class="okr-component">
                <h4 class="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <div class="component-icon key-results-icon">
                    <font-awesome-icon :icon="['fas', 'key']" />
                  </div>
                  Key Results
                </h4>
                <p class="text-gray-600 mb-4">
                  Specific, measurable outcomes that indicate objective achievement.
                </p>
                <ul class="okr-characteristics">
                  <li>Measurable and verifiable</li>
                  <li>Specific and time-bound</li>
                  <li>Aggressive yet achievable</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- OKR Example -->
          <div class="okr-example-card">
            <h4 class="text-lg font-semibold text-gray-900 mb-4">OKR Example</h4>
            <div class="objective-example">
              <h5 class="font-semibold text-orange-700">Objective:</h5>
              <p class="objective-text">Become the most customer-centric team in the organization</p>
            </div>
            <div class="key-results-example">
              <h5 class="font-semibold text-red-700 mb-2">Key Results:</h5>
              <ul class="key-results-list">
                <li>Increase Net Promoter Score (NPS) from 7.5 to 9.0</li>
                <li>Reduce average customer response time from 4 hours to 1 hour</li>
                <li>Achieve 95% customer satisfaction rating in quarterly surveys</li>
                <li>Implement 5 customer-requested features based on feedback</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Goal Alignment Process -->
        <div class="alignment-section mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-12">
            Cascading Goal Alignment
          </h3>
          
          <div class="alignment-visual">
            <div class="alignment-level company-level">
              <div class="level-header">
                <font-awesome-icon :icon="['fas', 'building']" />
                <span>Company Level</span>
              </div>
              <div class="level-content">
                <p>Strategic Objectives</p>
                <small>3-5 year vision and mission</small>
              </div>
            </div>
            
            <div class="alignment-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-down']" />
            </div>
            
            <div class="alignment-level department-level">
              <div class="level-header">
                <font-awesome-icon :icon="['fas', 'users']" />
                <span>Department Level</span>
              </div>
              <div class="level-content">
                <p>Departmental Goals</p>
                <small>Annual objectives and OKRs</small>
              </div>
            </div>
            
            <div class="alignment-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-down']" />
            </div>
            
            <div class="alignment-level team-level">
              <div class="level-header">
                <font-awesome-icon :icon="['fas', 'user-friends']" />
                <span>Team Level</span>
              </div>
              <div class="level-content">
                <p>Team Objectives</p>
                <small>Quarterly goals and projects</small>
              </div>
            </div>
            
            <div class="alignment-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-down']" />
            </div>
            
            <div class="alignment-level individual-level">
              <div class="level-header">
                <font-awesome-icon :icon="['fas', 'user']" />
                <span>Individual Level</span>
              </div>
              <div class="level-content">
                <p>Personal Goals</p>
                <small>Individual KPIs and development</small>
              </div>
            </div>
          </div>
        </div>

        <!-- Best Practices -->
        <div class="goal-best-practices">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Goal Setting Best Practices
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="practice-card">
              <div class="practice-icon collaborative-icon">
                <font-awesome-icon :icon="['fas', 'handshake']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Collaborative Setting</h4>
              <p class="text-sm text-gray-600">
                Involve employees in the goal-setting process to increase buy-in and ownership.
              </p>
            </div>

            <div class="practice-card">
              <div class="practice-icon regular-review-icon">
                <font-awesome-icon :icon="['fas', 'calendar-check']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Regular Reviews</h4>
              <p class="text-sm text-gray-600">
                Schedule periodic check-ins to track progress and adjust goals as needed.
              </p>
            </div>

            <div class="practice-card">
              <div class="practice-icon documentation-icon">
                <font-awesome-icon :icon="['fas', 'file-alt']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Clear Documentation</h4>
              <p class="text-sm text-gray-600">
                Write goals clearly and store them in accessible performance management systems.
              </p>
            </div>

            <div class="practice-card">
              <div class="practice-icon balance-icon">
                <font-awesome-icon :icon="['fas', 'balance-scale']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Balanced Portfolio</h4>
              <p class="text-sm text-gray-600">
                Mix performance goals with development objectives for holistic growth.
              </p>
            </div>

            <div class="practice-card">
              <div class="practice-icon flexibility-icon">
                <font-awesome-icon :icon="['fas', 'exchange-alt']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Flexibility</h4>
              <p class="text-sm text-gray-600">
                Allow for goal adjustments based on changing business priorities.
              </p>
            </div>

            <div class="practice-card">
              <div class="practice-icon celebration-icon">
                <font-awesome-icon :icon="['fas', 'trophy']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Celebrate Success</h4>
              <p class="text-sm text-gray-600">
                Recognize and celebrate goal achievements to maintain motivation.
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
  name: 'GuidePerformanceGoals',
})
</script>

<style lang="postcss" scoped>
.performance-goals-section {
  @apply bg-gray-50;
}

.badge {
  @apply font-medium;
}

.smart-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6;
}

.smart-card {
  @apply bg-white rounded-xl p-6 shadow-lg text-center;
  border-top: 4px solid;
}

.specific {
  border-top-color: #ef4444;
}

.measurable {
  border-top-color: #f59e0b;
}

.achievable {
  border-top-color: #10b981;
}

.relevant {
  border-top-color: #3b82f6;
}

.time-bound {
  border-top-color: #8b5cf6;
}

.smart-letter {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4;
}

.specific .smart-letter {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.measurable .smart-letter {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.achievable .smart-letter {
  background: linear-gradient(135deg, #10b981, #059669);
}

.relevant .smart-letter {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.time-bound .smart-letter {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.smart-title {
  @apply text-lg font-semibold text-gray-900 mb-3;
}

.smart-description {
  @apply text-sm text-gray-600 mb-4;
}

.smart-example {
  @apply text-xs text-gray-500 bg-gray-50 p-3 rounded;
}

.okrs-section {
  border: 1px solid rgba(249, 115, 22, 0.1);
}

.component-icon {
  @apply w-8 h-8 rounded-full flex items-center justify-center text-white mr-3;
}

.objectives-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.key-results-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.okr-characteristics {
  @apply space-y-1;
}

.okr-characteristics li {
  @apply text-sm text-gray-600 flex items-center;
}

.okr-characteristics li::before {
  content: '•';
  @apply text-orange-400 font-bold mr-2;
}

.okr-example-card {
  @apply bg-white rounded-lg p-6 shadow-md;
}

.objective-example {
  @apply mb-4 p-4 bg-orange-50 rounded-lg;
}

.objective-text {
  @apply text-gray-700 font-medium;
}

.key-results-example {
  @apply p-4 bg-red-50 rounded-lg;
}

.key-results-list {
  @apply space-y-2;
}

.key-results-list li {
  @apply text-sm text-gray-700 flex items-center;
}

.key-results-list li::before {
  content: '→';
  @apply text-red-500 font-bold mr-2;
}

.alignment-visual {
  @apply flex flex-col items-center space-y-6;
}

.alignment-level {
  @apply bg-white rounded-xl p-6 shadow-lg text-center max-w-sm w-full;
}

.company-level {
  border-top: 4px solid #8b5cf6;
}

.department-level {
  border-top: 4px solid #3b82f6;
}

.team-level {
  border-top: 4px solid #10b981;
}

.individual-level {
  border-top: 4px solid #f59e0b;
}

.level-header {
  @apply flex items-center justify-center text-gray-900 font-semibold mb-2;
}

.level-header svg {
  @apply mr-2;
}

.level-content p {
  @apply text-gray-700 font-medium;
}

.level-content small {
  @apply text-gray-500;
}

.alignment-arrow {
  @apply text-gray-400 text-2xl;
}

.practice-card {
  @apply bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-all duration-300;
}

.practice-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-lg mb-4 mx-auto;
}

.collaborative-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.regular-review-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.documentation-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.balance-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.flexibility-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.celebration-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .smart-grid {
    @apply grid-cols-1;
  }
  
  .alignment-visual {
    @apply space-y-4;
  }
  
  .alignment-arrow {
    @apply text-xl;
  }
}
</style>