<template>
  <section class="performance-metrics-section">
    <div class="container mx-auto px-4 xl:px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="badge bg-red-100 text-red-800 px-4 py-2 rounded-full inline-block mb-6"
          >
            <h5 class="text-sm font-semibold">Performance Metrics & KPIs</h5>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Performance Metrics and KPIs
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Essential metrics and key performance indicators for measuring and 
            tracking employee performance across different roles and departments.
          </p>
        </div>

        <!-- KPI Categories -->
        <div class="kpi-categories mb-16">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="kpi-category quantitative">
              <div class="category-icon" style="background: linear-gradient(135deg, #ef4444, #dc2626) !important;">
                <font-awesome-icon :icon="['fas', 'chart-bar']" />
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Quantitative KPIs</h3>
              <p class="text-sm text-gray-600 mb-4">Measurable numerical metrics</p>
              <ul class="kpi-examples">
                <li>Sales revenue</li>
                <li>Customer satisfaction scores</li>
                <li>Project completion rates</li>
                <li>Error rates</li>
              </ul>
            </div>

            <div class="kpi-category qualitative">
              <div class="category-icon" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
                <font-awesome-icon :icon="['fas', 'star']" />
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Qualitative KPIs</h3>
              <p class="text-sm text-gray-600 mb-4">Behavioral and soft skill metrics</p>
              <ul class="kpi-examples">
                <li>Leadership effectiveness</li>
                <li>Communication skills</li>
                <li>Team collaboration</li>
                <li>Innovation mindset</li>
              </ul>
            </div>

            <div class="kpi-category leading">
              <div class="category-icon" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
                <font-awesome-icon :icon="['fas', 'rocket']" />
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Leading Indicators</h3>
              <p class="text-sm text-gray-600 mb-4">Predictive performance metrics</p>
              <ul class="kpi-examples">
                <li>Training completion</li>
                <li>Skill development progress</li>
                <li>Goal setting adherence</li>
                <li>Feedback frequency</li>
              </ul>
            </div>

            <div class="kpi-category lagging">
              <div class="category-icon" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
                <font-awesome-icon :icon="['fas', 'flag-checkered']" />
              </div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Lagging Indicators</h3>
              <p class="text-sm text-gray-600 mb-4">Outcome-based metrics</p>
              <ul class="kpi-examples">
                <li>Annual revenue growth</li>
                <li>Customer retention</li>
                <li>Employee turnover</li>
                <li>Productivity rates</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Role-Specific KPIs -->
        <div class="role-specific-section rounded-2xl p-8 mb-16" style="background: linear-gradient(90deg, #fef2f2 0%, #fdf2f8 100%) !important;">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Role-Specific Performance Metrics
          </h3>
          
          <div class="roles-tabs">
            <div class="tab-buttons">
              <button class="tab-button active" data-role="sales">Sales</button>
              <button class="tab-button" data-role="marketing">Marketing</button>
              <button class="tab-button" data-role="engineering">Engineering</button>
              <button class="tab-button" data-role="hr">HR</button>
              <button class="tab-button" data-role="customer-service">Customer Service</button>
            </div>
            
            <div class="tab-content">
              <!-- Sales KPIs -->
              <div class="role-kpis active" data-role="sales">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div class="kpi-metric">
                    <h4 class="metric-name">Revenue Generated</h4>
                    <p class="metric-description">Total sales revenue achieved within period</p>
                    <span class="metric-target">Target: $500K/quarter</span>
                  </div>
                  <div class="kpi-metric">
                    <h4 class="metric-name">Conversion Rate</h4>
                    <p class="metric-description">Percentage of leads converted to customers</p>
                    <span class="metric-target">Target: 25%</span>
                  </div>
                  <div class="kpi-metric">
                    <h4 class="metric-name">Customer Acquisition Cost</h4>
                    <p class="metric-description">Cost to acquire new customers</p>
                    <span class="metric-target">Target: <$200</span>
                  </div>
                </div>
              </div>
              
              <!-- Marketing KPIs -->
              <div class="role-kpis" data-role="marketing">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div class="kpi-metric">
                    <h4 class="metric-name">Lead Generation</h4>
                    <p class="metric-description">Number of qualified leads generated</p>
                    <span class="metric-target">Target: 1000/month</span>
                  </div>
                  <div class="kpi-metric">
                    <h4 class="metric-name">Brand Awareness</h4>
                    <p class="metric-description">Brand recognition and recall metrics</p>
                    <span class="metric-target">Target: 40% increase</span>
                  </div>
                  <div class="kpi-metric">
                    <h4 class="metric-name">Campaign ROI</h4>
                    <p class="metric-description">Return on marketing investment</p>
                    <span class="metric-target">Target: 4:1 ratio</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Data-Driven Insights -->
        <div class="insights-section mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-12">
            Leveraging Data for Performance Insights
          </h3>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="insight-card">
              <div class="insight-icon" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;">
                <font-awesome-icon :icon="['fas', 'chart-line']" />
              </div>
              <h4 class="text-xl font-semibold text-gray-900 mb-4">Performance Analytics</h4>
              <ul class="insight-list">
                <li>Trend analysis and pattern recognition</li>
                <li>Comparative performance benchmarking</li>
                <li>Predictive performance modeling</li>
                <li>Real-time dashboard monitoring</li>
              </ul>
            </div>

            <div class="insight-card">
              <div class="insight-icon" style="background: linear-gradient(135deg, #06b6d4, #0891b2) !important;">
                <font-awesome-icon :icon="['fas', 'file-chart-column']" />
              </div>
              <h4 class="text-xl font-semibold text-gray-900 mb-4">Automated Reporting</h4>
              <ul class="insight-list">
                <li>Regular performance scorecards</li>
                <li>Exception-based alert systems</li>
                <li>Custom report generation</li>
                <li>Multi-level data visualization</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Measurement Best Practices -->
        <div class="measurement-practices">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Performance Measurement Best Practices
          </h3>
          
          <div class="practices-grid">
            <div class="practice-item">
              <div class="practice-number" style="background: linear-gradient(90deg, #ef4444 0%, #ec4899 100%) !important;">1</div>
              <div class="practice-content">
                <h4 class="font-semibold text-gray-900 mb-2">Align with Strategy</h4>
                <p class="text-sm text-gray-600">Ensure all metrics support organizational objectives and strategy.</p>
              </div>
            </div>
            
            <div class="practice-item">
              <div class="practice-number" style="background: linear-gradient(90deg, #ef4444 0%, #ec4899 100%) !important;">2</div>
              <div class="practice-content">
                <h4 class="font-semibold text-gray-900 mb-2">Keep it Simple</h4>
                <p class="text-sm text-gray-600">Focus on a manageable number of key metrics that matter most.</p>
              </div>
            </div>
            
            <div class="practice-item">
              <div class="practice-number" style="background: linear-gradient(90deg, #ef4444 0%, #ec4899 100%) !important;">3</div>
              <div class="practice-content">
                <h4 class="font-semibold text-gray-900 mb-2">Regular Review</h4>
                <p class="text-sm text-gray-600">Continuously assess and adjust metrics based on business changes.</p>
              </div>
            </div>
            
            <div class="practice-item">
              <div class="practice-number" style="background: linear-gradient(90deg, #ef4444 0%, #ec4899 100%) !important;">4</div>
              <div class="practice-content">
                <h4 class="font-semibold text-gray-900 mb-2">Data Quality</h4>
                <p class="text-sm text-gray-600">Ensure accurate, timely, and reliable data collection processes.</p>
              </div>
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
  name: 'GuidePerformanceMetrics',
  mounted() {
    this.initializeTabs()
  },
  methods: {
    initializeTabs() {
      const tabButtons = document.querySelectorAll('.tab-button')
      const roleKpis = document.querySelectorAll('.role-kpis')

      tabButtons.forEach((button) => {
        button.addEventListener('click', () => {
          const role = button.getAttribute('data-role')
          
          // Remove active class from all buttons and content
          tabButtons.forEach(btn => btn.classList.remove('active'))
          roleKpis.forEach(content => content.classList.remove('active'))
          
          // Add active class to clicked button and corresponding content
          button.classList.add('active')
          const targetContent = document.querySelector(`.role-kpis[data-role="${role}"]`)
          if (targetContent) {
            targetContent.classList.add('active')
          }
        })
      })
    }
  }
})
</script>

<style lang="postcss" scoped>
.performance-metrics-section {
  @apply bg-white;
}

.badge {
  @apply font-medium;
}

.kpi-category {
  @apply bg-white rounded-xl p-6 shadow-lg text-center;
  border-top: 4px solid;
}

.quantitative {
  border-top-color: #ef4444;
}

.qualitative {
  border-top-color: #f59e0b;
}

.leading {
  border-top-color: #10b981;
}

.lagging {
  border-top-color: #3b82f6;
}

.category-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto;
}

.quantitative .category-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.qualitative .category-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.leading .category-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.lagging .category-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.kpi-examples {
  @apply space-y-1 text-left;
}

.kpi-examples li {
  @apply text-xs text-gray-600 flex items-center;
}

.kpi-examples li::before {
  content: '•';
  @apply text-gray-400 font-bold mr-2;
}

.role-specific-section {
  border: 1px solid rgba(239, 68, 68, 0.1);
}

.tab-buttons {
  @apply flex flex-wrap justify-center gap-2 mb-8;
}

.tab-button {
  @apply px-4 py-2 rounded-full text-sm font-medium transition-all duration-300;
  @apply bg-white text-gray-600 border border-gray-200;
}

.tab-button.active {
  @apply bg-red-500 text-white border-red-500;
}

.tab-button:hover {
  @apply bg-red-50 text-red-600 border-red-200;
}

.tab-button.active:hover {
  @apply bg-red-600 text-white border-red-600;
}

.role-kpis {
  @apply hidden;
}

.role-kpis.active {
  @apply block;
}

.kpi-metric {
  @apply bg-white rounded-lg p-4 shadow-md;
}

.metric-name {
  @apply font-semibold text-gray-900 mb-2;
}

.metric-description {
  @apply text-sm text-gray-600 mb-2;
}

.metric-target {
  @apply text-xs text-red-600 font-medium bg-red-50 px-2 py-1 rounded;
}

.insight-card {
  @apply bg-white rounded-xl p-8 shadow-lg;
}

.insight-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4;
}

.analytics-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.reporting-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.insight-list {
  @apply space-y-2;
}

.insight-list li {
  @apply text-sm text-gray-600 flex items-center;
}

.insight-list li::before {
  content: '✓';
  @apply text-green-500 font-bold mr-2;
}

.practices-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-6;
}

.practice-item {
  @apply flex items-start space-x-4 bg-white rounded-lg p-6 shadow-md;
}

.practice-number {
  @apply w-10 h-10 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold flex items-center justify-center flex-shrink-0;
}

.practice-content {
  @apply flex-1;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .tab-buttons {
    @apply flex-col;
  }
  
  .tab-button {
    @apply w-full;
  }
}
</style>