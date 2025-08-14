<template>
  <div class="why-choose-us bg-white py-16 lg:py-20">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <font-awesome-icon :icon="['fas', 'star']" class="mr-2" />
          Why Choose RadixHR
        </div>
        <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Your Trusted Recruitment Partner
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Combining industry expertise, cutting-edge technology, and personalized service to deliver exceptional recruitment results
        </p>
      </div>

      <!-- Main Benefits Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <!-- Left Column - Key Benefits -->
        <div class="benefits-list">
          <div class="benefit-item">
            <div class="benefit-icon bg-purple-500">
              <font-awesome-icon :icon="['fas', 'users-gear']" />
            </div>
            <div class="benefit-content">
              <h3 class="benefit-title">Expert Team</h3>
              <p class="benefit-description">
                Our seasoned recruitment professionals bring 10+ years of experience across diverse industries, ensuring deep understanding of market dynamics and candidate expectations.
              </p>
            </div>
          </div>

          <div class="benefit-item">
            <div class="benefit-icon bg-blue-500">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
            <div class="benefit-content">
              <h3 class="benefit-title">Fast Turnaround</h3>
              <p class="benefit-description">
                Average placement time of 5-10 business days with our streamlined process and extensive candidate database, helping you fill positions quickly without compromising quality.
              </p>
            </div>
          </div>

          <div class="benefit-item">
            <div class="benefit-icon bg-green-500">
              <font-awesome-icon :icon="['fas', 'shield-check']" />
            </div>
            <div class="benefit-content">
              <h3 class="benefit-title">Quality Guarantee</h3>
              <p class="benefit-description">
                95% candidate retention rate after one year, backed by comprehensive screening, assessment processes, and our replacement guarantee policy.
              </p>
            </div>
          </div>

          <div class="benefit-item">
            <div class="benefit-icon bg-red-500">
              <font-awesome-icon :icon="['fas', 'globe-asia']" />
            </div>
            <div class="benefit-content">
              <h3 class="benefit-title">UAE Market Expertise</h3>
              <p class="benefit-description">
                Deep knowledge of UAE labor laws, visa processes, and cultural nuances, ensuring compliant and successful placements across the Emirates.
              </p>
            </div>
          </div>
        </div>

        <!-- Right Column - Stats & Testimonial -->
        <div class="achievements-section">
          <div class="achievements-card">
            <div class="achievements-header">
              <h3 class="achievements-title">Our Track Record</h3>
              <div class="achievements-subtitle">Proven results across industries</div>
            </div>

            <div class="achievements-grid">
              <div class="achievement-stat">
                <div class="stat-number">750+</div>
                <div class="stat-label">Successful Placements</div>
              </div>
              <div class="achievement-stat">
                <div class="stat-number">200+</div>
                <div class="stat-label">Partner Companies</div>
              </div>
              <div class="achievement-stat">
                <div class="stat-number">30+</div>
                <div class="stat-label">Industry Sectors</div>
              </div>
              <div class="achievement-stat">
                <div class="stat-number">98%</div>
                <div class="stat-label">Client Satisfaction</div>
              </div>
            </div>

            <!-- Testimonial -->
            <div class="testimonial-card">
              <div class="testimonial-content">
                <font-awesome-icon :icon="['fas', 'quote-left']" class="quote-icon" />
                <p class="testimonial-text">
                  "RadixHR transformed our hiring process. Their team understood our requirements perfectly and delivered exceptional candidates within days. The quality and cultural fit exceeded our expectations."
                </p>
              </div>
              <div class="testimonial-author">
                <div class="author-info">
                  <div class="author-name">Sarah Al-Rashid</div>
                  <div class="author-title">HR Director, TechVision UAE</div>
                </div>
                <div class="testimonial-rating">
                  <div class="stars">
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Competitive Advantages -->
      <div class="advantages-section">
        <h3 class="section-subtitle text-center mb-12">
          What Sets Us Apart
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="advantage-card">
            <div class="advantage-icon bg-indigo-100 text-indigo-600">
              <font-awesome-icon :icon="['fas', 'database']" />
            </div>
            <h4 class="advantage-title">Extensive Network</h4>
            <p class="advantage-desc">Access to 50K+ qualified candidates across all skill levels</p>
          </div>

          <div class="advantage-card">
            <div class="advantage-icon bg-teal-100 text-teal-600">
              <font-awesome-icon :icon="['fas', 'robot']" />
            </div>
            <h4 class="advantage-title">AI-Powered Matching</h4>
            <p class="advantage-desc">Advanced algorithms for precise candidate-role compatibility</p>
          </div>

          <div class="advantage-card">
            <div class="advantage-icon bg-yellow-100 text-yellow-600">
              <font-awesome-icon :icon="['fas', 'headset']" />
            </div>
            <h4 class="advantage-title">24/7 Support</h4>
            <p class="advantage-desc">Dedicated support throughout the entire recruitment process</p>
          </div>

          <div class="advantage-card">
            <div class="advantage-icon bg-pink-100 text-pink-600">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <h4 class="advantage-title">Market Intelligence</h4>
            <p class="advantage-desc">Real-time salary benchmarks and industry trend insights</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'WhyChooseUs',
})
</script>

<style lang="postcss" scoped>
/* Benefits List */
.benefits-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.benefit-item {
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  opacity: 0;
  transform: translateX(-30px);
  animation: slideInLeft 0.8s ease-out forwards;
}

.benefit-item:nth-child(1) { animation-delay: 0.1s; }
.benefit-item:nth-child(2) { animation-delay: 0.2s; }
.benefit-item:nth-child(3) { animation-delay: 0.3s; }
.benefit-item:nth-child(4) { animation-delay: 0.4s; }

.benefit-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  flex-shrink: 0;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.benefit-item:hover .benefit-icon {
  transform: scale(1.1);
}

.benefit-content {
  flex: 1;
  min-width: 0;
}

.benefit-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

.benefit-description {
  color: #6b7280;
  line-height: 1.6;
  font-size: 1rem;
}

/* Achievements Section */
.achievements-section {
  opacity: 0;
  transform: translateX(30px);
  animation: slideInRight 0.8s ease-out 0.3s forwards;
}

.achievements-card {
  background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
  border-radius: 24px;
  padding: 2.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
  height: 100%;
  position: relative;
  overflow: hidden;
}

.achievements-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #9333ea, #ec4899);
}

.achievements-header {
  margin-bottom: 2rem;
  text-align: center;
}

.achievements-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.achievements-subtitle {
  color: #6b7280;
  font-size: 1rem;
}

.achievements-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin-bottom: 2.5rem;
}

.achievement-stat {
  text-align: center;
  padding: 1.5rem;
  background: rgba(147, 51, 234, 0.05);
  border-radius: 16px;
  transition: all 0.3s ease;
}

.achievement-stat:hover {
  background: rgba(147, 51, 234, 0.1);
  transform: translateY(-4px);
}

.stat-number {
  font-size: 2.25rem;
  font-weight: 800;
  color: #9333ea;
  line-height: 1.1;
  margin-bottom: 0.5rem;
}

.stat-label {
  color: #6b7280;
  font-size: 0.9rem;
  font-weight: 500;
}

/* Testimonial */
.testimonial-card {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.testimonial-content {
  position: relative;
  margin-bottom: 1.5rem;
}

.quote-icon {
  color: #9333ea;
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.testimonial-text {
  color: #374151;
  line-height: 1.6;
  font-style: italic;
  font-size: 1rem;
}

.testimonial-author {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 1rem;
  border-top: 1px solid #f3f4f6;
}

.author-name {
  font-weight: 600;
  color: #1f2937;
  font-size: 1rem;
}

.author-title {
  color: #6b7280;
  font-size: 0.9rem;
}

.testimonial-rating .stars {
  display: flex;
  gap: 0.25rem;
  color: #fbbf24;
}

/* Section Subtitle */
.section-subtitle {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
}

/* Advantages Section */
.advantages-section {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out 0.6s forwards;
}

.advantage-card {
  text-align: center;
  padding: 2rem 1rem;
  transition: all 0.3s ease;
  border-radius: 16px;
}

.advantage-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
  background: white;
}

.advantage-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  margin: 0 auto 1.5rem;
  transition: all 0.3s ease;
}

.advantage-card:hover .advantage-icon {
  transform: scale(1.1);
}

.advantage-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.75rem;
}

.advantage-desc {
  color: #6b7280;
  line-height: 1.5;
  font-size: 0.95rem;
}

/* Animations */
@keyframes slideInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media (max-width: 1024px) {
  .grid.grid-cols-1.lg\\:grid-cols-2 {
    gap: 3rem;
  }

  .achievements-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  .stat-number {
    font-size: 2rem;
  }
}

@media (max-width: 768px) {
  .why-choose-us {
    padding-top: 3rem;
    padding-bottom: 3rem;
  }

  .text-center.mb-16 {
    margin-bottom: 2rem;
  }

  .grid.grid-cols-1.lg\\:grid-cols-2 {
    gap: 2rem;
  }

  .benefit-item {
    gap: 1rem;
  }

  .benefit-icon {
    width: 56px;
    height: 56px;
    font-size: 20px;
  }

  .benefit-title {
    font-size: 1.25rem;
  }

  .achievements-card {
    padding: 2rem;
  }

  .achievements-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .achievement-stat {
    padding: 1rem;
  }

  .stat-number {
    font-size: 1.75rem;
  }

  .testimonial-card {
    padding: 1.5rem;
  }

  .testimonial-author {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .advantage-icon {
    width: 64px;
    height: 64px;
    font-size: 24px;
  }

  .advantage-card {
    padding: 1.5rem 1rem;
  }
}

@media (max-width: 640px) {
  .benefits-list {
    gap: 1.5rem;
  }

  .benefit-item {
    flex-direction: column;
    text-align: center;
    align-items: center;
  }

  .achievements-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-4 {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  .advantage-card {
    padding: 1rem;
  }

  .section-subtitle {
    font-size: 1.5rem;
    margin-bottom: 2rem;
  }
}
</style>