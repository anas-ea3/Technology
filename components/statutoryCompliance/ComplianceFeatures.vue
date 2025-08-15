<template>
  <section
    class="compliance-features py-20 bg-gray-50 relative overflow-hidden"
  >
    <!-- Background Decorations -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-0 w-full h-full opacity-5">
        <svg class="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern
              id="compliance-features-grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10,0 L 0,0 0,10"
                fill="none"
                stroke="#8B5CF6"
                stroke-width="0.5"
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#compliance-features-grid)"
          />
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'shield-check']"
              class="mr-2 text-white"
            />
            <span class="text-white font-semibold"
              >Compliance Management Features</span
            >
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Comprehensive
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
            >Compliance</span
          >
          Solutions
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Ensure complete statutory compliance with UAE labor laws through our
          automated compliance management system that monitors, reports, and
          alerts on regulatory requirements.
        </p>
      </div>

      <!-- Main Features Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        <!-- Feature 1: Automated Compliance Monitoring -->
        <div class="feature-item flex items-center">
          <div class="feature-content flex-1">
            <div class="feature-header mb-6">
              <div class="feature-icon monitoring-icon">
                <font-awesome-icon :icon="['fas', 'eye']" />
              </div>
              <div class="ai-badge">
                <font-awesome-icon :icon="['fas', 'robot']" />
                <span>AI-Powered</span>
              </div>
            </div>

            <h3 class="feature-title text-3xl font-bold text-gray-800 mb-4">
              Automated Compliance Monitoring
            </h3>
            <p class="feature-description text-gray-600 leading-relaxed mb-6">
              Continuously monitor your organization's compliance with UAE labor
              laws, employment regulations, and statutory requirements. Get
              real-time alerts for any compliance issues and automated
              recommendations for resolution.
            </p>

            <div class="feature-list space-y-3">
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'bell']" />
                </div>
                <span>Real-time compliance alerts</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'chart-line']" />
                </div>
                <span>Compliance score tracking</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'shield-alt']" />
                </div>
                <span>Risk assessment dashboard</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'clipboard-check']" />
                </div>
                <span>Compliance checklist automation</span>
              </div>
            </div>
          </div>

          <div class="feature-image ml-8 flex-shrink-0">
            <div class="image-container">
              <img
                src="~/assets/images/attendance-IMG1.png"
                alt="Compliance Monitoring Dashboard"
                class="feature-img"
              />
              <div class="image-glow"></div>
            </div>
          </div>
        </div>

        <!-- Feature 2: Statutory Reporting -->
        <div class="feature-item flex items-center">
          <div class="feature-image mr-8 flex-shrink-0">
            <div class="image-container">
              <img
                src="~/assets/images/attendance-IMG2.png"
                alt="Statutory Reporting System"
                class="feature-img"
              />
              <div class="image-glow"></div>
            </div>
          </div>

          <div class="feature-content flex-1">
            <div class="feature-header mb-6">
              <div class="feature-icon reporting-icon">
                <font-awesome-icon :icon="['fas', 'file-alt']" />
              </div>
              <div class="ai-badge">
                <font-awesome-icon :icon="['fas', 'magic-wand-sparkles']" />
                <span>Automated</span>
              </div>
            </div>

            <h3 class="feature-title text-3xl font-bold text-gray-800 mb-4">
              Statutory Reporting
            </h3>
            <p class="feature-description text-gray-600 leading-relaxed mb-6">
              Generate all required statutory reports automatically including
              labor card renewals, MOHRE submissions, visa status reports, and
              end-of-service calculations. Ensure timely submission with
              automated scheduling and reminders.
            </p>

            <div class="feature-list space-y-3">
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'calendar-alt']" />
                </div>
                <span>Automated report scheduling</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'file-export']" />
                </div>
                <span>Multiple export formats</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                </div>
                <span>Deadline tracking & reminders</span>
              </div>
              <div class="feature-list-item flex items-center">
                <div class="feature-list-icon">
                  <font-awesome-icon :icon="['fas', 'stamp']" />
                </div>
                <span>Digital signature support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Features Grid -->
      <div
        class="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
      >
        <!-- Labor Law Updates -->
        <div class="feature-card">
          <div class="feature-card-header">
            <div class="feature-card-icon law-icon">
              <font-awesome-icon :icon="['fas', 'balance-scale']" />
            </div>
            <h4 class="feature-card-title">Labor Law Updates</h4>
          </div>
          <p class="feature-card-description">
            Stay current with the latest UAE labor law changes and amendments.
            Automatic system updates ensure your compliance processes remain
            accurate.
          </p>
          <div class="feature-card-list">
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Real-time law updates</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Impact analysis</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Compliance gap identification</span>
            </div>
          </div>
        </div>

        <!-- Document Management -->
        <div class="feature-card">
          <div class="feature-card-header">
            <div class="feature-card-icon document-icon">
              <font-awesome-icon :icon="['fas', 'folder-open']" />
            </div>
            <h4 class="feature-card-title">Document Management</h4>
          </div>
          <p class="feature-card-description">
            Centralized storage and management of all compliance-related
            documents with expiry tracking, renewal alerts, and secure access
            controls.
          </p>
          <div class="feature-card-list">
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Document expiry tracking</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Renewal notifications</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Secure access control</span>
            </div>
          </div>
        </div>

        <!-- Audit Trail -->
        <div class="feature-card">
          <div class="feature-card-header">
            <div class="feature-card-icon audit-icon">
              <font-awesome-icon :icon="['fas', 'search']" />
            </div>
            <h4 class="feature-card-title">Audit Trail</h4>
          </div>
          <p class="feature-card-description">
            Complete audit trail of all compliance activities with timestamped
            records, user activity tracking, and detailed logs for regulatory
            inspections.
          </p>
          <div class="feature-card-list">
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Complete activity logs</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>User action tracking</span>
            </div>
            <div class="feature-card-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Regulatory inspection ready</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center">
        <h3 class="text-3xl font-bold text-gray-800 mb-4">
          Ready to Ensure Complete Compliance?
        </h3>
        <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Eliminate compliance risks and ensure full adherence to UAE labor laws
          with our comprehensive statutory compliance management system.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/contact" class="btn-primary">
            <font-awesome-icon :icon="['fas', 'shield-check']" class="mr-2" />
            Start Compliance Management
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
  name: 'ComplianceFeatures',
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe with Production Fallback */
.text-gradient-safe {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #8b5cf6; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #8b5cf6 !important;
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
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

.monitoring-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.reporting-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.ai-badge {
  @apply flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium;
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
}

.feature-list-item {
  @apply text-gray-700;
}

.feature-list-icon {
  @apply w-8 h-8 rounded-full flex items-center justify-center text-white text-sm mr-3 flex-shrink-0;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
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
    rgba(139, 92, 246, 0.2),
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
  border-color: rgba(139, 92, 246, 0.1);
}

.feature-card:hover {
  transform: translateY(-4px);
  border-color: rgba(139, 92, 246, 0.2);
  box-shadow: 0 20px 40px rgba(139, 92, 246, 0.1);
}

.feature-card-header {
  @apply mb-6;
}

.feature-card-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl mb-4;
}

.law-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.document-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.audit-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.feature-card-title {
  @apply text-xl font-bold text-gray-800 mb-3;
  font-family: 'Rubik', sans-serif;
}

.feature-card-description {
  @apply text-gray-600 leading-relaxed mb-6;
  font-family: 'Asap', sans-serif;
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
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(139, 92, 246, 0.4);
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-gray-700 border-2 transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-color: rgba(139, 92, 246, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(139, 92, 246, 0.4);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Typography matching home page */
h2,
h3,
h4 {
  font-family: 'Rubik', sans-serif;
}

p,
span {
  font-family: 'Asap', sans-serif;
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
