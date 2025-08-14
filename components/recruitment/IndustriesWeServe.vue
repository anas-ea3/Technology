<template>
  <div class="industries-section bg-gray-50 py-16 lg:py-20">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <font-awesome-icon :icon="['fas', 'industry']" class="mr-2" />
          Industries We Serve
        </div>
        <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Cross-Industry Recruitment Expertise
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Our specialized knowledge across diverse industries enables us to understand unique requirements and find the perfect talent match
        </p>
      </div>

      <!-- Industries Grid -->
      <div class="industries-grid">
        <!-- Technology -->
        <div class="industry-card">
          <div class="industry-header">
            <div class="industry-icon bg-blue-500">
              <font-awesome-icon :icon="['fas', 'laptop-code']" />
            </div>
            <div class="industry-info">
              <h3 class="industry-name">Technology</h3>
              <p class="industry-tagline">Software Development & IT Services</p>
            </div>
          </div>
          <div class="industry-roles">
            <span class="role-tag">Software Engineers</span>
            <span class="role-tag">DevOps Engineers</span>
            <span class="role-tag">Product Managers</span>
            <span class="role-tag">Data Scientists</span>
          </div>
          <div class="industry-stats">
            <div class="stat">
              <span class="stat-number">200+</span>
              <span class="stat-label">Placements</span>
            </div>
            <div class="stat">
              <span class="stat-number">95%</span>
              <span class="stat-label">Success Rate</span>
            </div>
          </div>
        </div>

        <!-- Finance -->
        <div class="industry-card">
          <div class="industry-header">
            <div class="industry-icon bg-green-500">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <div class="industry-info">
              <h3 class="industry-name">Finance & Banking</h3>
              <p class="industry-tagline">Financial Services & Investment</p>
            </div>
          </div>
          <div class="industry-roles">
            <span class="role-tag">Financial Analysts</span>
            <span class="role-tag">Investment Advisors</span>
            <span class="role-tag">Risk Managers</span>
            <span class="role-tag">Compliance Officers</span>
          </div>
          <div class="industry-stats">
            <div class="stat">
              <span class="stat-number">150+</span>
              <span class="stat-label">Placements</span>
            </div>
            <div class="stat">
              <span class="stat-number">92%</span>
              <span class="stat-label">Success Rate</span>
            </div>
          </div>
        </div>

        <!-- Healthcare -->
        <div class="industry-card">
          <div class="industry-header">
            <div class="industry-icon bg-red-500">
              <font-awesome-icon :icon="['fas', 'heartbeat']" />
            </div>
            <div class="industry-info">
              <h3 class="industry-name">Healthcare</h3>
              <p class="industry-tagline">Medical & Healthcare Services</p>
            </div>
          </div>
          <div class="industry-roles">
            <span class="role-tag">Medical Professionals</span>
            <span class="role-tag">Healthcare Administrators</span>
            <span class="role-tag">Nurses</span>
            <span class="role-tag">Specialists</span>
          </div>
          <div class="industry-stats">
            <div class="stat">
              <span class="stat-number">100+</span>
              <span class="stat-label">Placements</span>
            </div>
            <div class="stat">
              <span class="stat-number">98%</span>
              <span class="stat-label">Success Rate</span>
            </div>
          </div>
        </div>

        <!-- Manufacturing -->
        <div class="industry-card">
          <div class="industry-header">
            <div class="industry-icon bg-yellow-500">
              <font-awesome-icon :icon="['fas', 'cogs']" />
            </div>
            <div class="industry-info">
              <h3 class="industry-name">Manufacturing</h3>
              <p class="industry-tagline">Industrial & Production</p>
            </div>
          </div>
          <div class="industry-roles">
            <span class="role-tag">Production Managers</span>
            <span class="role-tag">Quality Engineers</span>
            <span class="role-tag">Operations Directors</span>
            <span class="role-tag">Safety Officers</span>
          </div>
          <div class="industry-stats">
            <div class="stat">
              <span class="stat-number">80+</span>
              <span class="stat-label">Placements</span>
            </div>
            <div class="stat">
              <span class="stat-number">90%</span>
              <span class="stat-label">Success Rate</span>
            </div>
          </div>
        </div>

        <!-- Retail -->
        <div class="industry-card">
          <div class="industry-header">
            <div class="industry-icon bg-purple-500">
              <font-awesome-icon :icon="['fas', 'shopping-cart']" />
            </div>
            <div class="industry-info">
              <h3 class="industry-name">Retail & E-commerce</h3>
              <p class="industry-tagline">Consumer Goods & Services</p>
            </div>
          </div>
          <div class="industry-roles">
            <span class="role-tag">Store Managers</span>
            <span class="role-tag">Merchandisers</span>
            <span class="role-tag">Sales Associates</span>
            <span class="role-tag">Customer Service</span>
          </div>
          <div class="industry-stats">
            <div class="stat">
              <span class="stat-number">120+</span>
              <span class="stat-label">Placements</span>
            </div>
            <div class="stat">
              <span class="stat-number">88%</span>
              <span class="stat-label">Success Rate</span>
            </div>
          </div>
        </div>

        <!-- Education -->
        <div class="industry-card">
          <div class="industry-header">
            <div class="industry-icon bg-indigo-500">
              <font-awesome-icon :icon="['fas', 'graduation-cap']" />
            </div>
            <div class="industry-info">
              <h3 class="industry-name">Education</h3>
              <p class="industry-tagline">Academic & Training Institutions</p>
            </div>
          </div>
          <div class="industry-roles">
            <span class="role-tag">Teachers</span>
            <span class="role-tag">Administrators</span>
            <span class="role-tag">Curriculum Specialists</span>
            <span class="role-tag">Training Managers</span>
          </div>
          <div class="industry-stats">
            <div class="stat">
              <span class="stat-number">60+</span>
              <span class="stat-label">Placements</span>
            </div>
            <div class="stat">
              <span class="stat-number">94%</span>
              <span class="stat-label">Success Rate</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Industry Insights -->
      <div class="insights-section mt-16">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="insights-content">
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
              Industry-Specific Expertise
            </h3>
            <p class="text-lg text-gray-600 mb-8">
              Our deep understanding of industry trends, skill requirements, and market dynamics enables us to provide targeted recruitment solutions that align with your business objectives.
            </p>
            <div class="expertise-list">
              <div class="expertise-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="expertise-icon" />
                <div>
                  <h4 class="expertise-title">Market Intelligence</h4>
                  <p class="expertise-desc">Real-time salary benchmarks and hiring trends</p>
                </div>
              </div>
              <div class="expertise-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="expertise-icon" />
                <div>
                  <h4 class="expertise-title">Compliance Knowledge</h4>
                  <p class="expertise-desc">UAE labor laws and industry regulations</p>
                </div>
              </div>
              <div class="expertise-item">
                <font-awesome-icon :icon="['fas', 'check-circle']" class="expertise-icon" />
                <div>
                  <h4 class="expertise-title">Network Access</h4>
                  <p class="expertise-desc">Extensive industry connections and partnerships</p>
                </div>
              </div>
            </div>
          </div>
          <div class="insights-visual">
            <div class="stats-dashboard">
              <div class="dashboard-header">
                <h4 class="dashboard-title">Recruitment Analytics</h4>
                <div class="status-indicator">
                  <div class="status-dot"></div>
                  <span>Live Data</span>
                </div>
              </div>
              <div class="dashboard-metrics">
                <div class="metric">
                  <div class="metric-value">750+</div>
                  <div class="metric-label">Total Placements</div>
                  <div class="metric-trend">↑ 15% this quarter</div>
                </div>
                <div class="metric">
                  <div class="metric-value">30+</div>
                  <div class="metric-label">Industries Covered</div>
                  <div class="metric-trend">↑ 3 new sectors</div>
                </div>
                <div class="metric">
                  <div class="metric-value">93%</div>
                  <div class="metric-label">Average Success Rate</div>
                  <div class="metric-trend">↑ 2% improvement</div>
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
  name: 'IndustriesWeServe',
})
</script>

<style lang="postcss" scoped>
/* Industries Grid */
.industries-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.industry-card {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.industry-card:nth-child(1) { animation-delay: 0.1s; }
.industry-card:nth-child(2) { animation-delay: 0.2s; }
.industry-card:nth-child(3) { animation-delay: 0.3s; }
.industry-card:nth-child(4) { animation-delay: 0.4s; }
.industry-card:nth-child(5) { animation-delay: 0.5s; }
.industry-card:nth-child(6) { animation-delay: 0.6s; }

.industry-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}

.industry-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.industry-icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  flex-shrink: 0;
}

.industry-info {
  flex: 1;
  min-width: 0;
}

.industry-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.25rem;
}

.industry-tagline {
  color: #6b7280;
  font-size: 0.9rem;
}

.industry-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.role-tag {
  background: #f3f4f6;
  color: #374151;
  padding: 0.5rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.role-tag:hover {
  background: #e5e7eb;
  color: #1f2937;
}

.industry-stats {
  display: flex;
  gap: 2rem;
  padding-top: 1rem;
  border-top: 1px solid #f3f4f6;
}

.stat {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
}

.stat-label {
  color: #6b7280;
  font-size: 0.8rem;
}

/* Insights Section */
.insights-content {
  animation: fadeInLeft 0.8s ease-out 0.8s both;
}

.expertise-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.expertise-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.expertise-icon {
  color: #10b981;
  font-size: 1.25rem;
  margin-top: 0.25rem;
  flex-shrink: 0;
}

.expertise-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.25rem;
}

.expertise-desc {
  color: #6b7280;
  font-size: 0.9rem;
  line-height: 1.5;
}

/* Dashboard Visual */
.insights-visual {
  animation: fadeInRight 0.8s ease-out 1s both;
}

.stats-dashboard {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.dashboard-header {
  display: flex;
  align-items: center;
  justify-content: between;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #f3f4f6;
}

.dashboard-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  flex: 1;
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #10b981;
  font-size: 0.8rem;
  font-weight: 500;
}

.status-dot {
  width: 8px;
  height: 8px;
  background: #10b981;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

.dashboard-metrics {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.metric {
  text-align: center;
  padding: 1.5rem;
  background: #f9fafb;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.metric:hover {
  background: #f3f4f6;
  transform: translateY(-2px);
}

.metric-value {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
  margin-bottom: 0.25rem;
}

.metric-label {
  color: #6b7280;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.metric-trend {
  color: #10b981;
  font-size: 0.8rem;
  font-weight: 500;
}

/* Animations */
@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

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

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Responsive Design */
@media (max-width: 768px) {
  .industries-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    margin-bottom: 3rem;
  }

  .industry-card {
    padding: 1.5rem;
  }

  .industry-header {
    gap: 0.75rem;
  }

  .industry-icon {
    width: 48px;
    height: 48px;
    font-size: 20px;
  }

  .industry-name {
    font-size: 1.1rem;
  }

  .industry-stats {
    gap: 1rem;
  }

  .stat-number {
    font-size: 1.25rem;
  }

  .insights-section {
    margin-top: 3rem;
  }

  .grid.gap-12 {
    gap: 2rem;
  }

  .expertise-item {
    gap: 0.75rem;
  }

  .stats-dashboard {
    padding: 1.5rem;
  }

  .dashboard-metrics {
    gap: 1.5rem;
  }

  .metric {
    padding: 1rem;
  }

  .metric-value {
    font-size: 1.5rem;
  }
}

@media (max-width: 640px) {
  .industries-section {
    padding-top: 3rem;
    padding-bottom: 3rem;
  }

  .text-center.mb-16 {
    margin-bottom: 2rem;
  }

  .industry-header {
    flex-direction: column;
    align-items: flex-start;
    text-align: center;
  }

  .industry-info {
    text-align: center;
    width: 100%;
  }

  .industry-stats {
    justify-content: center;
  }
}
</style>