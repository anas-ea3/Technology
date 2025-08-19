<template>
  <section class="engagement-features py-20 relative overflow-hidden" style="background: linear-gradient(135deg, #eef2ff 0%, #ffffff 50%, #ecfeff 100%) !important;">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-40">
      <div class="features-background">
        <div class="tech-grid"></div>
        <div class="floating-icons">
          <div class="tech-icon icon-1">📊</div>
          <div class="tech-icon icon-2">🎯</div>
          <div class="tech-icon icon-3">💡</div>
          <div class="tech-icon icon-4">🚀</div>
          <div class="tech-icon icon-5">⚡</div>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-indigo-100 to-cyan-100 text-indigo-600 px-6 py-3 rounded-full inline-block mb-6 border border-indigo-200 backdrop-blur-sm"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'magic']"
              class="mr-2 text-indigo-500"
            />
            <span class="font-medium">Features & Tools</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6">
          Powerful Tools for
          <span
            class="text-gradient-safe bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent"
          >
            Engagement Success
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Our comprehensive suite of engagement tools provides everything you need to measure, 
          understand, and improve employee satisfaction across your entire organization.
        </p>
      </div>

      <!-- Dashboard Showcase -->
      <div class="dashboard-showcase mb-16">
        <div class="dashboard-container glassmorphism">
          <div class="dashboard-header">
            <div class="header-controls">
              <div class="control-group">
                <div class="control-dot red"></div>
                <div class="control-dot yellow"></div>
                <div class="control-dot green"></div>
              </div>
              <div class="dashboard-title">
                <font-awesome-icon :icon="['fas', 'chart-line']" class="mr-2" />
                RadixHR Engagement Dashboard
              </div>
              <div class="dashboard-actions">
                <button class="action-btn">
                  <font-awesome-icon :icon="['fas', 'refresh']" />
                </button>
                <button class="action-btn">
                  <font-awesome-icon :icon="['fas', 'download']" />
                </button>
              </div>
            </div>
          </div>

          <div class="dashboard-content">
            <!-- Top Metrics Row -->
            <div class="metrics-row grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div class="metric-widget">
                <div class="metric-icon">
                  <font-awesome-icon :icon="['fas', 'heart']" />
                </div>
                <div class="metric-value">87%</div>
                <div class="metric-label">Overall Engagement</div>
                <div class="metric-trend positive">
                  <font-awesome-icon :icon="['fas', 'arrow-up']" />
                  +12%
                </div>
              </div>

              <div class="metric-widget">
                <div class="metric-icon">
                  <font-awesome-icon :icon="['fas', 'users']" />
                </div>
                <div class="metric-value">92%</div>
                <div class="metric-label">Participation Rate</div>
                <div class="metric-trend positive">
                  <font-awesome-icon :icon="['fas', 'arrow-up']" />
                  +8%
                </div>
              </div>

              <div class="metric-widget">
                <div class="metric-icon">
                  <font-awesome-icon :icon="['fas', 'thumbs-up']" />
                </div>
                <div class="metric-value">4.6</div>
                <div class="metric-label">Satisfaction Score</div>
                <div class="metric-trend positive">
                  <font-awesome-icon :icon="['fas', 'arrow-up']" />
                  +0.4
                </div>
              </div>

              <div class="metric-widget">
                <div class="metric-icon">
                  <font-awesome-icon :icon="['fas', 'chart-bar']" />
                </div>
                <div class="metric-value">78%</div>
                <div class="metric-label">Response Rate</div>
                <div class="metric-trend neutral">
                  <font-awesome-icon :icon="['fas', 'minus']" />
                  0%
                </div>
              </div>
            </div>

            <!-- Main Dashboard Grid -->
            <div class="dashboard-grid grid grid-cols-1 lg:grid-cols-3 gap-6">
              <!-- Engagement Trends Chart -->
              <div class="dashboard-widget chart-widget lg:col-span-2">
                <div class="widget-header">
                  <h3 class="widget-title">Engagement Trends</h3>
                  <div class="widget-controls">
                    <select class="control-select">
                      <option>Last 6 Months</option>
                      <option>Last Year</option>
                    </select>
                  </div>
                </div>
                <div class="widget-content">
                  <div class="chart-container">
                    <!-- Simulated Line Chart -->
                    <svg class="engagement-chart" viewBox="0 0 400 200">
                      <defs>
                        <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" style="stop-color:#6366f1;stop-opacity:0.3" />
                          <stop offset="100%" style="stop-color:#6366f1;stop-opacity:0" />
                        </linearGradient>
                      </defs>
                      <g class="chart-grid">
                        <line x1="0" y1="40" x2="400" y2="40" stroke="#e5e7eb" stroke-width="1"/>
                        <line x1="0" y1="80" x2="400" y2="80" stroke="#e5e7eb" stroke-width="1"/>
                        <line x1="0" y1="120" x2="400" y2="120" stroke="#e5e7eb" stroke-width="1"/>
                        <line x1="0" y1="160" x2="400" y2="160" stroke="#e5e7eb" stroke-width="1"/>
                      </g>
                      <path 
                        d="M 20 160 L 80 140 L 140 120 L 200 100 L 260 90 L 320 70 L 380 60" 
                        stroke="#6366f1" 
                        stroke-width="3" 
                        fill="none"
                        class="chart-line"
                      />
                      <path 
                        d="M 20 160 L 80 140 L 140 120 L 200 100 L 260 90 L 320 70 L 380 60 L 380 180 L 20 180 Z" 
                        fill="url(#chartGradient)"
                        class="chart-area"
                      />
                      <g class="chart-points">
                        <circle cx="20" cy="160" r="4" fill="#6366f1"/>
                        <circle cx="80" cy="140" r="4" fill="#6366f1"/>
                        <circle cx="140" cy="120" r="4" fill="#6366f1"/>
                        <circle cx="200" cy="100" r="4" fill="#6366f1"/>
                        <circle cx="260" cy="90" r="4" fill="#6366f1"/>
                        <circle cx="320" cy="70" r="4" fill="#6366f1"/>
                        <circle cx="380" cy="60" r="4" fill="#6366f1"/>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>

              <!-- Department Breakdown -->
              <div class="dashboard-widget">
                <div class="widget-header">
                  <h3 class="widget-title">Department Breakdown</h3>
                </div>
                <div class="widget-content">
                  <div class="department-list">
                    <div class="department-item">
                      <div class="dept-info">
                        <div class="dept-name">Engineering</div>
                        <div class="dept-score">91%</div>
                      </div>
                      <div class="dept-bar">
                        <div class="bar-fill" style="width: 91%"></div>
                      </div>
                    </div>

                    <div class="department-item">
                      <div class="dept-info">
                        <div class="dept-name">Sales</div>
                        <div class="dept-score">87%</div>
                      </div>
                      <div class="dept-bar">
                        <div class="bar-fill" style="width: 87%"></div>
                      </div>
                    </div>

                    <div class="department-item">
                      <div class="dept-info">
                        <div class="dept-name">Marketing</div>
                        <div class="dept-score">84%</div>
                      </div>
                      <div class="dept-bar">
                        <div class="bar-fill" style="width: 84%"></div>
                      </div>
                    </div>

                    <div class="department-item">
                      <div class="dept-info">
                        <div class="dept-name">Operations</div>
                        <div class="dept-score">89%</div>
                      </div>
                      <div class="dept-bar">
                        <div class="bar-fill" style="width: 89%"></div>
                      </div>
                    </div>

                    <div class="department-item">
                      <div class="dept-info">
                        <div class="dept-name">HR</div>
                        <div class="dept-score">95%</div>
                      </div>
                      <div class="dept-bar">
                        <div class="bar-fill" style="width: 95%"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Recent Surveys -->
              <div class="dashboard-widget">
                <div class="widget-header">
                  <h3 class="widget-title">Recent Surveys</h3>
                  <button class="widget-action">
                    <font-awesome-icon :icon="['fas', 'plus']" />
                  </button>
                </div>
                <div class="widget-content">
                  <div class="survey-list">
                    <div class="survey-item">
                      <div class="survey-info">
                        <div class="survey-name">Q3 Engagement Survey</div>
                        <div class="survey-date">2 days ago</div>
                      </div>
                      <div class="survey-status active">
                        <span>Active</span>
                      </div>
                    </div>

                    <div class="survey-item">
                      <div class="survey-info">
                        <div class="survey-name">Remote Work Feedback</div>
                        <div class="survey-date">1 week ago</div>
                      </div>
                      <div class="survey-status completed">
                        <span>Completed</span>
                      </div>
                    </div>

                    <div class="survey-item">
                      <div class="survey-info">
                        <div class="survey-name">Benefits Satisfaction</div>
                        <div class="survey-date">2 weeks ago</div>
                      </div>
                      <div class="survey-status completed">
                        <span>Completed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Action Items -->
              <div class="dashboard-widget">
                <div class="widget-header">
                  <h3 class="widget-title">Action Items</h3>
                </div>
                <div class="widget-content">
                  <div class="action-list">
                    <div class="action-item priority-high">
                      <div class="action-icon">
                        <font-awesome-icon :icon="['fas', 'exclamation']" />
                      </div>
                      <div class="action-content">
                        <div class="action-title">Address team communication issues</div>
                        <div class="action-meta">Engineering • Due: Tomorrow</div>
                      </div>
                    </div>

                    <div class="action-item priority-medium">
                      <div class="action-icon">
                        <font-awesome-icon :icon="['fas', 'lightbulb']" />
                      </div>
                      <div class="action-content">
                        <div class="action-title">Implement flexible work arrangements</div>
                        <div class="action-meta">HR • Due: Next week</div>
                      </div>
                    </div>

                    <div class="action-item priority-low">
                      <div class="action-icon">
                        <font-awesome-icon :icon="['fas', 'calendar']" />
                      </div>
                      <div class="action-content">
                        <div class="action-title">Plan team building activities</div>
                        <div class="action-meta">Management • Due: End of month</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Features Grid -->
      <div class="features-grid">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Feature 1: Real-time Analytics -->
          <div class="feature-card group">
            <div class="feature-visual">
              <div class="feature-icon">
                <font-awesome-icon :icon="['fas', 'chart-line']" />
              </div>
              <div class="feature-animation">
                <div class="analytics-viz">
                  <div class="data-stream stream-1"></div>
                  <div class="data-stream stream-2"></div>
                  <div class="data-stream stream-3"></div>
                  <div class="pulse-indicator"></div>
                </div>
              </div>
            </div>
            <div class="feature-content">
              <h3 class="feature-title">Real-time Analytics</h3>
              <p class="feature-description">
                Monitor engagement metrics as they happen with live dashboards 
                and instant notifications for critical changes.
              </p>
              <div class="feature-highlights">
                <div class="highlight">Live data updates</div>
                <div class="highlight">Custom alerts</div>
                <div class="highlight">Trend analysis</div>
              </div>
            </div>
          </div>

          <!-- Feature 2: Smart Surveys -->
          <div class="feature-card group">
            <div class="feature-visual">
              <div class="feature-icon">
                <font-awesome-icon :icon="['fas', 'square-poll-vertical']" />
              </div>
              <div class="feature-animation">
                <div class="survey-viz">
                  <div class="survey-question">
                    <div class="question-line line-1"></div>
                    <div class="question-line line-2"></div>
                  </div>
                  <div class="response-options">
                    <div class="option selected"></div>
                    <div class="option"></div>
                    <div class="option"></div>
                  </div>
                </div>
              </div>
            </div>
            <div class="feature-content">
              <h3 class="feature-title">Smart Surveys</h3>
              <p class="feature-description">
                AI-powered survey creation with intelligent question routing 
                and adaptive content based on previous responses.
              </p>
              <div class="feature-highlights">
                <div class="highlight">Adaptive questioning</div>
                <div class="highlight">Multi-channel delivery</div>
                <div class="highlight">Response analysis</div>
              </div>
            </div>
          </div>

          <!-- Feature 3: Predictive Insights -->
          <div class="feature-card group">
            <div class="feature-visual">
              <div class="feature-icon">
                <font-awesome-icon :icon="['fas', 'brain']" />
              </div>
              <div class="feature-animation">
                <div class="ai-viz">
                  <div class="neural-network">
                    <div class="node node-1"></div>
                    <div class="node node-2"></div>
                    <div class="node node-3"></div>
                    <div class="connection conn-1"></div>
                    <div class="connection conn-2"></div>
                  </div>
                </div>
              </div>
            </div>
            <div class="feature-content">
              <h3 class="feature-title">Predictive Insights</h3>
              <p class="feature-description">
                Machine learning algorithms predict engagement trends and 
                identify potential issues before they impact your organization.
              </p>
              <div class="feature-highlights">
                <div class="highlight">Risk prediction</div>
                <div class="highlight">Trend forecasting</div>
                <div class="highlight">Early warnings</div>
              </div>
            </div>
          </div>

          <!-- Feature 4: Action Planning -->
          <div class="feature-card group">
            <div class="feature-visual">
              <div class="feature-icon">
                <font-awesome-icon :icon="['fas', 'circle-play']" />
              </div>
              <div class="feature-animation">
                <div class="planning-viz">
                  <div class="task-items">
                    <div class="task-item task-1">
                      <div class="task-check"></div>
                    </div>
                    <div class="task-item task-2">
                      <div class="task-check"></div>
                    </div>
                    <div class="task-item task-3">
                      <div class="task-check"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="feature-content">
              <h3 class="feature-title">Action Planning</h3>
              <p class="feature-description">
                Automated action plan generation with prioritized recommendations 
                and progress tracking for sustained improvements.
              </p>
              <div class="feature-highlights">
                <div class="highlight">Auto-generated plans</div>
                <div class="highlight">Progress tracking</div>
                <div class="highlight">Impact measurement</div>
              </div>
            </div>
          </div>

          <!-- Feature 5: Mobile Experience -->
          <div class="feature-card group">
            <div class="feature-visual">
              <div class="feature-icon">
                <font-awesome-icon :icon="['fas', 'mobile']" />
              </div>
              <div class="feature-animation">
                <div class="mobile-viz">
                  <div class="mobile-frame">
                    <div class="mobile-screen">
                      <div class="mobile-header"></div>
                      <div class="mobile-content">
                        <div class="content-block block-1"></div>
                        <div class="content-block block-2"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="feature-content">
              <h3 class="feature-title">Mobile Experience</h3>
              <p class="feature-description">
                Native mobile apps for iOS and Android with offline capabilities 
                and push notifications for maximum participation.
              </p>
              <div class="feature-highlights">
                <div class="highlight">Native apps</div>
                <div class="highlight">Offline access</div>
                <div class="highlight">Push notifications</div>
              </div>
            </div>
          </div>

          <!-- Feature 6: Integration Hub -->
          <div class="feature-card group">
            <div class="feature-visual">
              <div class="feature-icon">
                <font-awesome-icon :icon="['fas', 'plug']" />
              </div>
              <div class="feature-animation">
                <div class="integration-viz">
                  <div class="hub-center">
                    <font-awesome-icon :icon="['fas', 'circle']" />
                  </div>
                  <div class="integration-connections">
                    <div class="integration-point point-1"></div>
                    <div class="integration-point point-2"></div>
                    <div class="integration-point point-3"></div>
                    <div class="integration-point point-4"></div>
                  </div>
                </div>
              </div>
            </div>
            <div class="feature-content">
              <h3 class="feature-title">Integration Hub</h3>
              <p class="feature-description">
                Seamless integration with your existing HR systems, Slack, 
                Microsoft Teams, and 100+ popular workplace tools.
              </p>
              <div class="feature-highlights">
                <div class="highlight">100+ integrations</div>
                <div class="highlight">API access</div>
                <div class="highlight">Single sign-on</div>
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
  name: 'EngagementFeatures',
  mounted() {
    this.animateOnScroll()
    this.initializeDashboard()
  },
  methods: {
    animateOnScroll() {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate')
            }
          })
        },
        { threshold: 0.1 }
      )

      const animatedElements = document.querySelectorAll('.feature-card, .dashboard-container')
      animatedElements.forEach((element) => observer.observe(element))
    },

    initializeDashboard() {
      // Animate chart line drawing
      setTimeout(() => {
        const chartLine = document.querySelector('.chart-line') as SVGPathElement
        if (chartLine) {
          const length = chartLine.getTotalLength()
          chartLine.style.strokeDasharray = length.toString()
          chartLine.style.strokeDashoffset = length.toString()
          chartLine.style.animation = 'drawLine 2s ease-out forwards'
        }
      }, 500)

      // Animate department bars
      setTimeout(() => {
        const bars = document.querySelectorAll('.bar-fill')
        bars.forEach((bar, index) => {
          setTimeout(() => {
            (bar as HTMLElement).style.transition = 'width 1s ease-out'
          }, index * 200)
        })
      }, 1000)
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text gradient fallback styles for engagement colors */
.text-gradient-safe {
  background: linear-gradient(135deg, #4f46e5, #0891b2);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #4f46e5; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #4f46e5 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #4f46e5 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #4f46e5 !important;
  background: linear-gradient(135deg, #4f46e5, #0891b2) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}
/* Background Effects */
.features-background {
  position: absolute;
  inset: 0;
}

.tech-grid {
  background-image: 
    linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
  0% { transform: translate(0, 0); }
  100% { transform: translate(50px, 50px); }
}

.floating-icons {
  position: absolute;
  inset: 0;
}

.tech-icon {
  position: absolute;
  font-size: 2rem;
  animation: iconFloat 6s ease-in-out infinite;
}

.icon-1 {
  top: 15%;
  left: 10%;
  animation-delay: 0s;
}

.icon-2 {
  top: 25%;
  right: 15%;
  animation-delay: 1s;
}

.icon-3 {
  bottom: 30%;
  left: 20%;
  animation-delay: 2s;
}

.icon-4 {
  bottom: 20%;
  right: 25%;
  animation-delay: 3s;
}

.icon-5 {
  top: 50%;
  left: 50%;
  animation-delay: 4s;
}

@keyframes iconFloat {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

/* Glassmorphism */
.glassmorphism {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

/* Dashboard Showcase */
.dashboard-showcase {
  max-width: 1400px;
  margin: 0 auto;
}

.dashboard-container {
  border-radius: 2rem;
  overflow: hidden;
  opacity: 0;
  transform: translateY(50px);
  transition: all 1s ease-out;
}

.dashboard-container.animate {
  opacity: 1;
  transform: translateY(0);
}

.dashboard-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  padding: 1rem 2rem;
}

.header-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.control-group {
  display: flex;
  gap: 0.5rem;
}

.control-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.control-dot.red { background: #703a95; }
.control-dot.yellow { background: #f59e0b; }
.control-dot.green { background: #10b981; }

.dashboard-title {
  color: white;
  font-weight: 600;
  font-size: 1.1rem;
}

.dashboard-actions {
  display: flex;
  gap: 0.5rem;
}

.action-btn {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.dashboard-content {
  padding: 2rem;
  background: white;
}

/* Metrics Row */
.metric-widget {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(67, 56, 202, 0.05)) !important;
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: 1rem;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
}

.metric-widget:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(99, 102, 241, 0.15);
}

.metric-icon {
  width: 40px;
  height: 40px;
  margin: 0 auto 0.75rem;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
}

.metric-value {
  font-size: 1.8rem;
  font-weight: bold;
  color: #374151;
  margin-bottom: 0.25rem;
}

.metric-label {
  color: #6b7280;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
}

.metric-trend {
  font-size: 0.75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
}

.metric-trend.positive { color: #10b981; }
.metric-trend.neutral { color: #6b7280; }

/* Dashboard Widgets */
.dashboard-widget {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.widget-header {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f9fafb;
}

.widget-title {
  font-weight: 600;
  color: #374151;
}

.widget-controls {
  display: flex;
  gap: 0.5rem;
}

.control-select {
  padding: 0.25rem 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.75rem;
  background: white;
}

.widget-action {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: #6366f1;
  color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.widget-action:hover {
  background: #5b5af5;
}

.widget-content {
  padding: 1.5rem;
}

/* Chart Styling */
.chart-container {
  position: relative;
  height: 200px;
}

.engagement-chart {
  width: 100%;
  height: 100%;
}

.chart-line {
  stroke-dasharray: 0;
  stroke-dashoffset: 0;
}

@keyframes drawLine {
  to {
    stroke-dashoffset: 0;
  }
}

.chart-points circle {
  opacity: 0;
  animation: fadeInPoint 0.5s ease-out forwards;
}

.chart-points circle:nth-child(1) { animation-delay: 0.2s; }
.chart-points circle:nth-child(2) { animation-delay: 0.4s; }
.chart-points circle:nth-child(3) { animation-delay: 0.6s; }
.chart-points circle:nth-child(4) { animation-delay: 0.8s; }
.chart-points circle:nth-child(5) { animation-delay: 1s; }
.chart-points circle:nth-child(6) { animation-delay: 1.2s; }
.chart-points circle:nth-child(7) { animation-delay: 1.4s; }

@keyframes fadeInPoint {
  to { opacity: 1; }
}

/* Department List */
.department-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.department-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.dept-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dept-name {
  font-weight: 500;
  color: #374151;
}

.dept-score {
  font-weight: 600;
  color: #6366f1;
}

.dept-bar {
  height: 6px;
  background: #e5e7eb;
  border-radius: 3px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  border-radius: 3px;
  width: 0%;
  transition: width 0s;
}

/* Survey List */
.survey-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.survey-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem;
  background: #f9fafb;
  border-radius: 8px;
}

.survey-name {
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.25rem;
}

.survey-date {
  font-size: 0.75rem;
  color: #6b7280;
}

.survey-status {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.survey-status.active {
  background: #dcfce7;
  color: #166534;
}

.survey-status.completed {
  background: #e0e7ff;
  color: #3730a3;
}

/* Action List */
.action-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.action-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: 8px;
  border-left: 4px solid;
}

.action-item.priority-high {
  background: #f5f0f9;
  border-color: #703a95;
}

.action-item.priority-medium {
  background: #fffbeb;
  border-color: #f59e0b;
}

.action-item.priority-low {
  background: #f0f9ff;
  border-color: #3b82f6;
}

.action-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  flex-shrink: 0;
}

.priority-high .action-icon {
  background: #e9d5ff;
  color: #703a95;
}

.priority-medium .action-icon {
  background: #fed7aa;
  color: #ea580c;
}

.priority-low .action-icon {
  background: #bfdbfe;
  color: #2563eb;
}

.action-title {
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.25rem;
}

.action-meta {
  font-size: 0.75rem;
  color: #6b7280;
}

/* Features Grid */
.features-grid {
  max-width: 1200px;
  margin: 20px auto;
}

.feature-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 1.5rem;
  padding: 2rem;
  transition: all 0.5s ease;
  opacity: 0;
  transform: translateY(30px);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.feature-card.animate {
  opacity: 1;
  transform: translateY(0);
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border-color: rgba(99, 102, 241, 0.2);
}

.feature-visual {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.feature-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.feature-animation {
  flex-grow: 1;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Feature Animations */
.analytics-viz {
  position: relative;
  width: 80px;
  height: 40px;
}

.data-stream {
  position: absolute;
  bottom: 0;
  width: 4px;
  background: linear-gradient(to top, #6366f1, #8b5cf6);
  border-radius: 2px;
  animation: dataStream 2s ease-in-out infinite;
}

.stream-1 {
  left: 10px;
  height: 20px;
  animation-delay: 0s;
}

.stream-2 {
  left: 25px;
  height: 35px;
  animation-delay: 0.5s;
}

.stream-3 {
  left: 40px;
  height: 25px;
  animation-delay: 1s;
}

.pulse-indicator {
  position: absolute;
  top: 5px;
  right: 10px;
  width: 8px;
  height: 8px;
  background: #10b981;
  border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes dataStream {
  0%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(1.5); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.3); }
}

.survey-viz {
  width: 80px;
  height: 50px;
  position: relative;
}

.survey-question {
  margin-bottom: 10px;
}

.question-line {
  height: 2px;
  background: rgba(99, 102, 241, 0.3);
  margin-bottom: 4px;
  border-radius: 1px;
}

.line-1 { width: 60px; }
.line-2 { width: 40px; }

.response-options {
  display: flex;
  gap: 8px;
}

.option {
  width: 12px;
  height: 12px;
  border: 2px solid rgba(99, 102, 241, 0.3);
  border-radius: 50%;
}

.option.selected {
  background: #6366f1;
  border-color: #6366f1;
  animation: optionSelect 2s ease-in-out infinite;
}

@keyframes optionSelect {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.ai-viz {
  position: relative;
  width: 80px;
  height: 50px;
}

.neural-network {
  position: relative;
  width: 100%;
  height: 100%;
}

.node {
  position: absolute;
  width: 12px;
  height: 12px;
  background: #6366f1;
  border-radius: 50%;
  animation: nodeGlow 3s ease-in-out infinite;
}

.node-1 {
  top: 10px;
  left: 10px;
  animation-delay: 0s;
}

.node-2 {
  top: 10px;
  right: 10px;
  animation-delay: 1s;
}

.node-3 {
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 2s;
}

.connection {
  position: absolute;
  height: 2px;
  background: rgba(99, 102, 241, 0.4);
  animation: connectionPulse 3s ease-in-out infinite;
}

.conn-1 {
  top: 16px;
  left: 22px;
  width: 36px;
  transform: rotate(15deg);
  animation-delay: 0.5s;
}

.conn-2 {
  top: 22px;
  left: 22px;
  width: 36px;
  transform: rotate(-15deg);
  animation-delay: 1.5s;
}

@keyframes nodeGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.4); }
  50% { box-shadow: 0 0 0 8px rgba(99, 102, 241, 0); }
}

@keyframes connectionPulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}

.planning-viz {
  width: 80px;
  height: 50px;
}

.task-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 12px;
}

.task-check {
  width: 12px;
  height: 12px;
  border: 2px solid #6366f1;
  border-radius: 3px;
  position: relative;
}

.task-1 .task-check {
  animation: checkComplete 3s ease-in-out infinite;
  animation-delay: 0s;
}

.task-2 .task-check {
  animation: checkComplete 3s ease-in-out infinite;
  animation-delay: 1s;
}

.task-3 .task-check {
  animation: checkComplete 3s ease-in-out infinite;
  animation-delay: 2s;
}

@keyframes checkComplete {
  0%, 30% { background: transparent; }
  50%, 80% { background: #6366f1; }
  100% { background: transparent; }
}

.mobile-viz {
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-frame {
  width: 40px;
  height: 60px;
  border: 2px solid #6366f1;
  border-radius: 8px;
  padding: 4px;
  background: white;
}

.mobile-screen {
  width: 100%;
  height: 100%;
  border-radius: 4px;
  background: #f9fafb;
  overflow: hidden;
}

.mobile-header {
  height: 8px;
  background: #6366f1;
  margin-bottom: 4px;
}

.mobile-content {
  padding: 4px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.content-block {
  height: 6px;
  background: #e5e7eb;
  border-radius: 2px;
  animation: contentLoad 2s ease-in-out infinite;
}

.block-1 {
  width: 80%;
  animation-delay: 0s;
}

.block-2 {
  width: 60%;
  animation-delay: 0.5s;
}

@keyframes contentLoad {
  0%, 100% { background: #e5e7eb; }
  50% { background: #6366f1; }
}

.integration-viz {
  position: relative;
  width: 80px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hub-center {
  color: #6366f1;
  font-size: 1.5rem;
  z-index: 10;
}

.integration-connections {
  position: absolute;
  inset: 0;
}

.integration-point {
  position: absolute;
  width: 8px;
  height: 8px;
  background: #6366f1;
  border-radius: 50%;
  animation: integrationPulse 4s ease-in-out infinite;
}

.point-1 {
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 0s;
}

.point-2 {
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  animation-delay: 1s;
}

.point-3 {
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 2s;
}

.point-4 {
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  animation-delay: 3s;
}

@keyframes integrationPulse {
  0%, 100% { transform: scale(1); opacity: 0.6; }
  50% { transform: scale(1.5); opacity: 1; }
}

/* Feature Content */
.feature-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.feature-title {
  font-size: 1.25rem;
  font-weight: bold;
  color: #374151;
  margin-bottom: 0.75rem;
}

.feature-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1rem;
  flex-grow: 1;
}

.feature-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.highlight {
  padding: 0.25rem 0.75rem;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 12px;
  font-size: 0.75rem;
  color: #6366f1;
  font-weight: 500;
}

/* Animation Delays */
.feature-card:nth-child(1) { animation-delay: 0.1s; }
.feature-card:nth-child(2) { animation-delay: 0.2s; }
.feature-card:nth-child(3) { animation-delay: 0.3s; }
.feature-card:nth-child(4) { animation-delay: 0.4s; }
.feature-card:nth-child(5) { animation-delay: 0.5s; }
.feature-card:nth-child(6) { animation-delay: 0.6s; }

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .dashboard-content {
    padding: 1.5rem;
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .chart-widget {
    grid-column: span 1;
  }

  .features-grid .grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

@media screen and (max-width: 768px) {
  .dashboard-header {
    padding: 1rem;
  }

  .header-controls {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }

  .dashboard-title {
    font-size: 1rem;
  }

  .dashboard-content {
    padding: 1rem;
  }

  .metrics-row {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }

  .metric-widget {
    padding: 1rem;
  }

  .metric-value {
    font-size: 1.5rem;
  }

  .feature-card {
    padding: 1.5rem;
  }

  .feature-visual {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }

  .feature-icon {
    width: 50px;
    height: 50px;
    font-size: 1.25rem;
  }

  .feature-animation {
    height: 50px;
  }
}
</style>