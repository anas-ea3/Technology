<template>
  <section class="company-stats py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div class="inline-block mb-4">
            <span class="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-medium">
              Our Impact
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            RadixHR by the
            <span class="text-gradient" style="background: linear-gradient(135deg, #9333ea, #ec4899) !important; background-clip: text !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important;">Numbers</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our achievements and growth reflect our commitment to delivering exceptional 
            HR solutions that drive real business results for our clients.
          </p>
        </div>

        <!-- Main Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <!-- Stat 1: Clients -->
          <div class="stat-card bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center" style="background: linear-gradient(135deg, #9333ea, #ec4899) !important;">
              <font-awesome-icon :icon="['fas', 'building']" class="text-white text-2xl" />
            </div>
            <div class="stat-number text-4xl font-bold text-gray-900 mb-2" data-target="1000">0</div>
            <div class="text-lg font-semibold text-purple-600 mb-2">Companies Trust Us</div>
            <div class="text-gray-600 text-sm">Across UAE and Middle East</div>
          </div>

          <!-- Stat 2: Employees Managed -->
          <div class="stat-card bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
              <font-awesome-icon :icon="['fas', 'users']" class="text-white text-2xl" />
            </div>
            <div class="stat-number text-4xl font-bold text-gray-900 mb-2" data-target="50000">0</div>
            <div class="text-lg font-semibold text-blue-600 mb-2">Employees Managed</div>
            <div class="text-gray-600 text-sm">Daily active users on platform</div>
          </div>

          <!-- Stat 3: Uptime -->
          <div class="stat-card bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
              <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-white text-2xl" />
            </div>
            <div class="stat-number text-4xl font-bold text-gray-900 mb-2" data-target="99.9">0</div>
            <div class="text-lg font-semibold text-green-600 mb-2">Platform Uptime</div>
            <div class="text-gray-600 text-sm">Reliable, always-on service</div>
          </div>

          <!-- Stat 4: Support -->
          <div class="stat-card bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
              <font-awesome-icon :icon="['fas', 'clock']" class="text-white text-2xl" />
            </div>
            <div class="stat-number text-4xl font-bold text-gray-900 mb-2" data-target="24">0</div>
            <div class="text-lg font-semibold text-orange-600 mb-2">24/7 Support</div>
            <div class="text-gray-600 text-sm">Round-the-clock assistance</div>
          </div>
        </div>

        <!-- Secondary Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          <!-- Features -->
          <div class="secondary-stat text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <div class="text-3xl font-bold text-gray-900 mb-1" data-target="50">0</div>
            <div class="text-sm text-gray-600">Features</div>
          </div>

          <!-- Integrations -->
          <div class="secondary-stat text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <div class="text-3xl font-bold text-gray-900 mb-1" data-target="100">0</div>
            <div class="text-sm text-gray-600">Integrations</div>
          </div>

          <!-- Countries -->
          <div class="secondary-stat text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <div class="text-3xl font-bold text-gray-900 mb-1" data-target="15">0</div>
            <div class="text-sm text-gray-600">Countries</div>
          </div>

          <!-- Languages -->
          <div class="secondary-stat text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <div class="text-3xl font-bold text-gray-900 mb-1" data-target="8">0</div>
            <div class="text-sm text-gray-600">Languages</div>
          </div>

          <!-- Support Tickets -->
          <div class="secondary-stat text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <div class="text-3xl font-bold text-gray-900 mb-1" data-target="98">0</div>
            <div class="text-sm text-gray-600">Satisfaction %</div>
          </div>

          <!-- Processing Time -->
          <div class="secondary-stat text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
            <div class="text-3xl font-bold text-gray-900 mb-1" data-target="2">0</div>
            <div class="text-sm text-gray-600">Hrs Response</div>
          </div>
        </div>

        <!-- Achievement Timeline -->
        <div class="mb-16">
          <h3 class="text-3xl font-bold text-center text-gray-900 mb-12">Growth Milestones</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <!-- Milestone 1 -->
            <div class="milestone bg-white rounded-xl shadow-lg p-6 border border-gray-100 text-center">
              <div class="text-2xl font-bold text-purple-600 mb-2">2014</div>
              <div class="text-lg font-semibold text-gray-900 mb-2">Founded</div>
              <div class="text-gray-600 text-sm">Started with a vision to transform HR</div>
            </div>

            <!-- Milestone 2 -->
            <div class="milestone bg-white rounded-xl shadow-lg p-6 border border-gray-100 text-center">
              <div class="text-2xl font-bold text-blue-600 mb-2">2017</div>
              <div class="text-lg font-semibold text-gray-900 mb-2">100+ Clients</div>
              <div class="text-gray-600 text-sm">Reached first major milestone</div>
            </div>

            <!-- Milestone 3 -->
            <div class="milestone bg-white rounded-xl shadow-lg p-6 border border-gray-100 text-center">
              <div class="text-2xl font-bold text-green-600 mb-2">2020</div>
              <div class="text-lg font-semibold text-gray-900 mb-2">500+ Clients</div>
              <div class="text-gray-600 text-sm">Exponential growth phase</div>
            </div>

            <!-- Milestone 4 -->
            <div class="milestone bg-white rounded-xl shadow-lg p-6 border border-gray-100 text-center">
              <div class="text-2xl font-bold text-orange-600 mb-2">2024</div>
              <div class="text-lg font-semibold text-gray-900 mb-2">1000+ Clients</div>
              <div class="text-gray-600 text-sm">Market leadership position</div>
            </div>
          </div>
        </div>

        <!-- Recognition Section -->
        <div class="bg-white rounded-2xl shadow-xl p-8 lg:p-12 border border-gray-100">
          <div class="text-center mb-8">
            <h3 class="text-3xl font-bold text-gray-900 mb-4">Industry Recognition</h3>
            <p class="text-lg text-gray-600 max-w-2xl mx-auto">
              Our commitment to excellence has been recognized by leading industry organizations 
              and publications across the region.
            </p>
          </div>

          <!-- Awards Grid -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Award 1 -->
            <div class="award text-center">
              <div class="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #fbbf24, #f59e0b) !important;">
                <font-awesome-icon :icon="['fas', 'trophy']" class="text-white text-2xl" />
              </div>
              <h4 class="text-xl font-bold text-gray-900 mb-2">Best HR Software</h4>
              <p class="text-purple-600 font-semibold mb-2">UAE Tech Awards 2023</p>
              <p class="text-gray-600 text-sm">Recognized for innovation in HR technology</p>
            </div>

            <!-- Award 2 -->
            <div class="award text-center">
              <div class="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #c084fc, #9333ea) !important;">
                <font-awesome-icon :icon="['fas', 'medal']" class="text-white text-2xl" />
              </div>
              <h4 class="text-xl font-bold text-gray-900 mb-2">Innovation Leader</h4>
              <p class="text-purple-600 font-semibold mb-2">MENA Business Awards 2023</p>
              <p class="text-gray-600 text-sm">Leading innovation in workplace technology</p>
            </div>

            <!-- Award 3 -->
            <div class="award text-center">
              <div class="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #60a5fa, #3b82f6) !important;">
                <font-awesome-icon :icon="['fas', 'star']" class="text-white text-2xl" />
              </div>
              <h4 class="text-xl font-bold text-gray-900 mb-2">Customer Choice</h4>
              <p class="text-purple-600 font-semibold mb-2">Software Review 2024</p>
              <p class="text-gray-600 text-sm">Highest customer satisfaction rating</p>
            </div>
          </div>
        </div>

        <!-- Growth Chart Visualization -->
        <div class="mt-16 text-center">
          <h3 class="text-3xl font-bold text-gray-900 mb-8">Our Growth Journey</h3>
          <div class="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div class="flex items-end justify-center space-x-4 h-40 mb-4">
              <!-- Year bars -->
              <div class="flex flex-col items-center">
                <div class="w-8 bg-purple-200 rounded-t growth-bar" style="height: 20%; animation: growBar 2s ease-out 0.5s both;"></div>
                <div class="text-sm text-gray-600 mt-2">2014</div>
              </div>
              <div class="flex flex-col items-center">
                <div class="w-8 bg-purple-300 rounded-t growth-bar" style="height: 35%; animation: growBar 2s ease-out 1s both;"></div>
                <div class="text-sm text-gray-600 mt-2">2017</div>
              </div>
              <div class="flex flex-col items-center">
                <div class="w-8 bg-purple-400 rounded-t growth-bar" style="height: 60%; animation: growBar 2s ease-out 1.5s both;"></div>
                <div class="text-sm text-gray-600 mt-2">2020</div>
              </div>
              <div class="flex flex-col items-center">
                <div class="w-8 rounded-t growth-bar" style="height: 100%; background: linear-gradient(135deg, #9333ea, #ec4899) !important; animation: growBar 2s ease-out 2s both;"></div>
                <div class="text-sm text-gray-600 mt-2">2024</div>
              </div>
            </div>
            <p class="text-gray-600">Client growth over the years</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CompanyStats',
  mounted() {
    this.startCounterAnimation()
  },
  methods: {
    startCounterAnimation() {
      const counters = document.querySelectorAll('.stat-number, .secondary-stat .text-3xl')
      
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0')
        let current = 0
        const increment = target / 100 // 100 frames for smoother animation
        const isDecimal = target === 99.9
        
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            if (isDecimal) {
              counter.textContent = '99.9%'
            } else {
              counter.textContent = target.toString() + (target >= 1000 ? '+' : '')
            }
            clearInterval(timer)
          } else {
            if (isDecimal) {
              counter.textContent = Math.min(current, 99.9).toFixed(1) + '%'
            } else {
              counter.textContent = Math.floor(current).toString() + (target >= 1000 ? '+' : '')
            }
          }
        }, 20) // 50fps
      })
    },
  },
})
</script>

<style lang="postcss" scoped>
.text-gradient {
  background: linear-gradient(135deg, #9333ea, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #9333ea !important; /* Fallback */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient {
    color: #9333ea !important;
    background: none !important;
  }
}

.stat-card {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-8px);
}

.secondary-stat {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.secondary-stat:hover {
  transform: translateY(-4px);
}

.milestone {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.milestone:hover {
  transform: translateY(-4px);
}

.award {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.award:hover {
  transform: translateY(-4px);
}

.growth-bar {
  height: 0;
  transition: height 2s ease-out;
}

@keyframes growBar {
  from {
    height: 0;
  }
  to {
    height: var(--final-height, 100%);
  }
}

.growth-bar:nth-child(1) {
  --final-height: 20%;
}

.growth-bar:nth-child(2) {
  --final-height: 35%;
}

.growth-bar:nth-child(3) {
  --final-height: 60%;
}

.growth-bar:nth-child(4) {
  --final-height: 100%;
}

/* Counter Animation */
.stat-number {
  transition: all 0.3s ease;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .grid.grid-cols-1.md\:grid-cols-2.lg\:grid-cols-4 {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .grid.grid-cols-1.md\:grid-cols-3.lg\:grid-cols-6 {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .stat-card .p-8 {
    padding: 1.5rem;
  }
  
  .stat-number {
    font-size: 2.5rem;
  }
}

@media screen and (max-width: 480px) {
  .grid.grid-cols-1.md\:grid-cols-2.lg\:grid-cols-4 {
    grid-template-columns: 1fr;
  }
  
  .grid.grid-cols-1.md\:grid-cols-3.lg\:grid-cols-6 {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .stat-number {
    font-size: 2rem;
  }
}
</style>