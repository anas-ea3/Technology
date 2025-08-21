<template>
  <div class="security-hero-section relative overflow-hidden">
    <!-- Hero Background Image -->
    <div class="security-hero-container">
      <div class="hero-image-side">
        <img 
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
          alt="Enterprise Security Infrastructure"
          class="hero-bg-image"
        />
        <div class="hero-image-overlay"></div>
      </div>

      <!-- Content Overlay -->
      <div class="hero-content-overlay">
        <div class="container mx-auto px-4 xl:px-6 h-full">
          <div class="content-wrapper">
            <!-- Left Content -->
            <div class="hero-text-content">
              <div class="security-badge">
                <font-awesome-icon :icon="['fas', 'shield-halved']" />
                <span>Enterprise Security</span>
              </div>
              
              <h2 class="hero-title">
                Your Data is 
                <span class="title-highlight">100% Secure</span>
              </h2>
              
              <p class="hero-description">
                Enterprise-grade security with military-level encryption, UAE compliance, and zero-trust architecture. Your sensitive HR data is protected by the same security standards used by Fortune 500 companies.
              </p>

              <!-- Key Security Features -->
              <div class="security-highlights">
                <div class="highlight-item">
                  <div class="highlight-icon">
                    <font-awesome-icon :icon="['fas', 'lock']" />
                  </div>
                  <div class="highlight-content">
                    <h4>256-bit AES Encryption</h4>
                    <p>Military-grade encryption for all data at rest and in transit</p>
                  </div>
                </div>

                <div class="highlight-item">
                  <div class="highlight-icon">
                    <font-awesome-icon :icon="['fas', 'user-shield']" />
                  </div>
                  <div class="highlight-content">
                    <h4>Multi-Factor Authentication</h4>
                    <p>Advanced identity verification with biometric support</p>
                  </div>
                </div>

                <div class="highlight-item">
                  <div class="highlight-icon">
                    <font-awesome-icon :icon="['fas', 'certificate']" />
                  </div>
                  <div class="highlight-content">
                    <h4>UAE Compliance</h4>
                    <p>Full compliance with UAE Labor Law and data residency requirements</p>
                  </div>
                </div>
              </div>

              <!-- Security Stats -->
              <div class="security-stats-inline">
                <div class="stat-item">
                  <div class="stat-value">99.99%</div>
                  <div class="stat-label">Uptime SLA</div>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-item">
                  <div class="stat-value">Zero</div>
                  <div class="stat-label">Data Breaches</div>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-item">
                  <div class="stat-value">24/7</div>
                  <div class="stat-label">Monitoring</div>
                </div>
              </div>
            </div>

            <!-- Right Content - Certifications -->
            <div class="certifications-panel">
              <div class="panel-header">
                <h3>Security Certifications</h3>
                <p>Trusted by enterprises worldwide</p>
              </div>

              <div class="certifications-grid">
                <div class="cert-card">
                  <div class="cert-icon gdpr">
                    <font-awesome-icon :icon="['fas', 'user-shield']" />
                  </div>
                  <div class="cert-info">
                    <h4>GDPR Compliant</h4>
                    <p>European data protection standards</p>
                    <div class="cert-status verified">
                      <font-awesome-icon :icon="['fas', 'circle-check']" />
                      <span>Verified</span>
                    </div>
                  </div>
                </div>

                <div class="cert-card">
                  <div class="cert-icon iso">
                    <font-awesome-icon :icon="['fas', 'certificate']" />
                  </div>
                  <div class="cert-info">
                    <h4>ISO 27001</h4>
                    <p>Information security management</p>
                    <div class="cert-status certified">
                      <font-awesome-icon :icon="['fas', 'award']" />
                      <span>Certified</span>
                    </div>
                  </div>
                </div>

                <div class="cert-card">
                  <div class="cert-icon soc">
                    <font-awesome-icon :icon="['fas', 'shield']" />
                  </div>
                  <div class="cert-info">
                    <h4>SOC 2 Type II</h4>
                    <p>Rigorous security controls</p>
                    <div class="cert-status audited">
                      <font-awesome-icon :icon="['fas', 'eye']" />
                      <span>Audited</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Trust Indicators -->
              <div class="trust-indicators">
                <div class="trust-item">
                  <font-awesome-icon :icon="['fas', 'database']" />
                  <span>UAE Data Residency</span>
                </div>
                <div class="trust-item">
                  <font-awesome-icon :icon="['fas', 'user-secret']" />
                  <span>Zero Data Sharing</span>
                </div>
                <div class="trust-item">
                  <font-awesome-icon :icon="['fas', 'cloud']" />
                  <span>Automated Backups</span>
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
  name: 'SecurityPrivacySection',
})
</script>

<style lang="postcss" scoped>
/* Hero Section */
.security-hero-section {
  @apply relative;
  min-height: 140vh;
}

.security-hero-container {
  @apply relative w-full h-full;
  min-height: 140vh;
}

/* Hero Background Image */
.hero-image-side {
  @apply absolute inset-0 w-full h-full;
}

.hero-bg-image {
  @apply w-full h-full object-cover;
}

.hero-image-overlay {
  @apply absolute inset-0;
  background: linear-gradient(
    135deg,
    rgba(0, 0, 0, 0.85) 0%,
    rgba(0, 0, 0, 0.6) 40%,
    rgba(59, 130, 246, 0.4) 70%,
    rgba(139, 92, 246, 0.5) 100%
  );
}

/* Content Overlay */
.hero-content-overlay {
  @apply absolute inset-0 z-10 py-20;
  display: flex;
  align-items: center;
}

.content-wrapper {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-12 items-start w-full;
}

/* Left Content - Main Text */
.hero-text-content {
  @apply lg:col-span-2 text-white;
}

.security-badge {
  @apply inline-flex items-center space-x-3 px-6 py-3 rounded-full mb-8;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #10b981;
  font-weight: 600;
}

.hero-title {
  @apply text-4xl lg:text-6xl font-bold mb-8 leading-tight;
  color: white;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.title-highlight {
  background: linear-gradient(135deg, #10b981, #3b82f6, #8b5cf6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-description {
  @apply text-xl lg:text-2xl mb-12 leading-relaxed;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

/* Security Highlights */
.security-highlights {
  @apply space-y-6 mb-12;
}

.highlight-item {
  @apply flex items-start space-x-4;
}

.highlight-icon {
  @apply w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #10b981;
  font-size: 20px;
}

.highlight-content h4 {
  @apply text-xl font-bold mb-2;
  color: white;
}

.highlight-content p {
  @apply text-lg leading-relaxed;
  color: rgba(255, 255, 255, 0.8);
}

/* Security Stats Inline */
.security-stats-inline {
  @apply flex items-center space-x-8;
}

.stat-item {
  @apply text-center;
}

.stat-value {
  @apply text-3xl lg:text-4xl font-bold;
  background: linear-gradient(135deg, #10b981, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat-label {
  @apply text-sm font-semibold mt-1;
  color: rgba(255, 255, 255, 0.8);
}

.stat-divider {
  @apply w-px h-12 bg-white/20;
}

/* Right Content - Certifications Panel */
.certifications-panel {
  @apply lg:col-span-1;
}

.panel-header {
  @apply mb-8 text-center pt-4;
}

.panel-header h3 {
  @apply text-2xl font-bold mb-2;
  color: white;
}

.panel-header p {
  @apply text-lg;
  color: rgba(255, 255, 255, 0.8);
}

/* Certifications Grid */
.certifications-grid {
  @apply space-y-4 mb-8;
}

.cert-card {
  @apply p-6 rounded-2xl transition-all duration-300;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.cert-card:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-2px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.cert-card {
  @apply flex items-start space-x-4;
}

.cert-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl flex-shrink-0;
}

.cert-icon.gdpr {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.cert-icon.iso {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.cert-icon.soc {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.cert-info h4 {
  @apply text-lg font-bold mb-1;
  color: white;
}

.cert-info p {
  @apply text-sm mb-3;
  color: rgba(255, 255, 255, 0.7);
}

.cert-status {
  @apply flex items-center space-x-2 text-xs font-semibold;
}

.cert-status.verified {
  color: #10b981;
}

.cert-status.certified {
  color: #f59e0b;
}

.cert-status.audited {
  color: #8b5cf6;
}

/* Trust Indicators */
.trust-indicators {
  @apply space-y-4;
}

.trust-item {
  @apply flex items-center space-x-3 p-3 rounded-lg;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}

.trust-item svg {
  @apply text-green-400;
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .content-wrapper {
    @apply grid-cols-1 gap-8;
  }

  .hero-title {
    @apply text-3xl lg:text-5xl;
  }

  .hero-description {
    @apply text-lg lg:text-xl mb-8;
  }

  .security-highlights {
    @apply mb-8;
  }

  .security-stats-inline {
    @apply space-x-6;
  }

  .stat-value {
    @apply text-2xl lg:text-3xl;
  }
}

@media (max-width: 768px) {
  .security-hero-section {
    @apply py-16;
    min-height: auto;
  }

  .hero-content-overlay {
    @apply relative;
    min-height: auto;
  }

  .hero-title {
    @apply text-3xl mb-6;
  }

  .hero-description {
    @apply text-lg mb-8;
  }

  .highlight-item {
    @apply space-x-3;
  }

  .highlight-icon {
    @apply w-12 h-12 text-lg;
  }

  .highlight-content h4 {
    @apply text-lg;
  }

  .highlight-content p {
    @apply text-base;
  }

  .security-stats-inline {
    @apply flex-wrap justify-center space-x-0 space-y-4;
  }

  .stat-divider {
    @apply hidden;
  }

  .certifications-grid {
    @apply space-y-3;
  }

  .cert-card {
    @apply p-4;
  }

  .trust-indicators {
    @apply space-y-3;
  }
}

@media (max-width: 480px) {
  .hero-title {
    @apply text-2xl;
  }

  .hero-description {
    @apply text-base;
  }

  .security-badge {
    @apply px-4 py-2 text-sm;
  }

  .highlight-content h4 {
    @apply text-base;
  }

  .highlight-content p {
    @apply text-sm;
  }

  .stat-value {
    @apply text-xl;
  }

  .panel-header h3 {
    @apply text-xl;
  }
}
</style>
