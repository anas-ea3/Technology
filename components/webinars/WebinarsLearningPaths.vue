<template>
  <div class="learning-paths-section py-20" style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-white/80 backdrop-blur-sm text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'route']"
              class="mr-2 text-purple-600"
            />
            <span class="font-semibold">Structured Learning</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Follow Your
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Learning Journey
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Structured learning paths that combine multiple webinars to help you master specific HR competencies and advance your career.
        </p>
      </div>

      <!-- Learning Paths Grid -->
      <div class="learning-paths-grid">
        <div
          class="path-card"
          v-for="path in learningPaths"
          :key="path.id"
          @click="startLearningPath(path)"
        >
          <div class="path-card-header">
            <div class="path-icon" :class="path.iconClass">
              <font-awesome-icon :icon="path.icon" />
            </div>
            <div class="path-difficulty" :class="path.difficultyClass">
              {{ path.level }}
            </div>
          </div>

          <div class="path-card-content">
            <h4 class="path-card-title">{{ path.title }}</h4>
            <p class="path-card-description">{{ path.description }}</p>
            
            <div class="path-meta">
              <div class="path-stats">
                <div class="stat-item">
                  <font-awesome-icon :icon="['fas', 'video']" />
                  <span>{{ path.webinarCount }} Sessions</span>
                </div>
                <div class="stat-item">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                  <span>{{ path.duration }}</span>
                </div>
                <div class="stat-item">
                  <font-awesome-icon :icon="['fas', 'users']" />
                  <span>{{ path.enrolledCount }} enrolled</span>
                </div>
              </div>
            </div>

            <div class="path-curriculum">
              <h5>What You'll Learn</h5>
              <div class="curriculum-list">
                <div
                  class="curriculum-item"
                  v-for="item in path.curriculum"
                  :key="item"
                >
                  <font-awesome-icon :icon="['fas', 'check-circle']" class="curriculum-check" />
                  <span>{{ item }}</span>
                </div>
              </div>
            </div>

            <div class="path-progress" v-if="path.isEnrolled">
              <div class="progress-header">
                <span class="progress-label">Progress</span>
                <span class="progress-percentage">{{ path.progressPercentage }}%</span>
              </div>
              <div class="progress-bar">
                <div 
                  class="progress-fill" 
                  :style="{ width: path.progressPercentage + '%' }"
                ></div>
              </div>
            </div>

            <div class="path-features">
              <div class="feature-tag" v-for="feature in path.features" :key="feature">
                {{ feature }}
              </div>
            </div>
          </div>

          <div class="path-card-actions">
            <button class="path-btn preview-btn" @click.stop="previewPath(path)">
              <font-awesome-icon :icon="['fas', 'eye']" />
              Preview
            </button>
            <button 
              class="path-btn start-btn" 
              @click.stop="startLearningPath(path)"
              :disabled="path.isEnrolled"
            >
              <font-awesome-icon :icon="path.isEnrolled ? ['fas', 'play'] : ['fas', 'rocket']" />
              {{ path.isEnrolled ? 'Continue' : 'Start Path' }}
            </button>
          </div>

          <div class="path-card-overlay">
            <div class="overlay-content">
              <button class="overlay-btn" @click.stop="startLearningPath(path)">
                <font-awesome-icon :icon="['fas', 'rocket']" />
                {{ path.isEnrolled ? 'Continue Learning' : 'Start Journey' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Path Comparison -->
      <div class="path-comparison mt-16">
        <h3 class="comparison-title">Compare Learning Paths</h3>
        <div class="comparison-table">
          <div class="comparison-header">
            <div class="comparison-cell"></div>
            <div class="comparison-cell" v-for="path in learningPaths.slice(0, 3)" :key="path.id">
              {{ path.title }}
            </div>
          </div>
          
          <div class="comparison-row">
            <div class="comparison-cell feature-label">Duration</div>
            <div class="comparison-cell" v-for="path in learningPaths.slice(0, 3)" :key="`duration-${path.id}`">
              {{ path.duration }}
            </div>
          </div>
          
          <div class="comparison-row">
            <div class="comparison-cell feature-label">Sessions</div>
            <div class="comparison-cell" v-for="path in learningPaths.slice(0, 3)" :key="`sessions-${path.id}`">
              {{ path.webinarCount }}
            </div>
          </div>
          
          <div class="comparison-row">
            <div class="comparison-cell feature-label">Level</div>
            <div class="comparison-cell" v-for="path in learningPaths.slice(0, 3)" :key="`level-${path.id}`">
              {{ path.level }}
            </div>
          </div>
          
          <div class="comparison-row">
            <div class="comparison-cell feature-label">Certificate</div>
            <div class="comparison-cell" v-for="path in learningPaths.slice(0, 3)" :key="`cert-${path.id}`">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface LearningPath {
  id: number
  title: string
  description: string
  webinarCount: number
  duration: string
  level: string
  enrolledCount: number
  curriculum: string[]
  features: string[]
  icon: string[]
  iconClass: string
  difficultyClass: string
  isEnrolled: boolean
  progressPercentage: number
}

export default Vue.extend({
  name: 'WebinarsLearningPaths',
  data() {
    return {
      learningPaths: [
        {
          id: 1,
          title: 'New HR Professional Journey',
          description: 'Complete foundation course for HR professionals entering the field. Master essential skills and best practices.',
          webinarCount: 8,
          duration: '6 weeks',
          level: 'Beginner',
          enrolledCount: 156,
          curriculum: [
            'HR Fundamentals & Core Principles',
            'Recruitment & Selection Process',
            'Employee Onboarding Excellence',
            'Performance Management Basics',
            'HR Policies & Procedures'
          ],
          features: ['Certificate of Completion', 'Practical Exercises', 'Expert Mentorship'],
          icon: ['fas', 'graduation-cap'],
          iconClass: 'beginner-path',
          difficultyClass: 'beginner-badge',
          isEnrolled: false,
          progressPercentage: 0
        },
        {
          id: 2,
          title: 'Compliance Mastery Track',
          description: 'Comprehensive compliance training covering UAE labor laws, regulations, and risk management strategies.',
          webinarCount: 6,
          duration: '4 weeks',
          level: 'Intermediate',
          enrolledCount: 98,
          curriculum: [
            'UAE Employment Law Deep Dive',
            'Workplace Safety & Regulations',
            'Data Protection & Privacy Laws',
            'Compliance Risk Assessment',
            'Legal Documentation & Contracts'
          ],
          features: ['Legal Updates', 'Case Studies', 'Compliance Toolkit'],
          icon: ['fas', 'shield-alt'],
          iconClass: 'compliance-path',
          difficultyClass: 'intermediate-badge',
          isEnrolled: true,
          progressPercentage: 65
        },
        {
          id: 3,
          title: 'Leadership Excellence Program',
          description: 'Advanced leadership development for HR managers and executives. Build strategic thinking and team leadership skills.',
          webinarCount: 10,
          duration: '8 weeks',
          level: 'Advanced',
          enrolledCount: 67,
          curriculum: [
            'Strategic HR Leadership',
            'Change Management Excellence',
            'Building High-Performance Teams',
            'Executive Communication Skills',
            'Conflict Resolution & Negotiation'
          ],
          features: ['1-on-1 Coaching', 'Leadership Assessment', 'Action Planning'],
          icon: ['fas', 'crown'],
          iconClass: 'leadership-path',
          difficultyClass: 'advanced-badge',
          isEnrolled: false,
          progressPercentage: 0
        },
        {
          id: 4,
          title: 'Digital HR Transformation',
          description: 'Learn to leverage technology for HR excellence. Master digital tools, analytics, and automation strategies.',
          webinarCount: 7,
          duration: '5 weeks',
          level: 'Intermediate',
          enrolledCount: 89,
          curriculum: [
            'HR Technology Landscape',
            'Data Analytics for HR Decisions',
            'Automation & AI Applications',
            'Digital Employee Experience',
            'Technology Implementation Strategy'
          ],
          features: ['Tech Demos', 'Tool Comparisons', 'Implementation Guide'],
          icon: ['fas', 'laptop-code'],
          iconClass: 'technology-path',
          difficultyClass: 'intermediate-badge',
          isEnrolled: false,
          progressPercentage: 0
        }
      ] as LearningPath[]
    }
  },
  methods: {
    startLearningPath(path: LearningPath) {
      this.$emit('start-path', path)
    },
    
    previewPath(path: LearningPath) {
      console.log('Previewing path:', path.title)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Text Gradient */
.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #9333ea;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #9333ea !important;
    background: none !important;
  }
}

/* Badge */
.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
}

/* Learning Paths Section */
.learning-paths-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-8;
}

.path-card {
  @apply bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden;
  @apply transition-all duration-300 cursor-pointer relative flex flex-col;
}

.path-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.path-card-header {
  @apply p-6 pb-0 flex items-center justify-between;
}

.path-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.beginner-path {
  background: linear-gradient(135deg, #10b981, #059669);
}

.compliance-path {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.leadership-path {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.technology-path {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.path-difficulty {
  @apply px-3 py-1 rounded-full text-xs font-semibold;
}

.beginner-badge {
  @apply bg-green-100 text-green-700;
}

.intermediate-badge {
  @apply bg-yellow-100 text-yellow-700;
}

.advanced-badge {
  @apply bg-red-100 text-red-700;
}

.path-card-content {
  @apply p-6;
}

.path-card-title {
  @apply text-xl font-bold text-gray-800 mb-3;
}

.path-card-description {
  @apply text-gray-600 leading-relaxed mb-4;
}

.path-meta {
  @apply mb-4;
}

.path-stats {
  @apply flex flex-wrap gap-4 text-sm text-gray-600;
}

.stat-item {
  @apply flex items-center space-x-1;
}

.path-curriculum h5 {
  @apply text-sm font-semibold text-gray-800 mb-2;
}

.curriculum-list {
  @apply space-y-2 mb-4;
}

.curriculum-item {
  @apply flex items-start space-x-2 text-sm text-gray-700;
}

.curriculum-check {
  @apply text-green-500 mt-0.5;
}

.path-progress {
  @apply mb-4;
}

.progress-header {
  @apply flex justify-between items-center mb-2;
}

.progress-label {
  @apply text-sm font-medium text-gray-700;
}

.progress-percentage {
  @apply text-sm font-bold text-purple-600;
}

.progress-bar {
  @apply w-full bg-gray-200 rounded-full h-2;
}

.progress-fill {
  @apply bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-300;
}

.path-features {
  @apply flex flex-wrap gap-2;
}

.feature-tag {
  @apply px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700;
}

.path-card-actions {
  @apply flex space-x-3 p-6 pt-0 mt-auto;
}

.path-btn {
  @apply flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-300;
  @apply flex items-center justify-center space-x-2;
}

.preview-btn {
  @apply bg-gray-100 text-gray-700 hover:bg-gray-200;
}

.start-btn {
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
  color: white !important;
  transform: scale(1);
  transition: all 0.3s ease;
}

.start-btn:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
  transform: scale(1.05);
}

.start-btn:disabled {
  @apply opacity-75 cursor-not-allowed;
}

.path-card-overlay {
  @apply absolute inset-0 bg-black/80 opacity-0 transition-opacity duration-300;
  @apply flex items-center justify-center;
}

.path-card:hover .path-card-overlay {
  opacity: 1;
}

.overlay-content {
  @apply text-center;
}

.overlay-btn {
  @apply px-6 py-3 bg-white text-gray-800 rounded-lg font-semibold;
  @apply flex items-center space-x-2 transition-transform hover:scale-105;
}

/* Path Comparison */
.path-comparison {
  @apply bg-white rounded-2xl shadow-lg border border-gray-200 p-8;
}

.comparison-title {
  @apply text-2xl font-bold text-gray-800 mb-6 text-center;
}

.comparison-table {
  @apply overflow-x-auto;
}

.comparison-header,
.comparison-row {
  @apply grid grid-cols-4 gap-4 border-b border-gray-200;
}

.comparison-header {
  @apply font-semibold bg-gray-50;
}

.comparison-cell {
  @apply p-4 text-center;
}

.feature-label {
  @apply font-medium text-gray-700 text-left;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .learning-paths-grid {
    @apply grid-cols-1;
  }
  
  .path-card-content {
    @apply p-4;
  }
  
  .path-card-actions {
    @apply p-4 pt-0;
  }
  
  .path-stats {
    @apply flex-col space-y-2;
  }
  
  .comparison-table {
    @apply text-sm;
  }
  
  .comparison-header,
  .comparison-row {
    @apply grid-cols-2;
  }
}

@media screen and (max-width: 480px) {
  .path-card-header {
    @apply flex-col space-y-4;
  }
  
  .path-icon {
    @apply w-12 h-12;
  }
  
  .comparison-cell {
    @apply p-2;
  }
}
</style>