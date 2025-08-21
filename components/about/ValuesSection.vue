<template>
  <section class="values-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div class="inline-block mb-4">
            <span class="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-medium">
              Our Values
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Core
            <span class="text-gradient" style="background: linear-gradient(135deg, #703a95, #703a95) !important; background-clip: text !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important;">Values</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The principles that guide our decisions, shape our culture, and drive our commitment 
            to delivering exceptional HR solutions for our clients.
          </p>
        </div>

        <!-- Values Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <!-- Value 1: Innovation -->
          <div class="value-card bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="w-16 h-16 rounded-full mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
              <font-awesome-icon :icon="['fas', 'lightbulb']" class="text-white text-2xl" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Innovation</h3>
            <p class="text-gray-600 leading-relaxed mb-4">
              We continuously push the boundaries of HR technology, embracing cutting-edge solutions 
              like AI and automation to solve tomorrow's workplace challenges today.
            </p>
            <ul class="space-y-2">
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;"></div>
                Continuous research and development
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;"></div>
                Embracing emerging technologies
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;"></div>
                Future-forward thinking
              </li>
            </ul>
          </div>

          <!-- Value 2: Customer Success -->
          <div class="value-card bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="w-16 h-16 rounded-full mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
              <font-awesome-icon :icon="['fas', 'heart']" class="text-white text-2xl" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Customer Success</h3>
            <p class="text-gray-600 leading-relaxed mb-4">
              Our clients' success is our primary measure of achievement. We go above and beyond 
              to ensure every organization realizes maximum value from our HR solutions.
            </p>
            <ul class="space-y-2">
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #10b981, #059669) !important;"></div>
                24/7 dedicated support
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #10b981, #059669) !important;"></div>
                Proactive customer engagement
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #10b981, #059669) !important;"></div>
                Continuous value delivery
              </li>
            </ul>
          </div>

          <!-- Value 3: Data Security -->
          <div class="value-card bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="w-16 h-16 rounded-full mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #ef4444, #dc2626) !important;">
              <font-awesome-icon :icon="['fas', 'shield']" class="text-white text-2xl" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Data Security</h3>
            <p class="text-gray-600 leading-relaxed mb-4">
              We treat client data as our most sacred responsibility, implementing enterprise-grade 
              security measures and maintaining the highest standards of data protection.
            </p>
            <ul class="space-y-2">
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #ef4444, #dc2626) !important;"></div>
                End-to-end encryption
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #ef4444, #dc2626) !important;"></div>
                Regular security audits
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #ef4444, #dc2626) !important;"></div>
                Compliance with global standards
              </li>
            </ul>
          </div>

          <!-- Value 4: Reliability -->
          <div class="value-card bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="w-16 h-16 rounded-full mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;">
              <font-awesome-icon :icon="['fas', 'anchor']" class="text-white text-2xl" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Reliability</h3>
            <p class="text-gray-600 leading-relaxed mb-4">
              Businesses depend on us for critical HR operations. We maintain 99.9% uptime and 
              ensure consistent, dependable performance that organizations can count on.
            </p>
            <ul class="space-y-2">
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;"></div>
                99.9% platform uptime
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;"></div>
                Redundant infrastructure
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;"></div>
                Proactive monitoring
              </li>
            </ul>
          </div>

          <!-- Value 5: Efficiency -->
          <div class="value-card bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="w-16 h-16 rounded-full mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
              <font-awesome-icon :icon="['fas', 'bolt']" class="text-white text-2xl" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Efficiency</h3>
            <p class="text-gray-600 leading-relaxed mb-4">
              We streamline complex HR processes, automate routine tasks, and eliminate bottlenecks 
              to help organizations operate at peak efficiency.
            </p>
            <ul class="space-y-2">
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;"></div>
                Process automation
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;"></div>
                Workflow optimization
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;"></div>
                Time-saving solutions
              </li>
            </ul>
          </div>

          <!-- Value 6: Compliance -->
          <div class="value-card bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 group">
            <div class="w-16 h-16 rounded-full mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #6366f1, #4f46e5) !important;">
              <font-awesome-icon :icon="['fas', 'gavel']" class="text-white text-2xl" />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Compliance</h3>
            <p class="text-gray-600 leading-relaxed mb-4">
              We ensure organizations meet all regulatory requirements with built-in compliance 
              features that adapt to local labor laws and international standards.
            </p>
            <ul class="space-y-2">
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #6366f1, #4f46e5) !important;"></div>
                UAE labor law compliance
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #6366f1, #4f46e5) !important;"></div>
                International standards
              </li>
              <li class="flex items-start text-sm text-gray-600">
                <div class="w-1.5 h-1.5 rounded-full mt-2 mr-3" style="background: linear-gradient(135deg, #6366f1, #4f46e5) !important;"></div>
                Automatic updates
              </li>
            </ul>
          </div>
        </div>

        <!-- Values in Action -->
        <div class="bg-gray-50 rounded-2xl p-8 lg:p-12 mb-16">
          <div class="text-center mb-8">
            <h3 class="text-3xl font-bold text-gray-900 mb-4">Values in Action</h3>
            <p class="text-lg text-gray-600 max-w-2xl mx-auto">
              See how our core values translate into real-world benefits for our clients and their employees.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <!-- Action 1 -->
            <div class="action-item text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
              <div class="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                <font-awesome-icon :icon="['fas', 'robot']" class="text-white text-lg" />
              </div>
              <h4 class="text-lg font-bold text-gray-900 mb-2">AI Employee Launch</h4>
              <p class="text-gray-600 text-sm">Our commitment to innovation led to the creation of the industry's first AI HR assistant</p>
            </div>

            <!-- Action 2 -->
            <div class="action-item text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
              <div class="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                <font-awesome-icon :icon="['fas', 'headset']" class="text-white text-lg" />
              </div>
              <h4 class="text-lg font-bold text-gray-900 mb-2">24/7 Support</h4>
              <p class="text-gray-600 text-sm">Customer success drives our round-the-clock support and rapid response times</p>
            </div>

            <!-- Action 3 -->
            <div class="action-item text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
              <div class="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                <font-awesome-icon :icon="['fas', 'lock']" class="text-white text-lg" />
              </div>
              <h4 class="text-lg font-bold text-gray-900 mb-2">Zero Breaches</h4>
              <p class="text-gray-600 text-sm">Our security-first approach has maintained a perfect track record since inception</p>
            </div>

            <!-- Action 4 -->
            <div class="action-item text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
              <div class="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                <font-awesome-icon :icon="['fas', 'chart-line']" class="text-white text-lg" />
              </div>
              <h4 class="text-lg font-bold text-gray-900 mb-2">99.9% Uptime</h4>
              <p class="text-gray-600 text-sm">Reliability commitment backed by enterprise-grade infrastructure and monitoring</p>
            </div>

            <!-- Action 5 -->
            <div class="action-item text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
              <div class="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                <font-awesome-icon :icon="['fas', 'stopwatch']" class="text-white text-lg" />
              </div>
              <h4 class="text-lg font-bold text-gray-900 mb-2">80% Time Savings</h4>
              <p class="text-gray-600 text-sm">Efficiency focus delivers measurable time savings for HR teams and employees</p>
            </div>

            <!-- Action 6 -->
            <div class="action-item text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
              <div class="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                <font-awesome-icon :icon="['fas', 'certificate']" class="text-white text-lg" />
              </div>
              <h4 class="text-lg font-bold text-gray-900 mb-2">100% Compliance</h4>
              <p class="text-gray-600 text-sm">Built-in compliance ensures all clients meet regulatory requirements effortlessly</p>
            </div>
          </div>
        </div>

        <!-- Culture Statement -->
        <div class="text-center">
          <div class="inline-block p-8 rounded-2xl" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
            <h3 class="text-2xl font-bold text-white mb-4">Our Culture Promise</h3>
            <p class="text-purple-100 mb-6 max-w-2xl">
              These values aren't just words on a wall – they're the foundation of every decision we make, 
              every feature we build, and every interaction we have with our clients and team members.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <NuxtLink to="/contact">
                <button class="bg-white text-purple-600 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                  <font-awesome-icon :icon="['fas', 'handshake']" class="mr-2" />
                  Experience Our Values
                </button>
              </NuxtLink>
              <NuxtLink to="/why-radixhr">
                <button class="bg-transparent border-2 border-white text-white font-semibold px-6 py-3 rounded-full hover:bg-white hover:text-purple-600 transition-all duration-300 transform hover:scale-105">
                  <font-awesome-icon :icon="['fas', 'arrow-right']" class="mr-2" />
                  Learn More
                </button>
              </NuxtLink>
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
  name: 'ValuesSection',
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

.value-card {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.value-card:hover {
  transform: translateY(-8px);
}

.action-item {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.action-item:hover {
  transform: translateY(-4px);
}

/* Staggered animations */
.value-card:nth-child(1) {
  animation: fadeInUp 0.6s ease-out 0.1s both;
}

.value-card:nth-child(2) {
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.value-card:nth-child(3) {
  animation: fadeInUp 0.6s ease-out 0.3s both;
}

.value-card:nth-child(4) {
  animation: fadeInUp 0.6s ease-out 0.4s both;
}

.value-card:nth-child(5) {
  animation: fadeInUp 0.6s ease-out 0.5s both;
}

.value-card:nth-child(6) {
  animation: fadeInUp 0.6s ease-out 0.6s both;
}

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
  .values-section {
    padding-top: 3rem;
    padding-bottom: 3rem;
  }
  
  h2 {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
}

@media screen and (max-width: 768px) {
  .values-section {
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
  
  .values-section .text-center > p {
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 1.5rem;
  }
  
  .values-section .grid:first-of-type {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1.5rem;
    margin-bottom: 2.5rem;
  }
  
  .value-card {
    padding: 1.5rem;
    max-width: 32rem;
    margin-left: auto;
    margin-right: auto;
  }
  
  .value-card > div:first-child {
    width: 3.5rem;
    height: 3.5rem;
    margin-bottom: 1rem;
  }
  
  .value-card h3 {
    font-size: 1.25rem;
    line-height: 1.75rem;
    margin-bottom: 0.75rem;
  }
  
  .value-card > p {
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 0.75rem;
  }
  
  .value-card ul li {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
  
  .values-section .bg-gray-50 {
    padding: 1.5rem;
    margin-bottom: 2.5rem;
  }
  
  .values-section .bg-gray-50 .text-center {
    margin-bottom: 1.5rem;
  }
  
  .values-section .bg-gray-50 h3 {
    font-size: 1.5rem;
    line-height: 2rem;
    margin-bottom: 0.75rem;
  }
  
  .values-section .bg-gray-50 .text-center > p {
    font-size: 1rem;
    line-height: 1.5rem;
  }
  
  .values-section .bg-gray-50 .grid {
    gap: 1rem;
  }
  
  .action-item {
    padding: 1rem;
  }
  
  .action-item > div:first-child {
    width: 2.5rem;
    height: 2.5rem;
    margin-bottom: 0.75rem;
  }
  
  .action-item h4 {
    font-size: 1rem;
    line-height: 1.5rem;
    margin-bottom: 0.25rem;
  }
  
  .action-item p {
    font-size: 0.75rem;
    line-height: 1rem;
  }
  
  .values-section > .container > .max-w-6xl > .text-center:last-child .inline-block {
    padding: 1.5rem;
  }
  
  .values-section > .container > .max-w-6xl > .text-center:last-child h3 {
    font-size: 1.25rem;
    line-height: 1.75rem;
    margin-bottom: 0.75rem;
  }
  
  .values-section > .container > .max-w-6xl > .text-center:last-child p {
    font-size: 1rem;
    line-height: 1.5rem;
    margin-bottom: 1rem;
  }
  
  .values-section > .container > .max-w-6xl > .text-center:last-child .flex {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .values-section > .container > .max-w-6xl > .text-center:last-child button {
    width: 100%;
    text-align: center;
    justify-content: center;
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
    padding-left: 1.5rem;
    padding-right: 1.5rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
}

@media screen and (max-width: 480px) {
  .values-section {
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
  
  .values-section .text-center > p {
    font-size: 1rem;
    line-height: 1.5rem;
    margin-bottom: 1rem;
  }
  
  .values-section .grid:first-of-type {
    gap: 1rem;
    margin-bottom: 2rem;
  }
  
  .value-card {
    padding: 1rem;
  }
  
  .value-card > div:first-child {
    width: 3rem;
    height: 3rem;
    margin-bottom: 0.75rem;
  }
  
  .value-card h3 {
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 0.5rem;
  }
  
  .value-card > p {
    font-size: 0.75rem;
    line-height: 1rem;
    margin-bottom: 0.5rem;
  }
  
  .value-card ul li {
    font-size: 0.75rem;
    line-height: 1rem;
  }
  
  .values-section .bg-gray-50 {
    padding: 1rem;
    margin-bottom: 2rem;
  }
  
  .values-section .bg-gray-50 h3 {
    font-size: 1.25rem;
    line-height: 1.75rem;
    margin-bottom: 0.5rem;
  }
  
  .values-section .bg-gray-50 .text-center > p {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
  
  .values-section .bg-gray-50 .grid {
    gap: 0.75rem;
  }
  
  .action-item {
    padding: 0.75rem;
  }
  
  .action-item > div:first-child {
    width: 2rem;
    height: 2rem;
    margin-bottom: 0.5rem;
  }
  
  .action-item h4 {
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 0.25rem;
  }
  
  .action-item p {
    font-size: 0.75rem;
    line-height: 1rem;
  }
  
  .values-section > .container > .max-w-6xl > .text-center:last-child .inline-block {
    padding: 1rem;
  }
  
  .values-section > .container > .max-w-6xl > .text-center:last-child h3 {
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 0.5rem;
  }
  
  .values-section > .container > .max-w-6xl > .text-center:last-child p {
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 0.75rem;
  }
}
</style>