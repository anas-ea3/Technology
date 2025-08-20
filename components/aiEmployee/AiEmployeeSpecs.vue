<template>
  <div class="ai-specs-section py-20 bg-gradient-to-br from-primary/5 via-white to-primary-light/10">
    <div class="container mx-auto px-4">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block px-6 py-3 rounded-full bg-primary/10 border border-primary/20 mb-6">
          <span class="text-primary font-medium flex items-center">
            <font-awesome-icon :icon="['fas', 'shield']" class="mr-2" />
            Technical Specifications
          </span>
        </div>
        <h2 class="text-4xl lg:text-6xl font-bold mb-6 text-gray-900">
          Enterprise-Grade 
          <span class="bg-clip-text text-transparent" style="background: linear-gradient(135deg, #703a95 0%, #532b6e 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important;">AI Technology</span>
        </h2>
        <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Built on cutting-edge infrastructure with enterprise security, scalability, and performance at its core
        </p>
      </div>
      Security Standards
      <!-- Performance Metrics -->
      <div class="performance-dashboard bg-white rounded-3xl p-8 lg:p-12 mb-16 shadow-xl border border-primary/10">
        <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">Real-Time Performance Metrics</h3>
        
        <div class="metrics-grid grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="metric-card">
            <div class="metric-header">
              <div class="metric-icon response-time">
                <font-awesome-icon :icon="['fas', 'bolt']" />
              </div>
              <div class="metric-trend up">
                <font-awesome-icon :icon="['fas', 'arrow-up']" />
                99.2%
              </div>
            </div>
            <div class="metric-value">{{ responseTime }}ms</div>
            <div class="metric-label">Response Time</div>
            <div class="metric-bar">
              <div class="metric-fill" style="width: 95%"></div>
            </div>
          </div>

          <div class="metric-card">
            <div class="metric-header">
              <div class="metric-icon uptime">
                <font-awesome-icon :icon="['fas', 'server']" />
              </div>
              <div class="metric-trend up">
                <font-awesome-icon :icon="['fas', 'arrow-up']" />
                100%
              </div>
            </div>
            <div class="metric-value">{{ uptime }}%</div>
            <div class="metric-label">Uptime</div>
            <div class="metric-bar">
              <div class="metric-fill" style="width: 99.9%"></div>
            </div>
          </div>

          <div class="metric-card">
            <div class="metric-header">
              <div class="metric-icon accuracy">
                <font-awesome-icon :icon="['fas', 'bullseye']" />
              </div>
              <div class="metric-trend up">
                <font-awesome-icon :icon="['fas', 'arrow-up']" />
                98.5%
              </div>
            </div>
            <div class="metric-value">{{ accuracy }}%</div>
            <div class="metric-label">Accuracy</div>
            <div class="metric-bar">
              <div class="metric-fill" style="width: 99.9%"></div>
            </div>
          </div>

          <div class="metric-card">
            <div class="metric-header">
              <div class="metric-icon throughput">
                <font-awesome-icon :icon="['fas', 'shield']" />
              </div>
              <div class="metric-trend up">
                <font-awesome-icon :icon="['fas', 'arrow-up']" />
                15.3%
              </div>
            </div>
            <div class="metric-value">{{ throughput }}K</div>
            <div class="metric-label">Requests/Hour</div>
            <div class="metric-bar">
              <div class="metric-fill" style="width: 87%"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Technical Architecture -->
      <div class="architecture-section grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <!-- AI Engine Specs -->
        <div class="spec-card">
          <div class="spec-header">
            <div class="spec-icon ai-engine">
              <font-awesome-icon :icon="['fas', 'brain']" />
            </div>
            <h3 class="spec-title">AI Engine</h3>
          </div>
          
          <div class="spec-content">
            <div class="spec-item">
              <span class="spec-label">Model Architecture</span>
              <span class="spec-value">Transformer-based Neural Networks</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Training Data</span>
              <span class="spec-value">10B+ HR-specific parameters</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Processing Speed</span>
              <span class="spec-value">1M+ tokens/second</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Languages Supported</span>
              <span class="spec-value">25+ including Arabic, English</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Learning Capability</span>
              <span class="spec-value">Continuous adaptation</span>
            </div>
          </div>
        </div>

        <!-- Infrastructure Specs -->
        <div class="spec-card">
          <div class="spec-header">
            <div class="spec-icon infrastructure">
              <font-awesome-icon :icon="['fas', 'cloud']" />
            </div>
            <h3 class="spec-title">Infrastructure</h3>
          </div>
          
          <div class="spec-content">
            <div class="spec-item">
              <span class="spec-label">Cloud Platform</span>
              <span class="spec-value">Multi-cloud deployment</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Global Coverage</span>
              <span class="spec-value">15+ data centers worldwide</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Auto-scaling</span>
              <span class="spec-value">Dynamic resource allocation</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Backup & Recovery</span>
              <span class="spec-value">99.999% data durability</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">API Rate Limit</span>
              <span class="spec-value">10,000 requests/minute</span>
            </div>
          </div>
        </div>

        <!-- Security Specs -->
        <div class="spec-card">
          <div class="spec-header">
            <div class="spec-icon security">
              <font-awesome-icon :icon="['fas', 'shield']" />
            </div>
            <h3 class="spec-title">Security & Compliance</h3>
          </div>
          
          <div class="spec-content">
            <div class="spec-item">
              <span class="spec-label">Encryption</span>
              <span class="spec-value">AES-256 at rest, TLS 1.3 in transit</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Certifications</span>
              <span class="spec-value">SOC 2, ISO 27001, GDPR</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Access Control</span>
              <span class="spec-value">Role-based permissions</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Audit Logging</span>
              <span class="spec-value">Complete activity tracking</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Data Residency</span>
              <span class="spec-value">Configurable by region</span>
            </div>
          </div>
        </div>

        <!-- Integration Specs -->
        <div class="spec-card">
          <div class="spec-header">
            <div class="spec-icon integration">
              <font-awesome-icon :icon="['fas', 'plug']" />
            </div>
            <h3 class="spec-title">Integration & APIs</h3>
          </div>
          
          <div class="spec-content">
            <div class="spec-item">
              <span class="spec-label">API Standard</span>
              <span class="spec-value">RESTful APIs with GraphQL</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Webhooks</span>
              <span class="spec-value">Real-time event notifications</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">SSO Integration</span>
              <span class="spec-value">SAML, OAuth 2.0, OpenID</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">HR Systems</span>
              <span class="spec-value">100+ pre-built connectors</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Custom Integrations</span>
              <span class="spec-value">SDK available in 8 languages</span>
            </div>
          </div>
        </div>
      </div>

      <!-- System Requirements -->
      <div class="requirements-section bg-white rounded-3xl p-8 lg:p-12 mb-16 shadow-xl border border-primary/10">
        <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">System Requirements & Compatibility</h3>
        
        <div class="requirements-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="requirement-card">
            <div class="requirement-icon browser">
              <font-awesome-icon :icon="['fas', 'globe']" />
            </div>
            <h4 class="requirement-title">Browser Support</h4>
            <ul class="requirement-list">
              <li>Chrome 90+</li>
              <li>Firefox 88+</li>
              <li>Safari 14+</li>
              <li>Edge 90+</li>
            </ul>
          </div>

          <div class="requirement-card">
            <div class="requirement-icon mobile">
              <font-awesome-icon :icon="['fas', 'mobile']" />
            </div>
            <h4 class="requirement-title">Mobile Platforms</h4>
            <ul class="requirement-list">
              <li>iOS 13+</li>
              <li>Android 8+</li>
              <li>Progressive Web App</li>
              <li>Native apps available</li>
            </ul>
          </div>

          <div class="requirement-card">
            <div class="requirement-icon network">
              <font-awesome-icon :icon="['fas', 'wifi']" />
            </div>
            <h4 class="requirement-title">Network</h4>
            <ul class="requirement-list">
              <li>1 Mbps minimum</li>
              <li>5 Mbps recommended</li>
              <li>Offline mode available</li>
              <li>CDN optimization</li>
            </ul>
          </div>

          <div class="requirement-card">
            <div class="requirement-icon deployment">
              <font-awesome-icon :icon="['fas', 'server']" />
            </div>
            <h4 class="requirement-title">Deployment</h4>
            <ul class="requirement-list">
              <li>Cloud-based (SaaS)</li>
              <li>On-premise option</li>
              <li>Hybrid deployment</li>
              <li>White-label solution</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- SLA & Support -->
      <div class="sla-section bg-gradient-to-r from-primary/10 to-primary-dark/10 rounded-3xl p-8 lg:p-12">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-900 mb-4">Service Level Agreement</h3>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Industry-leading SLA guarantees with comprehensive support across all time zones
          </p>
        </div>

        <div class="sla-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="sla-card">
            <div class="sla-icon">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
            <h4 class="sla-title">Uptime Guarantee</h4>
            <div class="sla-value">99.9%</div>
            <div class="sla-description">
              Monthly uptime with automatic failover and redundancy
            </div>
          </div>

          <div class="sla-card">
            <div class="sla-icon">
              <font-awesome-icon :icon="['fas', 'headset']" />
            </div>
            <h4 class="sla-title">Support Response</h4>
            <div class="sla-value">< 1 hour</div>
            <div class="sla-description">
              Critical issues response time with 24/7 expert support
            </div>
          </div>

          <div class="sla-card">
            <div class="sla-icon">
              <font-awesome-icon :icon="['fas', 'shield']" />
            </div>
            <h4 class="sla-title">Data Protection</h4>
            <div class="sla-value">99.999%</div>
            <div class="sla-description">
              Data durability with automated backups and disaster recovery
            </div>
          </div>
        </div>

        <div class="support-channels mt-12">
          <h4 class="text-xl font-bold text-gray-900 mb-6 text-center">Support Channels</h4>
          <div class="channels-grid grid grid-cols-2 md:grid-cols-4 gap-6">
            <div class="channel-item">
              <font-awesome-icon :icon="['fas', 'phone']" class="channel-icon" />
              <span class="channel-name">24/7 Phone</span>
            </div>
            <div class="channel-item">
              <font-awesome-icon :icon="['fas', 'comments']" class="channel-icon" />
              <span class="channel-name">Live Chat</span>
            </div>
            <div class="channel-item">
              <font-awesome-icon :icon="['fas', 'envelope']" class="channel-icon" />
              <span class="channel-name">Email Support</span>
            </div>
            <div class="channel-item">
              <font-awesome-icon :icon="['fas', 'video']" class="channel-icon" />
              <span class="channel-name">Video Calls</span>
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
  name: 'AiEmployeeSpecs',
  data() {
    return {
      responseTime: 247,
      uptime: 99.9,
      accuracy: 99.9,
      throughput: 156
    }
  },
  mounted() {
    this.animateMetrics()
  },
  methods: {
    animateMetrics() {
      // Simulate real-time metrics with small variations
      setInterval(() => {
        this.responseTime = Math.floor(Math.random() * 50) + 200 // 200-250ms
        this.throughput = Math.floor(Math.random() * 50) + 150 // 150-200K
      }, 3000)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Performance Dashboard */
.metrics-grid {
  @apply relative;
}

.metric-card {
  @apply bg-gray-50 rounded-2xl p-6 transition-all duration-300 relative overflow-hidden;
}

.metric-card:hover {
  @apply bg-white shadow-lg transform translate-y-2;
}

.metric-header {
  @apply flex items-center justify-between mb-4;
}

.metric-icon {
  @apply w-10 h-10 rounded-xl flex items-center justify-center text-white;
}

.response-time {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.uptime {
  background: linear-gradient(135deg, #10b981, #059669);
}

.accuracy {
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
}

.throughput {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.metric-trend {
  @apply flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded;
}

.metric-trend.up {
  @apply text-green-600 bg-green-100;
}

.metric-value {
  @apply text-3xl font-bold text-gray-900 mb-1;
}

.metric-label {
  @apply text-gray-600 text-sm mb-3;
}

.metric-bar {
  @apply w-full h-2 bg-gray-200 rounded-full overflow-hidden;
}

.metric-fill {
  @apply h-full bg-primary rounded-full transition-all duration-1000;
}

/* Spec Cards */
.spec-card {
  @apply bg-white rounded-3xl p-8 shadow-lg border border-gray-100 transition-all duration-300;
}

.spec-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.spec-header {
  @apply flex items-center gap-4 mb-8 pb-6 border-b border-gray-200;
}

.spec-icon {
  @apply w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl;
}

.ai-engine {
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
}

.infrastructure {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.security {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.integration {
  background: linear-gradient(135deg, #10b981, #059669);
}

.spec-title {
  @apply text-2xl font-bold text-gray-900;
}

.spec-content {
  @apply space-y-4;
}

.spec-item {
  @apply flex justify-between items-center py-3 border-b border-gray-100;
}

.spec-item:last-child {
  @apply border-b-0;
}

.spec-label {
  @apply font-semibold text-gray-700;
}

.spec-value {
  @apply text-gray-900 font-medium text-right;
}

/* Requirements */
.requirement-card {
  @apply text-center p-6 rounded-2xl bg-gray-50 transition-all duration-300;
}

.requirement-card:hover {
  @apply bg-white shadow-lg transform translate-y-2;
}

.requirement-icon {
  @apply w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center text-white;
}

.browser {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.mobile {
  background: linear-gradient(135deg, #10b981, #059669);
}

.network {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.deployment {
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
}

.requirement-title {
  @apply text-lg font-bold text-gray-900 mb-4;
}

.requirement-list {
  @apply space-y-2 text-left;
}

.requirement-list li {
  @apply text-gray-600 text-sm flex items-center;
}

.requirement-list li::before {
  content: '✓';
  @apply text-green-500 mr-2 font-bold;
}

/* SLA Section */
.sla-card {
  @apply text-center p-6 bg-white rounded-2xl shadow-lg transition-all duration-300;
}

.sla-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.sla-icon {
  @apply w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white;
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
}

.sla-title {
  @apply text-lg font-bold text-gray-900 mb-2;
}

.sla-value {
  @apply text-3xl font-bold text-primary mb-3;
}

.sla-description {
  @apply text-gray-600 text-sm leading-relaxed;
}

.channels-grid {
  @apply max-w-2xl mx-auto;
}

.channel-item {
  @apply flex flex-col items-center gap-2 p-4 bg-white rounded-xl;
}

.channel-icon {
  @apply text-2xl text-primary;
}

.channel-name {
  @apply text-sm font-semibold text-gray-800;
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .architecture-section {
    @apply grid-cols-1 gap-8;
  }
  
  .metrics-grid {
    @apply grid-cols-2;
  }
  
  .requirements-grid {
    @apply grid-cols-2;
  }
  
  .sla-grid {
    @apply grid-cols-1;
  }
}

@media screen and (max-width: 768px) {
  .ai-specs-section h2 {
    @apply text-3xl;
  }
  
  .performance-dashboard {
    @apply p-4;
  }
  
  .metrics-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .spec-card {
    @apply p-4;
  }
  
  .spec-header {
    @apply flex-col text-center gap-2;
  }
  
  .spec-item {
    @apply flex-col items-start gap-2;
  }
  
  .spec-value {
    @apply text-left;
  }
  
  .requirements-grid {
    @apply grid-cols-1;
  }
  
  .channels-grid {
    @apply grid-cols-2;
  }
}
</style>