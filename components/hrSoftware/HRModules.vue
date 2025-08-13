<template>
  <div
    class="hr-modules py-20 bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50 relative overflow-hidden"
  >
    <!-- Background Decorations -->
    <div class="absolute inset-0">
      <div class="floating-elements">
        <div class="floating-circle circle-1"></div>
        <div class="floating-circle circle-2"></div>
        <div class="floating-circle circle-3"></div>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-blue-100 to-purple-100 text-blue-600 px-6 py-3 rounded-full inline-block mb-6 border border-blue-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'cubes']"
              class="mr-2 text-blue-600"
            />
            <span class="font-semibold">Software Modules</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Integrated
          <span class="text-gradient-safe bg-gradient-to-r from-blue-600 to-purple-600">Software Modules</span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Powerful, interconnected modules that work together seamlessly to
          provide a complete HR management experience. Each module is designed
          to integrate perfectly with others for maximum efficiency.
        </p>
      </div>

      <!-- Modules Grid -->
      <div class="modules-grid mb-16">
        <!-- Core HR Module -->
        <div
          class="module-card core-hr-card"
          @mouseenter="setActiveModule('core-hr')"
          :class="{ active: activeModule === 'core-hr' }"
        >
          <div class="module-icon-wrapper">
            <div class="module-icon core-hr-icon">
              <font-awesome-icon :icon="['fas', 'users-gear']" />
            </div>
            <div class="module-glow"></div>
          </div>

          <div class="module-content">
            <h3 class="module-title">Core HR</h3>
            <p class="module-description">
              Complete employee information management, organizational
              structure, and fundamental HR operations in one centralized
              system.
            </p>

            <div class="module-features">
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Employee profiles & records</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Organizational hierarchy</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Document management</span>
              </div>
            </div>

            <div class="module-stats">
              <div class="stat">
                <span class="stat-value">1000+</span>
                <span class="stat-label">Employees</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <span class="stat-value">100%</span>
                <span class="stat-label">Digital</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Payroll Management Module -->
        <div
          class="module-card payroll-card"
          @mouseenter="setActiveModule('payroll')"
          :class="{ active: activeModule === 'payroll' }"
        >
          <div class="module-icon-wrapper">
            <div class="module-icon payroll-icon">
              <font-awesome-icon :icon="['fas', 'money-check-dollar']" />
            </div>
            <div class="module-glow"></div>
          </div>

          <div class="module-content">
            <h3 class="module-title">Payroll Management</h3>
            <p class="module-description">
              Automated payroll processing with tax calculations, compliance
              management, and seamless integration with banking systems.
            </p>

            <div class="module-features">
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Automatic calculations</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Tax compliance</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Bank integrations</span>
              </div>
            </div>

            <div class="module-stats">
              <div class="stat">
                <span class="stat-value">AED 2.4M</span>
                <span class="stat-label">Processed</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <span class="stat-value">99.9%</span>
                <span class="stat-label">Accuracy</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Time Management Module -->
        <div
          class="module-card time-card"
          @mouseenter="setActiveModule('time')"
          :class="{ active: activeModule === 'time' }"
        >
          <div class="module-icon-wrapper">
            <div class="module-icon time-icon">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
            <div class="module-glow"></div>
          </div>

          <div class="module-content">
            <h3 class="module-title">Time Management</h3>
            <p class="module-description">
              Advanced time tracking, attendance monitoring, leave management,
              and overtime calculations with real-time insights.
            </p>

            <div class="module-features">
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Time tracking & attendance</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Leave management</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Overtime calculations</span>
              </div>
            </div>

            <div class="module-stats">
              <div class="stat">
                <span class="stat-value">96.8%</span>
                <span class="stat-label">Attendance</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <span class="stat-value">Real-time</span>
                <span class="stat-label">Tracking</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Talent Management Module -->
        <div
          class="module-card talent-card"
          @mouseenter="setActiveModule('talent')"
          :class="{ active: activeModule === 'talent' }"
        >
          <div class="module-icon-wrapper">
            <div class="module-icon talent-icon">
              <font-awesome-icon :icon="['fas', 'star']" />
            </div>
            <div class="module-glow"></div>
          </div>

          <div class="module-content">
            <h3 class="module-title">Talent Management</h3>
            <p class="module-description">
              Comprehensive performance management, goal tracking, career
              development, and succession planning for talent optimization.
            </p>

            <div class="module-features">
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Performance reviews</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Goal setting & tracking</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Career development</span>
              </div>
            </div>

            <div class="module-stats">
              <div class="stat">
                <span class="stat-value">360°</span>
                <span class="stat-label">Reviews</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <span class="stat-value">Smart</span>
                <span class="stat-label">Insights</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Employee Self Service Module -->
        <div
          class="module-card ess-card"
          @mouseenter="setActiveModule('ess')"
          :class="{ active: activeModule === 'ess' }"
        >
          <div class="module-icon-wrapper">
            <div class="module-icon ess-icon">
              <font-awesome-icon :icon="['fas', 'user-check']" />
            </div>
            <div class="module-glow"></div>
          </div>

          <div class="module-content">
            <h3 class="module-title">Employee Self Service</h3>
            <p class="module-description">
              Empower employees with self-service capabilities for leave
              requests, profile updates, document access, and personal
              information management.
            </p>

            <div class="module-features">
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Self-service portal</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Leave requests</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Document access</span>
              </div>
            </div>

            <div class="module-stats">
              <div class="stat">
                <span class="stat-value">24/7</span>
                <span class="stat-label">Access</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <span class="stat-value">Mobile</span>
                <span class="stat-label">Ready</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Analytics Dashboard Module -->
        <div
          class="module-card analytics-card"
          @mouseenter="setActiveModule('analytics')"
          :class="{ active: activeModule === 'analytics' }"
        >
          <div class="module-icon-wrapper">
            <div class="module-icon analytics-icon">
              <font-awesome-icon :icon="['fas', 'chart-bar']" />
            </div>
            <div class="module-glow"></div>
          </div>

          <div class="module-content">
            <h3 class="module-title">Analytics Dashboard</h3>
            <p class="module-description">
              Powerful analytics and reporting tools with real-time dashboards,
              custom reports, and data-driven insights for informed decision
              making.
            </p>

            <div class="module-features">
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Real-time dashboards</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Custom reports</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon
                  :icon="['fas', 'check-circle']"
                  class="feature-check"
                />
                <span>Predictive analytics</span>
              </div>
            </div>

            <div class="module-stats">
              <div class="stat">
                <span class="stat-value">50+</span>
                <span class="stat-label">Reports</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <span class="stat-value">Real-time</span>
                <span class="stat-label">Data</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Integration Section -->
      <div class="integration-section text-center">
        <div class="integration-visual mb-12">
          <div class="integration-center">
            <div class="center-hub">
              <font-awesome-icon
                :icon="['fas', 'network-wired']"
                class="text-3xl text-white"
              />
              <div class="hub-text">Integrated Platform</div>
            </div>

            <!-- Connection Lines -->
            <div class="connections">
              <div class="connection-line line-1"></div>
              <div class="connection-line line-2"></div>
              <div class="connection-line line-3"></div>
              <div class="connection-line line-4"></div>
              <div class="connection-line line-5"></div>
              <div class="connection-line line-6"></div>
            </div>
          </div>
        </div>

        <h3 class="text-3xl font-bold text-gray-800 mb-4">
          All Modules Work Together Seamlessly
        </h3>
        <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Experience the power of integrated HR modules that share data in
          real-time, eliminate duplicate work, and provide a unified view of
          your workforce.
        </p>

        <div
          class="integration-benefits grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          <div class="benefit-item">
            <div class="benefit-icon">
              <font-awesome-icon :icon="['fas', 'rotate']" />
            </div>
            <h4 class="benefit-title">Real-time Sync</h4>
            <p class="benefit-desc">Data flows automatically between modules</p>
          </div>
          <div class="benefit-item">
            <div class="benefit-icon">
              <font-awesome-icon :icon="['fas', 'shield']" />
            </div>
            <h4 class="benefit-title">Data Integrity</h4>
            <p class="benefit-desc">Single source of truth for all HR data</p>
          </div>
          <div class="benefit-item">
            <div class="benefit-icon">
              <font-awesome-icon :icon="['fas', 'rocket']" />
            </div>
            <h4 class="benefit-title">Enhanced Efficiency</h4>
            <p class="benefit-desc">Eliminate manual work and reduce errors</p>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <NuxtLink to="/contact" class="btn-primary">
            <font-awesome-icon :icon="['fas', 'play']" class="mr-2" />
            See Modules in Action
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </NuxtLink>
          <NuxtLink to="/why-radixhr" class="btn-secondary">
            <font-awesome-icon :icon="['fas', 'info-circle']" class="mr-2" />
            Learn More
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'HRModules',
  data() {
    return {
      activeModule: 'core-hr',
    }
  },
  mounted() {
    // Auto-cycle through modules
    const modules = ['core-hr', 'payroll', 'time', 'talent', 'ess', 'analytics']
    let currentIndex = 0

    setInterval(() => {
      currentIndex = (currentIndex + 1) % modules.length
      this.activeModule = modules[currentIndex]
    }, 4000)
  },
  methods: {
    setActiveModule(module: string) {
      this.activeModule = module
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Background Elements */
.floating-elements {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.floating-circle {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    rgba(59, 130, 246, 0.1),
    rgba(139, 92, 246, 0.1)
  );
  animation: float 6s ease-in-out infinite;
}

.circle-1 {
  width: 80px;
  height: 80px;
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}
.circle-2 {
  width: 120px;
  height: 120px;
  top: 60%;
  right: 10%;
  animation-delay: 2s;
}
.circle-3 {
  width: 100px;
  height: 100px;
  bottom: 20%;
  left: 15%;
  animation-delay: 4s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
    opacity: 0.6;
  }
}

/* Base Styles */
.text-gradient-safe {
  background: linear-gradient(135deg, #2563eb, #8b5cf6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #2563eb; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #2563eb !important;
    background: none !important;
  }
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.15);
}

/* Modules Grid */
.modules-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8;
}

.module-card {
  @apply relative p-8 rounded-3xl border transition-all duration-500 cursor-pointer overflow-hidden;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.95),
    rgba(249, 250, 251, 0.95)
  );
  backdrop-filter: blur(20px);
  border-color: rgba(59, 130, 246, 0.1);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.module-card::before {
  content: '';
  @apply absolute inset-0 opacity-0 transition-opacity duration-500;
  background: linear-gradient(
    135deg,
    rgba(59, 130, 246, 0.05),
    rgba(139, 92, 246, 0.05)
  );
}

.module-card:hover,
.module-card.active {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 25px 60px rgba(59, 130, 246, 0.15);
  border-color: rgba(59, 130, 246, 0.3);
}

.module-card:hover::before,
.module-card.active::before {
  opacity: 1;
}

.module-card:hover .module-glow,
.module-card.active .module-glow {
  opacity: 0.6;
}

/* Module Icon */
.module-icon-wrapper {
  @apply relative mb-6 flex justify-center;
}

.module-icon {
  @apply w-20 h-20 rounded-2xl flex items-center justify-center text-white text-3xl relative z-10;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.module-card:hover .module-icon {
  transform: translateY(-4px) rotate(5deg);
}

.module-glow {
  @apply absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500;
  background: linear-gradient(
    135deg,
    rgba(59, 130, 246, 0.3),
    rgba(139, 92, 246, 0.3)
  );
  filter: blur(20px);
  z-index: 0;
}

/* Module Icons Colors */
.core-hr-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}
.payroll-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}
.time-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}
.talent-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}
.ess-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}
.analytics-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

/* Module Content */
.module-content {
  @apply relative z-10;
}

.module-title {
  @apply text-2xl font-bold text-gray-800 mb-4 text-center;
}

.module-description {
  @apply text-gray-600 leading-relaxed mb-6 text-center;
  min-height: 60px;
}

.module-features {
  @apply space-y-3 mb-6;
}

.feature-item {
  @apply flex items-center space-x-3 text-sm text-gray-700;
}

.feature-check {
  @apply text-green-500 flex-shrink-0;
}

.module-stats {
  @apply flex items-center justify-center gap-4 pt-6 border-t border-gray-100;
}

.stat {
  @apply text-center;
}

.stat-value {
  @apply block text-xl font-bold mb-1;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat-label {
  @apply text-xs text-gray-500 uppercase tracking-wider;
}

.stat-divider {
  width: 1px;
  height: 32px;
  background: linear-gradient(
    to bottom,
    transparent,
    rgba(59, 130, 246, 0.2),
    transparent
  );
}

/* Integration Section */
.integration-visual {
  @apply relative max-w-2xl mx-auto;
  height: 300px;
}

.integration-center {
  @apply relative w-full h-full flex items-center justify-center;
}

.center-hub {
  @apply w-32 h-32 rounded-full flex flex-col items-center justify-center text-center relative z-10;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  box-shadow: 0 12px 40px rgba(59, 130, 246, 0.3);
}

.hub-text {
  @apply text-white text-sm font-semibold mt-1;
}

.connections {
  @apply absolute inset-0;
}

.connection-line {
  @apply absolute;
  width: 100px;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(59, 130, 246, 0.4),
    transparent
  );
  animation: dataFlow 3s linear infinite;
}

.line-1 {
  top: 50%;
  left: 0;
  transform: translateY(-50%);
}

.line-2 {
  top: 50%;
  right: 0;
  transform: translateY(-50%);
}

.line-3 {
  top: 20%;
  left: 50%;
  transform: translateX(-50%) rotate(60deg);
}

.line-4 {
  top: 20%;
  right: 50%;
  transform: translateX(50%) rotate(-60deg);
}

.line-5 {
  bottom: 20%;
  left: 50%;
  transform: translateX(-50%) rotate(-60deg);
}

.line-6 {
  bottom: 20%;
  right: 50%;
  transform: translateX(50%) rotate(60deg);
}

@keyframes dataFlow {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Integration Benefits */
.integration-benefits {
  max-width: 800px;
  margin: 0 auto;
}

.benefit-item {
  @apply text-center;
}

.benefit-icon {
  @apply w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-2xl;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
}

.benefit-title {
  @apply text-xl font-bold text-gray-800 mb-2;
}

.benefit-desc {
  @apply text-gray-600;
}

/* Buttons */
.btn-primary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(59, 130, 246, 0.4);
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-gray-700 border-2 transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-color: rgba(59, 130, 246, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(59, 130, 246, 0.4);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .modules-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }

  .integration-benefits {
    @apply grid-cols-1;
  }
}

@media (max-width: 768px) {
  .modules-grid {
    @apply grid-cols-1;
  }

  .module-card {
    @apply p-6;
  }

  .integration-visual {
    height: 200px;
  }

  .center-hub {
    @apply w-24 h-24;
  }

  .connection-line {
    width: 60px;
  }
}
</style>
