<template>
  <section class="self-service-integrations py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge badge-gradient-integrations text-indigo-600 px-6 py-3 rounded-full inline-block mb-6 border border-indigo-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'plug']"
              class="mr-2 text-indigo-500"
            />
            <span class="font-medium">Seamless Integration</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6">
          Connect with Your
          <span
            class="text-gradient-integrations"
          >
            Existing Systems
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          RadixHR's Self-Service Portal integrates seamlessly with your existing
          business applications, creating a unified digital workplace
          experience.
        </p>
      </div>

      <!-- Integration Diagram -->
      <div class="integration-diagram-container relative">
        <div class="integration-diagram max-w-6xl mx-auto">
          <!-- Central Hub -->
          <div class="central-hub">
            <div class="hub-container" :class="{ 'pulse-active': isVisible }">
              <div class="hub-circle">
                <div class="hub-inner">
                  <div class="hub-logo">
                    <img
                      src="~/assets/logo.svg"
                      alt="RadixHR"
                      class="w-12 h-12"
                    />
                  </div>
                  <div class="hub-title">RadixHR</div>
                  <div class="hub-subtitle">Self-Service</div>
                </div>
              </div>

              <!-- Enhanced Data Flow Animation -->
              <div class="data-flow-ring">
                <!-- Outer dotted circle -->
                <div class="dotted-circle-outer">
                  <svg class="dotted-svg" viewBox="0 0 320 320">
                    <circle
                      class="dotted-path"
                      cx="160"
                      cy="160"
                      r="155"
                      fill="none"
                      stroke="#10b981"
                      stroke-width="3"
                      stroke-dasharray="8 12"
                      :class="{ 'animate-spin-smooth': isVisible }"
                    />
                  </svg>
                </div>
                <!-- Flowing data dots -->
                <div
                  v-for="i in 12"
                  :key="i"
                  class="data-dot"
                  :style="{ '--index': i, '--total': 12 }"
                ></div>
              </div>
            </div>
          </div>

          <!-- Integration Categories -->
          <div class="integration-categories">
            <!-- Business Systems -->
            <div
              class="category-section business-systems"
              :class="{ 'animate-in': isVisible }"
            >
              <h3 class="category-title">Business Systems</h3>
              <div class="integration-items">
                <div
                  class="integration-item erp-item"
                  :style="{ '--delay': '0.2s' }"
                >
                  <div class="item-icon">
                    <font-awesome-icon :icon="['fas', 'chart-bar']" />
                  </div>
                  <div class="item-content">
                    <div class="item-name">ERP Systems</div>
                    <div class="item-description">SAP, Oracle, Microsoft</div>
                  </div>
                  <!-- Enhanced Connection Line -->
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div>
                </div>

                <div
                  class="integration-item accounting-item"
                  :style="{ '--delay': '0.3s' }"
                >
                  <div class="item-icon">
                    <font-awesome-icon :icon="['fas', 'calculator']" />
                  </div>
                  <div class="item-content">
                    <div class="item-name">Accounting</div>
                    <div class="item-description">QuickBooks, Xero, Sage</div>
                  </div>
                  <!-- Enhanced Connection Line -->
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div>
                </div>

                <div
                  class="integration-item crm-item"
                  :style="{ '--delay': '0.4s' }"
                >
                  <div class="item-icon">
                    <font-awesome-icon :icon="['fas', 'users']" />
                  </div>
                  <div class="item-content">
                    <div class="item-name">CRM Systems</div>
                    <div class="item-description">Salesforce, HubSpot</div>
                  </div>
                  <!-- Enhanced Connection Line -->
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Communication Tools -->
            <div
              class="category-section communication-tools"
              :class="{ 'animate-in': isVisible }"
            >
              <h3 class="category-title">Communication</h3>
              <div class="integration-items">
                <div
                  class="integration-item email-item"
                  :style="{ '--delay': '0.5s' }"
                >
                  <div class="item-icon">
                    <font-awesome-icon :icon="['fas', 'envelope']" />
                  </div>
                  <div class="item-content">
                    <div class="item-name">Email Systems</div>
                    <div class="item-description">Outlook, Gmail, Exchange</div>
                  </div>
                  <!-- Enhanced Connection Line -->
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div>
                </div>

                <div
                  class="integration-item slack-item"
                  :style="{ '--delay': '0.6s' }"
                >
                  <div class="item-icon">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg"
                      alt="Slack"
                      class="w-6 h-6"
                    />
                  </div>
                  <div class="item-content">
                    <div class="item-name">Slack</div>
                    <div class="item-description">Team collaboration</div>
                  </div>
                  <!-- Enhanced Connection Line -->
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div>
                </div>

                <div
                  class="integration-item teams-item"
                  :style="{ '--delay': '0.7s' }"
                >
                  <div class="item-icon">
                    <font-awesome-icon :icon="['fab', 'microsoft']" />
                  </div>
                  <div class="item-content">
                    <div class="item-name">Microsoft Teams</div>
                    <div class="item-description">Video & chat</div>
                  </div>
                  <!-- Enhanced Connection Line -->
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Security & Identity -->
            <div
              class="category-section security-identity"
              :class="{ 'animate-in': isVisible }"
            >
              <!-- <h3 class="category-title">Security & Identity</h3> -->
              <div class="integration-items">
                <!-- <div
                  class="integration-item ad-item"
                  :style="{ '--delay': '0.8s' }"
                > -->
                  <!-- <div class="item-icon">
                    <font-awesome-icon :icon="['fas', 'server']" />
                  </div>
                  <div class="item-content">
                    <div class="item-name">Active Directory</div>
                    <div class="item-description">Single sign-on</div>
                  </div>
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div> -->
                <!-- </div> -->

                <div
                  class="integration-item sso-item"
                  :style="{ '--delay': '0.9s' }"
                >
                  <div class="item-icon">
                    <font-awesome-icon :icon="['fas', 'key']" />
                  </div>
                  <div class="item-content">
                    <div class="item-name">SSO Providers</div>
                    <div class="item-description">Azure AD, Okta, Auth0</div>
                  </div>
                  <!-- Enhanced Connection Line -->
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div>
                </div>

                <div
                  class="integration-item ldap-item"
                  :style="{ '--delay': '1.0s' }"
                >
                  <div class="item-icon">
                    <font-awesome-icon :icon="['fas', 'lock']" />
                  </div>
                  <div class="item-content">
                    <div class="item-name">LDAP</div>
                    <div class="item-description">Directory services</div>
                  </div>
                  <!-- Enhanced Connection Line -->
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Time & Attendance -->
            <div
              class="category-section time-attendance"
              :class="{ 'animate-in': isVisible }"
            >
              <!-- <h3 class="category-title">Time & Attendance11</h3> -->
              <div class="integration-items">
                <!-- <div
                  class="integration-item biometric-item"
                  :style="{ '--delay': '1.1s' }"
                >
                  <div class="item-icon">
                    <font-awesome-icon :icon="['fas', 'fingerprint']" />
                  </div>
                  <div class="item-content">
                    <div class="item-name">Biometric Systems</div>
                    <div class="item-description">
                      Fingerprint, facial recognition
                    </div>
                  </div>
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div>
                </div> -->

                <div
                  class="integration-item card-item"
                  :style="{ '--delay': '1.2s' }"
                >
                  <div class="item-icon">
                    <font-awesome-icon :icon="['fas', 'id-card']" />
                  </div>
                  <div class="item-content">
                    <div class="item-name">Card Readers</div>
                    <div class="item-description">RFID, magnetic stripe</div>
                  </div>
                  <!-- Enhanced Connection Line -->
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div>
                </div>

                <div
                  class="integration-item mobile-item"
                  :style="{ '--delay': '1.3s' }"
                >
                  <div class="item-icon">
                    <font-awesome-icon :icon="['fas', 'mobile']" />
                  </div>
                  <div class="item-content">
                    <div class="item-name">Mobile Apps</div>
                    <div class="item-description">GPS-based check-in</div>
                  </div>
                  <!-- Enhanced Connection Line -->
                  <div class="connection-line line-to-center">
                    <div class="flowing-dots">
                      <div class="flow-dot dot-1"></div>
                      <div class="flow-dot dot-2"></div>
                      <div class="flow-dot dot-3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Integration Benefits -->
      <div class="integration-benefits mt-20">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">
            Integration Benefits
          </h3>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Seamless connectivity reduces complexity and maximizes the value of
            your existing technology investments.
          </p>
        </div>

        <div
          class="benefits-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <div class="benefit-item text-center">
            <div
              class="benefit-icon benefit-icon-sync w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl"
            >
              <font-awesome-icon :icon="['fas', 'rotate']" />
            </div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              Real-time Sync
            </h4>
            <p class="text-gray-600 text-sm">
              Automatic data synchronization across all connected systems
            </p>
          </div>

          <div class="benefit-item text-center">
            <div
              class="benefit-icon benefit-icon-security w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl"
            >
              <font-awesome-icon :icon="['fas', 'lock']" />
            </div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              Secure APIs
            </h4>
            <p class="text-gray-600 text-sm">
              Enterprise-grade security with encrypted data transmission
            </p>
          </div>

          <div class="benefit-item text-center">
            <div
              class="benefit-icon benefit-icon-setup w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl"
            >
              <font-awesome-icon :icon="['fas', 'gears']" />
            </div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">Easy Setup</h4>
            <p class="text-gray-600 text-sm">
              Pre-built connectors and guided configuration wizards
            </p>
          </div>

          <div class="benefit-item text-center">
            <div
              class="benefit-icon benefit-icon-analytics w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl"
            >
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">
              Unified Analytics
            </h4>
            <p class="text-gray-600 text-sm">
              Consolidated reporting across all integrated platforms
            </p>
          </div>
        </div>
      </div>

      <!-- Technical Specifications -->
      <div
        class="technical-specs mt-20 bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl border border-gray-200"
      >
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">
            Technical Specifications
          </h3>
          <p class="text-lg text-gray-600">
            Built on modern, scalable architecture with industry standards
          </p>
        </div>

        <div
          class="specs-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <div class="spec-item">
            <div class="spec-header flex items-center mb-4">
              <font-awesome-icon
                :icon="['fas', 'cloud']"
                class="text-blue-500 text-xl mr-3"
              />
              <h4 class="text-lg font-semibold text-gray-800">
                API Architecture
              </h4>
            </div>
            <div class="spec-details space-y-2">
              <div class="spec-line">RESTful APIs</div>
              <div class="spec-line">GraphQL Support</div>
              <div class="spec-line">Webhook Integration</div>
              <div class="spec-line">Rate Limiting</div>
            </div>
          </div>

          <div class="spec-item">
            <div class="spec-header flex items-center mb-4">
              <font-awesome-icon
                :icon="['fas', 'shield-alt']"
                class="text-green-500 text-xl mr-3"
              />
              <h4 class="text-lg font-semibold text-gray-800">
                Security Standards
              </h4>
            </div>
            <div class="spec-details space-y-2">
              <div class="spec-line">OAuth 2.0 / OIDC</div>
              <div class="spec-line">TLS 1.3 Encryption</div>
              <div class="spec-line">GDPR Compliant</div>
              <div class="spec-line">ISO 27001 Certified</div>
            </div>
          </div>

          <div class="spec-item">
            <div class="spec-header flex items-center mb-4">
              <font-awesome-icon
                :icon="['fas', 'server']"
                class="text-purple-500 text-xl mr-3"
              />
              <h4 class="text-lg font-semibold text-gray-800">Data Format</h4>
            </div>
            <div class="spec-details space-y-2">
              <div class="spec-line">JSON/XML Support</div>
              <div class="spec-line">CSV Import/Export</div>
              <div class="spec-line">SFTP File Transfer</div>
              <div class="spec-line">Real-time Streaming</div>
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
  name: 'SelfServiceIntegrations',
  data() {
    return {
      isVisible: false,
      activeConnection: 0,
      connectionInterval: null as NodeJS.Timeout | null,
    }
  },
  mounted() {
    this.observeVisibility()
    this.startConnectionAnimation()
  },
  beforeDestroy() {
    this.stopConnectionAnimation()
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
    startConnectionAnimation() {
      this.connectionInterval = setInterval(() => {
        this.activeConnection = (this.activeConnection + 1) % 4
      }, 2000)
    },
    stopConnectionAnimation() {
      if (this.connectionInterval) {
        clearInterval(this.connectionInterval)
        this.connectionInterval = null
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Integration Diagram Container */
.integration-diagram-container {
  min-height: 600px;
  position: relative;
}

.integration-diagram {
  position: relative;
  height: 600px;
  margin: 0 auto;
}

/* Central Hub */
.central-hub {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
}

.hub-container {
  position: relative;
  width: 200px;
  height: 200px;
}

.hub-container.pulse-active {
  animation: hub-pulse 3s ease-in-out infinite;
}

@keyframes hub-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.hub-circle {
  width: 200px;
  height: 200px;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 20px 40px rgba(79, 70, 229, 0.3);
  position: relative;
  overflow: hidden;
}

.hub-circle::before {
  content: '';
  position: absolute;
  inset: -2px;
  background: linear-gradient(45deg, #4f46e5, #7c3aed, #ec4899, #4f46e5);
  border-radius: 50%;
  z-index: -1;
  animation: rotate-gradient 3s linear infinite;
}

@keyframes rotate-gradient {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.hub-inner {
  text-align: center;
  color: white;
}

.hub-logo {
  margin-bottom: 0.5rem;
  filter: brightness(0) invert(1);
}

.hub-title {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.hub-subtitle {
  font-size: 0.875rem;
  opacity: 0.9;
}

/* Enhanced Data Flow Animation */
.data-flow-ring {
  position: absolute;
  inset: -60px;
  border-radius: 50%;
  pointer-events: none;
}

/* Dotted Circle Animation */
.dotted-circle-outer {
  position: absolute;
  inset: 0;
  border-radius: 50%;
}

.dotted-svg {
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
}

.dotted-path {
  transform-origin: center;
  animation: spin-smooth 15s linear infinite;
  filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.4));
}

.dotted-path.animate-spin-smooth {
  animation-play-state: running;
}

@keyframes spin-smooth {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Flowing Data Dots */
.data-dot {
  position: absolute;
  width: 6px;
  height: 6px;
  background: radial-gradient(circle, #10b981, #059669);
  border-radius: 50%;
  box-shadow: 0 0 12px rgba(16, 185, 129, 0.6), inset 0 0 4px rgba(255, 255, 255, 0.3);
  animation: orbit-smooth 8s linear infinite;
  animation-delay: calc(var(--index) * (8s / var(--total)));
  opacity: 0;
}

@keyframes orbit-smooth {
  0% {
    transform: rotate(calc(var(--index) * (360deg / var(--total)))) translateX(155px) rotate(calc(-1 * var(--index) * (360deg / var(--total))));
    opacity: 0;
    scale: 0.8;
  }
  5%, 95% {
    opacity: 1;
    scale: 1;
  }
  100% {
    transform: rotate(calc(var(--index) * (360deg / var(--total)) + 360deg)) translateX(155px) rotate(calc(-1 * var(--index) * (360deg / var(--total)) - 360deg));
    opacity: 0;
    scale: 0.8;
  }
}

/* Integration Categories */
.integration-categories {
  position: relative;
  width: 100%;
  height: 100%;
}

.category-section {
  position: absolute;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.category-section.animate-in {
  opacity: 1;
  transform: translateY(0);
}

.business-systems {
  top: 5%;
  left: 2%;
  max-width: 300px;
}

.communication-tools {
  top: 5%;
  right: 2%;
  max-width: 300px;
}

.security-identity {
  bottom: 5%;
  left: 2%;
  max-width: 300px;
}

.time-attendance {
  bottom: 5%;
  right: 2%;
  max-width: 300px;
}

.category-title {
  @apply text-lg font-bold text-gray-800 mb-4 text-center;
}

.integration-items {
  @apply space-y-4;
  width: 100%;
  max-width: 280px;
  min-width: 240px;
}

/* Integration Items */
.integration-item {
  @apply bg-white p-4 rounded-xl shadow-lg border border-gray-200 flex items-center transition-all duration-500;
  position: relative;
  opacity: 0;
  transform: translateX(-20px);
  animation: item-slide-in 0.8s ease-out forwards;
  animation-delay: var(--delay);
}

@keyframes item-slide-in {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.integration-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.item-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center mr-4 flex-shrink-0 text-white;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.erp-item .item-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}
.accounting-item .item-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}
.crm-item .item-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}
.email-item .item-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}
.slack-item .item-icon {
  background: linear-gradient(135deg, #4ade80, #22c55e);
}
.teams-item .item-icon {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
}
.ad-item .item-icon {
  background: linear-gradient(135deg, #6366f1, #4f46e5);
}
.sso-item .item-icon {
  background: linear-gradient(135deg, #ec4899, #db2777);
}
.ldap-item .item-icon {
  background: linear-gradient(135deg, #14b8a6, #0d9488);
}
.biometric-item .item-icon {
  background: linear-gradient(135deg, #f97316, #ea580c);
}
.card-item .item-icon {
  background: linear-gradient(135deg, #84cc16, #65a30d);
}
.mobile-item .item-icon {
  background: linear-gradient(135deg, #a855f7, #9333ea);
}

.item-content {
  flex: 1;
}

.item-name {
  @apply font-semibold text-gray-800 text-sm mb-1;
}

.item-description {
  @apply text-xs text-gray-500;
}

/* Enhanced Connection Lines */
.connection-line {
  position: absolute;
  top: 50%;
  width: 60px;
  height: 3px;
  transform: translateY(-50%);
  background: linear-gradient(90deg, transparent 20%, #10b981 50%, transparent 80%);
  border-radius: 2px;
  overflow: hidden;
  opacity: 0;
  animation: line-appear 1s ease-out forwards;
  animation-delay: calc(var(--delay) + 0.8s);
}

.business-systems .connection-line,
.security-identity .connection-line {
  right: -70px;
}

.communication-tools .connection-line,
.time-attendance .connection-line {
  left: -70px;
}

@keyframes line-appear {
  to {
    opacity: 1;
  }
}

/* Flowing Dots in Connection Lines */
.flowing-dots {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
}

.flow-dot {
  width: 4px;
  height: 4px;
  background: #10b981;
  border-radius: 50%;
  box-shadow: 0 0 6px rgba(16, 185, 129, 0.6);
  animation: flow-pulse 2s ease-in-out infinite;
}

.flow-dot.dot-1 {
  animation-delay: 0s;
}

.flow-dot.dot-2 {
  animation-delay: 0.3s;
}

.flow-dot.dot-3 {
  animation-delay: 0.6s;
}

@keyframes flow-pulse {
  0%, 100% {
    opacity: 0.3;
    scale: 0.8;
  }
  50% {
    opacity: 1;
    scale: 1.2;
  }
}

/* Enhanced API Connection Lines */
.api-connections {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.connection-svg {
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
}

.connection-path {
  fill: none;
  stroke: rgba(16, 185, 129, 0.4);
  stroke-width: 2;
  stroke-dasharray: 8 4;
  stroke-linecap: round;
  opacity: 0.6;
  transition: all 0.8s ease;
  filter: drop-shadow(0 0 4px rgba(16, 185, 129, 0.3));
}

.connection-path.active {
  stroke: rgba(16, 185, 129, 0.9);
  stroke-width: 3;
  opacity: 1;
  animation: path-flow 3s ease-in-out infinite;
  filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.6));
}

.business-path.active {
  stroke: rgba(59, 130, 246, 0.9);
  filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.6));
}

.communication-path.active {
  stroke: rgba(239, 68, 68, 0.9);
  filter: drop-shadow(0 0 8px rgba(239, 68, 68, 0.6));
}

.security-path.active {
  stroke: rgba(139, 92, 246, 0.9);
  filter: drop-shadow(0 0 8px rgba(139, 92, 246, 0.6));
}

.attendance-path.active {
  stroke: rgba(245, 158, 11, 0.9);
  filter: drop-shadow(0 0 8px rgba(245, 158, 11, 0.6));
}

@keyframes path-flow {
  0% {
    stroke-dashoffset: 0;
  }
  100% {
    stroke-dashoffset: -24;
  }
}

/* Benefits Section */
.benefit-item {
  opacity: 0;
  transform: translateY(30px);
  animation: benefit-appear 0.8s ease-out forwards;
}

.benefit-item:nth-child(1) {
  animation-delay: 0.2s;
}
.benefit-item:nth-child(2) {
  animation-delay: 0.4s;
}
.benefit-item:nth-child(3) {
  animation-delay: 0.6s;
}
.benefit-item:nth-child(4) {
  animation-delay: 0.8s;
}

@keyframes benefit-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.benefit-item:hover .benefit-icon {
  transform: scale(1.1) rotate(10deg);
}

.benefit-icon {
  transition: all 0.3s ease;
}

/* Technical Specs */
.spec-item {
  @apply bg-white p-6 rounded-2xl border border-gray-200 transition-all duration-300;
}

.spec-item:hover {
  @apply shadow-lg transform -translate-y-2;
}

.spec-line {
  @apply text-sm text-gray-600 flex items-center;
}

.spec-line::before {
  content: '•';
  @apply text-green-500 mr-2;
}

/* Production-Safe Gradients */
.badge-gradient-integrations {
  background: linear-gradient(135deg, #e0e7ff, #f3e8ff);
  background: -webkit-linear-gradient(135deg, #e0e7ff, #f3e8ff);
  background: -moz-linear-gradient(135deg, #e0e7ff, #f3e8ff);
}

.text-gradient-integrations {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  background: -webkit-linear-gradient(135deg, #4f46e5, #7c3aed);
  background: -moz-linear-gradient(135deg, #4f46e5, #7c3aed);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  /* Fallback color */
  color: #4f46e5;
}

/* Benefit Icon Gradients */
.benefit-icon-sync {
  background: linear-gradient(135deg, #3b82f6, #4f46e5);
  background: -webkit-linear-gradient(135deg, #3b82f6, #4f46e5);
  background: -moz-linear-gradient(135deg, #3b82f6, #4f46e5);
}

.benefit-icon-security {
  background: linear-gradient(135deg, #10b981, #059669);
  background: -webkit-linear-gradient(135deg, #10b981, #059669);
  background: -moz-linear-gradient(135deg, #10b981, #059669);
}

.benefit-icon-setup {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  background: -webkit-linear-gradient(135deg, #8b5cf6, #7c3aed);
  background: -moz-linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.benefit-icon-analytics {
  background: linear-gradient(135deg, #f97316, #dc2626);
  background: -webkit-linear-gradient(135deg, #f97316, #dc2626);
  background: -moz-linear-gradient(135deg, #f97316, #dc2626);
}

/* Ensure gradient works in all browsers */
@supports not (-webkit-background-clip: text) {
  .text-gradient-integrations {
    color: #4f46e5;
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .integration-diagram {
    height: 900px;
    padding: 2rem 1rem;
  }

  .category-section {
    position: relative;
    margin-bottom: 4rem;
    max-width: none;
  }

  .business-systems,
  .communication-tools,
  .security-identity,
  .time-attendance {
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    bottom: auto;
    transform: none;
    margin: 0 auto;
  }

  .integration-items {
    width: 100%;
    max-width: 500px;
    margin: 0 auto;
  }

  .central-hub {
    position: relative;
    top: auto;
    left: auto;
    transform: none;
    display: flex;
    justify-content: center;
    margin: 3rem 0;
    order: 1;
  }

  .integration-categories {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }

  .connection-line {
    display: none;
  }

  .api-connections {
    display: none;
  }

  .data-flow-ring {
    inset: -40px;
  }

  .dotted-path {
    animation-duration: 20s;
  }

  .benefits-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }

  .specs-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }
}

@media screen and (max-width: 768px) {
  .integration-diagram {
    height: auto;
    min-height: 600px;
  }

  .hub-container {
    width: 120px;
    height: 120px;
  }

  .hub-circle {
    width: 120px;
    height: 120px;
  }

  .data-flow-ring {
    inset: -30px;
  }

  .data-dot {
    width: 4px;
    height: 4px;
  }

  .integration-item {
    @apply p-4 text-sm;
  }

  .item-icon {
    @apply w-8 h-8 mr-3;
  }

  .item-name {
    @apply text-xs;
  }

  .item-description {
    @apply text-xs;
  }

  .category-title {
    @apply text-base mb-3;
  }

  .integration-items {
    max-width: 320px;
  }

  .technical-specs {
    @apply p-6;
  }

  .specs-grid {
    @apply grid-cols-1;
  }

  .dotted-svg {
    animation-duration: 25s;
  }
}
</style>
