<template>
  <div class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Quick Start Navigation</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Jump directly to what you need with our organized guide categories
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Getting Started Guide -->
        <div class="quick-nav-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
          <div class="nav-icon-wrapper mb-6">
            <div class="nav-icon-large"
                 style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;">
              <font-awesome-icon :icon="['fas', 'rocket']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="nav-content flex flex-col flex-1">
            <h3 class="nav-title text-xl font-bold text-gray-900 mb-3">Getting Started Guide</h3>
            <p class="nav-description text-gray-600 mb-6">
              Perfect for new users. Learn the basics and get up and running quickly with RadixHR.
            </p>
            <div class="nav-features mb-6">
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Account Setup</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Basic Configuration</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">First Steps</span>
              </div>
            </div>
            <button class="nav-button w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 mt-auto"
                    style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important; color: white;">
              Start Learning
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <!-- Best Practices -->
        <div class="quick-nav-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
          <div class="nav-icon-wrapper mb-6">
            <div class="nav-icon-large"
                 style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;">
              <font-awesome-icon :icon="['fas', 'star']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="nav-content flex flex-col flex-1">
            <h3 class="nav-title text-xl font-bold text-gray-900 mb-3">Best Practices</h3>
            <p class="nav-description text-gray-600 mb-6">
              Proven HR methodologies and industry best practices to optimize your workflows.
            </p>
            <div class="nav-features mb-6">
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Workflow Optimization</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Team Management</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Performance Tips</span>
              </div>
            </div>
            <button class="nav-button w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 mt-auto"
                    style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important; color: white;">
              Explore Practices
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <!-- Compliance Guidelines -->
        <div class="quick-nav-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
          <div class="nav-icon-wrapper mb-6">
            <div class="nav-icon-large"
                 style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;">
              <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="nav-content flex flex-col flex-1">
            <h3 class="nav-title text-xl font-bold text-gray-900 mb-3">Compliance Guidelines</h3>
            <p class="nav-description text-gray-600 mb-6">
              Legal and regulatory guidance to ensure your HR processes meet all requirements.
            </p>
            <div class="nav-features mb-6">
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Legal Requirements</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Documentation</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Audit Preparation</span>
              </div>
            </div>
            <button class="nav-button w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 mt-auto"
                    style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important; color: white;">
              View Guidelines
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <!-- Advanced Features -->
        <div class="quick-nav-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
          <div class="nav-icon-wrapper mb-6">
            <div class="nav-icon-large"
                 style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important;">
              <font-awesome-icon :icon="['fas', 'cogs']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="nav-content flex flex-col flex-1">
            <h3 class="nav-title text-xl font-bold text-gray-900 mb-3">Advanced Features</h3>
            <p class="nav-description text-gray-600 mb-6">
              Power user tips and advanced configuration options to maximize your productivity.
            </p>
            <div class="nav-features mb-6">
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Custom Automation</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Integration Setup</span>
              </div>
              <div class="feature-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Advanced Reports</span>
              </div>
            </div>
            <button class="nav-button w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 mt-auto"
                    style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important; color: white;">
              Master Features
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuidesQuickNavigation',
})
</script>

<style lang="postcss" scoped>
/* Quick Nav Cards */
.quick-nav-card {
  @apply transition-all duration-300;
}

.quick-nav-card:hover {
  transform: translateY(-8px);
}

.nav-icon-wrapper {
  @apply text-center;
}

.nav-icon-large {
  @apply w-20 h-20 rounded-2xl flex items-center justify-center mx-auto;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.nav-title {
  @apply transition-all duration-300;
}

.quick-nav-card:hover .nav-title {
  transform: scale(1.05);
}

.nav-features {
  @apply space-y-2;
}

.feature-item {
  @apply flex items-center;
}

.nav-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .quick-nav-card {
    text-align: center;
  }
}
</style>