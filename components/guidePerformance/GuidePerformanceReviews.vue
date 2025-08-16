<template>
  <section class="performance-reviews-section">
    <div class="container mx-auto px-4 xl:px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="badge bg-green-100 text-green-800 px-4 py-2 rounded-full inline-block mb-6"
          >
            <h5 class="text-sm font-semibold">Review Processes</h5>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Performance Review Processes
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Modern approaches to performance reviews that drive employee engagement 
            and organizational growth through effective evaluation methods.
          </p>
        </div>

        <!-- Review Types Comparison -->
        <div class="comparison-section mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Traditional vs. Modern Performance Reviews
          </h3>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="comparison-card traditional">
              <div class="card-header">
                <div class="icon-wrapper traditional-icon">
                  <font-awesome-icon :icon="['fas', 'calendar']" />
                </div>
                <h4 class="text-xl font-bold text-gray-900">Traditional Annual Reviews</h4>
              </div>
              
              <div class="pros-cons">
                <div class="cons-section">
                  <h5 class="font-semibold text-red-700 mb-3 flex items-center">
                    <font-awesome-icon :icon="['fas', 'times-circle']" class="mr-2" />
                    Limitations
                  </h5>
                  <ul class="space-y-2">
                    <li class="text-sm text-gray-600">• Infrequent feedback</li>
                    <li class="text-sm text-gray-600">• Recency bias</li>
                    <li class="text-sm text-gray-600">• Limited development focus</li>
                    <li class="text-sm text-gray-600">• Time-consuming process</li>
                    <li class="text-sm text-gray-600">• Backward-looking</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="comparison-card modern">
              <div class="card-header">
                <div class="icon-wrapper modern-icon">
                  <font-awesome-icon :icon="['fas', 'sync-alt']" />
                </div>
                <h4 class="text-xl font-bold text-gray-900">Continuous Performance Management</h4>
              </div>
              
              <div class="pros-cons">
                <div class="pros-section">
                  <h5 class="font-semibold text-green-700 mb-3 flex items-center">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="mr-2" />
                    Benefits
                  </h5>
                  <ul class="space-y-2">
                    <li class="text-sm text-gray-600">• Regular feedback loops</li>
                    <li class="text-sm text-gray-600">• Real-time course correction</li>
                    <li class="text-sm text-gray-600">• Development-oriented</li>
                    <li class="text-sm text-gray-600">• Agile and flexible</li>
                    <li class="text-sm text-gray-600">• Forward-looking</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Review Methods -->
        <div class="methods-section mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-12">
            Performance Review Methods
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="method-card">
              <div class="method-icon circle-360">
                <font-awesome-icon :icon="['fas', 'users']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-3">360-Degree Feedback</h4>
              <p class="text-sm text-gray-600 mb-4">
                Comprehensive feedback from supervisors, peers, subordinates, and customers.
              </p>
              <div class="method-features">
                <span class="feature-tag">Multi-perspective</span>
                <span class="feature-tag">Holistic view</span>
                <span class="feature-tag">Development focused</span>
              </div>
            </div>

            <div class="method-card">
              <div class="method-icon self-assessment">
                <font-awesome-icon :icon="['fas', 'user-check']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-3">Self-Assessment</h4>
              <p class="text-sm text-gray-600 mb-4">
                Employee-driven evaluation encouraging self-reflection and ownership.
              </p>
              <div class="method-features">
                <span class="feature-tag">Self-awareness</span>
                <span class="feature-tag">Ownership</span>
                <span class="feature-tag">Reflection</span>
              </div>
            </div>

            <div class="method-card">
              <div class="method-icon one-on-one">
                <font-awesome-icon :icon="['fas', 'handshake']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-3">One-on-One Reviews</h4>
              <p class="text-sm text-gray-600 mb-4">
                Regular manager-employee conversations focusing on performance and development.
              </p>
              <div class="method-features">
                <span class="feature-tag">Personal</span>
                <span class="feature-tag">Regular</span>
                <span class="feature-tag">Coaching</span>
              </div>
            </div>

            <div class="method-card">
              <div class="method-icon peer-review">
                <font-awesome-icon :icon="['fas', 'user-friends']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-3">Peer Reviews</h4>
              <p class="text-sm text-gray-600 mb-4">
                Feedback from colleagues who work closely with the employee.
              </p>
              <div class="method-features">
                <span class="feature-tag">Collaborative</span>
                <span class="feature-tag">Team-based</span>
                <span class="feature-tag">Honest</span>
              </div>
            </div>

            <div class="method-card">
              <div class="method-icon goal-based">
                <font-awesome-icon :icon="['fas', 'bullseye']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-3">Goal-Based Reviews</h4>
              <p class="text-sm text-gray-600 mb-4">
                Evaluation based on achievement of predetermined objectives and KPIs.
              </p>
              <div class="method-features">
                <span class="feature-tag">Objective</span>
                <span class="feature-tag">Measurable</span>
                <span class="feature-tag">Clear</span>
              </div>
            </div>

            <div class="method-card">
              <div class="method-icon competency-based">
                <font-awesome-icon :icon="['fas', 'star']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-3">Competency-Based</h4>
              <p class="text-sm text-gray-600 mb-4">
                Assessment of skills, behaviors, and competencies required for the role.
              </p>
              <div class="method-features">
                <span class="feature-tag">Skills-focused</span>
                <span class="feature-tag">Behavioral</span>
                <span class="feature-tag">Role-specific</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Best Practices -->
        <div class="best-practices-section rounded-2xl p-8" style="background: linear-gradient(90deg, #f0fdf4 0%, #eff6ff 100%) !important;">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Performance Review Best Practices
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="practice-group">
              <h4 class="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <font-awesome-icon :icon="['fas', 'clipboard-check']" class="mr-3 text-green-600" />
                Preparation Phase
              </h4>
              <ul class="practice-list">
                <li>Set clear expectations and criteria</li>
                <li>Gather relevant performance data</li>
                <li>Review previous feedback and goals</li>
                <li>Prepare specific examples</li>
                <li>Schedule adequate time</li>
              </ul>
            </div>

            <div class="practice-group">
              <h4 class="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <font-awesome-icon :icon="['fas', 'comments']" class="mr-3 text-blue-600" />
                During the Review
              </h4>
              <ul class="practice-list">
                <li>Create a comfortable environment</li>
                <li>Use the SBI feedback model</li>
                <li>Focus on behaviors, not personality</li>
                <li>Encourage two-way dialogue</li>
                <li>Document key points</li>
              </ul>
            </div>

            <div class="practice-group">
              <h4 class="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <font-awesome-icon :icon="['fas', 'rocket']" class="mr-3 text-purple-600" />
                Follow-up Actions
              </h4>
              <ul class="practice-list">
                <li>Set development goals together</li>
                <li>Create action plans</li>
                <li>Schedule regular check-ins</li>
                <li>Provide necessary resources</li>
                <li>Monitor progress</li>
              </ul>
            </div>

            <div class="practice-group">
              <h4 class="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <font-awesome-icon :icon="['fas', 'balance-scale']" class="mr-3 text-orange-600" />
                Fairness & Consistency
              </h4>
              <ul class="practice-list">
                <li>Use standardized criteria</li>
                <li>Avoid bias and assumptions</li>
                <li>Consider multiple perspectives</li>
                <li>Calibrate ratings across teams</li>
                <li>Document decisions thoroughly</li>
              </ul>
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
  name: 'GuidePerformanceReviews',
})
</script>

<style lang="postcss" scoped>
.performance-reviews-section {
  @apply bg-white;
}

.badge {
  @apply font-medium;
}

.comparison-card {
  @apply bg-white rounded-xl p-8 shadow-lg;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.traditional {
  border-left: 4px solid #ef4444;
}

.modern {
  border-left: 4px solid #10b981;
}

.card-header {
  @apply mb-6;
}

.icon-wrapper {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4;
}

.traditional-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.modern-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.method-card {
  @apply bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.method-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4;
}

.circle-360 {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.self-assessment {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.one-on-one {
  background: linear-gradient(135deg, #10b981, #059669);
}

.peer-review {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.goal-based {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.competency-based {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.method-features {
  @apply flex flex-wrap gap-2;
}

.feature-tag {
  @apply bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium;
}

.best-practices-section {
  border: 1px solid rgba(16, 185, 129, 0.1);
}

.practice-group {
  @apply bg-white rounded-lg p-6 shadow-md;
}

.practice-list {
  @apply space-y-2;
}

.practice-list li {
  @apply text-sm text-gray-600 flex items-center;
}

.practice-list li::before {
  content: '•';
  @apply text-gray-400 font-bold mr-2;
}
</style>