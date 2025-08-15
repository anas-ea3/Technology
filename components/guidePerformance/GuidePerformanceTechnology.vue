<template>
  <section class="performance-technology-section">
    <div class="container mx-auto px-4 xl:px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="badge bg-purple-100 text-purple-800 px-4 py-2 rounded-full inline-block mb-6"
          >
            <h5 class="text-sm font-semibold">Technology Solutions</h5>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Performance Management Technology
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Modern technology solutions that streamline performance management processes, 
            enhance data-driven decision making, and improve employee engagement.
          </p>
        </div>

        <!-- Technology Benefits -->
        <div class="tech-benefits mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-12">
            Benefits of Performance Management Technology
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="benefit-card automation">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'robot']" />
              </div>
              <h4 class="benefit-title">Process Automation</h4>
              <p class="benefit-description">
                Automate routine tasks like review scheduling, reminder notifications, 
                and report generation to save time and reduce administrative burden.
              </p>
            </div>

            <div class="benefit-card analytics">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'chart-line']" />
              </div>
              <h4 class="benefit-title">Advanced Analytics</h4>
              <p class="benefit-description">
                Gain insights through data visualization, trend analysis, and 
                predictive modeling to make informed performance decisions.
              </p>
            </div>

            <div class="benefit-card accessibility">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'mobile-alt']" />
              </div>
              <h4 class="benefit-title">Mobile Accessibility</h4>
              <p class="benefit-description">
                Enable performance management on-the-go with mobile-responsive 
                platforms and dedicated applications.
              </p>
            </div>

            <div class="benefit-card integration">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'link']" />
              </div>
              <h4 class="benefit-title">System Integration</h4>
              <p class="benefit-description">
                Connect with existing HR systems, learning platforms, and 
                business applications for seamless data flow.
              </p>
            </div>

            <div class="benefit-card real-time">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'clock']" />
              </div>
              <h4 class="benefit-title">Real-time Updates</h4>
              <p class="benefit-description">
                Provide instant access to performance data, feedback, and 
                progress tracking for timely decision-making.
              </p>
            </div>

            <div class="benefit-card scalability">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'expand-arrows-alt']" />
              </div>
              <h4 class="benefit-title">Scalability</h4>
              <p class="benefit-description">
                Accommodate growing organizations with flexible platforms 
                that scale with business needs and employee count.
              </p>
            </div>
          </div>
        </div>

        <!-- RadixHR Features -->
        <div class="radixhr-features bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8 mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            RadixHR Performance Management Features
          </h3>
          
          <div class="features-showcase">
            <div class="feature-category">
              <h4 class="category-title">
                <font-awesome-icon :icon="['fas', 'bullseye']" class="mr-2" />
                Goal Management
              </h4>
              <ul class="feature-list">
                <li>SMART goal setting templates</li>
                <li>OKR framework support</li>
                <li>Goal cascading and alignment</li>
                <li>Progress tracking dashboards</li>
                <li>Automated goal reminders</li>
              </ul>
            </div>

            <div class="feature-category">
              <h4 class="category-title">
                <font-awesome-icon :icon="['fas', 'comments']" class="mr-2" />
                Feedback & Reviews
              </h4>
              <ul class="feature-list">
                <li>360-degree feedback collection</li>
                <li>Customizable review templates</li>
                <li>Continuous feedback loops</li>
                <li>Peer review workflows</li>
                <li>Self-assessment tools</li>
              </ul>
            </div>

            <div class="feature-category">
              <h4 class="category-title">
                <font-awesome-icon :icon="['fas', 'chart-bar']" class="mr-2" />
                Analytics & Reporting
              </h4>
              <ul class="feature-list">
                <li>Performance trend analysis</li>
                <li>Custom report builder</li>
                <li>KPI tracking dashboards</li>
                <li>Comparative analytics</li>
                <li>Predictive insights</li>
              </ul>
            </div>

            <div class="feature-category">
              <h4 class="category-title">
                <font-awesome-icon :icon="['fas', 'graduation-cap']" class="mr-2" />
                Development Planning
              </h4>
              <ul class="feature-list">
                <li>Individual development plans</li>
                <li>Skills gap analysis</li>
                <li>Learning path recommendations</li>
                <li>Career progression tracking</li>
                <li>Training integration</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Implementation Strategy -->
        <div class="implementation-strategy mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-12">
            Technology Implementation Strategy
          </h3>
          
          <div class="strategy-timeline">
            <div class="timeline-step">
              <div class="step-indicator">
                <div class="step-number">1</div>
                <div class="step-line"></div>
              </div>
              <div class="step-content">
                <h4 class="step-title">Assessment & Planning</h4>
                <p class="step-description">Evaluate current processes and define requirements</p>
                <ul class="step-actions">
                  <li>Process audit</li>
                  <li>Stakeholder interviews</li>
                  <li>Technology evaluation</li>
                </ul>
              </div>
            </div>

            <div class="timeline-step">
              <div class="step-indicator">
                <div class="step-number">2</div>
                <div class="step-line"></div>
              </div>
              <div class="step-content">
                <h4 class="step-title">System Configuration</h4>
                <p class="step-description">Customize platform to match organizational needs</p>
                <ul class="step-actions">
                  <li>Workflow design</li>
                  <li>Template creation</li>
                  <li>Integration setup</li>
                </ul>
              </div>
            </div>

            <div class="timeline-step">
              <div class="step-indicator">
                <div class="step-number">3</div>
                <div class="step-line"></div>
              </div>
              <div class="step-content">
                <h4 class="step-title">Training & Rollout</h4>
                <p class="step-description">Prepare users and launch the system</p>
                <ul class="step-actions">
                  <li>User training</li>
                  <li>Pilot testing</li>
                  <li>Phased rollout</li>
                </ul>
              </div>
            </div>

            <div class="timeline-step">
              <div class="step-indicator">
                <div class="step-number">4</div>
              </div>
              <div class="step-content">
                <h4 class="step-title">Optimization</h4>
                <p class="step-description">Monitor usage and continuously improve</p>
                <ul class="step-actions">
                  <li>Performance monitoring</li>
                  <li>User feedback</li>
                  <li>System optimization</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Success Metrics -->
        <div class="success-metrics">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Measuring Technology Success
          </h3>
          
          <div class="metrics-grid">
            <div class="metric-card">
              <div class="metric-icon adoption-icon">
                <font-awesome-icon :icon="['fas', 'users']" />
              </div>
              <h4 class="metric-title">User Adoption Rate</h4>
              <div class="metric-value">95%</div>
              <p class="metric-description">Active platform usage across organization</p>
            </div>

            <div class="metric-card">
              <div class="metric-icon efficiency-icon">
                <font-awesome-icon :icon="['fas', 'tachometer-alt']" />
              </div>
              <h4 class="metric-title">Process Efficiency</h4>
              <div class="metric-value">60%</div>
              <p class="metric-description">Reduction in administrative time</p>
            </div>

            <div class="metric-card">
              <div class="metric-icon satisfaction-icon">
                <font-awesome-icon :icon="['fas', 'smile']" />
              </div>
              <h4 class="metric-title">User Satisfaction</h4>
              <div class="metric-value">4.8/5</div>
              <p class="metric-description">Average user rating for platform experience</p>
            </div>

            <div class="metric-card">
              <div class="metric-icon completion-icon">
                <font-awesome-icon :icon="['fas', 'check-circle']" />
              </div>
              <h4 class="metric-title">Review Completion</h4>
              <div class="metric-value">98%</div>
              <p class="metric-description">On-time completion rate for performance reviews</p>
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
  name: 'GuidePerformanceTechnology',
})
</script>

<style lang="postcss" scoped>
.performance-technology-section {
  @apply bg-gray-50;
}

.badge {
  @apply font-medium;
}

.benefit-card {
  @apply bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300;
}

.benefit-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4;
}

.automation .benefit-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.analytics .benefit-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.accessibility .benefit-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.integration .benefit-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.real-time .benefit-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.scalability .benefit-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.benefit-title {
  @apply text-lg font-semibold text-gray-900 mb-3;
}

.benefit-description {
  @apply text-sm text-gray-600;
}

.radixhr-features {
  border: 1px solid rgba(139, 92, 246, 0.1);
}

.features-showcase {
  @apply grid grid-cols-1 md:grid-cols-2 gap-8;
}

.feature-category {
  @apply bg-white rounded-lg p-6 shadow-md;
}

.category-title {
  @apply text-lg font-semibold text-gray-900 mb-4 flex items-center;
  color: #8b5cf6;
}

.feature-list {
  @apply space-y-2;
}

.feature-list li {
  @apply text-sm text-gray-600 flex items-center;
}

.feature-list li::before {
  content: '✓';
  @apply text-purple-500 font-bold mr-2;
}

.strategy-timeline {
  @apply space-y-8;
}

.timeline-step {
  @apply flex items-start space-x-6;
}

.step-indicator {
  @apply flex flex-col items-center;
}

.step-number {
  @apply w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold flex items-center justify-center;
}

.step-line {
  @apply w-px h-16 bg-gradient-to-b from-purple-300 to-transparent mt-2;
}

.timeline-step:last-child .step-line {
  @apply hidden;
}

.step-content {
  @apply flex-1 bg-white rounded-lg p-6 shadow-md;
}

.step-title {
  @apply text-lg font-semibold text-gray-900 mb-2;
}

.step-description {
  @apply text-gray-600 mb-3;
}

.step-actions {
  @apply flex flex-wrap gap-2;
}

.step-actions li {
  @apply bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-medium;
}

.metrics-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6;
}

.metric-card {
  @apply bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-all duration-300;
}

.metric-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-lg mb-4 mx-auto;
}

.adoption-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.efficiency-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.satisfaction-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.completion-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.metric-title {
  @apply text-sm font-semibold text-gray-900 mb-2;
}

.metric-value {
  @apply text-2xl font-bold text-purple-600 mb-2;
}

.metric-description {
  @apply text-xs text-gray-600;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .timeline-step {
    @apply flex-col space-x-0 space-y-4;
  }
  
  .step-indicator {
    @apply flex-row items-center space-x-2;
  }
  
  .step-line {
    @apply w-16 h-px bg-gradient-to-r from-purple-300 to-transparent mt-0;
  }
  
  .timeline-step:last-child .step-line {
    @apply hidden;
  }
}
</style>