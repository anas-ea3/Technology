<template>
  <section class="performance-challenges-section">
    <div class="container mx-auto px-4 xl:px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="badge bg-red-100 text-red-800 px-4 py-2 rounded-full inline-block mb-6"
          >
            <h5 class="text-sm font-semibold">Common Challenges & Solutions</h5>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Performance Management Challenges
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Addressing common obstacles in performance management and providing 
            practical solutions to overcome these challenges effectively.
          </p>
        </div>

        <!-- Top Challenges -->
        <div class="challenges-grid mb-16">
          <div class="challenge-card bias-challenge">
            <div class="challenge-icon">
              <font-awesome-icon :icon="['fas', 'user-times']" />
            </div>
            <h3 class="challenge-title">Bias and Subjectivity</h3>
            <p class="challenge-description">
              Unconscious bias affecting fair and objective performance evaluations.
            </p>
            <div class="solutions-section">
              <h4 class="solutions-title">Solutions:</h4>
              <ul class="solutions-list">
                <li>Standardized evaluation criteria</li>
                <li>Multiple rater perspectives</li>
                <li>Bias training for managers</li>
                <li>Data-driven performance metrics</li>
                <li>Regular calibration sessions</li>
              </ul>
            </div>
          </div>

          <div class="challenge-card frequency-challenge">
            <div class="challenge-icon">
              <font-awesome-icon :icon="['fas', 'calendar-times']" />
            </div>
            <h3 class="challenge-title">Infrequent Feedback</h3>
            <p class="challenge-description">
              Annual reviews providing feedback too late to be actionable or meaningful.
            </p>
            <div class="solutions-section">
              <h4 class="solutions-title">Solutions:</h4>
              <ul class="solutions-list">
                <li>Continuous feedback culture</li>
                <li>Regular one-on-one meetings</li>
                <li>Real-time performance tracking</li>
                <li>Peer feedback systems</li>
                <li>Technology-enabled check-ins</li>
              </ul>
            </div>
          </div>

          <div class="challenge-card engagement-challenge">
            <div class="challenge-icon">
              <font-awesome-icon :icon="['fas', 'heart-broken']" />
            </div>
            <h3 class="challenge-title">Low Employee Engagement</h3>
            <p class="challenge-description">
              Employees viewing performance management as bureaucratic rather than developmental.
            </p>
            <div class="solutions-section">
              <h4 class="solutions-title">Solutions:</h4>
              <ul class="solutions-list">
                <li>Employee-centric design</li>
                <li>Development focus over evaluation</li>
                <li>Goal co-creation processes</li>
                <li>Recognition and rewards</li>
                <li>Career growth integration</li>
              </ul>
            </div>
          </div>

          <div class="challenge-card consistency-challenge">
            <div class="challenge-icon">
              <font-awesome-icon :icon="['fas', 'scale-balanced']" />
            </div>
            <h3 class="challenge-title">Inconsistent Standards</h3>
            <p class="challenge-description">
              Different managers applying varying standards and expectations.
            </p>
            <div class="solutions-section">
              <h4 class="solutions-title">Solutions:</h4>
              <ul class="solutions-list">
                <li>Clear performance standards</li>
                <li>Manager training programs</li>
                <li>Calibration meetings</li>
                <li>Standardized processes</li>
                <li>Quality assurance reviews</li>
              </ul>
            </div>
          </div>

          <div class="challenge-card goals-challenge">
            <div class="challenge-icon">
              <font-awesome-icon :icon="['fas', 'bullseye']" />
            </div>
            <h3 class="challenge-title">Unclear Goals and Expectations</h3>
            <p class="challenge-description">
              Vague objectives that don't provide clear direction or measurable outcomes.
            </p>
            <div class="solutions-section">
              <h4 class="solutions-title">Solutions:</h4>
              <ul class="solutions-list">
                <li>SMART goal framework</li>
                <li>Clear job descriptions</li>
                <li>Regular goal review sessions</li>
                <li>Performance expectations documentation</li>
                <li>Collaborative goal setting</li>
              </ul>
            </div>
          </div>

          <div class="challenge-card development-challenge">
            <div class="challenge-icon">
              <font-awesome-icon :icon="['fas', 'seedling']" />
            </div>
            <h3 class="challenge-title">Limited Development Focus</h3>
            <p class="challenge-description">
              Emphasis on evaluation rather than growth and development opportunities.
            </p>
            <div class="solutions-section">
              <h4 class="solutions-title">Solutions:</h4>
              <ul class="solutions-list">
                <li>Development-oriented conversations</li>
                <li>Individual development plans</li>
                <li>Skills gap analysis</li>
                <li>Learning opportunities</li>
                <li>Career progression pathways</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Change Management -->
        <div class="change-management bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8 mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Implementing Change Successfully
          </h3>
          
          <div class="change-strategies">
            <div class="strategy-item">
              <div class="strategy-icon communication-icon">
                <font-awesome-icon :icon="['fas', 'megaphone']" />
              </div>
              <div class="strategy-content">
                <h4 class="strategy-title">Clear Communication</h4>
                <p class="strategy-description">
                  Transparently communicate the purpose, benefits, and process of performance management changes.
                </p>
                <ul class="strategy-actions">
                  <li>Regular updates and announcements</li>
                  <li>Q&A sessions and feedback forums</li>
                  <li>Success stories and case studies</li>
                </ul>
              </div>
            </div>

            <div class="strategy-item">
              <div class="strategy-icon training-icon">
                <font-awesome-icon :icon="['fas', 'chalkboard-teacher']" />
              </div>
              <div class="strategy-content">
                <h4 class="strategy-title">Comprehensive Training</h4>
                <p class="strategy-description">
                  Provide thorough training for managers and employees on new processes and tools.
                </p>
                <ul class="strategy-actions">
                  <li>Manager coaching and development</li>
                  <li>Employee orientation sessions</li>
                  <li>Ongoing support and resources</li>
                </ul>
              </div>
            </div>

            <div class="strategy-item">
              <div class="strategy-icon gradual-icon">
                <font-awesome-icon :icon="['fas', 'stairs']" />
              </div>
              <div class="strategy-content">
                <h4 class="strategy-title">Gradual Implementation</h4>
                <p class="strategy-description">
                  Roll out changes in phases to allow for adjustment and continuous improvement.
                </p>
                <ul class="strategy-actions">
                  <li>Pilot programs with select groups</li>
                  <li>Phased rollout approach</li>
                  <li>Iterative improvements based on feedback</li>
                </ul>
              </div>
            </div>

            <div class="strategy-item">
              <div class="strategy-icon support-icon">
                <font-awesome-icon :icon="['fas', 'hands-helping']" />
              </div>
              <div class="strategy-content">
                <h4 class="strategy-title">Leadership Support</h4>
                <p class="strategy-description">
                  Secure visible commitment and modeling from senior leadership throughout the change.
                </p>
                <ul class="strategy-actions">
                  <li>Executive sponsorship and participation</li>
                  <li>Leadership modeling of new behaviors</li>
                  <li>Resource allocation and commitment</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Best Practices Summary -->
        <div class="best-practices-summary">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Key Success Factors
          </h3>
          
          <div class="success-factors-grid">
            <div class="success-factor">
              <div class="factor-number">1</div>
              <h4 class="factor-title">Employee-Centric Approach</h4>
              <p class="factor-description">
                Design processes that prioritize employee development and engagement.
              </p>
            </div>

            <div class="success-factor">
              <div class="factor-number">2</div>
              <h4 class="factor-title">Technology Integration</h4>
              <p class="factor-description">
                Leverage technology to streamline processes and provide real-time insights.
              </p>
            </div>

            <div class="success-factor">
              <div class="factor-number">3</div>
              <h4 class="factor-title">Continuous Improvement</h4>
              <p class="factor-description">
                Regularly evaluate and refine performance management practices.
              </p>
            </div>

            <div class="success-factor">
              <div class="factor-number">4</div>
              <h4 class="factor-title">Manager Capability</h4>
              <p class="factor-description">
                Invest in developing managers' performance management skills.
              </p>
            </div>

            <div class="success-factor">
              <div class="factor-number">5</div>
              <h4 class="factor-title">Cultural Alignment</h4>
              <p class="factor-description">
                Ensure performance management aligns with organizational values and culture.
              </p>
            </div>

            <div class="success-factor">
              <div class="factor-number">6</div>
              <h4 class="factor-title">Data-Driven Decisions</h4>
              <p class="factor-description">
                Use performance data and analytics to guide decisions and improvements.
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
  name: 'GuidePerformanceChallenges',
})
</script>

<style lang="postcss" scoped>
.performance-challenges-section {
  @apply bg-white;
}

.badge {
  @apply font-medium;
}

.challenges-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8;
}

.challenge-card {
  @apply bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300;
  border-top: 4px solid;
}

.bias-challenge {
  border-top-color: #ef4444;
}

.frequency-challenge {
  border-top-color: #f59e0b;
}

.engagement-challenge {
  border-top-color: #8b5cf6;
}

.consistency-challenge {
  border-top-color: #10b981;
}

.goals-challenge {
  border-top-color: #3b82f6;
}

.development-challenge {
  border-top-color: #06b6d4;
}

.challenge-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4;
}

.bias-challenge .challenge-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.frequency-challenge .challenge-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.engagement-challenge .challenge-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.consistency-challenge .challenge-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.goals-challenge .challenge-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.development-challenge .challenge-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.challenge-title {
  @apply text-lg font-semibold text-gray-900 mb-3;
}

.challenge-description {
  @apply text-sm text-gray-600 mb-4;
}

.solutions-title {
  @apply font-semibold text-gray-700 mb-2 text-sm;
}

.solutions-list {
  @apply space-y-1;
}

.solutions-list li {
  @apply text-xs text-gray-600 flex items-center;
}

.solutions-list li::before {
  content: '→';
  @apply text-gray-400 font-bold mr-2;
}

.change-management {
  border: 1px solid rgba(239, 68, 68, 0.1);
}

.change-strategies {
  @apply grid grid-cols-1 md:grid-cols-2 gap-8;
}

.strategy-item {
  @apply bg-white rounded-lg p-6 shadow-md;
}

.strategy-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-lg mb-4;
}

.communication-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.training-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.gradual-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.support-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.strategy-title {
  @apply text-lg font-semibold text-gray-900 mb-2;
}

.strategy-description {
  @apply text-sm text-gray-600 mb-3;
}

.strategy-actions {
  @apply space-y-1;
}

.strategy-actions li {
  @apply text-xs text-gray-500 flex items-center;
}

.strategy-actions li::before {
  content: '•';
  @apply text-gray-400 font-bold mr-2;
}

.success-factors-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6;
}

.success-factor {
  @apply bg-white rounded-lg p-6 shadow-md text-center;
}

.factor-number {
  @apply w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold flex items-center justify-center text-lg mx-auto mb-4;
}

.factor-title {
  @apply text-lg font-semibold text-gray-900 mb-2;
}

.factor-description {
  @apply text-sm text-gray-600;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .challenges-grid {
    @apply grid-cols-1;
  }
  
  .change-strategies {
    @apply grid-cols-1;
  }
  
  .success-factors-grid {
    @apply grid-cols-1;
  }
}
</style>