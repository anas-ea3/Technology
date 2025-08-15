<template>
  <section class="self-service-workflow py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge badge-gradient-workflow text-orange-600 px-6 py-3 rounded-full inline-block mb-6 border border-orange-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'sitemap']"
              class="mr-2 text-orange-500"
            />
            <span class="font-medium">Employee Journey</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6">
          Streamlined Self-Service
          <span
            class="text-gradient-workflow"
          >
            Workflow
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Our intuitive 4-step workflow makes it easy for employees to access
          information, submit requests, and manage their HR needs independently.
        </p>
      </div>

      <!-- Workflow Timeline -->
      <div class="workflow-timeline relative">
        <!-- Timeline Line -->
        <div
          class="timeline-line absolute top-1/2 left-0 w-full h-1 bg-gray-200 transform -translate-y-1/2 hidden lg:block"
        >
          <div
            class="timeline-progress h-full step-gradient-1 transition-all duration-3000 ease-out"
            :style="{ width: isVisible ? '100%' : '0%' }"
          ></div>
        </div>

        <!-- Workflow Steps -->
        <div
          class="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12 relative z-10 workflow-grid"
        >
          <!-- Step 1: Login & Access -->
          <div
            class="workflow-step"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': '0.2s' }"
          >
            <div
              class="step-card bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center relative h-full flex flex-col"
            >
              <!-- Step Number -->
              <div
                class="step-number absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 step-gradient-1 rounded-full flex items-center justify-center text-white font-bold text-lg"
              >
                1
              </div>

              <!-- Step Animation -->
              <div
                class="step-animation mb-6 h-24 flex items-center justify-center flex-shrink-0"
              >
                <div class="login-animation">
                  <div class="device-mockup">
                    <div class="screen" :class="{ active: activeStep >= 1 }">
                      <div class="login-form">
                        <div
                          class="form-field field-1"
                          :class="{ filled: activeStep >= 1 }"
                        ></div>
                        <div
                          class="form-field field-2"
                          :class="{ filled: activeStep >= 1 }"
                        ></div>
                        <div
                          class="login-button"
                          :class="{ active: activeStep >= 1 }"
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div
                    class="security-badge"
                    :class="{ show: activeStep >= 1 }"
                  >
                    <font-awesome-icon :icon="['fas', 'shield-alt']" />
                  </div>
                </div>
              </div>

              <!-- Step Content - Flexible area -->
              <div class="step-content flex-grow flex flex-col">
                <h3 class="step-title text-xl font-bold text-gray-800 mb-4">
                  Secure Login & Access
                </h3>
                <p
                  class="step-description text-gray-600 mb-6 leading-relaxed flex-grow"
                >
                  Employees access the portal using their credentials with
                  multi-factor authentication and role-based permissions for
                  security.
                </p>

                <!-- Step Features -->
                <div class="step-features space-y-2 mt-auto">
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Single Sign-On (SSO)
                  </div>
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Multi-Factor Auth
                  </div>
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Role-Based Access
                  </div>
                </div>
              </div>

              <!-- Step Glow -->
              <div
                class="step-glow absolute inset-0 step-glow-1 rounded-3xl opacity-0 transition-opacity duration-300"
              ></div>
            </div>
          </div>

          <!-- Step 2: Navigate & Select -->
          <div
            class="workflow-step"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': '0.4s' }"
          >
            <div
              class="step-card bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center relative h-full flex flex-col"
            >
              <!-- Step Number -->
              <div
                class="step-number absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 step-gradient-2 rounded-full flex items-center justify-center text-white font-bold text-lg"
              >
                2
              </div>

              <!-- Step Animation -->
              <div
                class="step-animation mb-6 h-24 flex items-center justify-center flex-shrink-0"
              >
                <div class="navigation-animation">
                  <div class="dashboard-mockup">
                    <div class="nav-menu" :class="{ active: activeStep >= 2 }">
                      <div
                        class="menu-item item-1"
                        :class="{ highlight: activeStep >= 2 }"
                      ></div>
                      <div
                        class="menu-item item-2"
                        :class="{ highlight: activeStep >= 2 }"
                      ></div>
                      <div
                        class="menu-item item-3"
                        :class="{ highlight: activeStep >= 2 }"
                      ></div>
                      <div
                        class="menu-item item-4"
                        :class="{ highlight: activeStep >= 2 }"
                      ></div>
                    </div>
                    <div
                      class="cursor-pointer"
                      :class="{ show: activeStep >= 2 }"
                    >
                      <font-awesome-icon :icon="['fas', 'mouse-pointer']" />
                    </div>
                  </div>
                </div>
              </div>

              <!-- Step Content - Flexible area -->
              <div class="step-content flex-grow flex flex-col">
                <h3 class="step-title text-xl font-bold text-gray-800 mb-4">
                  Navigate & Select Service
                </h3>
                <p
                  class="step-description text-gray-600 mb-6 leading-relaxed flex-grow"
                >
                  Easy-to-use dashboard with intuitive navigation allows
                  employees to quickly find and select the service they need.
                </p>

                <!-- Step Features -->
                <div class="step-features space-y-2 mt-auto">
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Intuitive Dashboard
                  </div>
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Quick Search
                  </div>
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Favorite Services
                  </div>
                </div>
              </div>

              <!-- Step Glow -->
              <div
                class="step-glow absolute inset-0 step-glow-2 rounded-3xl opacity-0 transition-opacity duration-300"
              ></div>
            </div>
          </div>

          <!-- Step 3: Complete Action -->
          <div
            class="workflow-step"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': '0.6s' }"
          >
            <div
              class="step-card bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center relative h-full flex flex-col"
            >
              <!-- Step Number -->
              <div
                class="step-number absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 step-gradient-3 rounded-full flex items-center justify-center text-white font-bold text-lg"
              >
                3
              </div>

              <!-- Step Animation -->
              <div
                class="step-animation mb-6 h-24 flex items-center justify-center flex-shrink-0"
              >
                <div class="action-animation">
                  <div class="form-mockup">
                    <div
                      class="form-container"
                      :class="{ active: activeStep >= 3 }"
                    >
                      <div class="form-fields">
                        <div
                          class="form-line line-1"
                          :class="{ typed: activeStep >= 3 }"
                        ></div>
                        <div
                          class="form-line line-2"
                          :class="{ typed: activeStep >= 3 }"
                        ></div>
                        <div
                          class="form-line line-3"
                          :class="{ typed: activeStep >= 3 }"
                        ></div>
                      </div>
                      <div
                        class="submit-button"
                        :class="{ ready: activeStep >= 3 }"
                      >
                        <font-awesome-icon :icon="['fas', 'paper-plane']" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Step Content - Flexible area -->
              <div class="step-content flex-grow flex flex-col">
                <h3 class="step-title text-xl font-bold text-gray-800 mb-4">
                  Complete Request or Action
                </h3>
                <p
                  class="step-description text-gray-600 mb-6 leading-relaxed flex-grow"
                >
                  Smart forms with validation and auto-fill capabilities make it
                  easy to submit requests or update information accurately.
                </p>

                <!-- Step Features -->
                <div class="step-features space-y-2 mt-auto">
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Smart Forms
                  </div>
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Auto-Fill Data
                  </div>
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Real-time Validation
                  </div>
                </div>
              </div>

              <!-- Step Glow -->
              <div
                class="step-glow absolute inset-0 step-glow-3 rounded-3xl opacity-0 transition-opacity duration-300"
              ></div>
            </div>
          </div>

          <!-- Step 4: Confirmation & Tracking -->
          <div
            class="workflow-step"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': '0.8s' }"
          >
            <div
              class="step-card bg-white rounded-3xl p-8 shadow-lg border border-gray-100 text-center relative h-full flex flex-col"
            >
              <!-- Step Number -->
              <div
                class="step-number absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 step-gradient-4 rounded-full flex items-center justify-center text-white font-bold text-lg"
              >
                4
              </div>

              <!-- Step Animation -->
              <div
                class="step-animation mb-6 h-24 flex items-center justify-center flex-shrink-0"
              >
                <div class="confirmation-animation">
                  <div class="status-mockup">
                    <div
                      class="status-container"
                      :class="{ success: activeStep >= 4 }"
                    >
                      <div
                        class="check-circle"
                        :class="{ animate: activeStep >= 4 }"
                      >
                        <font-awesome-icon :icon="['fas', 'check']" />
                      </div>
                      <div class="status-progress">
                        <div class="progress-steps">
                          <div
                            class="progress-dot dot-1"
                            :class="{ completed: activeStep >= 4 }"
                          ></div>
                          <div
                            class="progress-line line-1"
                            :class="{ filled: activeStep >= 4 }"
                          ></div>
                          <div
                            class="progress-dot dot-2"
                            :class="{ completed: activeStep >= 4 }"
                          ></div>
                          <div
                            class="progress-line line-2"
                            :class="{ filled: activeStep >= 4 }"
                          ></div>
                          <div
                            class="progress-dot dot-3"
                            :class="{ completed: activeStep >= 4 }"
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Step Content - Flexible area -->
              <div class="step-content flex-grow flex flex-col">
                <h3 class="step-title text-xl font-bold text-gray-800 mb-4">
                  Confirmation & Tracking
                </h3>
                <p
                  class="step-description text-gray-600 mb-6 leading-relaxed flex-grow"
                >
                  Instant confirmation with tracking capabilities and automated
                  notifications keep employees informed throughout the process.
                </p>

                <!-- Step Features -->
                <div class="step-features space-y-2 mt-auto">
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Instant Confirmation
                  </div>
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Status Tracking
                  </div>
                  <div
                    class="feature-item flex items-center justify-center text-sm text-gray-600"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-green-500 mr-2 text-xs"
                    />
                    Auto Notifications
                  </div>
                </div>
              </div>

              <!-- Step Glow -->
              <div
                class="step-glow absolute inset-0 step-glow-4 rounded-3xl opacity-0 transition-opacity duration-300"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Workflow Benefits -->
      <div class="workflow-benefits mt-20">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">
            Why This Workflow Works
          </h3>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Our streamlined approach ensures maximum efficiency and user
            satisfaction while maintaining security and compliance standards.
          </p>
        </div>

        <div
          class="benefits-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <div
            class="benefit-card bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-2xl border border-blue-200"
          >
            <div
              class="benefit-icon w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4 text-white"
            >
              <font-awesome-icon :icon="['fas', 'rocket']" />
            </div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              Quick & Efficient
            </h4>
            <p class="text-gray-600">
              Complete most tasks in under 3 minutes with intuitive design and
              smart automation.
            </p>
          </div>

          <div
            class="benefit-card bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border border-green-200"
          >
            <div
              class="benefit-icon w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4 text-white"
            >
              <font-awesome-icon :icon="['fas', 'lock']" />
            </div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              Secure & Compliant
            </h4>
            <p class="text-gray-600">
              Bank-grade security with audit trails and compliance features
              built-in.
            </p>
          </div>

          <div
            class="benefit-card bg-gradient-to-br from-purple-50 to-violet-100 p-6 rounded-2xl border border-purple-200"
          >
            <div
              class="benefit-icon w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4 text-white"
            >
              <font-awesome-icon :icon="['fas', 'mobile']" />
            </div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              Mobile Optimized
            </h4>
            <p class="text-gray-600">
              Full functionality on any device with responsive design and mobile
              apps.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'SelfServiceWorkflow',
  data() {
    return {
      isVisible: false,
      activeStep: 0,
      stepInterval: null as NodeJS.Timeout | null,
    }
  },
  mounted() {
    this.observeVisibility()
    this.startStepAnimation()
  },
  beforeDestroy() {
    this.stopStepAnimation()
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
    startStepAnimation() {
      // Start after a delay to sync with visibility
      setTimeout(() => {
        this.stepInterval = setInterval(() => {
          this.activeStep = this.activeStep >= 4 ? 1 : this.activeStep + 1
        }, 2000)
      }, 1000)
    },
    stopStepAnimation() {
      if (this.stepInterval) {
        clearInterval(this.stepInterval)
        this.stepInterval = null
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Workflow Timeline */
.workflow-timeline {
  position: relative;
  padding: 2rem 0;
}

.timeline-progress {
  transition: width 3s ease-out;
  transition-delay: 0.5s;
}

/* Workflow Steps */
.workflow-step {
  opacity: 0;
  transform: translateY(40px) scale(0.95);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.workflow-step.animate-in {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition-delay: var(--delay);
}

.step-card {
  transition: all 0.3s ease;
  cursor: pointer;
  min-height: 400px;
}

.step-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.step-card:hover .step-glow {
  opacity: 1;
}

/* Step Numbers */
.step-number {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.step-card:hover .step-number {
  transform: translateX(-50%) translateY(-50%) scale(1.2);
}

/* Step Animations */
.step-animation {
  position: relative;
}

/* Login Animation */
.login-animation {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.device-mockup {
  width: 50px;
  height: 60px;
  background: #374151;
  border-radius: 8px;
  padding: 8px;
  position: relative;
}

.screen {
  width: 100%;
  height: 100%;
  background: #f9fafb;
  border-radius: 4px;
  padding: 6px;
  transition: all 0.5s ease;
}

.screen.active {
  background: #dbeafe;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 4px;
  height: 100%;
}

.form-field {
  height: 6px;
  background: #e5e7eb;
  border-radius: 2px;
  transition: all 0.5s ease;
}

.form-field.filled {
  background: #3b82f6;
}

.login-button {
  height: 8px;
  background: #e5e7eb;
  border-radius: 2px;
  margin-top: auto;
  transition: all 0.5s ease;
}

.login-button.active {
  background: #10b981;
}

.security-badge {
  color: #10b981;
  font-size: 1rem;
  opacity: 0;
  transform: scale(0.8);
  transition: all 0.5s ease;
}

.security-badge.show {
  opacity: 1;
  transform: scale(1);
}

/* Navigation Animation */
.navigation-animation {
  position: relative;
}

.dashboard-mockup {
  width: 60px;
  height: 50px;
  position: relative;
}

.nav-menu {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  width: 100%;
  height: 100%;
}

.menu-item {
  background: #e5e7eb;
  border-radius: 4px;
  transition: all 0.5s ease;
}

.menu-item.highlight {
  background: #ef4444;
  transform: scale(1.05);
}

.cursor-pointer {
  position: absolute;
  top: -5px;
  right: -5px;
  color: #ef4444;
  font-size: 0.75rem;
  opacity: 0;
  transform: scale(0.8);
  transition: all 0.5s ease;
}

.cursor-pointer.show {
  opacity: 1;
  transform: scale(1);
}

/* Action Animation */
.action-animation {
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-mockup {
  width: 60px;
}

.form-container {
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 8px;
  transition: border-color 0.5s ease;
}

.form-container.active {
  border-color: #8b5cf6;
}

.form-fields {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 8px;
}

.form-line {
  height: 3px;
  background: #e5e7eb;
  border-radius: 2px;
  transition: all 0.8s ease;
}

.form-line.typed {
  background: #8b5cf6;
}

.line-1.typed {
  width: 80%;
}
.line-2.typed {
  width: 100%;
}
.line-3.typed {
  width: 60%;
}

.submit-button {
  height: 8px;
  background: #e5e7eb;
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.5rem;
  color: #6b7280;
  transition: all 0.5s ease;
}

.submit-button.ready {
  background: #8b5cf6;
  color: white;
  transform: scale(1.05);
}

/* Confirmation Animation */
.confirmation-animation {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.status-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.check-circle {
  width: 30px;
  height: 30px;
  border: 3px solid #e5e7eb;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #e5e7eb;
  font-size: 0.75rem;
  transition: all 0.8s ease;
}

.check-circle.animate {
  border-color: #10b981;
  background: #10b981;
  color: white;
  transform: scale(1.1);
}

.status-progress {
  display: flex;
  align-items: center;
}

.progress-steps {
  display: flex;
  align-items: center;
  gap: 4px;
}

.progress-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #e5e7eb;
  transition: all 0.5s ease;
}

.progress-dot.completed {
  background: #10b981;
}

.progress-line {
  width: 12px;
  height: 2px;
  background: #e5e7eb;
  transition: all 0.5s ease;
}

.progress-line.filled {
  background: #10b981;
}

/* Feature Items */
.feature-item {
  transition: all 0.2s ease;
}

.feature-item:hover {
  transform: translateX(4px);
}

/* Benefits Section */
.benefit-card {
  transition: all 0.3s ease;
  opacity: 0;
  transform: translateY(30px);
  animation: benefit-appear 0.8s ease-out forwards;
}

.benefit-card:nth-child(1) {
  animation-delay: 0.2s;
}
.benefit-card:nth-child(2) {
  animation-delay: 0.4s;
}
.benefit-card:nth-child(3) {
  animation-delay: 0.6s;
}

@keyframes benefit-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.benefit-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.benefit-icon {
  transition: all 0.3s ease;
}

.benefit-card:hover .benefit-icon {
  transform: scale(1.1) rotate(10deg);
}

/* Production-Safe Gradients */
.badge-gradient-workflow {
  background: linear-gradient(135deg, #fed7d7, #fecaca);
  background: -webkit-linear-gradient(135deg, #fed7d7, #fecaca);
  background: -moz-linear-gradient(135deg, #fed7d7, #fecaca);
}

.text-gradient-workflow {
  background: linear-gradient(135deg, #ea580c, #dc2626);
  background: -webkit-linear-gradient(135deg, #ea580c, #dc2626);
  background: -moz-linear-gradient(135deg, #ea580c, #dc2626);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  /* Fallback color */
  color: #ea580c;
}

/* Ensure gradient works in all browsers */
@supports not (-webkit-background-clip: text) {
  .text-gradient-workflow {
    color: #ea580c;
  }
}

/* Step gradients */
.step-gradient-1 {
  background: linear-gradient(135deg, #f97316, #dc2626);
  background: -webkit-linear-gradient(135deg, #f97316, #dc2626);
  background: -moz-linear-gradient(135deg, #f97316, #dc2626);
}

.step-gradient-2 {
  background: linear-gradient(135deg, #dc2626, #ec4899);
  background: -webkit-linear-gradient(135deg, #dc2626, #ec4899);
  background: -moz-linear-gradient(135deg, #dc2626, #ec4899);
}

.step-gradient-3 {
  background: linear-gradient(135deg, #ec4899, #a855f7);
  background: -webkit-linear-gradient(135deg, #ec4899, #a855f7);
  background: -moz-linear-gradient(135deg, #ec4899, #a855f7);
}

.step-gradient-4 {
  background: linear-gradient(135deg, #a855f7, #6366f1);
  background: -webkit-linear-gradient(135deg, #a855f7, #6366f1);
  background: -moz-linear-gradient(135deg, #a855f7, #6366f1);
}

/* Step glow effects */
.step-glow-1 {
  background: linear-gradient(135deg, rgba(249, 115, 22, 0.2), rgba(220, 38, 38, 0.2));
  background: -webkit-linear-gradient(135deg, rgba(249, 115, 22, 0.2), rgba(220, 38, 38, 0.2));
  background: -moz-linear-gradient(135deg, rgba(249, 115, 22, 0.2), rgba(220, 38, 38, 0.2));
}

.step-glow-2 {
  background: linear-gradient(135deg, rgba(220, 38, 38, 0.2), rgba(236, 72, 153, 0.2));
  background: -webkit-linear-gradient(135deg, rgba(220, 38, 38, 0.2), rgba(236, 72, 153, 0.2));
  background: -moz-linear-gradient(135deg, rgba(220, 38, 38, 0.2), rgba(236, 72, 153, 0.2));
}

.step-glow-3 {
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(168, 85, 247, 0.2));
  background: -webkit-linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(168, 85, 247, 0.2));
  background: -moz-linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(168, 85, 247, 0.2));
}

.step-glow-4 {
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(99, 102, 241, 0.2));
  background: -webkit-linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(99, 102, 241, 0.2));
  background: -moz-linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(99, 102, 241, 0.2));
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .timeline-line {
    display: none;
  }

  .workflow-step {
    margin-bottom: 2rem;
  }

  .step-card {
    min-height: auto;
  }
}

@media screen and (max-width: 768px) {
  .step-card {
    @apply p-6;
  }

  .step-animation {
    height: 80px;
    margin-bottom: 1.5rem;
  }

  .step-number {
    @apply w-10 h-10 text-base;
    top: -20px;
  }

  .step-title {
    @apply text-lg mb-3;
  }

  .step-description {
    @apply mb-4;
  }
}
</style>
