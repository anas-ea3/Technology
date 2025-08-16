<template>
  <div id="guide-content" class="guide-attendance-intro py-16 lg:py-24 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-4xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Why <span class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600">Attendance Management</span> Matters
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Modern attendance management is crucial for organizational success, employee satisfaction, and operational efficiency. 
            Discover how the right system can transform your workplace.
          </p>
        </div>

        <!-- Key Benefits Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div class="benefit-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="benefit-icon bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <font-awesome-icon :icon="['fas', 'chart-line']" class="text-2xl text-blue-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3 text-center">Increased Productivity</h3>
            <p class="text-gray-600 text-center leading-relaxed">
              Automated attendance tracking eliminates manual processes, reducing administrative overhead by up to 75% and freeing HR teams for strategic work.
            </p>
          </div>

          <div class="benefit-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="benefit-icon bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <font-awesome-icon :icon="['fas', 'dollar-sign']" class="text-2xl text-green-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3 text-center">Cost Reduction</h3>
            <p class="text-gray-600 text-center leading-relaxed">
              Prevent time theft and buddy punching, saving organizations an average of 2-8% of total payroll costs annually through accurate time tracking.
            </p>
          </div>

          <div class="benefit-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="benefit-icon bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
              <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-2xl text-purple-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3 text-center">Compliance Assurance</h3>
            <p class="text-gray-600 text-center leading-relaxed">
              Maintain accurate records for labor law compliance, reducing legal risks and ensuring adherence to UAE employment regulations and audit requirements.
            </p>
          </div>
        </div>

        <!-- Statistics Section -->
        <div class="stats-section bg-white rounded-3xl p-8 lg:p-12 shadow-lg">
          <div class="text-center mb-8">
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              The Impact of Modern Attendance Management
            </h3>
            <p class="text-gray-600">Real data from organizations that implemented digital attendance systems</p>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div class="stat-item text-center">
              <div class="stat-number text-3xl lg:text-4xl font-bold text-purple-600 mb-2">75%</div>
              <div class="stat-label text-sm text-gray-600">Reduction in<br>Admin Time</div>
            </div>
            <div class="stat-item text-center">
              <div class="stat-number text-3xl lg:text-4xl font-bold text-green-600 mb-2">98%</div>
              <div class="stat-label text-sm text-gray-600">Accuracy<br>Improvement</div>
            </div>
            <div class="stat-item text-center">
              <div class="stat-number text-3xl lg:text-4xl font-bold text-blue-600 mb-2">60%</div>
              <div class="stat-label text-sm text-gray-600">Faster Payroll<br>Processing</div>
            </div>
            <div class="stat-item text-center">
              <div class="stat-number text-3xl lg:text-4xl font-bold text-orange-600 mb-2">85%</div>
              <div class="stat-label text-sm text-gray-600">Employee<br>Satisfaction</div>
            </div>
          </div>
        </div>

        <!-- Key Challenges Section -->
        <div class="challenges-section mt-16">
          <div class="text-center mb-12">
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Common Attendance Management Challenges
            </h3>
            <p class="text-gray-600 max-w-2xl mx-auto">
              Understanding these challenges helps organizations choose the right solution for their specific needs.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="challenge-item flex items-start gap-4 p-6 bg-white rounded-xl shadow-md">
              <div class="challenge-icon bg-red-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <font-awesome-icon :icon="['fas', 'exclamation-triangle']" class="text-red-600" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 mb-2">Time Theft & Buddy Punching</h4>
                <p class="text-gray-600 text-sm">Employees clocking in for absent colleagues costs organizations millions annually in lost productivity.</p>
              </div>
            </div>

            <div class="challenge-item flex items-start gap-4 p-6 bg-white rounded-xl shadow-md">
              <div class="challenge-icon bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <font-awesome-icon :icon="['fas', 'clock']" class="text-yellow-600" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 mb-2">Manual Processing Delays</h4>
                <p class="text-gray-600 text-sm">Traditional time tracking methods lead to errors, delays in payroll, and frustrated employees.</p>
              </div>
            </div>

            <div class="challenge-item flex items-start gap-4 p-6 bg-white rounded-xl shadow-md">
              <div class="challenge-icon bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <font-awesome-icon :icon="['fas', 'mobile-alt']" class="text-blue-600" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 mb-2">Remote Work Tracking</h4>
                <p class="text-gray-600 text-sm">Managing attendance for remote and hybrid workers requires modern, flexible solutions.</p>
              </div>
            </div>

            <div class="challenge-item flex items-start gap-4 p-6 bg-white rounded-xl shadow-md">
              <div class="challenge-icon bg-green-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <font-awesome-icon :icon="['fas', 'file-alt']" class="text-green-600" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 mb-2">Compliance Reporting</h4>
                <p class="text-gray-600 text-sm">Generating accurate reports for labor audits and regulatory compliance can be complex and time-consuming.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuideAttendanceIntro',
})
</script>

<style lang="postcss" scoped>
/* Production-safe gradient text fallbacks */
.text-gradient-safe {
  /* Primary fallback color for all browsers */
  color: #9333ea !important;
  
  /* Gradient implementation with multiple fallbacks */
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Force fallback for production environments */
@supports not (background-clip: text) {
  .text-gradient-safe {
    background: none !important;
    color: #9333ea !important;
  }
}

/* Additional production fallback */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #9333ea !important;
  }
}

/* Card Animations */
.benefit-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.benefit-card:nth-child(1) { animation-delay: 0.2s; }
.benefit-card:nth-child(2) { animation-delay: 0.4s; }
.benefit-card:nth-child(3) { animation-delay: 0.6s; }

.challenge-item {
  opacity: 0;
  transform: translateX(-30px);
  animation: fadeInLeft 0.6s ease-out forwards;
}

.challenge-item:nth-child(1) { animation-delay: 0.2s; }
.challenge-item:nth-child(2) { animation-delay: 0.3s; }
.challenge-item:nth-child(3) { animation-delay: 0.4s; }
.challenge-item:nth-child(4) { animation-delay: 0.5s; }

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Stats Counter Animation */
.stat-number {
  opacity: 0;
  animation: countUp 1s ease-out 1s forwards;
}

@keyframes countUp {
  to {
    opacity: 1;
  }
}

/* Responsive Design */
@media screen and (max-width: 768px) {
  .stats-section {
    padding: 1.5rem;
  }
  
  .grid.grid-cols-2.lg\\:grid-cols-4 {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .stat-number {
    font-size: 2rem;
  }
}
</style>