<template>
  <div class="recruitment-banner bg-white">
    <div class="container mx-auto px-4 xl:px-6 py-16 lg:py-20">
      <div class="flex flex-col lg:flex-row items-center justify-between gap-12">
        <!-- Left Content -->
        <div class="flex-1 text-left lg:pr-8">
          <div class="recruitment-content">
            <!-- Badge -->
            <div class="inline-flex items-center bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <div class="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
              Expert Recruitment Services
            </div>

            <!-- Main Heading -->
            <h1 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Find the Perfect
              <span class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600">Talent</span><br />
              for Your Business
            </h1>

            <!-- Description -->
            <p class="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
              Transform your hiring process with RadixHR's comprehensive recruitment services. Our expert team delivers end-to-end talent acquisition solutions, from sourcing to onboarding, helping you build exceptional teams that drive business success.
            </p>

            <!-- Stats -->
            <div class="flex flex-wrap items-center gap-8 mb-8">
              <div class="stat-item">
                <div class="text-3xl font-bold text-purple-600">500+</div>
                <div class="text-sm text-gray-500">Successful Placements</div>
              </div>
              <div class="stat-item">
                <div class="text-3xl font-bold text-purple-600">95%</div>
                <div class="text-sm text-gray-500">Client Satisfaction</div>
              </div>
              <div class="stat-item">
                <div class="text-3xl font-bold text-purple-600">30+</div>
                <div class="text-sm text-gray-500">Industry Sectors</div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4">
              <NuxtLink to="/contact">
                <button class="btn btn-primary group">
                  <font-awesome-icon :icon="['fas', 'handshake']" class="mr-2" />
                  Start Recruiting
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </NuxtLink>
              <NuxtLink to="#services">
                <button class="btn btn-secondary">
                  <font-awesome-icon :icon="['fas', 'users']" class="mr-2" />
                  Our Services
                </button>
              </NuxtLink>
            </div>
          </div>
        </div>

        <!-- Right Image -->
        <div class="flex-1 lg:max-w-lg">
          <div class="recruitment-image-container">
            <div class="image-wrapper">
              <img
                src="~/assets/images/softwareRecruitment-Img.png"
                alt="Software Recruitment Services"
                class="recruitment-image w-full h-auto rounded-2xl shadow-2xl"
              />
              <div class="image-glow"></div>
            </div>
            
            <!-- Floating Elements -->
            <div class="floating-elements">
              <div class="floating-card card-1">
                <div class="card-icon bg-green-100 text-green-600">
                  <font-awesome-icon :icon="['fas', 'circle-check']" />
                </div>
                <div class="card-text">
                  <div class="font-semibold text-gray-800">Quality Match</div>
                  <div class="text-sm text-gray-600">98% accuracy</div>
                </div>
              </div>

              <div class="floating-card card-2">
                <div class="card-icon bg-blue-100 text-blue-600">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                </div>
                <div class="card-text">
                  <div class="font-semibold text-gray-800">Fast Turnaround</div>
                  <div class="text-sm text-gray-600">5-10 days avg</div>
                </div>
              </div>

              <div class="floating-card card-3">
                <div class="card-icon bg-purple-100 text-purple-600">
                  <font-awesome-icon :icon="['fas', 'star']" />
                </div>
                <div class="card-text">
                  <div class="font-semibold text-gray-800">Expert Team</div>
                  <div class="text-sm text-gray-600">10+ years exp</div>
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
  name: 'RecruitmentBanner',
})
</script>

<style lang="postcss" scoped>
/* Main Banner */
.recruitment-banner {
  background: linear-gradient(135deg, #fafafa 0%, #ffffff 50%, #f8fafc 100%);
  position: relative;
  overflow: hidden;
}

.recruitment-banner::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.03), rgba(236, 72, 153, 0.03));
  pointer-events: none;
}

/* Content Animation */
.recruitment-content > * {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.recruitment-content .inline-flex {
  animation-delay: 0.1s;
}

.recruitment-content h1 {
  animation-delay: 0.2s;
}

.recruitment-content p {
  animation-delay: 0.3s;
}

.recruitment-content .flex:nth-last-child(2) {
  animation-delay: 0.4s;
}

.recruitment-content .flex:last-child {
  animation-delay: 0.5s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Text Gradient Safe - Enhanced fallback for production */
.text-gradient-safe {
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #9333ea; /* Fallback color */
}

/* Fallback for browsers that don't support background-clip: text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #9333ea !important;
    background: none !important;
    -webkit-text-fill-color: initial !important;
  }
}

/* Additional fallback for older browsers */
.text-gradient-safe {
  color: #9333ea;
}

.text-gradient-safe {
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Image Container */
.recruitment-image-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.image-wrapper {
  position: relative;
  max-width: 100%;
  animation: slideInRight 1s ease-out 0.6s both;
}

.recruitment-image {
  position: relative;
  z-index: 2;
  transition: transform 0.3s ease;
}

.recruitment-image:hover {
  transform: scale(1.02);
}

.image-glow {
  position: absolute;
  inset: -20px;
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(236, 72, 153, 0.2));
  border-radius: 32px;
  filter: blur(20px);
  opacity: 0.6;
  z-index: 1;
  animation: pulseGlow 3s ease-in-out infinite;
}

@keyframes pulseGlow {
  0%, 100% { opacity: 0.4; transform: scale(0.95); }
  50% { opacity: 0.7; transform: scale(1.05); }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Floating Elements */
.floating-elements {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.floating-card {
  position: absolute;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 16px;
  padding: 16px;
  display: flex;
  items: center;
  gap: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  min-width: 180px;
  opacity: 0;
  transform: scale(0.8);
  animation: floatingCardAppear 0.8s ease-out forwards;
}

.floating-card:hover {
  transform: scale(1.05) translateY(-5px);
  transition: transform 0.3s ease;
}

.card-1 {
  top: 10%;
  left: -10%;
  animation-delay: 1.2s;
  animation: floatingCardAppear 0.8s ease-out 1.2s both, float1 4s ease-in-out infinite 2s;
}

.card-2 {
  top: 60%;
  right: -15%;
  animation-delay: 1.4s;
  animation: floatingCardAppear 0.8s ease-out 1.4s both, float2 4s ease-in-out infinite 2.5s;
}

.card-3 {
  bottom: 20%;
  left: -5%;
  animation-delay: 1.6s;
  animation: floatingCardAppear 0.8s ease-out 1.6s both, float3 4s ease-in-out infinite 3s;
}

@keyframes floatingCardAppear {
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes float1 {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(1deg); }
}

@keyframes float2 {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(-1deg); }
}

@keyframes float3 {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-8px) rotate(0.5deg); }
}

.card-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.card-text {
  min-width: 0;
}

/* Buttons */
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

.btn-secondary {
  background: white;
  color: #6b7280;
  border: 2px solid #e5e7eb;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.btn-secondary:hover {
  background: #f9fafb;
  border-color: #d1d5db;
  color: #374151;
  transform: scale(1.05) translateY(-2px);
}

/* Stats */
.stat-item {
  text-align: center;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .floating-card {
    min-width: 160px;
    padding: 12px;
    gap: 10px;
  }

  .card-icon {
    width: 36px;
    height: 36px;
    font-size: 16px;
  }

  .card-1 { left: -5%; }
  .card-2 { right: -10%; }
  .card-3 { left: 0%; }
}

@media (max-width: 768px) {
  .floating-elements {
    display: none;
  }

  .recruitment-image-container {
    margin-top: 2rem;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }

  .flex.flex-wrap.gap-8 {
    gap: 1rem;
    justify-content: space-between;
  }

  .stat-item {
    flex: 1;
    min-width: 0;
  }
}

@media (max-width: 640px) {
  .recruitment-banner {
    padding-top: 2rem;
    padding-bottom: 2rem;
  }

  .text-4xl {
    font-size: 2.5rem;
  }

  .text-xl {
    font-size: 1.125rem;
  }

  .flex.flex-wrap.gap-8 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    text-align: center;
  }
}
</style>