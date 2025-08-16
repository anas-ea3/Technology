<template>
  <section class="performance-improvement-section">
    <div class="container mx-auto px-4 xl:px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="badge bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full inline-block mb-6"
          >
            <h5 class="text-sm font-semibold">Performance Improvement Plans</h5>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Performance Improvement Plans
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Structured approaches to address performance gaps and support employees 
            in achieving their full potential through targeted improvement strategies.
          </p>
        </div>

        <!-- PIP Process -->
        <div class="pip-process mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-12">
            Performance Improvement Process
          </h3>
          
          <div class="process-steps">
            <div class="step-card">
              <div class="step-number" style="background: linear-gradient(90deg, #eab308 0%, #f97316 100%) !important;">1</div>
              <h4 class="step-title">Identify Issues</h4>
              <p class="step-description">Document specific performance gaps and behavioral concerns</p>
              <ul class="step-details">
                <li>Performance data analysis</li>
                <li>Feedback collection</li>
                <li>Pattern identification</li>
              </ul>
            </div>

            <div class="step-card">
              <div class="step-number" style="background: linear-gradient(90deg, #eab308 0%, #f97316 100%) !important;">2</div>
              <h4 class="step-title">Create Action Plan</h4>
              <p class="step-description">Develop specific, measurable improvement objectives</p>
              <ul class="step-details">
                <li>SMART goal setting</li>
                <li>Resource allocation</li>
                <li>Timeline establishment</li>
              </ul>
            </div>

            <div class="step-card">
              <div class="step-number" style="background: linear-gradient(90deg, #eab308 0%, #f97316 100%) !important;">3</div>
              <h4 class="step-title">Provide Support</h4>
              <p class="step-description">Offer necessary resources and guidance for improvement</p>
              <ul class="step-details">
                <li>Training programs</li>
                <li>Coaching sessions</li>
                <li>Mentoring support</li>
              </ul>
            </div>

            <div class="step-card">
              <div class="step-number" style="background: linear-gradient(90deg, #eab308 0%, #f97316 100%) !important;">4</div>
              <h4 class="step-title">Monitor Progress</h4>
              <p class="step-description">Regular check-ins and progress assessment</p>
              <ul class="step-details">
                <li>Weekly meetings</li>
                <li>Milestone reviews</li>
                <li>Feedback sessions</li>
              </ul>
            </div>

            <div class="step-card">
              <div class="step-number" style="background: linear-gradient(90deg, #eab308 0%, #f97316 100%) !important;">5</div>
              <h4 class="step-title">Evaluate Outcomes</h4>
              <p class="step-description">Assess improvement and determine next steps</p>
              <ul class="step-details">
                <li>Performance evaluation</li>
                <li>Goal achievement review</li>
                <li>Future planning</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Common Performance Issues -->
        <div class="common-issues rounded-2xl p-8 mb-16" style="background: linear-gradient(90deg, #fffbeb 0%, #fff7ed 100%) !important;">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Common Performance Issues and Solutions
          </h3>
          
          <div class="issues-grid">
            <div class="issue-card">
              <div class="issue-icon" style="background: linear-gradient(135deg, #ef4444, #dc2626) !important;">
                <font-awesome-icon :icon="['fas', 'clock']" />
              </div>
              <h4 class="issue-title">Low Productivity</h4>
              <div class="issue-solutions">
                <h5 class="solutions-title">Solutions:</h5>
                <ul>
                  <li>Time management training</li>
                  <li>Workflow optimization</li>
                  <li>Technology tools</li>
                  <li>Distraction elimination</li>
                </ul>
              </div>
            </div>

            <div class="issue-card">
              <div class="issue-icon" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
                <font-awesome-icon :icon="['fas', 'exclamation-triangle']" />
              </div>
              <h4 class="issue-title">Quality Problems</h4>
              <div class="issue-solutions">
                <h5 class="solutions-title">Solutions:</h5>
                <ul>
                  <li>Skills training programs</li>
                  <li>Quality checklists</li>
                  <li>Peer review processes</li>
                  <li>Additional supervision</li>
                </ul>
              </div>
            </div>

            <div class="issue-card">
              <div class="issue-icon" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
                <font-awesome-icon :icon="['fas', 'comments-slash']" />
              </div>
              <h4 class="issue-title">Communication Issues</h4>
              <div class="issue-solutions">
                <h5 class="solutions-title">Solutions:</h5>
                <ul>
                  <li>Communication workshops</li>
                  <li>Regular feedback sessions</li>
                  <li>Clear documentation</li>
                  <li>Team collaboration tools</li>
                </ul>
              </div>
            </div>

            <div class="issue-card">
              <div class="issue-icon" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;">
                <font-awesome-icon :icon="['fas', 'calendar-times']" />
              </div>
              <h4 class="issue-title">Attendance Problems</h4>
              <div class="issue-solutions">
                <h5 class="solutions-title">Solutions:</h5>
                <ul>
                  <li>Flexible work arrangements</li>
                  <li>Wellness programs</li>
                  <li>Clear attendance policies</li>
                  <li>Personal support resources</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Legal Considerations -->
        <div class="legal-considerations mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Legal and Compliance Considerations
          </h3>
          
          <div class="legal-grid">
            <div class="legal-card">
              <div class="legal-icon" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
                <font-awesome-icon :icon="['fas', 'file-contract']" />
              </div>
              <h4 class="legal-title">Documentation Requirements</h4>
              <ul class="legal-list">
                <li>Detailed performance records</li>
                <li>Improvement plan documents</li>
                <li>Meeting notes and feedback</li>
                <li>Training completion records</li>
                <li>Progress tracking reports</li>
              </ul>
            </div>

            <div class="legal-card">
              <div class="legal-icon" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
                <font-awesome-icon :icon="['fas', 'balance-scale']" />
              </div>
              <h4 class="legal-title">Fair Treatment</h4>
              <ul class="legal-list">
                <li>Consistent application of policies</li>
                <li>Non-discriminatory practices</li>
                <li>Equal opportunity for improvement</li>
                <li>Reasonable accommodation</li>
                <li>Unbiased evaluation criteria</li>
              </ul>
            </div>

            <div class="legal-card">
              <div class="legal-icon" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;">
                <font-awesome-icon :icon="['fas', 'hourglass-half']" />
              </div>
              <h4 class="legal-title">Timeline Compliance</h4>
              <ul class="legal-list">
                <li>UAE labor law requirements</li>
                <li>Company policy adherence</li>
                <li>Reasonable improvement periods</li>
                <li>Notice requirements</li>
                <li>Due process procedures</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Success Factors -->
        <div class="success-factors">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Keys to Successful Performance Improvement
          </h3>
          
          <div class="factors-grid">
            <div class="factor-item">
              <div class="factor-icon" style="background: linear-gradient(90deg, #eab308 0%, #f97316 100%) !important;">
                <font-awesome-icon :icon="['fas', 'handshake']" />
              </div>
              <h4 class="factor-title">Collaboration</h4>
              <p class="factor-description">Work together to identify solutions and create buy-in</p>
            </div>

            <div class="factor-item">
              <div class="factor-icon" style="background: linear-gradient(90deg, #eab308 0%, #f97316 100%) !important;">
                <font-awesome-icon :icon="['fas', 'eye']" />
              </div>
              <h4 class="factor-title">Clear Expectations</h4>
              <p class="factor-description">Define specific, measurable performance standards</p>
            </div>

            <div class="factor-item">
              <div class="factor-icon" style="background: linear-gradient(90deg, #eab308 0%, #f97316 100%) !important;">
                <font-awesome-icon :icon="['fas', 'heart']" />
              </div>
              <h4 class="factor-title">Support & Resources</h4>
              <p class="factor-description">Provide necessary tools and assistance for success</p>
            </div>

            <div class="factor-item">
              <div class="factor-icon" style="background: linear-gradient(90deg, #eab308 0%, #f97316 100%) !important;">
                <font-awesome-icon :icon="['fas', 'chart-line']" />
              </div>
              <h4 class="factor-title">Regular Monitoring</h4>
              <p class="factor-description">Continuous feedback and progress tracking</p>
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
  name: 'GuidePerformanceImprovement',
})
</script>

<style lang="postcss" scoped>
.performance-improvement-section {
  @apply bg-white;
}

.badge {
  @apply font-medium;
}

.process-steps {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6;
}

.step-card {
  @apply bg-white rounded-xl p-6 shadow-lg text-center;
  border-top: 4px solid #f59e0b;
}

.step-number {
  @apply w-12 h-12 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold flex items-center justify-center text-lg mx-auto mb-4;
}

.step-title {
  @apply text-lg font-semibold text-gray-900 mb-2;
}

.step-description {
  @apply text-sm text-gray-600 mb-4;
}

.step-details {
  @apply space-y-1 text-left;
}

.step-details li {
  @apply text-xs text-gray-500 flex items-center;
}

.step-details li::before {
  content: '•';
  @apply text-yellow-500 font-bold mr-2;
}

.common-issues {
  border: 1px solid rgba(245, 158, 11, 0.1);
}

.issues-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-6;
}

.issue-card {
  @apply bg-white rounded-lg p-6 shadow-md;
}

.issue-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-lg mb-4;
}

.productivity-issue {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.quality-issue {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.communication-issue {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.attendance-issue {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.issue-title {
  @apply text-lg font-semibold text-gray-900 mb-3;
}

.solutions-title {
  @apply font-semibold text-gray-700 mb-2 text-sm;
}

.issue-solutions ul {
  @apply space-y-1;
}

.issue-solutions li {
  @apply text-xs text-gray-600 flex items-center;
}

.issue-solutions li::before {
  content: '→';
  @apply text-gray-400 font-bold mr-2;
}

.legal-grid {
  @apply grid grid-cols-1 md:grid-cols-3 gap-8;
}

.legal-card {
  @apply bg-white rounded-xl p-6 shadow-lg;
}

.legal-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4;
}

.documentation-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.fairness-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.timeline-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.legal-title {
  @apply text-xl font-semibold text-gray-900 mb-4;
}

.legal-list {
  @apply space-y-2;
}

.legal-list li {
  @apply text-sm text-gray-600 flex items-center;
}

.legal-list li::before {
  content: '✓';
  @apply text-green-500 font-bold mr-2;
}

.factors-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6;
}

.factor-item {
  @apply bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-all duration-300;
}

.factor-icon {
  @apply w-12 h-12 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white flex items-center justify-center text-lg mb-4 mx-auto;
}

.factor-title {
  @apply text-lg font-semibold text-gray-900 mb-2;
}

.factor-description {
  @apply text-sm text-gray-600;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .process-steps {
    @apply grid-cols-1;
  }
  
  .issues-grid {
    @apply grid-cols-1;
  }
  
  .legal-grid {
    @apply grid-cols-1;
  }
}
</style>