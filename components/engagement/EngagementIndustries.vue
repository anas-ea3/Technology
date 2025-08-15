<template>
  <section class="engagement-industries py-20 relative overflow-hidden" style="background: linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%) !important;">
    <!-- Background Effects -->
    <div class="absolute inset-0">
      <div class="industries-background">
        <!-- Hexagonal pattern overlay -->
        <div class="hexagon-pattern"></div>
        <!-- Floating geometric shapes -->
        <div class="geometric-shapes">
          <div class="shape shape-1"></div>
          <div class="shape shape-2"></div>
          <div class="shape shape-3"></div>
          <div class="shape shape-4"></div>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100/20 to-indigo-100/20 text-purple-300 px-6 py-3 rounded-full inline-block mb-6 border border-purple-400/30 backdrop-blur-sm"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'industry']"
              class="mr-2 text-purple-400"
            />
            <span class="font-medium">Industry Solutions</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6">
          Tailored Solutions for
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent"
          >
            Every Industry
          </span>
        </h2>

        <p class="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
          Our engagement strategies are customized to address the unique challenges 
          and opportunities within your specific industry sector.
        </p>
      </div>

      <!-- Industries Grid -->
      <div class="industries-grid">
        <div class="hexagon-grid">
          <!-- Technology Sector -->
          <div class="industry-hexagon hex-1" data-industry="technology">
            <div class="hexagon-shape">
              <div class="hexagon-content">
                <div class="industry-icon">
                  <font-awesome-icon :icon="['fas', 'microchip']" />
                </div>
                <h3 class="industry-title">Technology</h3>
                <div class="industry-stats">
                  <div class="stat-item">
                    <span class="stat-value">95%</span>
                    <span class="stat-label">Retention</span>
                  </div>
                </div>
              </div>
              <div class="hexagon-overlay">
                <div class="overlay-content">
                  <h4 class="overlay-title">Tech Innovation</h4>
                  <p class="overlay-description">
                    High-growth environments require dynamic engagement strategies that keep pace with rapid innovation cycles.
                  </p>
                  <div class="industry-features">
                    <div class="feature">Remote work optimization</div>
                    <div class="feature">Innovation culture building</div>
                    <div class="feature">Skill development tracking</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Healthcare Sector -->
          <div class="industry-hexagon hex-2" data-industry="healthcare">
            <div class="hexagon-shape">
              <div class="hexagon-content">
                <div class="industry-icon">
                  <font-awesome-icon :icon="['fas', 'heartbeat']" />
                </div>
                <h3 class="industry-title">Healthcare</h3>
                <div class="industry-stats">
                  <div class="stat-item">
                    <span class="stat-value">89%</span>
                    <span class="stat-label">Wellness</span>
                  </div>
                </div>
              </div>
              <div class="hexagon-overlay">
                <div class="overlay-content">
                  <h4 class="overlay-title">Care Excellence</h4>
                  <p class="overlay-description">
                    Address burnout and stress while maintaining the highest standards of patient care and safety.
                  </p>
                  <div class="industry-features">
                    <div class="feature">Burnout prevention programs</div>
                    <div class="feature">Patient satisfaction alignment</div>
                    <div class="feature">Shift schedule optimization</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Finance Sector -->
          <div class="industry-hexagon hex-3" data-industry="finance">
            <div class="hexagon-shape">
              <div class="hexagon-content">
                <div class="industry-icon">
                  <font-awesome-icon :icon="['fas', 'chart-pie']" />
                </div>
                <h3 class="industry-title">Finance</h3>
                <div class="industry-stats">
                  <div class="stat-item">
                    <span class="stat-value">92%</span>
                    <span class="stat-label">Trust</span>
                  </div>
                </div>
              </div>
              <div class="hexagon-overlay">
                <div class="overlay-content">
                  <h4 class="overlay-title">Financial Services</h4>
                  <p class="overlay-description">
                    Build trust and performance in high-pressure environments with compliance-focused engagement strategies.
                  </p>
                  <div class="industry-features">
                    <div class="feature">Performance incentive alignment</div>
                    <div class="feature">Compliance culture enhancement</div>
                    <div class="feature">Client service excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Manufacturing Sector -->
          <div class="industry-hexagon hex-4" data-industry="manufacturing">
            <div class="hexagon-shape">
              <div class="hexagon-content">
                <div class="industry-icon">
                  <font-awesome-icon :icon="['fas', 'industry']" />
                </div>
                <h3 class="industry-title">Manufacturing</h3>
                <div class="industry-stats">
                  <div class="stat-item">
                    <span class="stat-value">87%</span>
                    <span class="stat-label">Safety</span>
                  </div>
                </div>
              </div>
              <div class="hexagon-overlay">
                <div class="overlay-content">
                  <h4 class="overlay-title">Industrial Operations</h4>
                  <p class="overlay-description">
                    Focus on safety culture and operational excellence while building strong team collaboration.
                  </p>
                  <div class="industry-features">
                    <div class="feature">Safety culture development</div>
                    <div class="feature">Operational efficiency programs</div>
                    <div class="feature">Cross-functional team building</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Education Sector -->
          <div class="industry-hexagon hex-5" data-industry="education">
            <div class="hexagon-shape">
              <div class="hexagon-content">
                <div class="industry-icon">
                  <font-awesome-icon :icon="['fas', 'graduation-cap']" />
                </div>
                <h3 class="industry-title">Education</h3>
                <div class="industry-stats">
                  <div class="stat-item">
                    <span class="stat-value">91%</span>
                    <span class="stat-label">Impact</span>
                  </div>
                </div>
              </div>
              <div class="hexagon-overlay">
                <div class="overlay-content">
                  <h4 class="overlay-title">Educational Excellence</h4>
                  <p class="overlay-description">
                    Support educators and staff while improving student outcomes through engaged, motivated teams.
                  </p>
                  <div class="industry-features">
                    <div class="feature">Teacher satisfaction programs</div>
                    <div class="feature">Student outcome correlation</div>
                    <div class="feature">Administrative efficiency</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Retail Sector -->
          <div class="industry-hexagon hex-6" data-industry="retail">
            <div class="hexagon-shape">
              <div class="hexagon-content">
                <div class="industry-icon">
                  <font-awesome-icon :icon="['fas', 'shopping-cart']" />
                </div>
                <h3 class="industry-title">Retail</h3>
                <div class="industry-stats">
                  <div class="stat-item">
                    <span class="stat-value">85%</span>
                    <span class="stat-label">Service</span>
                  </div>
                </div>
              </div>
              <div class="hexagon-overlay">
                <div class="overlay-content">
                  <h4 class="overlay-title">Customer Experience</h4>
                  <p class="overlay-description">
                    Drive customer satisfaction through engaged front-line teams and efficient operations management.
                  </p>
                  <div class="industry-features">
                    <div class="feature">Customer service excellence</div>
                    <div class="feature">Seasonal workforce management</div>
                    <div class="feature">Sales performance optimization</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Hospitality Sector -->
          <div class="industry-hexagon hex-7" data-industry="hospitality">
            <div class="hexagon-shape">
              <div class="hexagon-content">
                <div class="industry-icon">
                  <font-awesome-icon :icon="['fas', 'concierge-bell']" />
                </div>
                <h3 class="industry-title">Hospitality</h3>
                <div class="industry-stats">
                  <div class="stat-item">
                    <span class="stat-value">88%</span>
                    <span class="stat-label">Guest</span>
                  </div>
                </div>
              </div>
              <div class="hexagon-overlay">
                <div class="overlay-content">
                  <h4 class="overlay-title">Guest Experience</h4>
                  <p class="overlay-description">
                    Create exceptional guest experiences through motivated, service-oriented teams and culture.
                  </p>
                  <div class="industry-features">
                    <div class="feature">Service culture development</div>
                    <div class="feature">Guest satisfaction alignment</div>
                    <div class="feature">Multi-location coordination</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Industry Success Metrics -->
      <div class="industry-metrics mt-16">
        <div class="metrics-container glassmorphism-dark">
          <div class="metrics-header text-center mb-8">
            <h3 class="text-2xl font-bold text-white mb-4">
              Cross-Industry Impact
            </h3>
            <p class="text-gray-300">
              Proven results across all major industry sectors
            </p>
          </div>

          <div class="metrics-grid grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="metric-column">
              <div class="metric-category">
                <div class="category-icon">
                  <font-awesome-icon :icon="['fas', 'chart-bar']" />
                </div>
                <h4 class="category-title">Performance Metrics</h4>
              </div>
              <div class="metric-list">
                <div class="metric-row">
                  <span class="metric-name">Productivity Increase</span>
                  <span class="metric-value">+47%</span>
                </div>
                <div class="metric-row">
                  <span class="metric-name">Quality Improvement</span>
                  <span class="metric-value">+38%</span>
                </div>
                <div class="metric-row">
                  <span class="metric-name">Innovation Rate</span>
                  <span class="metric-value">+52%</span>
                </div>
              </div>
            </div>

            <div class="metric-column">
              <div class="metric-category">
                <div class="category-icon">
                  <font-awesome-icon :icon="['fas', 'users']" />
                </div>
                <h4 class="category-title">People Metrics</h4>
              </div>
              <div class="metric-list">
                <div class="metric-row">
                  <span class="metric-name">Employee Satisfaction</span>
                  <span class="metric-value">+64%</span>
                </div>
                <div class="metric-row">
                  <span class="metric-name">Retention Rate</span>
                  <span class="metric-value">+41%</span>
                </div>
                <div class="metric-row">
                  <span class="metric-name">Absenteeism Reduction</span>
                  <span class="metric-value">-33%</span>
                </div>
              </div>
            </div>

            <div class="metric-column">
              <div class="metric-category">
                <div class="category-icon">
                  <font-awesome-icon :icon="['fas', 'dollar-sign']" />
                </div>
                <h4 class="category-title">Business Metrics</h4>
              </div>
              <div class="metric-list">
                <div class="metric-row">
                  <span class="metric-name">Revenue Growth</span>
                  <span class="metric-value">+35%</span>
                </div>
                <div class="metric-row">
                  <span class="metric-name">Cost Reduction</span>
                  <span class="metric-value">-28%</span>
                </div>
                <div class="metric-row">
                  <span class="metric-name">Customer Satisfaction</span>
                  <span class="metric-value">+44%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Custom Solutions CTA -->
      <div class="custom-solutions">
        <div class="solutions-card glassmorphism-dark">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div class="solutions-content">
              <h3 class="text-2xl font-bold text-white mb-4">
                Don't See Your Industry?
              </h3>
              <p class="text-lg text-gray-300 leading-relaxed mb-6">
                We create custom engagement solutions for organizations across all sectors. 
                Our experts work with you to understand your unique challenges and develop 
                strategies that drive results in your specific industry context.
              </p>
              
            </div>
            <div class="solutions-visual">
              <div class="custom-industry-viz">
                <div class="central-hub">
                  <font-awesome-icon :icon="['fas', 'bullseye']" class="hub-icon" />
                </div>
                <div class="industry-connections">
                  <div class="connection-line line-1"></div>
                  <div class="connection-line line-2"></div>
                  <div class="connection-line line-3"></div>
                  <div class="connection-line line-4"></div>
                  <div class="connection-point point-1">
                    <font-awesome-icon :icon="['fas', 'building']" />
                  </div>
                  <div class="connection-point point-2">
                    <font-awesome-icon :icon="['fas', 'flask']" />
                  </div>
                  <div class="connection-point point-3">
                    <font-awesome-icon :icon="['fas', 'leaf']" />
                  </div>
                  <div class="connection-point point-4">
                    <font-awesome-icon :icon="['fas', 'globe']" />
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
  name: 'EngagementIndustries',
  mounted() {
    this.animateOnScroll()
    this.initializeHexagons()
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

      const hexagons = document.querySelectorAll('.industry-hexagon')
      hexagons.forEach((hex, index) => {
        setTimeout(() => {
          observer.observe(hex)
        }, index * 100)
      })

      const otherElements = document.querySelectorAll('.metrics-container, .solutions-card')
      otherElements.forEach((element) => observer.observe(element))
    },

    initializeHexagons() {
      const hexagons = document.querySelectorAll('.industry-hexagon')
      
      hexagons.forEach((hexagon) => {
        const hexElement = hexagon as HTMLElement
        
        hexElement.addEventListener('mouseenter', () => {
          hexElement.classList.add('hovered')
        })

        hexElement.addEventListener('mouseleave', () => {
          hexElement.classList.remove('hovered')
        })
      })
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text gradient fallback styles for engagement colors */
.text-gradient-safe {
  background: linear-gradient(135deg, #a855f7, #818cf8);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #a855f7; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #a855f7 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #a855f7 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #a855f7 !important;
  background: linear-gradient(135deg, #a855f7, #818cf8) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Background Effects */
.industries-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.hexagon-pattern {
  background-image: 
    radial-gradient(circle at 50% 50%, rgba(147, 51, 234, 0.1) 0%, transparent 70%),
    radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.08) 0%, transparent 70%),
    radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.06) 0%, transparent 70%) !important;
  background-size: 400px 400px, 300px 300px, 500px 500px;
  background-position: 0 0, 100% 100%, 50% 50%;
  animation: hexagonMove 25s ease-in-out infinite;
}

@keyframes hexagonMove {
  0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
  33% { transform: translate(40px, -40px) rotate(1deg); }
  66% { transform: translate(-30px, 30px) rotate(-1deg); }
}

.geometric-shapes {
  position: absolute;
  inset: 0;
}

.shape {
  position: absolute;
  background: linear-gradient(45deg, rgba(147, 51, 234, 0.1), rgba(99, 102, 241, 0.1)) !important;
  animation: shapeFloat 8s ease-in-out infinite;
}

.shape-1 {
  top: 15%;
  left: 10%;
  width: 60px;
  height: 60px;
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
  animation-delay: 0s;
}

.shape-2 {
  top: 25%;
  right: 15%;
  width: 80px;
  height: 80px;
  clip-path: polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%);
  animation-delay: 2s;
}

.shape-3 {
  bottom: 30%;
  left: 20%;
  width: 50px;
  height: 50px;
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
  animation-delay: 4s;
}

.shape-4 {
  bottom: 20%;
  right: 25%;
  width: 70px;
  height: 70px;
  clip-path: polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%);
  animation-delay: 6s;
}

@keyframes shapeFloat {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-30px) rotate(10deg); }
}

/* Glassmorphism Dark */
.glassmorphism-dark {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

/* Hexagon Grid */
.industries-grid {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 0;
}

.hexagon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  justify-items: center;
}

/* Industry Hexagon */
.industry-hexagon {
  position: relative;
  width: 280px;
  height: 320px;
  opacity: 0;
  transform: translateY(50px) scale(0.8);
  transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.industry-hexagon.animate {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.hexagon-shape {
  position: relative;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.hexagon-content {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(147, 51, 234, 0.1), rgba(99, 102, 241, 0.1)) !important;
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  border: 2px solid rgba(147, 51, 234, 0.3);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
  transition: all 0.5s ease;
  backdrop-filter: blur(10px);
}

.hexagon-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(147, 51, 234, 0.95), rgba(99, 102, 241, 0.95)) !important;
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 2rem;
  opacity: 0;
  transform: scale(0.8);
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  backdrop-filter: blur(10px);
  overflow: hidden;
}

.industry-hexagon:hover .hexagon-overlay {
  opacity: 1;
  transform: scale(1);
}

.industry-hexagon:hover .hexagon-content {
  opacity: 0;
  transform: scale(1.1);
}

/* Hexagon Content */
.industry-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #9333ea, #6366f1) !important;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
  margin-bottom: 1.5rem;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.4);
  animation: iconGlow 3s ease-in-out infinite;
}

@keyframes iconGlow {
  0%, 100% { box-shadow: 0 8px 25px rgba(147, 51, 234, 0.4); }
  50% { box-shadow: 0 8px 35px rgba(147, 51, 234, 0.6); }
}

.industry-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  margin-bottom: 1rem;
}

.industry-stats {
  display: flex;
  justify-content: center;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 1.8rem;
  font-weight: bold;
  color: #a855f7;
  font-family: 'JetBrains Mono', monospace;
}

.stat-label {
  font-size: 0.9rem;
  color: #d1d5db;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Overlay Content */
.overlay-content {
  text-align: center;
  color: white;
  width: 100%;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.overlay-title {
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 0.75rem;
  line-height: 1.3;
  word-wrap: break-word;
  hyphens: auto;
}

.overlay-description {
  font-size: 0.8rem;
  line-height: 1.4;
  margin-bottom: 1rem;
  opacity: 0.9;
  word-wrap: break-word;
  hyphens: auto;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.industry-features {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  width: 100%;
  max-width: 100%;
}

.feature {
  padding: 0.4rem 0.8rem;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 16px;
  font-size: 0.7rem;
  font-weight: 500;
  border: 1px solid rgba(255, 255, 255, 0.4);
  text-align: center;
  word-wrap: break-word;
  hyphens: auto;
  line-height: 1.2;
}

/* Hexagon Animation Delays */
.hex-1 { animation-delay: 0.1s; }
.hex-2 { animation-delay: 0.2s; }
.hex-3 { animation-delay: 0.3s; }
.hex-4 { animation-delay: 0.4s; }
.hex-5 { animation-delay: 0.5s; }
.hex-6 { animation-delay: 0.6s; }
.hex-7 { animation-delay: 0.7s; }

/* Industry Metrics */
.industry-metrics {
  max-width: 1000px;
  margin: 0 auto;
}

.metrics-container {
  padding: 3rem;
  border-radius: 2rem;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.metrics-container.animate {
  opacity: 1;
  transform: translateY(0);
}

.metrics-header h3 {
  color: white;
}

.metric-column {
  text-align: center;
}

.metric-category {
  margin-bottom: 2rem;
}

.category-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 1rem;
  background: linear-gradient(135deg, rgba(147, 51, 234, 0.3), rgba(99, 102, 241, 0.3));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #a855f7;
  border: 2px solid rgba(147, 51, 234, 0.5);
}

.category-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: white;
}

.metric-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.metric-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.metric-name {
  color: #d1d5db;
  font-size: 0.9rem;
}

.metric-value {
  color: #a855f7;
  font-weight: bold;
  font-family: 'JetBrains Mono', monospace;
}

/* Custom Solutions */
.custom-solutions {
  max-width: 1200px;
  margin: 20px auto;
}

.solutions-card {
  padding: 3rem;
  border-radius: 2rem;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.solutions-card.animate {
  opacity: 1;
  transform: translateY(0);
}

.solutions-content h3 {
  color: white;
}

.solutions-features {
  margin-top: 1.5rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #b0cfff;
  font-size: 0.9rem;
}

.feature-icon {
  color: #d8c5e9;
  font-size: 1rem;
  flex-shrink: 0;
}

/* Custom Industry Visualization */
.solutions-visual {
  display: flex;
  align-items: center;
  justify-content: center;
}

.custom-industry-viz {
  position: relative;
  width: 300px;
  height: 300px;
}

.central-hub {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #9333ea, #6366f1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  box-shadow: 0 0 30px rgba(147, 51, 234, 0.5);
}

.hub-icon {
  font-size: 2rem;
  color: white;
}

.industry-connections {
  position: relative;
  width: 100%;
  height: 100%;
}

.connection-line {
  position: absolute;
  background: linear-gradient(90deg, rgba(147, 51, 234, 0.6), rgba(147, 51, 234, 0.2));
  height: 2px;
}

.line-1 {
  top: 50%;
  left: 50%;
  width: 100px;
  transform: translate(-50%, -50%) rotate(0deg);
  transform-origin: center left;
}

.line-2 {
  top: 50%;
  left: 50%;
  width: 100px;
  transform: translate(-50%, -50%) rotate(90deg);
  transform-origin: center left;
}

.line-3 {
  top: 50%;
  left: 50%;
  width: 100px;
  transform: translate(-50%, -50%) rotate(180deg);
  transform-origin: center left;
}

.line-4 {
  top: 50%;
  left: 50%;
  width: 100px;
  transform: translate(-50%, -50%) rotate(270deg);
  transform-origin: center left;
}

.connection-point {
  position: absolute;
  width: 50px;
  height: 50px;
  background: rgba(147, 51, 234, 0.2);
  border: 2px solid rgba(147, 51, 234, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #a855f7;
  font-size: 1.2rem;
  animation: connectionPulse 4s ease-in-out infinite;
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

@keyframes connectionPulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(147, 51, 234, 0.4);
  }
  50% {
    transform: scale(1.1);
    box-shadow: 0 0 0 15px rgba(147, 51, 234, 0);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .hexagon-grid {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
  }

  .industry-hexagon {
    width: 250px;
    height: 280px;
  }

  .industry-icon {
    width: 60px;
    height: 60px;
    font-size: 1.5rem;
  }

  .hexagon-overlay {
    padding: 2.75rem 1.75rem;
  }

  .overlay-title {
    font-size: 1.15rem;
  }

  .overlay-description {
    font-size: 0.8rem;
    -webkit-line-clamp: 3;
  }

  .feature {
    font-size: 0.7rem;
  }

  .metrics-container {
    padding: 2rem;
  }

  .metrics-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .solutions-card {
    padding: 2rem;
  }

  .custom-industry-viz {
    width: 250px;
    height: 250px;
  }
}

@media screen and (max-width: 768px) {
  .hexagon-grid {
    grid-template-columns: 1fr;
    max-width: 300px;
    margin: 0 auto;
  }

  .industry-hexagon {
    width: 220px;
    height: 250px;
  }

  .hexagon-content {
    padding: 1.5rem;
  }

  .industry-icon {
    width: 50px;
    height: 50px;
    font-size: 1.25rem;
    margin-bottom: 1rem;
  }

  .industry-title {
    font-size: 1.25rem;
  }

  .stat-value {
    font-size: 1.5rem;
  }

  .hexagon-overlay {
    padding: 2.5rem 1.5rem;
  }

  .overlay-content {
    padding: 0;
  }

  .overlay-title {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }

  .overlay-description {
    font-size: 0.75rem;
    margin-bottom: 0.75rem;
    -webkit-line-clamp: 2;
  }

  .feature {
    font-size: 0.65rem;
    padding: 0.3rem 0.6rem;
  }

  .metrics-container {
    padding: 1.5rem;
  }

  .category-icon {
    width: 50px;
    height: 50px;
    font-size: 1.25rem;
  }

  .solutions-card {
    padding: 1.5rem;
  }

  .solutions-features {
    grid-template-columns: 1fr;
  }

  .custom-industry-viz {
    width: 200px;
    height: 200px;
  }

  .central-hub {
    width: 60px;
    height: 60px;
  }

  .hub-icon {
    font-size: 1.5rem;
  }

  .connection-point {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }
}
</style>