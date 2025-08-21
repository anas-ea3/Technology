<template>
  <section class="team-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div class="inline-block mb-4">
            <span class="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-medium">
              Our Team
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Meet the
            <span class="text-gradient" style="background: linear-gradient(135deg, #703a95, #703a95) !important; background-clip: text !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important;">Visionaries</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Behind RadixHR's success is a diverse team of passionate professionals, 
            innovators, and industry experts dedicated to transforming HR technology.
          </p>
        </div>

        <!-- Leadership Team -->
        <div class="mb-16">
          <h3 class="text-3xl font-bold text-center text-gray-900 mb-12">Leadership Team</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <!-- CEO -->
            <div class="team-card bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div class="relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" 
                  alt="Ahmed Al-Rashid - CEO & Co-Founder"
                  class="w-full h-64 object-cover team-photo"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div class="p-6">
                <h4 class="text-xl font-bold text-gray-900 mb-2">Ahmed Al-Rashid</h4>
                <p class="text-purple-600 font-semibold mb-3">CEO & Co-Founder</p>
                <p class="text-gray-600 text-sm leading-relaxed mb-4">
                  Visionary leader with 15+ years in HR technology and business strategy. 
                  Ahmed drives RadixHR's mission to revolutionize workforce management in the Middle East.
                </p>
                <div class="flex space-x-3">
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #0077b5, #004471) !important;">
                    <font-awesome-icon :icon="['fab', 'linkedin-in']" class="text-xs" />
                  </a>
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #1da1f2, #0d8bd9) !important;">
                    <font-awesome-icon :icon="['fab', 'twitter']" class="text-xs" />
                  </a>
                </div>
              </div>
            </div>

            <!-- CTO -->
            <div class="team-card bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div class="relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" 
                  alt="Sarah Johnson - CTO"
                  class="w-full h-64 object-cover team-photo"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div class="p-6">
                <h4 class="text-xl font-bold text-gray-900 mb-2">Sarah Johnson</h4>
                <p class="text-purple-600 font-semibold mb-3">Chief Technology Officer</p>
                <p class="text-gray-600 text-sm leading-relaxed mb-4">
                  AI and cloud computing expert leading our technical innovation. 
                  Sarah architected the AI Employee feature and drives our cutting-edge technology initiatives.
                </p>
                <div class="flex space-x-3">
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #0077b5, #004471) !important;">
                    <font-awesome-icon :icon="['fab', 'linkedin-in']" class="text-xs" />
                  </a>
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #333, #000) !important;">
                    <font-awesome-icon :icon="['fab', 'github']" class="text-xs" />
                  </a>
                </div>
              </div>
            </div>

            <!-- VP of Product -->
            <div class="team-card bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div class="relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" 
                  alt="Michael Chen - VP of Product"
                  class="w-full h-64 object-cover team-photo"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div class="p-6">
                <h4 class="text-xl font-bold text-gray-900 mb-2">Michael Chen</h4>
                <p class="text-purple-600 font-semibold mb-3">VP of Product</p>
                <p class="text-gray-600 text-sm leading-relaxed mb-4">
                  Product strategist with deep HR domain expertise. Michael ensures our solutions 
                  address real-world challenges while maintaining exceptional user experience.
                </p>
                <div class="flex space-x-3">
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #0077b5, #004471) !important;">
                    <font-awesome-icon :icon="['fab', 'linkedin-in']" class="text-xs" />
                  </a>
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #1da1f2, #0d8bd9) !important;">
                    <font-awesome-icon :icon="['fab', 'twitter']" class="text-xs" />
                  </a>
                </div>
              </div>
            </div>

            <!-- Head of Customer Success -->
            <div class="team-card bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div class="relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b830?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" 
                  alt="Fatima Al-Zahra - Head of Customer Success"
                  class="w-full h-64 object-cover team-photo"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div class="p-6">
                <h4 class="text-xl font-bold text-gray-900 mb-2">Fatima Al-Zahra</h4>
                <p class="text-purple-600 font-semibold mb-3">Head of Customer Success</p>
                <p class="text-gray-600 text-sm leading-relaxed mb-4">
                  Customer advocate ensuring every client achieves maximum value from RadixHR. 
                  Fatima leads our support and implementation teams with a focus on client satisfaction.
                </p>
                <div class="flex space-x-3">
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #0077b5, #004471) !important;">
                    <font-awesome-icon :icon="['fab', 'linkedin-in']" class="text-xs" />
                  </a>
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #1da1f2, #0d8bd9) !important;">
                    <font-awesome-icon :icon="['fab', 'twitter']" class="text-xs" />
                  </a>
                </div>
              </div>
            </div>

            <!-- Head of Engineering -->
            <div class="team-card bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div class="relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" 
                  alt="David Kim - Head of Engineering"
                  class="w-full h-64 object-cover team-photo"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div class="p-6">
                <h4 class="text-xl font-bold text-gray-900 mb-2">David Kim</h4>
                <p class="text-purple-600 font-semibold mb-3">Head of Engineering</p>
                <p class="text-gray-600 text-sm leading-relaxed mb-4">
                  Software engineering leader ensuring platform reliability and scalability. 
                  David manages our development team and maintains our 99.9% uptime commitment.
                </p>
                <div class="flex space-x-3">
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #0077b5, #004471) !important;">
                    <font-awesome-icon :icon="['fab', 'linkedin-in']" class="text-xs" />
                  </a>
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #333, #000) !important;">
                    <font-awesome-icon :icon="['fab', 'github']" class="text-xs" />
                  </a>
                </div>
              </div>
            </div>

            <!-- Head of Sales -->
            <div class="team-card bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div class="relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" 
                  alt="Omar Hassan - Head of Sales"
                  class="w-full h-64 object-cover team-photo"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div class="p-6">
                <h4 class="text-xl font-bold text-gray-900 mb-2">Omar Hassan</h4>
                <p class="text-purple-600 font-semibold mb-3">Head of Sales</p>
                <p class="text-gray-600 text-sm leading-relaxed mb-4">
                  Sales strategist with extensive knowledge of regional business needs. 
                  Omar builds partnerships that drive growth while ensuring perfect solution fit for clients.
                </p>
                <div class="flex space-x-3">
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #0077b5, #004471) !important;">
                    <font-awesome-icon :icon="['fab', 'linkedin-in']" class="text-xs" />
                  </a>
                  <a href="#" class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #1da1f2, #0d8bd9) !important;">
                    <font-awesome-icon :icon="['fab', 'twitter']" class="text-xs" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Team Stats -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div class="stat-card text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            <div class="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
              <font-awesome-icon :icon="['fas', 'users']" class="text-white text-xl" />
            </div>
            <div class="text-3xl font-bold text-gray-900 mb-2">50+</div>
            <div class="text-gray-600">Team Members</div>
          </div>

          <div class="stat-card text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            <div class="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
              <font-awesome-icon :icon="['fas', 'globe']" class="text-white text-xl" />
            </div>
            <div class="text-3xl font-bold text-gray-900 mb-2">15+</div>
            <div class="text-gray-600">Countries Represented</div>
          </div>

          <div class="stat-card text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            <div class="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
              <font-awesome-icon :icon="['fas', 'graduation-cap']" class="text-white text-xl" />
            </div>
            <div class="text-3xl font-bold text-gray-900 mb-2">80%</div>
            <div class="text-gray-600">Advanced Degrees</div>
          </div>

          <div class="stat-card text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            <div class="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
              <font-awesome-icon :icon="['fas', 'award']" class="text-white text-xl" />
            </div>
            <div class="text-3xl font-bold text-gray-900 mb-2">12+</div>
            <div class="text-gray-600">Years Avg Experience</div>
          </div>
        </div>

        <!-- Join Our Team CTA -->
        <div class="text-center bg-gray-50 rounded-2xl p-8 lg:p-12">
          <div class="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
            <font-awesome-icon :icon="['fas', 'handshake']" class="text-white text-2xl" />
          </div>
          <h3 class="text-3xl font-bold text-gray-900 mb-4">Join Our Growing Team</h3>
          <p class="text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
            Are you passionate about HR technology and want to make a real impact? 
            We're always looking for talented individuals to join our mission.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:careers@radixhr.com" class="btn btn-primary">
              <font-awesome-icon :icon="['fas', 'envelope']" class="mr-2" />
              View Open Positions
            </a>
            <NuxtLink to="/contact" class="btn btn-secondary">
              <font-awesome-icon :icon="['fas', 'coffee']" class="mr-2" />
              Let's Chat
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'TeamSection',
})
</script>

<style lang="postcss" scoped>
.text-gradient {
  background: linear-gradient(135deg, #703a95, #703a95) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important; /* Fallback */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient {
    color: #703a95 !important;
    background: none !important;
  }
}

.team-card {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.team-card:hover {
  transform: translateY(-8px);
}

.team-photo {
  transition: transform 0.3s ease;
}

.team-card:hover .team-photo {
  transform: scale(1.05);
}

.stat-card {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
}

.btn {
  @apply px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105;
}

.btn-primary {
  background: linear-gradient(135deg, #703a95, #703a95) !important;
  color: white !important;
  border: none !important;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #7c3aed, #db2777) !important;
}

.btn-secondary {
  @apply bg-white text-purple-600 border border-purple-200 hover:bg-purple-50;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .team-section {
    padding-top: 3rem;
    padding-bottom: 3rem;
  }
  
  h2 {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
}

@media screen and (max-width: 768px) {
  .team-section {
    padding-top: 2.5rem;
    padding-bottom: 2.5rem;
  }
  
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
  
  .text-center {
    margin-bottom: 2.5rem;
  }
  
  h2 {
    font-size: 1.5rem;
    line-height: 2rem;
    margin-bottom: 1rem;
  }
  
  .team-section .text-center p {
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 1.5rem;
  }
  
  .team-section .mb-16 {
    margin-bottom: 2.5rem;
  }
  
  .team-section h3 {
    font-size: 1.5rem;
    line-height: 2rem;
    margin-bottom: 2rem;
  }
  
  .team-section .grid {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1.5rem;
  }
  
  .team-card {
    max-width: 24rem;
    margin-left: auto;
    margin-right: auto;
  }
  
  .team-card > div:last-child {
    padding: 1rem;
  }
  
  .team-card h4 {
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 0.25rem;
  }
  
  .team-card .text-purple-600 {
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 0.5rem;
  }
  
  .team-card p {
    font-size: 0.75rem;
    line-height: 1rem;
    margin-bottom: 0.75rem;
  }
  
  .team-card a {
    width: 1.75rem;
    height: 1.75rem;
  }
  
  .team-section .grid:nth-of-type(2) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
  
  .stat-card {
    padding: 1rem;
  }
  
  .stat-card > div:first-child {
    width: 3rem;
    height: 3rem;
    margin-bottom: 0.75rem;
  }
  
  .stat-card > div:nth-child(2) {
    font-size: 1.5rem;
    line-height: 2rem;
    margin-bottom: 0.25rem;
  }
  
  .stat-card > div:last-child {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
  
  .team-section > .container > .max-w-6xl > .text-center:last-child > .bg-gray-50 {
    padding: 1.5rem;
  }
  
  .team-section .bg-gray-50 > div:first-child {
    width: 4rem;
    height: 4rem;
    margin-bottom: 1rem;
  }
  
  .team-section .bg-gray-50 h3 {
    font-size: 1.5rem;
    line-height: 2rem;
    margin-bottom: 0.75rem;
  }
  
  .team-section .bg-gray-50 p {
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 1rem;
  }
  
  .btn {
    width: 100%;
    text-align: center;
    justify-content: center;
  }
}

@media screen and (max-width: 480px) {
  .team-section {
    padding-top: 2rem;
    padding-bottom: 2rem;
  }
  
  .container {
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }
  
  .text-center {
    margin-bottom: 2rem;
  }
  
  h2 {
    font-size: 1.25rem;
    line-height: 1.75rem;
    margin-bottom: 0.75rem;
  }
  
  .team-section .text-center p {
    font-size: 1rem;
    line-height: 1.5rem;
    margin-bottom: 1rem;
  }
  
  .team-section h3 {
    font-size: 1.25rem;
    line-height: 1.75rem;
    margin-bottom: 1.5rem;
  }
  
  .team-section .grid {
    gap: 1rem;
  }
  
  .team-card img {
    height: 12rem;
  }
  
  .team-card h4 {
    font-size: 1rem;
    line-height: 1.5rem;
    margin-bottom: 0.25rem;
  }
  
  .team-section .grid:nth-of-type(2) {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 0.75rem;
  }
  
  .stat-card {
    padding: 0.75rem;
  }
  
  .stat-card > div:first-child {
    width: 2.5rem;
    height: 2.5rem;
    margin-bottom: 0.5rem;
  }
  
  .stat-card > div:nth-child(2) {
    font-size: 1.25rem;
    line-height: 1.75rem;
    margin-bottom: 0.25rem;
  }
  
  .team-section > .container > .max-w-6xl > .text-center:last-child > .bg-gray-50 {
    padding: 1rem;
  }
  
  .team-section .bg-gray-50 > div:first-child {
    width: 3.5rem;
    height: 3.5rem;
    margin-bottom: 0.75rem;
  }
  
  .team-section .bg-gray-50 h3 {
    font-size: 1.25rem;
    line-height: 1.75rem;
    margin-bottom: 0.5rem;
  }
  
  .team-section .bg-gray-50 p {
    font-size: 1rem;
    line-height: 1.5rem;
    margin-bottom: 0.75rem;
  }
}
</style>