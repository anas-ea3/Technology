<template>
  <section class="self-service-features py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge badge-gradient-features text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'th-large']"
              class="mr-2 text-purple-500"
            />
            <span class="font-medium">Core Features</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6">
          Complete Self-Service
          <span
            class="text-gradient-features"
          >
            HR Portal
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Empower your employees with comprehensive self-service capabilities.
          Access everything they need, anytime, anywhere.
        </p>
      </div>

      <!-- Features Grid -->
      <div
        class="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <!-- Feature 1: Personal Information Management -->
        <div
          class="feature-card group"
          :class="{ 'animate-in': isVisible }"
          :style="{ '--delay': '0.1s' }"
        >
          <div class="feature-visual">
            <div class="feature-icon personal-icon">
              <font-awesome-icon :icon="['fas', 'info']" />
            </div>
            <div class="feature-animation">
              <div class="info-cards">
                <div
                  class="info-card card-1"
                  :class="{ active: activeAnimation === 'personal' }"
                >
                  <div class="card-line line-1"></div>
                  <div class="card-line line-2"></div>
                </div>
                <div
                  class="info-card card-2"
                  :class="{ active: activeAnimation === 'personal' }"
                >
                  <div class="card-line line-3"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="feature-content">
            <h3 class="feature-title">Personal Information Management</h3>
            <p class="feature-description">
              Enable employees to update their personal details, contact
              information, emergency contacts, and banking details instantly.
            </p>

            <div class="feature-points">
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Real-time updates</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Document uploads</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Approval workflows</span>
              </div>
            </div>

            <div class="feature-cta">
              <button class="cta-button">
                <span>Learn More</span>
                <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </button>
            </div>
          </div>
        </div>

        <!-- Feature 2: Payroll & Compensation -->
        <div
          class="feature-card group"
          :class="{ 'animate-in': isVisible }"
          :style="{ '--delay': '0.2s' }"
        >
          <div class="feature-visual">
            <div class="feature-icon payroll-icon">
              <font-awesome-icon :icon="['fas', 'money-check']" />
            </div>
            <div class="feature-animation">
              <div class="payroll-chart">
                <div class="chart-bars">
                  <div
                    class="chart-bar bar-1"
                    :class="{ animate: activeAnimation === 'payroll' }"
                  ></div>
                  <div
                    class="chart-bar bar-2"
                    :class="{ animate: activeAnimation === 'payroll' }"
                  ></div>
                  <div
                    class="chart-bar bar-3"
                    :class="{ animate: activeAnimation === 'payroll' }"
                  ></div>
                  <div
                    class="chart-bar bar-4"
                    :class="{ animate: activeAnimation === 'payroll' }"
                  ></div>
                </div>
                <div
                  class="chart-trend"
                  :class="{ animate: activeAnimation === 'payroll' }"
                >
                  <font-awesome-icon :icon="['fas', 'arrow-up']" />
                </div>
              </div>
            </div>
          </div>

          <div class="feature-content">
            <h3 class="feature-title">Payroll & Compensation</h3>
            <p class="feature-description">
              Access payslips, salary history, tax documents, and compensation
              details with complete transparency and security.
            </p>

            <div class="feature-points">
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Digital payslips</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Tax documents</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Salary analytics</span>
              </div>
            </div>

            <div class="feature-cta">
              <button class="cta-button">
                <span>Learn More</span>
                <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </button>
            </div>
          </div>
        </div>

        <!-- Feature 3: Leave Management -->
        <div
          class="feature-card group"
          :class="{ 'animate-in': isVisible }"
          :style="{ '--delay': '0.3s' }"
        >
          <div class="feature-visual">
            <div class="feature-icon leave-icon">
              <font-awesome-icon :icon="['fas', 'calendar-days']" />
            </div>
            <div class="feature-animation">
              <div class="calendar-view">
                <div class="calendar-grid">
                  <div
                    class="calendar-cell"
                    :class="{ highlight: activeAnimation === 'leave' }"
                  ></div>
                  <div class="calendar-cell"></div>
                  <div
                    class="calendar-cell"
                    :class="{ highlight: activeAnimation === 'leave' }"
                  ></div>
                  <div class="calendar-cell"></div>
                  <div
                    class="calendar-cell"
                    :class="{ highlight: activeAnimation === 'leave' }"
                  ></div>
                  <div class="calendar-cell"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="feature-content">
            <h3 class="feature-title">Leave Management</h3>
            <p class="feature-description">
              Request leaves, check balances, view leave calendar, and track
              approval status with automated workflow management.
            </p>

            <div class="feature-points">
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Leave requests</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Balance tracking</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Team calendar</span>
              </div>
            </div>

            <div class="feature-cta">
              <button class="cta-button">
                <span>Learn More</span>
                <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </button>
            </div>
          </div>
        </div>

        <!-- Feature 4: Time & Attendance -->
        <div
          class="feature-card group"
          :class="{ 'animate-in': isVisible }"
          :style="{ '--delay': '0.4s' }"
        >
          <div class="feature-visual">
            <div class="feature-icon attendance-icon">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
            <div class="feature-animation">
              <div class="timesheet-view">
                <div class="time-entries">
                  <div
                    class="time-entry entry-1"
                    :class="{ active: activeAnimation === 'attendance' }"
                  >
                    <div class="entry-dot"></div>
                    <div class="entry-line"></div>
                  </div>
                  <div
                    class="time-entry entry-2"
                    :class="{ active: activeAnimation === 'attendance' }"
                  >
                    <div class="entry-dot"></div>
                    <div class="entry-line"></div>
                  </div>
                  <div
                    class="time-entry entry-3"
                    :class="{ active: activeAnimation === 'attendance' }"
                  >
                    <div class="entry-dot"></div>
                    <div class="entry-line"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="feature-content">
            <h3 class="feature-title">Time & Attendance</h3>
            <p class="feature-description">
              Track working hours, view timesheets, manage overtime, and monitor
              attendance patterns with detailed reporting.
            </p>

            <div class="feature-points">
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Digital timesheets</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Overtime tracking</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Mobile check-in</span>
              </div>
            </div>

            <div class="feature-cta">
              <button class="cta-button">
                <span>Learn More</span>
                <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </button>
            </div>
          </div>
        </div>

        <!-- Feature 5: Performance & Goals -->
        <div
          class="feature-card group"
          :class="{ 'animate-in': isVisible }"
          :style="{ '--delay': '0.5s' }"
        >
          <div class="feature-visual">
            <div class="feature-icon performance-icon">
              <font-awesome-icon :icon="['fas', 'chart-simple']" />
            </div>
            <div class="feature-animation">
              <div class="progress-rings">
                <div
                  class="progress-ring ring-1"
                  :class="{ animate: activeAnimation === 'performance' }"
                >
                  <div class="ring-progress"></div>
                </div>
                <div
                  class="progress-ring ring-2"
                  :class="{ animate: activeAnimation === 'performance' }"
                >
                  <div class="ring-progress"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="feature-content">
            <h3 class="feature-title">Performance & Goals</h3>
            <p class="feature-description">
              Set goals, track progress, receive feedback, and participate in
              performance reviews with comprehensive development tools.
            </p>

            <div class="feature-points">
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Goal tracking</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>360° feedback</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Development plans</span>
              </div>
            </div>

            <div class="feature-cta">
              <button class="cta-button">
                <span>Learn More</span>
                <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </button>
            </div>
          </div>
        </div>

        <!-- Feature 6: Documents & Reports -->
        <div
          class="feature-card group"
          :class="{ 'animate-in': isVisible }"
          :style="{ '--delay': '0.6s' }"
        >
          <div class="feature-visual">
            <div class="feature-icon documents-icon">
              <font-awesome-icon :icon="['fas', 'file-excel']" />
            </div>
            <div class="feature-animation">
              <div class="document-stack">
                <div
                  class="document doc-1"
                  :class="{ active: activeAnimation === 'documents' }"
                >
                  <div class="doc-lines">
                    <div class="doc-line line-1"></div>
                    <div class="doc-line line-2"></div>
                    <div class="doc-line line-3"></div>
                  </div>
                </div>
                <div
                  class="document doc-2"
                  :class="{ active: activeAnimation === 'documents' }"
                >
                  <div class="doc-lines">
                    <div class="doc-line line-1"></div>
                    <div class="doc-line line-2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="feature-content">
            <h3 class="feature-title">Documents & Reports</h3>
            <p class="feature-description">
              Access employment letters, certificates, policies, and generate
              personal reports with secure document management.
            </p>

            <div class="feature-points">
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Digital documents</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Custom reports</span>
              </div>
              <div class="point">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Secure storage</span>
              </div>
            </div>

            <div class="feature-cta">
              <button class="cta-button">
                <span>Learn More</span>
                <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </button>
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
  name: 'SelfServiceFeatures',
  data() {
    return {
      isVisible: false,
      activeAnimation: 'personal',
      animationInterval: null as NodeJS.Timeout | null,
    }
  },
  mounted() {
    this.observeVisibility()
    this.startAnimationCycle()
  },
  beforeDestroy() {
    this.stopAnimationCycle()
  },
  methods: {
    observeVisibility() {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.isVisible = true
            }
          })
        },
        { threshold: 0.2 }
      )

      observer.observe(this.$el)
    },
    startAnimationCycle() {
      const animations = [
        'personal',
        'payroll',
        'leave',
        'attendance',
        'performance',
        'documents',
      ]
      let currentIndex = 0

      this.animationInterval = setInterval(() => {
        this.activeAnimation = animations[currentIndex]
        currentIndex = (currentIndex + 1) % animations.length
      }, 2000)
    },
    stopAnimationCycle() {
      if (this.animationInterval) {
        clearInterval(this.animationInterval)
        this.animationInterval = null
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Features Grid */
.features-grid {
  max-width: 1200px;
  margin: 0 auto;
}

.feature-card {
  @apply p-6 lg:p-8 rounded-3xl border border-gray-200 transition-all duration-700;
  background: linear-gradient(135deg, #f9fafb, #ffffff);
  background: -webkit-linear-gradient(135deg, #f9fafb, #ffffff);
  background: -moz-linear-gradient(135deg, #f9fafb, #ffffff);
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: translateY(40px);
}

.feature-card.animate-in {
  opacity: 1;
  transform: translateY(0);
  transition-delay: var(--delay);
}

.feature-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.05),
    rgba(59, 130, 246, 0.05)
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

.feature-card:hover::before {
  opacity: 1;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  border-color: rgba(139, 92, 246, 0.3);
}

/* Feature Visual */
.feature-visual {
  position: relative;
  height: 120px;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.feature-icon {
  @apply absolute w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl z-10;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.personal-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.payroll-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.leave-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.attendance-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.performance-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.documents-icon {
  background: linear-gradient(135deg, #6366f1, #4f46e5);
}

/* Feature Animations */
.feature-animation {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Personal Information Animation */
.info-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-card {
  width: 60px;
  height: 20px;
  background: rgba(59, 130, 246, 0.1);
  border-radius: 8px;
  border: 1px solid rgba(59, 130, 246, 0.2);
  padding: 4px;
  opacity: 0.3;
  transition: all 0.5s ease;
}

.info-card.active {
  opacity: 1;
  background: rgba(59, 130, 246, 0.2);
  border-color: rgba(59, 130, 246, 0.4);
}

.card-line {
  height: 2px;
  background: rgba(59, 130, 246, 0.3);
  border-radius: 1px;
  margin-bottom: 2px;
  transition: all 0.5s ease;
}

.info-card.active .card-line {
  background: rgba(59, 130, 246, 0.7);
}

.line-1 {
  width: 80%;
}
.line-2 {
  width: 60%;
}
.line-3 {
  width: 90%;
}

/* Payroll Animation */
.payroll-chart {
  display: flex;
  align-items: end;
  gap: 4px;
  position: relative;
}

.chart-bars {
  display: flex;
  align-items: end;
  gap: 4px;
  height: 40px;
}

.chart-bar {
  width: 8px;
  background: linear-gradient(to top, #10b981, #34d399);
  border-radius: 4px 4px 0 0;
  height: 20%;
  transition: height 0.8s ease;
}

.chart-bar.animate {
  height: var(--bar-height);
}

.bar-1.animate {
  --bar-height: 60%;
}
.bar-2.animate {
  --bar-height: 80%;
}
.bar-3.animate {
  --bar-height: 100%;
}
.bar-4.animate {
  --bar-height: 70%;
}

.chart-trend {
  position: absolute;
  top: -10px;
  right: -10px;
  color: #10b981;
  opacity: 0;
  transition: opacity 0.5s ease;
}

.chart-trend.animate {
  opacity: 1;
}

/* Leave Management Animation */
.calendar-view {
  width: 60px;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
}

.calendar-cell {
  width: 16px;
  height: 16px;
  background: rgba(245, 158, 11, 0.1);
  border-radius: 4px;
  border: 1px solid rgba(245, 158, 11, 0.2);
  transition: all 0.5s ease;
}

.calendar-cell.highlight {
  background: rgba(245, 158, 11, 0.3);
  border-color: rgba(245, 158, 11, 0.6);
}

/* Time & Attendance Animation */
.timesheet-view {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 60px;
}

.time-entry {
  display: flex;
  align-items: center;
  gap: 8px;
  opacity: 0.3;
  transition: opacity 0.5s ease;
}

.time-entry.active {
  opacity: 1;
}

.entry-dot {
  width: 8px;
  height: 8px;
  background: #8b5cf6;
  border-radius: 50%;
}

.entry-line {
  height: 2px;
  flex: 1;
  background: rgba(139, 92, 246, 0.3);
  border-radius: 1px;
}

.time-entry.active .entry-line {
  background: rgba(139, 92, 246, 0.7);
}

/* Performance Animation */
.progress-rings {
  display: flex;
  gap: 12px;
}

.progress-ring {
  width: 32px;
  height: 32px;
  position: relative;
  opacity: 0.3;
  transition: opacity 0.5s ease;
}

.progress-ring.animate {
  opacity: 1;
}

.progress-ring::before {
  content: '';
  position: absolute;
  inset: 0;
  border: 3px solid rgba(239, 68, 68, 0.2);
  border-radius: 50%;
}

.ring-progress {
  position: absolute;
  inset: 0;
  border: 3px solid transparent;
  border-top-color: #ef4444;
  border-radius: 50%;
  animation: spin 2s linear infinite;
}

.progress-ring.animate .ring-progress {
  animation-play-state: running;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Documents Animation */
.document-stack {
  display: flex;
  flex-direction: column;
  gap: -8px;
}

.document {
  width: 40px;
  height: 48px;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 4px 4px 8px 8px;
  padding: 8px 4px;
  opacity: 0.3;
  transition: all 0.5s ease;
}

.document.active {
  opacity: 1;
  background: rgba(99, 102, 241, 0.2);
  border-color: rgba(99, 102, 241, 0.4);
}

.doc-lines {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.doc-line {
  height: 2px;
  background: rgba(99, 102, 241, 0.3);
  border-radius: 1px;
  transition: background 0.5s ease;
}

.document.active .doc-line {
  background: rgba(99, 102, 241, 0.7);
}

/* Feature Content */
.feature-content {
  position: relative;
  z-index: 10;
}

.feature-title {
  @apply text-xl font-bold text-gray-800 mb-4;
}

.feature-description {
  @apply text-gray-600 leading-relaxed mb-6;
}

.feature-points {
  @apply space-y-3 mb-6;
}

.point {
  @apply flex items-center gap-3 text-sm text-gray-600;
}

.point svg {
  @apply text-green-500 text-xs;
}

.feature-cta {
  @apply mt-auto;
}

/* Fixed CTA Button Styles */
.cta-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #2563eb;
  font-weight: 600;
  font-size: 0.875rem;
  transition: all 0.3s ease;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.cta-button:hover {
  color: #1d4ed8;
}

.cta-button svg {
  transition: transform 0.3s ease;
}

.cta-button:hover svg {
  transform: translateX(0.25rem);
}

/* Production-Safe Gradients */
.badge-gradient-features {
  background: linear-gradient(135deg, #f3e8ff, #e0e7ff);
  background: -webkit-linear-gradient(135deg, #f3e8ff, #e0e7ff);
  background: -moz-linear-gradient(135deg, #f3e8ff, #e0e7ff);
}

.text-gradient-features {
  background: linear-gradient(135deg, #9333ea, #4f46e5);
  background: -webkit-linear-gradient(135deg, #9333ea, #4f46e5);
  background: -moz-linear-gradient(135deg, #9333ea, #4f46e5);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  /* Fallback color */
  color: #9333ea;
}

/* Ensure gradient works in all browsers */
@supports not (-webkit-background-clip: text) {
  .text-gradient-features {
    color: #9333ea;
  }
}

/* Enhanced gradient support for all feature icons */
.personal-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  background: -webkit-linear-gradient(135deg, #3b82f6, #1d4ed8);
  background: -moz-linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.payroll-icon {
  background: linear-gradient(135deg, #10b981, #059669);
  background: -webkit-linear-gradient(135deg, #10b981, #059669);
  background: -moz-linear-gradient(135deg, #10b981, #059669);
}

.leave-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
  background: -webkit-linear-gradient(135deg, #f59e0b, #d97706);
  background: -moz-linear-gradient(135deg, #f59e0b, #d97706);
}

.attendance-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  background: -webkit-linear-gradient(135deg, #8b5cf6, #7c3aed);
  background: -moz-linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.performance-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
  background: -webkit-linear-gradient(135deg, #ef4444, #dc2626);
  background: -moz-linear-gradient(135deg, #ef4444, #dc2626);
}

.documents-icon {
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  background: -webkit-linear-gradient(135deg, #6366f1, #4f46e5);
  background: -moz-linear-gradient(135deg, #6366f1, #4f46e5);
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .features-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }
  
  .feature-card {
    @apply p-6;
  }
}

@media screen and (max-width: 768px) {
  .feature-card {
    @apply p-5;
  }

  .feature-visual {
    height: 100px;
    margin-bottom: 1.5rem;
  }

  .feature-icon {
    @apply w-12 h-12 text-xl;
  }
}
</style>
