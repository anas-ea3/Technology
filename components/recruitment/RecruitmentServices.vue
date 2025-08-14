<template>
  <div id="services" class="recruitment-services bg-gray-50 py-16 lg:py-20">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <font-awesome-icon :icon="['fas', 'briefcase']" class="mr-2" />
          Our Services
        </div>
        <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Comprehensive Recruitment Solutions
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          From executive search to bulk hiring, we provide end-to-end recruitment services tailored to your business needs
        </p>
      </div>

      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Service Card 1 -->
        <div class="service-card group">
          <div class="service-icon bg-blue-500">
            <font-awesome-icon :icon="['fas', 'user-tie']" />
          </div>
          <h3 class="service-title">Executive Search</h3>
          <p class="service-description">
            Find top-tier executives and senior leadership roles with our specialized executive search services. We identify and attract C-level professionals who drive organizational success.
          </p>
          <ul class="service-features">
            <li>C-Suite & VP level positions</li>
            <li>Board member recruitment</li>
            <li>Leadership assessment</li>
          </ul>
        </div>

        <!-- Service Card 2 -->
        <div class="service-card group">
          <div class="service-icon bg-green-500">
            <font-awesome-icon :icon="['fas', 'laptop-code']" />
          </div>
          <h3 class="service-title">IT & Software Recruitment</h3>
          <p class="service-description">
            Specialized in finding exceptional software developers, IT professionals, and tech talent. We understand the technical requirements and cultural fit needed for success.
          </p>
          <ul class="service-features">
            <li>Software developers</li>
            <li>DevOps engineers</li>
            <li>Data scientists</li>
          </ul>
        </div>

        <!-- Service Card 3 -->
        <div class="service-card group">
          <div class="service-icon bg-purple-500">
            <font-awesome-icon :icon="['fas', 'users']" />
          </div>
          <h3 class="service-title">Bulk Hiring</h3>
          <p class="service-description">
            Efficiently scale your team with our bulk hiring services. Perfect for startups, new projects, or rapid expansion phases requiring multiple hires simultaneously.
          </p>
          <ul class="service-features">
            <li>Campus recruitment</li>
            <li>Mass hiring events</li>
            <li>Quick onboarding</li>
          </ul>
        </div>

        <!-- Service Card 4 -->
        <div class="service-card group">
          <div class="service-icon bg-red-500">
            <font-awesome-icon :icon="['fas', 'search']" />
          </div>
          <h3 class="service-title">Specialized Roles</h3>
          <p class="service-description">
            Hard-to-fill positions require specialized expertise. We excel at finding niche talent across various industries and technical domains.
          </p>
          <ul class="service-features">
            <li>Niche skill requirements</li>
            <li>Industry specialists</li>
            <li>Contract & permanent</li>
          </ul>
        </div>

        <!-- Service Card 5 -->
        <div class="service-card group">
          <div class="service-icon bg-yellow-500">
            <font-awesome-icon :icon="['fas', 'clipboard-check']" />
          </div>
          <h3 class="service-title">Candidate Screening</h3>
          <p class="service-description">
            Comprehensive candidate evaluation including technical assessments, background checks, and cultural fit analysis to ensure perfect matches.
          </p>
          <ul class="service-features">
            <li>Technical assessments</li>
            <li>Background verification</li>
            <li>Cultural fit analysis</li>
          </ul>
        </div>

        <!-- Service Card 6 -->
        <div class="service-card group">
          <div class="service-icon bg-indigo-500">
            <font-awesome-icon :icon="['fas', 'handshake']" />
          </div>
          <h3 class="service-title">End-to-End Support</h3>
          <p class="service-description">
            Complete recruitment lifecycle management from job posting to onboarding. We handle every step so you can focus on your business.
          </p>
          <ul class="service-features">
            <li>Job posting optimization</li>
            <li>Interview coordination</li>
            <li>Offer negotiation</li>
          </ul>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="text-center mt-16">
        <h3 class="text-2xl font-bold text-gray-900 mb-4">
          Ready to Find Your Perfect Candidates?
        </h3>
        <p class="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Let our expert recruitment team help you build exceptional teams. Contact us today to discuss your hiring needs.
        </p>
        <NuxtLink to="/contact">
          <button class="btn btn-primary">
            <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
            Get Started Today
          </button>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'RecruitmentServices',
})
</script>

<style lang="postcss" scoped>
/* Services Grid */
.service-card {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #9333ea, #ec4899);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}

.service-card:hover::before {
  transform: scaleX(1);
}

.service-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
}

.service-card:hover .service-icon {
  transform: scale(1.1);
}

.service-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.service-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.service-features {
  list-style: none;
  padding: 0;
  margin: 0;
}

.service-features li {
  position: relative;
  color: #6b7280;
  padding-left: 1.5rem;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.service-features li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.6rem;
  width: 6px;
  height: 6px;
  background: #9333ea;
  border-radius: 50%;
}

/* Button */
.btn {
  @apply px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  border: none;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-primary {
  background: linear-gradient(135deg, #9333ea 0%, #ec4899 100%);
  color: white;
  box-shadow: 0 4px 20px rgba(147, 51, 234, 0.3);
}

.btn-primary:hover {
  background: linear-gradient(135deg, #7c3aed 0%, #db2777 100%);
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.4);
  transform: scale(1.05) translateY(-2px);
}

/* Animations */
.service-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.service-card:nth-child(1) { animation-delay: 0.1s; }
.service-card:nth-child(2) { animation-delay: 0.2s; }
.service-card:nth-child(3) { animation-delay: 0.3s; }
.service-card:nth-child(4) { animation-delay: 0.4s; }
.service-card:nth-child(5) { animation-delay: 0.5s; }
.service-card:nth-child(6) { animation-delay: 0.6s; }

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  .service-card {
    padding: 1.5rem;
  }

  .service-icon {
    width: 56px;
    height: 56px;
    font-size: 20px;
  }

  .service-title {
    font-size: 1.25rem;
  }

  .grid {
    gap: 1.5rem;
  }
}

@media (max-width: 640px) {
  .recruitment-services {
    padding-top: 3rem;
    padding-bottom: 3rem;
  }

  .text-center.mb-16 {
    margin-bottom: 2rem;
  }

  .text-center.mt-16 {
    margin-top: 2rem;
  }

  .service-card {
    padding: 1.25rem;
  }
}
</style>