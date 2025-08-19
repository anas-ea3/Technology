<template>
  <section class="performance-development-section">
    <div class="container mx-auto px-4 xl:px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="badge bg-green-100 text-green-800 px-4 py-2 rounded-full inline-block mb-6"
          >
            <h5 class="text-sm font-semibold">Employee Development & Growth</h5>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Employee Development and Growth
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Creating comprehensive development strategies that enhance employee capabilities, 
            drive career progression, and align individual growth with organizational needs.
          </p>
        </div>

        <!-- Development Framework -->
        <div class="development-framework mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-12">
            Comprehensive Development Framework
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="framework-pillar">
              <div class="pillar-icon skills-icon">
                <font-awesome-icon :icon="['fas', 'shield']" />
              </div>
              <h4 class="text-xl font-semibold text-gray-900 mb-4">Skills Development</h4>
              <ul class="pillar-items">
                <li>Technical skills enhancement</li>
                <li>Professional certifications</li>
                <li>Industry-specific training</li>
                <li>Digital literacy programs</li>
                <li>Cross-functional skills</li>
              </ul>
            </div>

            <div class="framework-pillar">
              <div class="pillar-icon leadership-icon">
                <font-awesome-icon :icon="['fas', 'shield']" />
              </div>
              <h4 class="text-xl font-semibold text-gray-900 mb-4">Leadership Development</h4>
              <ul class="pillar-items">
                <li>Management training programs</li>
                <li>Executive coaching</li>
                <li>Leadership competencies</li>
                <li>Strategic thinking skills</li>
                <li>Change management</li>
              </ul>
            </div>

            <div class="framework-pillar">
              <div class="pillar-icon career-icon">
                <font-awesome-icon :icon="['fas', 'route']" />
              </div>
              <h4 class="text-xl font-semibold text-gray-900 mb-4">Career Progression</h4>
              <ul class="pillar-items">
                <li>Career path mapping</li>
                <li>Succession planning</li>
                <li>Internal mobility programs</li>
                <li>Mentoring relationships</li>
                <li>High-potential identification</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Development Methods -->
        <div class="development-methods bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-8 mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Development Methods and Approaches
          </h3>
          
          <div class="methods-grid">
            <div class="method-card formal">
              <h4 class="method-title">Formal Learning (20%)</h4>
              <div class="method-icon">
                <font-awesome-icon :icon="['fas', 'graduation-cap']" />
              </div>
              <ul class="method-list">
                <li>Classroom training</li>
                <li>Online courses</li>
                <li>Workshops and seminars</li>
                <li>Conference attendance</li>
                <li>Certification programs</li>
              </ul>
            </div>

            <div class="method-card social">
              <h4 class="method-title">Social Learning (70%)</h4>
              <div class="method-icon">
                <font-awesome-icon :icon="['fas', 'users']" />
              </div>
              <ul class="method-list">
                <li>Mentoring and coaching</li>
                <li>Peer learning groups</li>
                <li>Job shadowing</li>
                <li>Cross-departmental projects</li>
                <li>Communities of practice</li>
              </ul>
            </div>

            <div class="method-card experiential">
              <h4 class="method-title">Experiential Learning (10%)</h4>
              <div class="method-icon">
                <font-awesome-icon :icon="['fas', 'hands-helping']" />
              </div>
              <ul class="method-list">
                <li>Stretch assignments</li>
                <li>Project leadership</li>
                <li>Rotation programs</li>
                <li>Special initiatives</li>
                <li>Problem-solving challenges</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Career Development Process -->
        <div class="career-process mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-12">
            Career Development Process
          </h3>
          
          <div class="process-flow">
            <div class="process-step">
              <div class="step-icon assess-icon">
                <font-awesome-icon :icon="['fas', 'searchengin']" />
              </div>
              <h4 class="step-title">Assess</h4>
              <p class="step-description">Current skills, interests, and career aspirations</p>
            </div>

            <div class="process-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-right']" />
            </div>

            <div class="process-step">
              <div class="step-icon plan-icon">
                <font-awesome-icon :icon="['fas', 'map']" />
              </div>
              <h4 class="step-title">Plan</h4>
              <p class="step-description">Development goals and career pathway</p>
            </div>

            <div class="process-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-right']" />
            </div>

            <div class="process-step">
              <div class="step-icon develop-icon">
                <font-awesome-icon :icon="['fas', 'seedling']" />
              </div>
              <h4 class="step-title">Develop</h4>
              <p class="step-description">Execute learning and growth activities</p>
            </div>

            <div class="process-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-right']" />
            </div>

            <div class="process-step">
              <div class="step-icon apply-icon">
                <font-awesome-icon :icon="['fas', 'rocket']" />
              </div>
              <h4 class="step-title">Apply</h4>
              <p class="step-description">Practice new skills in real situations</p>
            </div>
          </div>
        </div>

        <!-- Development Tools -->
        <div class="development-tools">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Development Tools and Resources
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="tool-card">
              <div class="tool-icon idp-icon">
                <font-awesome-icon :icon="['fas', 'clipboard-list']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Individual Development Plans</h4>
              <p class="text-sm text-gray-600">Personalized roadmaps for skill and career development</p>
            </div>

            <div class="tool-card">
              <div class="tool-icon skills-matrix-icon">
                <font-awesome-icon :icon="['fas', 'table']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Skills Matrix</h4>
              <p class="text-sm text-gray-600">Visual representation of current and target competencies</p>
            </div>

            <div class="tool-card">
              <div class="tool-icon learning-platforms-icon">
                <font-awesome-icon :icon="['fas', 'laptop']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Learning Platforms</h4>
              <p class="text-sm text-gray-600">Digital learning management systems and course libraries</p>
            </div>

            <div class="tool-card">
              <div class="tool-icon mentoring-icon">
                <font-awesome-icon :icon="['fas', 'handshake']" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-2">Mentoring Programs</h4>
              <p class="text-sm text-gray-600">Structured guidance from experienced professionals</p>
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
  name: 'GuidePerformanceDevelopment',
})
</script>

<style lang="postcss" scoped>
.performance-development-section {
  @apply bg-gray-50;
}

.badge {
  @apply font-medium;
}

.framework-pillar {
  @apply bg-white rounded-xl p-8 shadow-lg text-center;
}

.pillar-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto;
}

.skills-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.leadership-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.career-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.pillar-items {
  @apply space-y-2 text-left;
}

.pillar-items li {
  @apply text-sm text-gray-600 flex items-center;
}

.pillar-items li::before {
  content: '•';
  @apply text-green-500 font-bold mr-2;
}

.development-methods {
  border: 1px solid rgba(16, 185, 129, 0.1);
}

.methods-grid {
  @apply grid grid-cols-1 md:grid-cols-3 gap-8;
}

.method-card {
  @apply bg-white rounded-xl p-6 text-center shadow-lg;
}

.method-title {
  @apply text-lg font-semibold text-gray-900 mb-4;
}

.formal .method-title {
  @apply text-blue-700;
}

.social .method-title {
  @apply text-green-700;
}

.experiential .method-title {
  @apply text-purple-700;
}

.method-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto;
}

.formal .method-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.social .method-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.experiential .method-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.method-list {
  @apply space-y-2 text-left;
}

.method-list li {
  @apply text-sm text-gray-600 flex items-center;
}

.method-list li::before {
  content: '→';
  @apply text-gray-400 font-bold mr-2;
}

.process-flow {
  @apply flex items-center justify-center space-x-8;
}

.process-step {
  @apply text-center;
}

.step-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-xl mb-3 mx-auto;
}

.assess-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.plan-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.develop-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.apply-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.step-title {
  @apply font-semibold text-gray-900 mb-1;
}

.step-description {
  @apply text-sm text-gray-600;
  max-width: 6rem;
}

.process-arrow {
  @apply text-gray-400 text-xl;
}

.tool-card {
  @apply bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-all duration-300;
}

.tool-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-lg mb-4 mx-auto;
}

.idp-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.skills-matrix-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.learning-platforms-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.mentoring-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .process-flow {
    @apply flex-col space-x-0 space-y-6;
  }
  
  .process-arrow {
    @apply transform rotate-90;
  }
  
  .step-description {
    @apply max-w-none;
  }
}
</style>