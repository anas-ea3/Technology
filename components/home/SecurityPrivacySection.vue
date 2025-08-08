<template>
  <div class="security-section py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
    <!-- Background Effects -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-3000"></div>
      
      <!-- Matrix-like background effect -->
      <div class="security-grid absolute inset-0 opacity-10">
        <div class="grid-lines"></div>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="badge bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-full inline-block mb-6 border border-white/20">
          <div class="flex items-center justify-center">
            <font-awesome-icon :icon="['fas', 'shield-alt']" class="mr-2" />
            <span class="font-semibold">Enterprise Security</span>
          </div>
        </div>
        
        <h2 class="text-4xl lg:text-5xl font-bold mb-6">
          Your Data is
          <span class="text-gradient bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            100% Secure
          </span>
        </h2>
        
        <p class="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Enterprise-grade security and privacy protection. We understand that your HR data is sensitive, 
          and we've built RadixHR with the highest security standards and UAE compliance requirements.
        </p>
      </div>

      <!-- Security Features Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
        
        <!-- Left Column - Security Visual -->
        <div class="security-visual">
          <div class="security-center">
            <div class="shield-container">
              <div class="shield-outer">
                <div class="shield-inner">
                  <font-awesome-icon :icon="['fas', 'shield-alt']" class="shield-icon" />
                  <div class="shield-pulse"></div>
                </div>
              </div>
            </div>
            
            <!-- Orbiting Security Elements -->
            <div class="security-orbit orbit-1">
              <div class="orbit-item encryption">
                <font-awesome-icon :icon="['fas', 'lock']" />
                <span class="orbit-label">256-bit AES</span>
              </div>
            </div>
            
            <div class="security-orbit orbit-2">
              <div class="orbit-item authentication">
                <font-awesome-icon :icon="['fas', 'key']" />
                <span class="orbit-label">Multi-Factor Auth</span>
              </div>
            </div>
            
            <div class="security-orbit orbit-3">
              <div class="orbit-item compliance">
                <font-awesome-icon :icon="['fas', 'certificate']" />
                <span class="orbit-label">UAE Compliant</span>
              </div>
            </div>
            
            <div class="security-orbit orbit-4">
              <div class="orbit-item backup">
                <font-awesome-icon :icon="['fas', 'cloud']" />
                <span class="orbit-label">Auto Backup</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column - Security Features List -->
        <div class="security-features">
          <div class="feature-category" v-for="category in securityCategories" :key="category.id">
            <div class="category-header" @click="toggleCategory(category.id)" :class="{ active: activeCategoryId === category.id }">
              <div class="category-icon">
                <font-awesome-icon :icon="category.icon" />
              </div>
              <div class="category-info">
                <h3 class="category-title">{{ category.title }}</h3>
                <p class="category-description">{{ category.description }}</p>
              </div>
              <div class="category-toggle">
                <font-awesome-icon :icon="['fas', 'chevron-down']" :class="{ rotated: activeCategoryId === category.id }" />
              </div>
            </div>
            
            <div class="category-details" :class="{ expanded: activeCategoryId === category.id }">
              <div class="details-content">
                <div class="feature-list">
                  <div class="feature-item" v-for="feature in category.features" :key="feature">
                    <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
                    <span>{{ feature }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Compliance & Certifications -->
      <div class="compliance-section mb-20">
        <div class="section-header text-center mb-12">
          <h3 class="text-3xl font-bold mb-4">
            Compliance & 
            <span class="text-gradient bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Certifications
            </span>
          </h3>
          <p class="text-lg text-gray-300">
            We meet and exceed international security standards and local UAE regulations.
          </p>
        </div>

        <div class="compliance-grid">
          <div class="compliance-card">
            <div class="compliance-icon gdpr-icon">
              <font-awesome-icon :icon="['fas', 'user-shield']" />
            </div>
            <h4 class="compliance-title">GDPR Compliant</h4>
            <p class="compliance-desc">Full compliance with European data protection regulations</p>
            <div class="compliance-status verified">
              <font-awesome-icon :icon="['fas', 'check-circle']" />
              <span>Verified</span>
            </div>
          </div>

          <div class="compliance-card">
            <div class="compliance-icon iso-icon">
              <font-awesome-icon :icon="['fas', 'certificate']" />
            </div>
            <h4 class="compliance-title">ISO 27001</h4>
            <p class="compliance-desc">International standard for information security management</p>
            <div class="compliance-status verified">
              <font-awesome-icon :icon="['fas', 'check-circle']" />
              <span>Certified</span>
            </div>
          </div>

          <div class="compliance-card">
            <div class="compliance-icon uae-icon">
              <font-awesome-icon :icon="['fas', 'gavel']" />
            </div>
            <h4 class="compliance-title">UAE Labor Law</h4>
            <p class="compliance-desc">Fully compliant with UAE Federal Labor Law requirements</p>
            <div class="compliance-status verified">
              <font-awesome-icon :icon="['fas', 'check-circle']" />
              <span>Compliant</span>
            </div>
          </div>

          <div class="compliance-card">
            <div class="compliance-icon soc-icon">
              <font-awesome-icon :icon="['fas', 'shield-check']" />
            </div>
            <h4 class="compliance-title">SOC 2 Type II</h4>
            <p class="compliance-desc">Rigorous security controls and data protection measures</p>
            <div class="compliance-status verified">
              <font-awesome-icon :icon="['fas', 'check-circle']" />
              <span>Audited</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Security Statistics -->
      <div class="security-stats">
        <div class="stats-container">
          <div class="stat-card">
            <div class="stat-icon">
              <font-awesome-icon :icon="['fas', 'lock']" />
            </div>
            <div class="stat-content">
              <div class="stat-number">256-bit</div>
              <div class="stat-label">AES Encryption</div>
              <div class="stat-sublabel">Military-grade security</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">
              <font-awesome-icon :icon="['fas', 'eye-slash']" />
            </div>
            <div class="stat-content">
              <div class="stat-number">Zero</div>
              <div class="stat-label">Data Breaches</div>
              <div class="stat-sublabel">Perfect security record</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
            <div class="stat-content">
              <div class="stat-number">99.99%</div>
              <div class="stat-label">Uptime SLA</div>
              <div class="stat-sublabel">Enterprise reliability</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">
              <font-awesome-icon :icon="['fas', 'users-cog']" />
            </div>
            <div class="stat-content">
              <div class="stat-number">24/7</div>
              <div class="stat-label">Security Monitoring</div>
              <div class="stat-sublabel">Continuous protection</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Trust Indicators -->
      <div class="trust-section mt-20">
        <div class="trust-container">
          <div class="trust-header">
            <h3 class="trust-title">Your Privacy Matters</h3>
            <p class="trust-subtitle">We're committed to protecting your sensitive HR data</p>
          </div>
          
          <div class="trust-points">
            <div class="trust-point">
              <div class="trust-icon">
                <font-awesome-icon :icon="['fas', 'user-secret']" />
              </div>
              <div class="trust-content">
                <h4>Data Ownership</h4>
                <p>Your data belongs to you. We never sell or share your information.</p>
              </div>
            </div>

            <div class="trust-point">
              <div class="trust-icon">
                <font-awesome-icon :icon="['fas', 'map-marker-alt']" />
              </div>
              <div class="trust-content">
                <h4>UAE Data Residency</h4>
                <p>All data is stored within UAE borders for compliance and performance.</p>
              </div>
            </div>

            <div class="trust-point">
              <div class="trust-icon">
                <font-awesome-icon :icon="['fas', 'trash-alt']" />
              </div>
              <div class="trust-content">
                <h4>Right to Delete</h4>
                <p>Complete data deletion upon request with full audit trail.</p>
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
  data() {
    return {
      activeCategoryId: 1,
      securityCategories: [
        {
          id: 1,
          icon: ['fas', 'lock'],
          title: 'Data Encryption & Protection',
          description: 'Military-grade encryption for all your sensitive HR data',
          features: [
            'AES-256 encryption for data at rest',
            'TLS 1.3 for data in transit',
            'End-to-end encryption for sensitive documents',
            'Encrypted database storage',
            'Secure key management'
          ]
        },
        {
          id: 2,
          icon: ['fas', 'user-shield'],
          title: 'Access Control & Authentication',
          description: 'Multi-layered security to ensure only authorized access',
          features: [
            'Multi-factor authentication (MFA)',
            'Role-based access control (RBAC)',
            'Single sign-on (SSO) integration',
            'Session timeout controls',
            'IP whitelisting and geolocation restrictions'
          ]
        },
        {
          id: 3,
          icon: ['fas', 'eye'],
          title: 'Monitoring & Audit Trail',
          description: 'Complete visibility into all system activities',
          features: [
            '24/7 security monitoring',
            'Complete audit logs',
            'Real-time threat detection',
            'Automated incident response',
            'Detailed access reporting'
          ]
        },
        {
          id: 4,
          icon: ['fas', 'cloud-upload-alt'],
          title: 'Backup & Recovery',
          description: 'Automated backups with guaranteed data recovery',
          features: [
            'Automated daily backups',
            'Point-in-time recovery',
            'Cross-region backup replication',
            'Disaster recovery planning',
            '99.99% data recovery guarantee'
          ]
        }
      ]
    }
  },
  methods: {
    toggleCategory(categoryId: number) {
      this.activeCategoryId = this.activeCategoryId === categoryId ? 0 : categoryId
    }
  }
})
</script>

<style lang="postcss" scoped>
.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.badge {
  backdrop-filter: blur(10px);
}

.animation-delay-3000 {
  animation-delay: 3s;
}

/* Security Visual */
.security-visual {
  @apply flex justify-center items-center;
  animation: fadeInLeft 1s ease-out;
}

.security-center {
  @apply relative w-80 h-80;
}

.shield-container {
  @apply absolute inset-0 flex items-center justify-center;
}

.shield-outer {
  @apply w-32 h-32 rounded-full flex items-center justify-center relative;
  background: linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(59, 130, 246, 0.2));
  backdrop-filter: blur(20px);
  border: 2px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.shield-inner {
  @apply w-20 h-20 rounded-full flex items-center justify-center relative;
  background: linear-gradient(135deg, #22c55e, #3b82f6);
}

.shield-icon {
  @apply text-3xl text-white;
}

.shield-pulse {
  @apply absolute inset-0 rounded-full;
  background: linear-gradient(135deg, rgba(34, 197, 94, 0.3), rgba(59, 130, 246, 0.3));
  animation: shieldPulse 3s ease-in-out infinite;
}

@keyframes shieldPulse {
  0%, 100% { transform: scale(1); opacity: 0.7; }
  50% { transform: scale(1.2); opacity: 0.3; }
}

/* Security Orbits */
.security-orbit {
  @apply absolute rounded-full border border-white/20;
  animation: orbit 15s linear infinite;
}

.orbit-1 {
  @apply w-52 h-52 top-14 left-14;
  animation-duration: 20s;
}

.orbit-2 {
  @apply w-64 h-64 top-8 left-8;
  animation-duration: 25s;
  animation-direction: reverse;
}

.orbit-3 {
  @apply w-72 h-72 top-2 left-2;
  animation-duration: 30s;
}

.orbit-4 {
  @apply w-80 h-80 inset-0;
  animation-duration: 35s;
  animation-direction: reverse;
}

@keyframes orbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.orbit-item {
  @apply absolute w-12 h-12 rounded-full flex items-center justify-center text-white text-sm;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

.orbit-item.encryption { top: -6px; left: 50%; transform: translateX(-50%); }
.orbit-item.authentication { top: 50%; right: -6px; transform: translateY(-50%); }
.orbit-item.compliance { bottom: -6px; left: 50%; transform: translateX(-50%); }
.orbit-item.backup { top: 50%; left: -6px; transform: translateY(-50%); }

.orbit-label {
  @apply absolute top-14 left-1/2 transform -translate-x-1/2 text-xs text-center whitespace-nowrap font-medium;
}

/* Security Features */
.security-features {
  animation: fadeInRight 1s ease-out;
}

.feature-category {
  @apply mb-6 rounded-2xl overflow-hidden;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.category-header {
  @apply p-6 cursor-pointer transition-all duration-300 flex items-center space-x-4;
}

.category-header:hover {
  background: rgba(255, 255, 255, 0.1);
}

.category-header.active {
  background: rgba(255, 255, 255, 0.15);
}

.category-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center;
  background: linear-gradient(135deg, #22c55e, #3b82f6);
}

.category-info {
  @apply flex-1;
}

.category-title {
  @apply text-lg font-semibold mb-1;
}

.category-description {
  @apply text-sm text-gray-300;
}

.category-toggle {
  @apply transition-transform duration-300;
}

.category-toggle .rotated {
  transform: rotate(180deg);
}

.category-details {
  @apply overflow-hidden transition-all duration-500;
  max-height: 0;
}

.category-details.expanded {
  max-height: 500px;
}

.details-content {
  @apply p-6 pt-0;
}

.feature-list {
  @apply space-y-3;
}

.feature-item {
  @apply flex items-center space-x-3 text-gray-200;
}

.check-icon {
  @apply text-green-400;
}

/* Compliance Grid */
.compliance-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6;
}

.compliance-card {
  @apply p-6 rounded-2xl text-center transition-all duration-300;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.compliance-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.compliance-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4;
}

.gdpr-icon { background: linear-gradient(135deg, #3b82f6, #1d4ed8); }
.iso-icon { background: linear-gradient(135deg, #f59e0b, #d97706); }
.uae-icon { background: linear-gradient(135deg, #10b981, #059669); }
.soc-icon { background: linear-gradient(135deg, #8b5cf6, #7c3aed); }

.compliance-title {
  @apply text-lg font-semibold mb-2;
}

.compliance-desc {
  @apply text-sm text-gray-300 mb-4;
}

.compliance-status {
  @apply flex items-center justify-center space-x-2 text-green-400;
}

.compliance-status.verified {
  @apply text-green-400;
}

/* Security Statistics */
.security-stats {
  animation: fadeInUp 1s ease-out;
  animation-delay: 0.3s;
}

.stats-container {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6;
}

.stat-card {
  @apply flex items-center space-x-4 p-6 rounded-2xl transition-all duration-300;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.stat-card:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: scale(1.05);
}

.stat-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white;
  background: linear-gradient(135deg, #22c55e, #3b82f6);
}

.stat-number {
  @apply text-2xl font-bold;
}

.stat-label {
  @apply text-sm font-medium;
}

.stat-sublabel {
  @apply text-xs text-gray-300;
}

/* Trust Section */
.trust-section {
  @apply text-center;
}

.trust-container {
  @apply max-w-4xl mx-auto;
}

.trust-title {
  @apply text-3xl font-bold mb-4;
}

.trust-subtitle {
  @apply text-lg text-gray-300 mb-12;
}

.trust-points {
  @apply grid grid-cols-1 md:grid-cols-3 gap-8;
}

.trust-point {
  @apply text-center;
}

.trust-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4;
  background: linear-gradient(135deg, #22c55e, #3b82f6);
}

.trust-point h4 {
  @apply text-lg font-semibold mb-2;
}

.trust-point p {
  @apply text-gray-300;
}

/* Background Grid */
.security-grid {
  background-image: 
    linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
}

/* Animations */
@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .security-center {
    @apply w-64 h-64;
  }
  
  .compliance-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
  
  .stats-container {
    @apply grid-cols-1 md:grid-cols-2;
  }
}

@media (max-width: 768px) {
  .security-center {
    @apply w-48 h-48;
  }
  
  .orbit-item {
    @apply w-8 h-8 text-xs;
  }
  
  .orbit-label {
    @apply text-xs;
  }
  
  .compliance-grid {
    @apply grid-cols-1;
  }
  
  .stats-container {
    @apply grid-cols-1;
  }
  
  .stat-card {
    @apply flex-col text-center space-x-0 space-y-3;
  }
  
  .trust-points {
    @apply grid-cols-1;
  }
}
</style>