<template>
  <section class="engagement-process py-20 relative overflow-hidden" style="background: linear-gradient(135deg, #f8fafc 0%, #f9fafb 50%, #ffffff 100%) !important;">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-30">
      <div class="geometric-pattern"></div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100 to-pink-100 text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200 backdrop-blur-sm"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'route']"
              class="mr-2 text-purple-500"
            />
            <span class="font-medium">Our Process</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6">
          Our Employee Engagement
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Journey
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          A systematic approach to transforming your workplace culture through data-driven 
          engagement strategies that deliver measurable results.
        </p>
      </div>

      <!-- Process Timeline -->
      <div class="process-timeline max-w-6xl mx-auto">
        <!-- Timeline Line -->
        <div class="timeline-line">
          <div class="timeline-progress"></div>
        </div>

        <!-- Process Steps -->
        <div class="process-steps">
          <!-- Step 1: Assessment -->
          <div class="process-step step-1" data-step="1">
            <div class="step-connector"></div>
            <div class="step-card glassmorphism">
              <div class="step-number">
                <span>01</span>
              </div>
              <div class="step-visual">
                <div class="step-icon">
                  <font-awesome-icon :icon="['fas', 'search-plus']" />
                </div>
                <div class="step-illustration">
                  <!-- AI-generated assessment visualization -->
                  <div class="assessment-grid">
                    <div class="survey-form">
                      <div class="form-line line-1"></div>
                      <div class="form-line line-2"></div>
                      <div class="form-line line-3"></div>
                      <div class="form-checkbox"></div>
                    </div>
                    <div class="data-points">
                      <div class="data-point point-1"></div>
                      <div class="data-point point-2"></div>
                      <div class="data-point point-3"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="step-content">
                <h3 class="step-title">Current State Assessment</h3>
                <p class="step-description">
                  Comprehensive evaluation of your current employee engagement levels through 
                  surveys, interviews, and data analysis to establish baseline metrics.
                </p>
                <div class="step-features">
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'poll']" class="feature-icon" />
                    <span>Employee satisfaction surveys</span>
                  </div>
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'comments']" class="feature-icon" />
                    <span>Focus group discussions</span>
                  </div>
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'chart-line']" class="feature-icon" />
                    <span>Performance data analysis</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Step 2: Strategy -->
          <div class="process-step step-2" data-step="2">
            <div class="step-connector"></div>
            <div class="step-card glassmorphism">
              <div class="step-number">
                <span>02</span>
              </div>
              <div class="step-visual">
                <div class="step-icon">
                  <font-awesome-icon :icon="['fas', 'chess-queen']" />
                </div>
                <div class="step-illustration">
                  <!-- Strategy planning visualization -->
                  <div class="strategy-board">
                    <div class="strategic-elements">
                      <div class="element element-1"></div>
                      <div class="element element-2"></div>
                      <div class="element element-3"></div>
                      <div class="connecting-arrows">
                        <div class="arrow arrow-1"></div>
                        <div class="arrow arrow-2"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="step-content">
                <h3 class="step-title">Custom Strategy Development</h3>
                <p class="step-description">
                  Design a tailored engagement strategy based on your assessment results, 
                  organizational goals, and industry best practices for maximum impact.
                </p>
                <div class="step-features">
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'bullseye']" class="feature-icon" />
                    <span>Goal setting and KPI definition</span>
                  </div>
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'sitemap']" class="feature-icon" />
                    <span>Strategic roadmap creation</span>
                  </div>
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'calendar-alt']" class="feature-icon" />
                    <span>Implementation timeline</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Step 3: Implementation -->
          <div class="process-step step-3" data-step="3">
            <div class="step-connector"></div>
            <div class="step-card glassmorphism">
              <div class="step-number">
                <span>03</span>
              </div>
              <div class="step-visual">
                <div class="step-icon">
                  <font-awesome-icon :icon="['fas', 'rocket']" />
                </div>
                <div class="step-illustration">
                  <!-- Implementation visualization -->
                  <div class="implementation-phases">
                    <div class="phase phase-1">
                      <div class="phase-icon">🎯</div>
                    </div>
                    <div class="phase phase-2">
                      <div class="phase-icon">🚀</div>
                    </div>
                    <div class="phase phase-3">
                      <div class="phase-icon">📈</div>
                    </div>
                    <div class="progress-flow"></div>
                  </div>
                </div>
              </div>
              <div class="step-content">
                <h3 class="step-title">Program Implementation</h3>
                <p class="step-description">
                  Execute engagement initiatives with phased rollouts, comprehensive training, 
                  and continuous support to ensure successful adoption across your organization.
                </p>
                <div class="step-features">
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'users-cog']" class="feature-icon" />
                    <span>Team training and workshops</span>
                  </div>
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'tools']" class="feature-icon" />
                    <span>Technology setup and integration</span>
                  </div>
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'hands-helping']" class="feature-icon" />
                    <span>Ongoing change management support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Step 4: Monitoring -->
          <div class="process-step step-4" data-step="4">
            <div class="step-connector"></div>
            <div class="step-card glassmorphism">
              <div class="step-number">
                <span>04</span>
              </div>
              <div class="step-visual">
                <div class="step-icon">
                  <font-awesome-icon :icon="['fas', 'chart-bar']" />
                </div>
                <div class="step-illustration">
                  <!-- Monitoring dashboard visualization -->
                  <div class="monitoring-dashboard">
                    <div class="dashboard-metrics">
                      <div class="metric-chart chart-1"></div>
                      <div class="metric-chart chart-2"></div>
                      <div class="dashboard-indicator active"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="step-content">
                <h3 class="step-title">Continuous Monitoring</h3>
                <p class="step-description">
                  Track progress through real-time analytics, regular pulse surveys, 
                  and performance metrics to measure engagement improvements and ROI.
                </p>
                <div class="step-features">
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'tachometer-alt']" class="feature-icon" />
                    <span>Real-time engagement dashboard</span>
                  </div>
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'sync-alt']" class="feature-icon" />
                    <span>Regular pulse surveys</span>
                  </div>
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'award']" class="feature-icon" />
                    <span>ROI measurement and reporting</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Step 5: Optimization -->
          <div class="process-step step-5" data-step="5">
            <div class="step-card glassmorphism">
              <div class="step-number">
                <span>05</span>
              </div>
              <div class="step-visual">
                <div class="step-icon">
                  <font-awesome-icon :icon="['fas', 'sync']" />
                </div>
                <div class="step-illustration">
                  <!-- Optimization cycle visualization -->
                  <div class="optimization-cycle">
                    <div class="cycle-center">
                      <font-awesome-icon :icon="['fas', 'infinity']" class="text-purple-500" />
                    </div>
                    <div class="cycle-elements">
                      <div class="cycle-element element-1"></div>
                      <div class="cycle-element element-2"></div>
                      <div class="cycle-element element-3"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="step-content">
                <h3 class="step-title">Continuous Optimization</h3>
                <p class="step-description">
                  Iterative improvements based on data insights, feedback analysis, 
                  and emerging engagement trends to maintain and enhance long-term success.
                </p>
                <div class="step-features">
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'brain']" class="feature-icon" />
                    <span>AI-powered insights and recommendations</span>
                  </div>
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'arrow-trend-up']" class="feature-icon" />
                    <span>Strategy refinement and enhancement</span>
                  </div>
                  <div class="feature-item">
                    <font-awesome-icon :icon="['fas', 'handshake']" class="feature-icon" />
                    <span>Ongoing partnership and support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Process Summary -->
      <div class="process-summary mt-16">
        <div class="summary-card glassmorphism p-8 rounded-3xl border border-purple-100" style="background: linear-gradient(90deg, rgba(243, 232, 255, 0.8) 0%, rgba(253, 242, 248, 0.8) 100%) !important;">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 class="text-2xl font-bold text-gray-800 mb-4">
                From Assessment to Excellence
              </h3>
              <p class="text-lg text-gray-600 leading-relaxed mb-6">
                Our proven 5-step process ensures sustainable engagement improvements 
                that drive business results. With over 500 successful implementations, 
                we know what works.
              </p>
              <div class="summary-stats grid grid-cols-3 gap-4">
                <div class="stat-item text-center">
                  <div class="stat-number text-2xl font-bold text-purple-600">3-6</div>
                  <div class="stat-label text-sm text-gray-600">Months to Impact</div>
                </div>
                <div class="stat-item text-center">
                  <div class="stat-number text-2xl font-bold text-purple-600">24/7</div>
                  <div class="stat-label text-sm text-gray-600">Support Available</div>
                </div>
                <div class="stat-item text-center">
                  <div class="stat-number text-2xl font-bold text-purple-600">100%</div>
                  <div class="stat-label text-sm text-gray-600">Satisfaction Rate</div>
                </div>
              </div>
            </div>
            <div class="process-overview">
              <div class="overview-visual">
                <!-- Circular process flow -->
                <div class="circular-flow">
                  <div class="flow-center">
                    <font-awesome-icon :icon="['fas', 'heart']" class="text-3xl text-purple-500" />
                  </div>
                  <div class="flow-steps">
                    <div class="flow-step step-assess">Assess</div>
                    <div class="flow-step step-strategy">Strategy</div>
                    <div class="flow-step step-implement">Implement</div>
                    <div class="flow-step step-monitor">Monitor</div>
                    <div class="flow-step step-optimize">Optimize</div>
                  </div>
                </div>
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
  name: 'EngagementProcess',
  mounted() {
    this.animateOnScroll()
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

      const processSteps = document.querySelectorAll('.process-step')
      processSteps.forEach((step) => observer.observe(step))
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text gradient fallback styles for engagement colors */
.text-gradient-safe {
  background: linear-gradient(135deg, #703a95, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #703a95; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #703a95 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #703a95 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #703a95 !important;
  background: linear-gradient(135deg, #703a95, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Background Pattern */
.geometric-pattern {
  background-image: 
    radial-gradient(circle at 20% 20%, rgba(112, 58, 149, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(124, 58, 237, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 40% 60%, rgba(112, 58, 149, 0.05) 0%, transparent 50%);
  background-size: 400px 400px, 300px 300px, 500px 500px;
  background-position: 0 0, 100% 100%, 50% 50%;
  animation: patternFloat 20s ease-in-out infinite;
}

@keyframes patternFloat {
  0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
  33% { transform: translate(30px, -30px) rotate(1deg); }
  66% { transform: translate(-20px, 20px) rotate(-1deg); }
}

/* Glassmorphism Effect */
.glassmorphism {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

/* Process Timeline */
.process-timeline {
  position: relative;
}

.timeline-line {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 100%;
  background: linear-gradient(to bottom, 
    rgba(112, 58, 149, 0.2) 0%, 
    rgba(112, 58, 149, 0.4) 50%, 
    rgba(112, 58, 149, 0.2) 100%) !important;
  border-radius: 2px;
}

.timeline-progress {
  width: 100%;
  height: 0%;
  background: linear-gradient(to bottom, #703a95, #9d4edd) !important;
  border-radius: 2px;
  animation: timelineProgress 3s ease-out forwards;
  animation-delay: 1s;
}

@keyframes timelineProgress {
  to { height: 100%; }
}

/* Process Steps */
.process-steps {
  position: relative;
  z-index: 10;
}

.process-step {
  margin-bottom: 6rem;
  opacity: 0;
  transform: translateY(50px);
  transition: all 0.8s ease-out;
  position: relative;
}

.process-step.animate {
  opacity: 1;
  transform: translateY(0);
}

.step-connector {
  position: absolute;
  top: 50%;
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, rgba(112, 58, 149, 0.4), rgba(112, 58, 149, 0.8));
  z-index: 15;
}

.step-1 .step-connector,
.step-3 .step-connector,
.step-5 .step-connector {
  right: calc(50% + 2px);
}

.step-2 .step-connector,
.step-4 .step-connector {
  left: calc(50% + 2px);
}

.step-card {
  padding: 2rem;
  border-radius: 2rem;
  max-width: 600px;
  margin: 0 auto;
  transition: all 0.5s ease;
  position: relative;
  overflow: hidden;
}

.step-1 .step-card,
.step-3 .step-card,
.step-5 .step-card {
  margin-right: calc(50% + 4rem);
}

.step-2 .step-card,
.step-4 .step-card {
  margin-left: calc(50% + 4rem);
}

.step-card:hover {
  transform: scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.step-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(112, 58, 149, 0.05), rgba(157, 78, 221, 0.05));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.step-card:hover::before {
  opacity: 1;
}

/* Step Number */
.step-number {
  position: absolute;
  top: -20px;
  right: 2rem;
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #9d4edd, #703a95) !important;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.4);
  z-index: 20;
}

.step-2 .step-number,
.step-4 .step-number {
  left: 2rem;
  right: auto;
}

/* Step Visual */
.step-visual {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
}

.step-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, rgba(112, 58, 149, 0.1), rgba(157, 78, 221, 0.1));
  border: 2px solid rgba(112, 58, 149, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #703a95;
  flex-shrink: 0;
}

.step-illustration {
  flex-grow: 1;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Assessment Visualization */
.assessment-grid {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.survey-form {
  position: relative;
  width: 40px;
  height: 50px;
  background: rgba(112, 58, 149, 0.1);
  border: 1px solid rgba(112, 58, 149, 0.2);
  border-radius: 4px;
}

.form-line {
  position: absolute;
  left: 6px;
  right: 6px;
  height: 2px;
  background: rgba(112, 58, 149, 0.3);
  border-radius: 1px;
}

.form-line.line-1 { top: 8px; }
.form-line.line-2 { top: 16px; }
.form-line.line-3 { top: 24px; width: 50%; }

.form-checkbox {
  position: absolute;
  bottom: 8px;
  left: 6px;
  width: 8px;
  height: 8px;
  background: #703a95;
  border-radius: 2px;
}

.data-points {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.data-point {
  width: 6px;
  height: 6px;
  background: rgba(112, 58, 149, 0.6);
  border-radius: 50%;
  animation: dataPointPulse 2s ease-in-out infinite;
}

.point-1 { animation-delay: 0s; }
.point-2 { animation-delay: 0.5s; }
.point-3 { animation-delay: 1s; }

@keyframes dataPointPulse {
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.3); }
}

/* Strategy Visualization */
.strategy-board {
  position: relative;
  width: 80px;
  height: 60px;
}

.strategic-elements {
  position: relative;
  width: 100%;
  height: 100%;
}

.element {
  position: absolute;
  width: 16px;
  height: 16px;
  background: rgba(112, 58, 149, 0.6);
  border-radius: 4px;
  animation: elementFloat 3s ease-in-out infinite;
}

.element-1 {
  top: 10px;
  left: 10px;
  animation-delay: 0s;
}

.element-2 {
  top: 10px;
  right: 10px;
  animation-delay: 1s;
}

.element-3 {
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 2s;
}

@keyframes elementFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

.connecting-arrows {
  position: absolute;
  inset: 0;
}

.arrow {
  position: absolute;
  width: 2px;
  height: 20px;
  background: rgba(112, 58, 149, 0.3);
}

.arrow-1 {
  top: 26px;
  left: 26px;
  transform: rotate(45deg);
}

.arrow-2 {
  top: 26px;
  right: 26px;
  transform: rotate(-45deg);
}

/* Implementation Visualization */
.implementation-phases {
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;
}

.phase {
  width: 40px;
  height: 40px;
  background: rgba(112, 58, 149, 0.1);
  border: 2px solid rgba(112, 58, 149, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: phaseRotate 4s ease-in-out infinite;
}

.phase-1 { animation-delay: 0s; }
.phase-2 { animation-delay: 1s; }
.phase-3 { animation-delay: 2s; }

@keyframes phaseRotate {
  0%, 100% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.1); }
}

.progress-flow {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, rgba(112, 58, 149, 0.2), rgba(112, 58, 149, 0.6), rgba(112, 58, 149, 0.2));
  transform: translateY(-50%);
}

/* Monitoring Visualization */
.monitoring-dashboard {
  position: relative;
  width: 80px;
  height: 60px;
}

.dashboard-metrics {
  position: relative;
  width: 100%;
  height: 100%;
}

.metric-chart {
  position: absolute;
  border-radius: 2px;
  background: rgba(112, 58, 149, 0.3);
  animation: chartGrow 3s ease-in-out infinite;
}

.chart-1 {
  bottom: 0;
  left: 10px;
  width: 8px;
  height: 30px;
  animation-delay: 0s;
}

.chart-2 {
  bottom: 0;
  right: 10px;
  width: 8px;
  height: 45px;
  animation-delay: 1s;
}

@keyframes chartGrow {
  0%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(1.3); }
}

.dashboard-indicator {
  position: absolute;
  top: 10px;
  right: 20px;
  width: 8px;
  height: 8px;
  background: #10b981;
  border-radius: 50%;
  animation: indicatorBlink 2s ease-in-out infinite;
}

@keyframes indicatorBlink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

/* Optimization Visualization */
.optimization-cycle {
  position: relative;
  width: 80px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cycle-center {
  position: absolute;
  z-index: 10;
  font-size: 1.5rem;
}

.cycle-elements {
  position: relative;
  width: 60px;
  height: 60px;
}

.cycle-element {
  position: absolute;
  width: 12px;
  height: 12px;
  background: rgba(112, 58, 149, 0.6);
  border-radius: 50%;
  animation: cycleRotate 4s linear infinite;
}

.element-1 {
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 0s;
}

.element-2 {
  bottom: 0;
  left: 15px;
  animation-delay: 1.33s;
}

.element-3 {
  bottom: 0;
  right: 15px;
  animation-delay: 2.66s;
}

@keyframes cycleRotate {
  0% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.3); }
  100% { opacity: 1; transform: scale(1); }
}

/* Step Content */
.step-content {
  position: relative;
  z-index: 10;
}

.step-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #374151;
  margin-bottom: 1rem;
}

.step-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.step-features {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.feature-item {
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  color: #6b7280;
}

.feature-icon {
  color: #703a95;
  margin-right: 0.75rem;
  width: 16px;
  flex-shrink: 0;
}

/* Process Summary */
.summary-card {
  animation: fadeInUp 0.8s ease-out;
}

.circular-flow {
  position: relative;
  width: 200px;
  height: 200px;
  margin: 0 auto;
}

.flow-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  background: white;
  border: 3px solid #703a95;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.flow-steps {
  position: relative;
  width: 100%;
  height: 100%;
}

.flow-step {
  position: absolute;
  width: 50px;
  height: 50px;
  background: rgba(112, 58, 149, 0.1);
  border: 2px solid rgba(112, 58, 149, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 600;
  color: #703a95;
  text-align: center;
  animation: flowStepFloat 6s ease-in-out infinite;
}

.step-assess {
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 0s;
}

.step-strategy {
  top: 30px;
  right: 0;
  animation-delay: 1.2s;
}

.step-implement {
  bottom: 30px;
  right: 0;
  animation-delay: 2.4s;
}

.step-monitor {
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 3.6s;
}

.step-optimize {
  top: 30px;
  left: 0;
  animation-delay: 4.8s;
}

@keyframes flowStepFloat {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-8px) scale(1.05); }
}

/* Animation Delays */
.step-1 { animation-delay: 0.2s; }
.step-2 { animation-delay: 0.4s; }
.step-3 { animation-delay: 0.6s; }
.step-4 { animation-delay: 0.8s; }
.step-5 { animation-delay: 1s; }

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
@media screen and (max-width: 1024px) {
  .timeline-line {
    left: 2rem;
    transform: none;
  }

  .step-1 .step-card,
  .step-2 .step-card,
  .step-3 .step-card,
  .step-4 .step-card,
  .step-5 .step-card {
    margin-left: 4rem;
    margin-right: 0;
    max-width: calc(100% - 5rem);
  }

  .step-connector {
    left: 2rem;
    right: auto;
    width: 40px;
  }

  .step-number {
    left: -30px;
    right: auto;
  }

  .step-visual {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }

  .step-icon {
    width: 60px;
    height: 60px;
    font-size: 1.5rem;
  }
}

@media screen and (max-width: 768px) {
  .step-card {
    padding: 1.5rem;
    margin-left: 3rem;
    max-width: calc(100% - 4rem);
  }

  .step-connector {
    width: 30px;
  }

  .step-number {
    width: 50px;
    height: 50px;
    font-size: 1rem;
    left: -25px;
  }

  .step-visual {
    margin-bottom: 1rem;
  }

  .step-icon {
    width: 50px;
    height: 50px;
    font-size: 1.2rem;
  }

  .step-illustration {
    height: 60px;
  }

  .circular-flow {
    width: 150px;
    height: 150px;
  }

  .flow-center {
    width: 50px;
    height: 50px;
  }

  .flow-step {
    width: 40px;
    height: 40px;
    font-size: 0.6rem;
  }
}
</style>