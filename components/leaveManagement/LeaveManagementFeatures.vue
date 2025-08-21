<template>
  <div class="leave-features py-20 bg-gray-50 relative overflow-hidden">
    <!-- Background Decorations -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-0 w-full h-full opacity-5">
        <svg class="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern
              id="features-grid"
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
          <rect width="100%" height="100%" fill="url(#features-grid)" />
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Features Section -->
      <div class="features-grid">
        <!-- Feature 1: Easy & Accurate -->
        <div class="feature-section mb-20">
          <div class="grid lg:grid-cols-2 gap-12 items-center">
            <!-- Content Left -->
            <div class="content-section">
              <div class="feature-badge mb-6">
                <div class="flex items-center">
                  <font-awesome-icon
                    :icon="['fas', 'circle-check']"
                    class="mr-2 text-green-500"
                  />
                  <span class="font-semibold text-gray-700"
                    >Easy & Accurate Processing</span
                  >
                </div>
              </div>

              <h2 class="feature-title text-4xl font-bold text-gray-800 mb-6">
                <span class="text-gradient-safe">Easy & Accurate</span>
                Leave Management
              </h2>

              <p
                class="feature-description text-xl text-gray-600 leading-relaxed mb-8"
              >
                The RadixHR leave management system is simple and easy to use.
                With just a few clicks, employees can request vacation or
                time-off from the portal or mobile application. Managers can
                then see the conflicts and employee schedules to approve the
                requests even more quickly. Each action is notified to the
                employee and management that can even be customized to meet your
                company's requirements.
              </p>

              <!-- Key Points -->
              <div class="key-points mb-8">
                <div class="point-item flex items-start mb-4">
                  <div
                    class="point-icon w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      One-Click Requests
                    </h4>
                    <p class="text-gray-600">
                      Submit leave requests with just a few clicks from any
                      device
                    </p>
                  </div>
                </div>
                <div class="point-item flex items-start mb-4">
                  <div
                    class="point-icon w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      Smart Conflict Detection
                    </h4>
                    <p class="text-gray-600">
                      Automatically detect scheduling conflicts and overlapping
                      requests
                    </p>
                  </div>
                </div>
                <div class="point-item flex items-start">
                  <div
                    class="point-icon w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      Custom Notifications
                    </h4>
                    <p class="text-gray-600">
                      Personalized alerts and updates for employees and managers
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Image Right -->
            <div class="image-section">
              <div class="image-wrapper">
                <img
                  src="~/assets/images/leaveManagement-IMG3.png"
                  alt="Easy Leave Request Interface"
                  class="feature-image rounded-2xl shadow-xl"
                />
                <div class="image-overlay"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Feature 2: Customizable Leave Policies -->
        <div class="feature-section mb-20">
          <div class="grid lg:grid-cols-2 gap-12 items-center">
            <!-- Image Left -->
            <div class="image-section lg:order-1">
              <div class="image-wrapper">
                <img
                  src="~/assets/images/leaveManagement-IMG4.png"
                  alt="Customizable Leave Policies Dashboard"
                  class="feature-image rounded-2xl shadow-xl"
                />
                <div class="image-overlay"></div>
              </div>
            </div>

            <!-- Content Right -->
            <div class="content-section lg:order-2">
              <div class="feature-badge mb-6">
                <div class="flex items-center">
                  <font-awesome-icon
                    :icon="['fas', 'shield']"
                    class="mr-2 text-purple-500"
                  />
                  <span class="font-semibold text-gray-700"
                    >Flexible Policy Management</span
                  >
                </div>
              </div>

              <h2 class="feature-title text-4xl font-bold text-gray-800 mb-6">
                <span class="text-gradient-safe">Customizable</span>
                Leave Policies
              </h2>

              <p
                class="feature-description text-xl text-gray-600 leading-relaxed mb-8"
              >
                RadixHR's flexibility allows you to set your own leave policies
                according to the needs of your organization or group of people.
                It is possible to set the leave policy for allocation or accrual
                on our UI. The time for accrual can also be customized.
                Calculations of leave balances are automatic, based on the leave
                policy.
              </p>

              <!-- Key Points -->
              <div class="key-points mb-8">
                <div class="point-item flex items-start mb-4">
                  <div
                    class="point-icon w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      Custom Policy Rules
                    </h4>
                    <p class="text-gray-600">
                      Create policies tailored to your organization's specific
                      needs
                    </p>
                  </div>
                </div>
                <div class="point-item flex items-start mb-4">
                  <div
                    class="point-icon w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      Automatic Balance Calculation
                    </h4>
                    <p class="text-gray-600">
                      Real-time leave balance updates based on your configured
                      policies
                    </p>
                  </div>
                </div>
                <div class="point-item flex items-start">
                  <div
                    class="point-icon w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      Flexible Accrual Settings
                    </h4>
                    <p class="text-gray-600">
                      Configure leave accrual rates and timing to match your
                      policies
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Feature 3: Approval Chain & Integration -->
        <div class="feature-section mb-20">
          <div class="grid lg:grid-cols-2 gap-12 items-center">
            <!-- Content Left -->
            <div class="content-section">
              <div class="feature-badge mb-6">
                <div class="flex items-center">
                  <font-awesome-icon
                    :icon="['fas', 'sitemap']"
                    class="mr-2 text-blue-500"
                  />
                  <span class="font-semibold text-gray-700"
                    >Smart Workflow Management</span
                  >
                </div>
              </div>

              <h2 class="feature-title text-4xl font-bold text-gray-800 mb-6">
                <span class="text-gradient-safe">Approval Chain</span>
                & Third Party Integration
              </h2>

              <p
                class="feature-description text-xl text-gray-600 leading-relaxed mb-8"
              >
                With RadixHR, you have a flexible approval process that can be
                customized to reflect your organization structure. Employees and
                approvers will be notified of each step in the approval process.
                Our flow engine makes it easy to customize the notification or
                approval process action, and we support 100+ external
                integrations.
              </p>

              <!-- Key Points -->
              <div class="key-points mb-8">
                <div class="point-item flex items-start mb-4">
                  <div
                    class="point-icon w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      Multi-Level Approvals
                    </h4>
                    <p class="text-gray-600">
                      Configure approval chains that match your organizational
                      hierarchy
                    </p>
                  </div>
                </div>
                <div class="point-item flex items-start mb-4">
                  <div
                    class="point-icon w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      100+ Integrations
                    </h4>
                    <p class="text-gray-600">
                      Connect with your existing tools and systems seamlessly
                    </p>
                  </div>
                </div>
                <div class="point-item flex items-start">
                  <div
                    class="point-icon w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      Automated Workflows
                    </h4>
                    <p class="text-gray-600">
                      Streamline approval processes with intelligent automation
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Image Right -->
            <div class="image-section">
              <div class="image-wrapper">
                <img
                  src="~/assets/images/leaveManagement-IMG2.png"
                  alt="Approval Chain Workflow"
                  class="feature-image rounded-2xl shadow-xl"
                />
                <div class="image-overlay"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Feature 4: Supporting Documents -->
        <div class="feature-section">
          <div class="grid lg:grid-cols-2 gap-12 items-center">
            <!-- Image Left -->
            <div class="image-section lg:order-1">
              <div class="image-wrapper">
                <img
                  src="~/assets/images/leaveManagement-IMG1.png"
                  alt="Document Management Interface"
                  class="feature-image rounded-2xl shadow-xl"
                />
                <div class="image-overlay"></div>
              </div>
            </div>

            <!-- Content Right -->
            <div class="content-section lg:order-2">
              <div class="feature-badge mb-6">
                <div class="flex items-center">
                  <font-awesome-icon
                    :icon="['fas', 'file-arrow-up']"
                    class="mr-2 text-orange-500"
                  />
                  <span class="font-semibold text-gray-700"
                    >Document Management</span
                  >
                </div>
              </div>

              <h2 class="feature-title text-4xl font-bold text-gray-800 mb-6">
                <span class="text-gradient-safe">Supporting</span>
                Documents
              </h2>

              <p
                class="feature-description text-xl text-gray-600 leading-relaxed mb-8"
              >
                You can upload supporting documents for leave from the leave
                request screen. The leave policy can be customized to enable or
                disable the document and request for leave. Keep all
                documentation organized and easily accessible for both employees
                and HR teams.
              </p>

              <!-- Key Points -->
              <div class="key-points mb-8">
                <div class="point-item flex items-start mb-4">
                  <div
                    class="point-icon w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      Easy Document Upload
                    </h4>
                    <p class="text-gray-600">
                      Drag-and-drop interface for quick document attachments
                    </p>
                  </div>
                </div>
                <div class="point-item flex items-start mb-4">
                  <div
                    class="point-icon w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      Configurable Requirements
                    </h4>
                    <p class="text-gray-600">
                      Set which leave types require supporting documentation
                    </p>
                  </div>
                </div>
                <div class="point-item flex items-start">
                  <div
                    class="point-icon w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center mr-4 mt-1"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'check']"
                      class="text-white text-sm"
                    />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800 mb-1">
                      Secure Storage
                    </h4>
                    <p class="text-gray-600">
                      All documents are stored securely and accessible when
                      needed
                    </p>
                  </div>
                </div>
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
  name: 'LeaveManagementFeatures',
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #9333ea; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #9333ea !important;
    background: none !important;
  }
}

/* Feature Badge */
.feature-badge {
  @apply px-4 py-2 bg-white rounded-full shadow-md border border-gray-200 inline-block;
}

/* Feature Section */
.feature-section {
  opacity: 0;
  transform: translateY(50px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.2s;
}

.feature-section:nth-child(2) {
  animation-delay: 0.4s;
}

.feature-section:nth-child(3) {
  animation-delay: 0.6s;
}

.feature-section:nth-child(4) {
  animation-delay: 0.8s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Feature Title */
.feature-title {
  line-height: 1.2;
}

/* Feature Description */
.feature-description {
  max-width: 600px;
}

/* Point Items */
.point-item {
  opacity: 0;
  transform: translateX(-20px);
  animation: slideInLeft 0.6s ease-out forwards;
}

.point-item:nth-child(1) {
  animation-delay: 1s;
}

.point-item:nth-child(2) {
  animation-delay: 1.2s;
}

.point-item:nth-child(3) {
  animation-delay: 1.4s;
}

@keyframes slideInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Image Section */
.image-section {
  position: relative;
}

.image-wrapper {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.image-wrapper:hover {
  transform: translateY(-8px);
}

.feature-image {
  width: 100%;
  height: auto;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.feature-image:hover {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    45deg,
    rgba(147, 51, 234, 0.1),
    rgba(236, 72, 153, 0.1)
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

.image-wrapper:hover .image-overlay {
  opacity: 1;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .feature-title {
    font-size: 2.5rem;
  }

  .feature-description {
    font-size: 1.1rem;
  }

  .image-section {
    margin-top: 2rem;
  }
}

@media screen and (max-width: 768px) {
  .feature-section {
    margin-bottom: 4rem;
  }

  .feature-title {
    font-size: 2rem;
  }

  .feature-description {
    font-size: 1rem;
    margin-bottom: 2rem;
  }

  .point-item {
    margin-bottom: 1rem;
  }

  .image-section {
    margin-top: 2rem;
  }

  .image-wrapper {
    max-width: 400px;
    margin: 0 auto;
  }
}
</style>
