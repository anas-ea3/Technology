<template>
  <div class="recruitment-process bg-white py-16 lg:py-20">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <font-awesome-icon :icon="['fas', 'route']" class="mr-2" />
          Our Process
        </div>
        <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Streamlined Recruitment Process
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Our proven 6-step process ensures efficient, transparent, and successful candidate placement
        </p>
      </div>

      <!-- Process Timeline -->
      <div class="process-timeline">
        <div class="timeline-line"></div>
        
        <!-- Step 1 -->
        <div class="process-step" data-step="1">
          <div class="step-indicator">
            <div class="step-number">1</div>
            <div class="step-icon bg-purple-500">
              <font-awesome-icon :icon="['fas', 'comments']" />
            </div>
          </div>
          <div class="step-content">
            <h3 class="step-title">Requirements Analysis</h3>
            <p class="step-description">
              We start with a detailed consultation to understand your specific needs, company culture, role requirements, and success criteria for the position.
            </p>
            <ul class="step-features">
              <li>Detailed job analysis</li>
              <li>Cultural fit assessment</li>
              <li>Timeline establishment</li>
            </ul>
          </div>
        </div>

        <!-- Step 2 -->
        <div class="process-step" data-step="2">
          <div class="step-indicator">
            <div class="step-number">2</div>
            <div class="step-icon bg-blue-500">
              <font-awesome-icon :icon="['fas', 'search']" />
            </div>
          </div>
          <div class="step-content">
            <h3 class="step-title">Talent Sourcing</h3>
            <p class="step-description">
              Our team leverages multiple channels including our extensive network, job boards, social platforms, and referrals to identify potential candidates.
            </p>
            <ul class="step-features">
              <li>Multi-channel sourcing</li>
              <li>Database mining</li>
              <li>Network referrals</li>
            </ul>
          </div>
        </div>

        <!-- Step 3 -->
        <div class="process-step" data-step="3">
          <div class="step-indicator">
            <div class="step-number">3</div>
            <div class="step-icon bg-green-500">
              <font-awesome-icon :icon="['fas', 'user-check']" />
            </div>
          </div>
          <div class="step-content">
            <h3 class="step-title">Candidate Screening</h3>
            <p class="step-description">
              Comprehensive evaluation including resume review, initial interviews, skill assessments, and background verification to shortlist the best candidates.
            </p>
            <ul class="step-features">
              <li>Technical assessments</li>
              <li>Initial interviews</li>
              <li>Background checks</li>
            </ul>
          </div>
        </div>

        <!-- Step 4 -->
        <div class="process-step" data-step="4">
          <div class="step-indicator">
            <div class="step-number">4</div>
            <div class="step-icon bg-yellow-500">
              <font-awesome-icon :icon="['fas', 'users']" />
            </div>
          </div>
          <div class="step-content">
            <h3 class="step-title">Client Presentation</h3>
            <p class="step-description">
              We present a curated list of top candidates with detailed profiles, assessment results, and our recommendations for your review and selection.
            </p>
            <ul class="step-features">
              <li>Detailed candidate profiles</li>
              <li>Assessment reports</li>
              <li>Recommendation summary</li>
            </ul>
          </div>
        </div>

        <!-- Step 5 -->
        <div class="process-step" data-step="5">
          <div class="step-indicator">
            <div class="step-number">5</div>
            <div class="step-icon bg-red-500">
              <font-awesome-icon :icon="['fas', 'calendar-alt']" />
            </div>
          </div>
          <div class="step-content">
            <h3 class="step-title">Interview Coordination</h3>
            <p class="step-description">
              We manage the entire interview process, coordinating schedules, facilitating discussions, and gathering feedback from both parties.
            </p>
            <ul class="step-features">
              <li>Schedule coordination</li>
              <li>Interview facilitation</li>
              <li>Feedback collection</li>
            </ul>
          </div>
        </div>

        <!-- Step 6 -->
        <div class="process-step" data-step="6">
          <div class="step-indicator">
            <div class="step-number">6</div>
            <div class="step-icon bg-indigo-500">
              <font-awesome-icon :icon="['fas', 'handshake']" />
            </div>
          </div>
          <div class="step-content">
            <h3 class="step-title">Offer & Onboarding</h3>
            <p class="step-description">
              Final step includes offer negotiation, acceptance facilitation, and onboarding support to ensure smooth transition for both candidate and client.
            </p>
            <ul class="step-features">
              <li>Offer negotiation</li>
              <li>Contract finalization</li>
              <li>Onboarding support</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Key Benefits -->
      <div class="benefits-section mt-16">
        <h3 class="text-2xl font-bold text-gray-900 text-center mb-12">
          Why Our Process Works
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="benefit-card">
            <div class="benefit-icon bg-purple-100 text-purple-600">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
            <h4 class="benefit-title">Fast Turnaround</h4>
            <p class="benefit-description">Average placement time of 5-10 business days</p>
          </div>
          <div class="benefit-card">
            <div class="benefit-icon bg-green-100 text-green-600">
              <font-awesome-icon :icon="['fas', 'target']" />
            </div>
            <h4 class="benefit-title">High Accuracy</h4>
            <p class="benefit-description">95% candidate retention rate after 1 year</p>
          </div>
          <div class="benefit-card">
            <div class="benefit-icon bg-blue-100 text-blue-600">
              <font-awesome-icon :icon="['fas', 'shield-alt']" />
            </div>
            <h4 class="benefit-title">Quality Assurance</h4>
            <p class="benefit-description">Comprehensive screening and verification process</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'RecruitmentProcess',
})
</script>

<style lang="postcss" scoped>
/* Process Timeline */
.process-timeline {
  position: relative;
  max-width: 1000px;
  margin: 0 auto;
}

.timeline-line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(180deg, #e5e7eb, #9ca3af, #e5e7eb);
  transform: translateX(-50%);
  border-radius: 2px;
}

.process-step {
  position: relative;
  display: flex;
  align-items: flex-start;
  margin-bottom: 4rem;
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.process-step:nth-child(odd) {
  flex-direction: row;
  padding-right: 50%;
}

.process-step:nth-child(even) {
  flex-direction: row-reverse;
  padding-left: 50%;
  text-align: right;
}

.process-step:nth-child(2) { animation-delay: 0.2s; }
.process-step:nth-child(3) { animation-delay: 0.4s; }
.process-step:nth-child(4) { animation-delay: 0.6s; }
.process-step:nth-child(5) { animation-delay: 0.8s; }
.process-step:nth-child(6) { animation-delay: 1s; }
.process-step:nth-child(7) { animation-delay: 1.2s; }

.step-indicator {
  position: absolute;
  left: 50%;
  top: 0;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 2;
}

.step-number {
  background: white;
  color: #9333ea;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  border: 3px solid #9333ea;
  margin-bottom: 1rem;
}

.step-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  border: 4px solid white;
}

.step-content {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
  margin: 1rem 3rem 0 3rem;
  max-width: 400px;
  transition: all 0.3s ease;
}

.step-content:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
}

.process-step:nth-child(odd) .step-content {
  margin-left: 0;
}

.process-step:nth-child(even) .step-content {
  margin-right: 0;
}

.step-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
}

.step-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.step-features {
  list-style: none;
  padding: 0;
  margin: 0;
}

.step-features li {
  position: relative;
  color: #6b7280;
  padding-left: 1.5rem;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.step-features li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.6rem;
  width: 6px;
  height: 6px;
  background: #9333ea;
  border-radius: 50%;
}

.process-step:nth-child(even) .step-features li {
  padding-left: 0;
  padding-right: 1.5rem;
}

.process-step:nth-child(even) .step-features li::before {
  left: auto;
  right: 0;
}

/* Benefits Section */
.benefit-card {
  text-align: center;
  padding: 2rem 1rem;
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 1.4s;
}

.benefit-card:nth-child(2) { animation-delay: 1.6s; }
.benefit-card:nth-child(3) { animation-delay: 1.8s; }

.benefit-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  margin: 0 auto 1rem;
  transition: all 0.3s ease;
}

.benefit-card:hover .benefit-icon {
  transform: scale(1.1);
}

.benefit-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.benefit-description {
  color: #6b7280;
  line-height: 1.5;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media (max-width: 1024px) {
  .timeline-line {
    left: 32px;
  }

  .process-step {
    flex-direction: row !important;
    padding-left: 80px !important;
    padding-right: 0 !important;
    text-align: left !important;
  }

  .step-indicator {
    left: 32px;
  }

  .step-content {
    margin: 1rem 0 0 2rem !important;
    max-width: none;
  }

  .step-features li {
    padding-left: 1.5rem !important;
    padding-right: 0 !important;
  }

  .step-features li::before {
    left: 0 !important;
    right: auto !important;
  }
}

@media (max-width: 768px) {
  .process-timeline {
    padding: 0 1rem;
  }

  .timeline-line {
    left: 24px;
  }

  .process-step {
    padding-left: 60px !important;
    margin-bottom: 3rem;
  }

  .step-indicator {
    left: 24px;
  }

  .step-number {
    width: 24px;
    height: 24px;
    font-size: 12px;
    border-width: 2px;
  }

  .step-icon {
    width: 48px;
    height: 48px;
    font-size: 18px;
    border-width: 3px;
  }

  .step-content {
    padding: 1.5rem;
    margin: 0.5rem 0 0 1rem !important;
  }

  .step-title {
    font-size: 1.25rem;
  }

  .benefit-icon {
    width: 64px;
    height: 64px;
    font-size: 24px;
  }
}

@media (max-width: 640px) {
  .recruitment-process {
    padding-top: 3rem;
    padding-bottom: 3rem;
  }

  .text-center.mb-16 {
    margin-bottom: 2rem;
  }

  .benefits-section {
    margin-top: 2rem;
  }

  .grid.gap-8 {
    gap: 2rem;
  }
}
</style>