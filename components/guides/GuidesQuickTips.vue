<template>
  <div class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Quick HR Tips</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Bite-sized, actionable HR tips you can implement today to improve your workplace
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Tip 1 -->
        <div class="tip-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
          <div class="tip-icon-wrapper mb-6">
            <div class="tip-icon-large"
                 style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;">
              <font-awesome-icon :icon="['fas', 'clock']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="tip-content">
            <h3 class="tip-title text-xl font-bold text-gray-900 mb-3">Save 2 Hours Daily</h3>
            <p class="tip-description text-gray-600 mb-6 leading-relaxed">
              Automate routine HR tasks like attendance tracking and leave approvals to free up time for strategic initiatives.
            </p>
            <div class="tip-steps mb-6">
              <div class="step-item">
                <div class="step-number">1</div>
                <span class="step-text">Identify repetitive tasks</span>
              </div>
              <div class="step-item">
                <div class="step-number">2</div>
                <span class="step-text">Set up automated workflows</span>
              </div>
              <div class="step-item">
                <div class="step-number">3</div>
                <span class="step-text">Monitor and optimize</span>
              </div>
            </div>
            <div class="tip-impact">
              <div class="impact-badge">
                <font-awesome-icon :icon="['fas', 'trending-up']" class="mr-2" />
                <span class="font-semibold">High Impact</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Tip 2 -->
        <div class="tip-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
          <div class="tip-icon-wrapper mb-6">
            <div class="tip-icon-large"
                 style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;">
              <font-awesome-icon :icon="['fas', 'users']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="tip-content">
            <h3 class="tip-title text-xl font-bold text-gray-900 mb-3">Boost Employee Engagement</h3>
            <p class="tip-description text-gray-600 mb-6 leading-relaxed">
              Implement weekly one-on-ones and regular feedback sessions to increase engagement by 40%.
            </p>
            <div class="tip-steps mb-6">
              <div class="step-item">
                <div class="step-number">1</div>
                <span class="step-text">Schedule regular check-ins</span>
              </div>
              <div class="step-item">
                <div class="step-number">2</div>
                <span class="step-text">Ask meaningful questions</span>
              </div>
              <div class="step-item">
                <div class="step-number">3</div>
                <span class="step-text">Act on feedback</span>
              </div>
            </div>
            <div class="tip-impact">
              <div class="impact-badge purple">
                <font-awesome-icon :icon="['fas', 'heart']" class="mr-2" />
                <span class="font-semibold">Engagement +40%</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Tip 3 -->
        <div class="tip-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
          <div class="tip-icon-wrapper mb-6">
            <div class="tip-icon-large"
                 style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;">
              <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="tip-content">
            <h3 class="tip-title text-xl font-bold text-gray-900 mb-3">Stay Compliance Ready</h3>
            <p class="tip-description text-gray-600 mb-6 leading-relaxed">
              Create a simple monthly compliance checklist to avoid costly penalties and audit issues.
            </p>
            <div class="tip-steps mb-6">
              <div class="step-item">
                <div class="step-number">1</div>
                <span class="step-text">List compliance requirements</span>
              </div>
              <div class="step-item">
                <div class="step-number">2</div>
                <span class="step-text">Set monthly reminders</span>
              </div>
              <div class="step-item">
                <div class="step-number">3</div>
                <span class="step-text">Document everything</span>
              </div>
            </div>
            <div class="tip-impact">
              <div class="impact-badge orange">
                <font-awesome-icon :icon="['fas', 'shield-alt']" class="mr-2" />
                <span class="font-semibold">Risk Reduction</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Tip 4 -->
        <div class="tip-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
          <div class="tip-icon-wrapper mb-6">
            <div class="tip-icon-large"
                 style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important;">
              <font-awesome-icon :icon="['fas', 'chart-line']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="tip-content">
            <h3 class="tip-title text-xl font-bold text-gray-900 mb-3">Improve Hiring Quality</h3>
            <p class="tip-description text-gray-600 mb-6 leading-relaxed">
              Use structured interviews and scorecards to reduce hiring bias and improve candidate quality by 60%.
            </p>
            <div class="tip-steps mb-6">
              <div class="step-item">
                <div class="step-number">1</div>
                <span class="step-text">Create interview templates</span>
              </div>
              <div class="step-item">
                <div class="step-number">2</div>
                <span class="step-text">Use scoring rubrics</span>
              </div>
              <div class="step-item">
                <div class="step-number">3</div>
                <span class="step-text">Track performance metrics</span>
              </div>
            </div>
            <div class="tip-impact">
              <div class="impact-badge red">
                <font-awesome-icon :icon="['fas', 'target']" class="mr-2" />
                <span class="font-semibold">Quality +60%</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Tip 5 -->
        <div class="tip-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
          <div class="tip-icon-wrapper mb-6">
            <div class="tip-icon-large"
                 style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%) !important;">
              <font-awesome-icon :icon="['fas', 'dollar-sign']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="tip-content">
            <h3 class="tip-title text-xl font-bold text-gray-900 mb-3">Reduce Payroll Errors</h3>
            <p class="tip-description text-gray-600 mb-6 leading-relaxed">
              Implement automated payroll validation checks to eliminate 95% of common payroll mistakes.
            </p>
            <div class="tip-steps mb-6">
              <div class="step-item">
                <div class="step-number">1</div>
                <span class="step-text">Set up validation rules</span>
              </div>
              <div class="step-item">
                <div class="step-number">2</div>
                <span class="step-text">Enable automated checks</span>
              </div>
              <div class="step-item">
                <div class="step-number">3</div>
                <span class="step-text">Review exception reports</span>
              </div>
            </div>
            <div class="tip-impact">
              <div class="impact-badge blue">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="mr-2" />
                <span class="font-semibold">95% Error Reduction</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Tip 6 -->
        <div class="tip-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
          <div class="tip-icon-wrapper mb-6">
            <div class="tip-icon-large"
                 style="background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%) !important;">
              <font-awesome-icon :icon="['fas', 'graduation-cap']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="tip-content">
            <h3 class="tip-title text-xl font-bold text-gray-900 mb-3">Accelerate Onboarding</h3>
            <p class="tip-description text-gray-600 mb-6 leading-relaxed">
              Create digital onboarding workflows to reduce time-to-productivity from weeks to days.
            </p>
            <div class="tip-steps mb-6">
              <div class="step-item">
                <div class="step-number">1</div>
                <span class="step-text">Digitize paperwork</span>
              </div>
              <div class="step-item">
                <div class="step-number">2</div>
                <span class="step-text">Create welcome sequences</span>
              </div>
              <div class="step-item">
                <div class="step-number">3</div>
                <span class="step-text">Track progress milestones</span>
              </div>
            </div>
            <div class="tip-impact">
              <div class="impact-badge cyan">
                <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                <span class="font-semibold">Faster Onboarding</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center mt-16">
        <div class="cta-container bg-gray-50 rounded-2xl p-8">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Want More Pro Tips?</h3>
          <p class="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of HR professionals getting weekly tips, templates, and best practices delivered to their inbox.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div class="flex-1 max-w-md">
              <input
                type="email"
                placeholder="Enter your email address"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button class="subscribe-btn px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                    style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important; color: white;">
              Subscribe Free
              <font-awesome-icon :icon="['fas', 'paper-plane']" class="ml-2" />
            </button>
          </div>
          <p class="text-sm text-gray-500 mt-4">
            No spam, unsubscribe anytime. Join 15,000+ HR professionals.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuidesQuickTips',
})
</script>

<style lang="postcss" scoped>
/* Tip Cards */
.tip-card {
  @apply transition-all duration-300;
}

.tip-card:hover {
  transform: translateY(-8px);
}

.tip-icon-wrapper {
  @apply text-center;
}

.tip-icon-large {
  @apply w-20 h-20 rounded-2xl flex items-center justify-center mx-auto;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.tip-title {
  @apply transition-all duration-300;
}

.tip-card:hover .tip-title {
  transform: scale(1.05);
}

/* Step Items */
.tip-steps {
  @apply space-y-3;
}

.step-item {
  @apply flex items-center;
}

.step-number {
  @apply w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-sm font-bold flex items-center justify-center mr-3 flex-shrink-0;
}

.step-text {
  @apply text-sm text-gray-600;
}

/* Impact Badges */
.impact-badge {
  @apply inline-flex items-center px-3 py-1 rounded-full text-sm text-white;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;
}

.impact-badge.purple {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;
}

.impact-badge.orange {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;
}

.impact-badge.red {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important;
}

.impact-badge.blue {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%) !important;
}

.impact-badge.cyan {
  background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%) !important;
}

/* CTA Container */
.cta-container {
  @apply transition-all duration-300;
}

.subscribe-btn:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .tip-card {
    text-align: center;
  }

  .step-item {
    justify-content: center;
  }

  .cta-container .flex {
    flex-direction: column;
    gap: 1rem;
  }

  .subscribe-btn {
    width: 100%;
  }
}
</style>