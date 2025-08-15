<template>
  <section
    class="attendance-features py-20 bg-gray-50 relative overflow-hidden"
  >
    <!-- Background Decorations -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-0 w-full h-full opacity-5">
        <svg class="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern
              id="attendance-features-grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10,0 L 0,0 0,10"
                fill="none"
                stroke="#a855f7"
                stroke-width="0.5"
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#attendance-features-grid)"
          />
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'clock']"
              class="mr-2 text-white"
            />
            <span class="text-white font-semibold"
              >Attendance Management Features</span
            >
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Complete
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-400 to-pink-400"
            >Attendance</span
          >
          Solutions
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Transform your workforce tracking with our comprehensive attendance
          management system. From automated calculations to real-time
          monitoring, streamline every aspect of time and attendance.
        </p>
      </div>

      <!-- Features Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        <!-- Feature 1: Daily Attendance Management -->
        <div class="feature-item flex items-center">
          <div class="feature-content flex-1">
            <div class="feature-header mb-6">
              <div class="feature-icon attendance-icon">
                <font-awesome-icon :icon="['fas', 'calendar-check']" />
              </div>
              <div class="ai-badge">
                <font-awesome-icon :icon="['fas', 'magic-wand-sparkles']" />
                <span>Smart Processing</span>
              </div>
            </div>

            <h3 class="feature-title text-3xl font-bold text-gray-800 mb-4">
              Daily Attendance Management
            </h3>
            <p class="feature-description text-gray-600 leading-relaxed mb-6">
              The attendance data will be processed automatically based on
              machine entries or manually with our custom defined policies.
              Calculate working hours, early outs, lates, overtime, and generate
              comprehensive reports effortlessly.
            </p>

            <div class="feature-list space-y-3">
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'bell']" />
                </div>
                <span>Daily Attendance Notification</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'file-contract']" />
                </div>
                <span>Daily Attendance Policy</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'chart-line']" />
                </div>
                <span>Advanced Analytics</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'mobile-alt']" />
                </div>
                <span>Mobile & Cloud Support</span>
              </div>
            </div>
          </div>

          <div class="feature-image ml-8 flex-shrink-0">
            <div class="image-container">
              <img
                src="~/assets/images/attendance-IMG1.png"
                alt="Daily Attendance Management"
                class="feature-img"
              />
              <div class="image-glow"></div>
            </div>
          </div>
        </div>

        <!-- Feature 2: Shift Management -->
        <div class="feature-item flex items-center">
          <div class="feature-image mr-8 flex-shrink-0">
            <div class="image-container">
              <img
                src="~/assets/images/attendance-IMG2.png"
                alt="Shift Management System"
                class="feature-img"
              />
              <div class="image-glow"></div>
            </div>
          </div>

          <div class="feature-content flex-1">
            <div class="feature-header mb-6">
              <div class="feature-icon shift-icon">
                <font-awesome-icon :icon="['fas', 'clock']" />
              </div>
              <div class="ai-badge">
                <font-awesome-icon :icon="['fas', 'cogs']" />
                <span>Flexible</span>
              </div>
            </div>

            <h3 class="feature-title text-3xl font-bold text-gray-800 mb-4">
              Shift Management
            </h3>
            <p class="feature-description text-gray-600 leading-relaxed mb-6">
              Support both regular and iterative shifts with flexible
              scheduling. Set shifts according to weekdays or day numbers.
              Customize timing of attendance process and integrate seamlessly
              with leave management.
            </p>

            <div class="feature-list space-y-3">
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'check-double']" />
                </div>
                <span>Schedule Consistency</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'user-cog']" />
                </div>
                <span>Easily Manage and Assign</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'link']" />
                </div>
                <span>Integration with Time Off Systems</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'sync-alt']" />
                </div>
                <span>Avoid Rotating Shifts</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Features Grid -->
      <div
        class="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
      >
        <!-- Weekly Off Management -->
        <div class="feature-card">
          <div class="feature-card-header">
            <div class="feature-card-icon holiday-icon">
              <font-awesome-icon :icon="['fas', 'calendar-alt']" />
            </div>
            <h4 class="feature-card-title">Weekly Off & Holiday Management</h4>
          </div>
          <p class="feature-card-description">
            Define holidays and weekly offs with our flexible calendar system.
            Support multiple departments and dynamic weekly off allocation.
          </p>
          <div class="feature-card-list">
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Third Party Integration</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Automated Notifications</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Customizable Calendar</span>
            </div>
          </div>
        </div>

        <!-- Overtime Management -->
        <div class="feature-card">
          <div class="feature-card-header">
            <div class="feature-card-icon overtime-icon">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
            <h4 class="feature-card-title">Overtime Management</h4>
          </div>
          <p class="feature-card-description">
            Automatic overtime processing with configurable rates and approval
            workflows. Seamless integration with payroll systems.
          </p>
          <div class="feature-card-list">
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Overtime Approval</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Rate Calculations</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Policy System</span>
            </div>
          </div>
        </div>

        <!-- Multiple Attendance Policy -->
        <div class="feature-card">
          <div class="feature-card-header">
            <div class="feature-card-icon policy-icon">
              <font-awesome-icon :icon="['fas', 'file-alt']" />
            </div>
            <h4 class="feature-card-title">Multiple Attendance Policies</h4>
          </div>
          <p class="feature-card-description">
            Configure different attendance policies for various departments and
            roles. Flexible rule engine for complex attendance scenarios.
          </p>
          <div class="feature-card-list">
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Exception Requests</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Department-wise Policies</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Rule Engine</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center">
        <h3 class="text-3xl font-bold text-gray-800 mb-4">
          Ready to Transform Your Attendance Management?
        </h3>
        <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Experience seamless attendance tracking with advanced automation,
          real-time monitoring, and comprehensive reporting.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/contact" class="btn-primary">
            <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
            Start Free Trial
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </NuxtLink>
          <NuxtLink to="/why-radixhr" class="btn-secondary">
            <font-awesome-icon :icon="['fas', 'circle-play']" class="mr-2" />
            Watch Demo
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'AttendanceFeatures',
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe with Production Fallback */
.text-gradient-safe {
  background: linear-gradient(135deg, #a855f7, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #a855f7; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #a855f7 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #a855f7 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #a855f7 !important;
  background: linear-gradient(135deg, #a855f7, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(168, 85, 247, 0.15);
  background: linear-gradient(135deg, #a855f7, #ec4899) !important;
  color: white !important;
}

/* Feature Items */
.feature-item {
  @apply relative;
}

.feature-header {
  @apply flex items-center justify-between mb-6;
}

.feature-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.attendance-icon {
  background: linear-gradient(135deg, #a855f7, #ec4899);
}

.shift-icon {
  background: linear-gradient(135deg, #ec4899, #f97316);
}

.ai-badge {
  @apply flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
}

.feature-list-item {
  @apply text-gray-700;
}

.feature-list-icon {
  @apply w-8 h-8 rounded-full flex items-center justify-center text-white text-sm mr-3 flex-shrink-0;
  background: linear-gradient(135deg, #a855f7, #ec4899);
}

/* Image Styling */
.image-container {
  @apply relative;
  width: 300px;
  height: 250px;
}

.feature-img {
  @apply w-full h-full object-cover rounded-2xl;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.feature-img:hover {
  transform: scale(1.02);
}

.image-glow {
  position: absolute;
  inset: -20px;
  background: linear-gradient(
    45deg,
    rgba(168, 85, 247, 0.2),
    rgba(236, 72, 153, 0.2)
  );
  border-radius: 30px;
  filter: blur(20px);
  z-index: -1;
  opacity: 0;
  animation: glowPulse 3s ease-in-out infinite;
  animation-delay: 1s;
}

@keyframes glowPulse {
  0%,
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.1);
  }
}

/* Feature Cards */
.feature-card {
  @apply p-8 bg-white rounded-3xl border transition-all duration-300 hover:shadow-lg;
  border-color: rgba(168, 85, 247, 0.1);
}

.feature-card:hover {
  transform: translateY(-4px);
  border-color: rgba(168, 85, 247, 0.2);
  box-shadow: 0 20px 40px rgba(168, 85, 247, 0.1);
}

.feature-card-header {
  @apply mb-6;
}

.feature-card-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl mb-4;
}

.holiday-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.overtime-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.policy-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.feature-card-title {
  @apply text-xl font-bold text-gray-800 mb-3;
}

.feature-card-description {
  @apply text-gray-600 leading-relaxed mb-6;
}

.feature-card-list {
  @apply space-y-3;
}

.feature-card-item {
  @apply flex items-center text-gray-700 text-sm;
}

.check-icon {
  @apply text-green-500 mr-3 flex-shrink-0;
}

/* Buttons */
.btn-primary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300;
  background: linear-gradient(135deg, #a855f7, #ec4899);
  box-shadow: 0 8px 25px rgba(168, 85, 247, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(168, 85, 247, 0.4);
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-gray-700 border-2 transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-color: rgba(168, 85, 247, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(168, 85, 247, 0.4);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .feature-item {
    @apply flex-col text-center;
  }

  .feature-image {
    @apply ml-0 mr-0 mt-8;
  }

  .image-container {
    width: 250px;
    height: 200px;
    margin: 0 auto;
  }

  .features-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
}

@media (max-width: 768px) {
  .features-grid {
    @apply grid-cols-1;
  }

  .feature-card {
    @apply p-6;
  }

  .image-container {
    width: 200px;
    height: 160px;
  }
}
</style>
