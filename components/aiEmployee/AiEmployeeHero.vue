<template>
  <div class="ai-employee-hero bg-white py-20 lg:py-24">
    <div class="container mx-auto px-4">
      <div class="lg:flex lg:items-center lg:space-x-12">
        <!-- Left Side - Content -->
        <div class="lg:w-1/2 mb-12 lg:mb-0">
          <div class="mb-6">
            <div class="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <span class="text-primary text-sm font-medium flex items-center">
                <font-awesome-icon :icon="['fas', 'robot']" class="mr-2" />
                Meet Your AI Employee
              </span>
            </div>
          </div>
          
          <h1 class="text-4xl lg:text-6xl font-bold leading-tight mb-6">
            Intelligent 
            <span style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important; background-clip: text !important;">AI Assistant</span>
            for Modern HR
          </h1>
          
          <p class="text-xl text-gray-600 mb-8 leading-relaxed">
            Transform your HR operations with RadixHR's AI Employee - your intelligent assistant that automates repetitive tasks, provides data-driven insights, and enhances decision-making capabilities across your organization.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 mb-8">
            <NuxtLink to="/contact" class="ai-cta-primary">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Get Started with AI
            </NuxtLink>
            <NuxtLink to="/contact" class="ai-cta-secondary">
              <font-awesome-icon :icon="['fas', 'play']" class="mr-2" />
              Watch Demo
            </NuxtLink>
          </div>
          
          <!-- Key Stats -->
          <div class="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
            <div class="text-center">
              <div class="text-2xl lg:text-3xl font-bold text-primary mb-1">85%</div>
              <div class="text-sm text-gray-600">Time Saved</div>
            </div>
            <div class="text-center">
              <div class="text-2xl lg:text-3xl font-bold text-primary mb-1">24/7</div>
              <div class="text-sm text-gray-600">AI Availability</div>
            </div>
            <div class="text-center">
              <div class="text-2xl lg:text-3xl font-bold text-primary mb-1">99%</div>
              <div class="text-sm text-gray-600">Accuracy Rate</div>
            </div>
          </div>
        </div>
        
        <!-- Right Side - AI Illustration -->
        <div class="lg:w-1/2">
          <div class="relative">
            <!-- Main AI Robot/Assistant Image -->
            <div class="ai-robot-container relative mx-auto max-w-md lg:max-w-lg">
              <div class="ai-robot-bg absolute inset-0 rounded-3xl" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;"></div>
              <div class="relative p-8 lg:p-12">
                <!-- AI Robot Icon -->
                <div class="text-center mb-6">
                  <div class="inline-block p-6 bg-white/20 rounded-full backdrop-blur-sm">
                    <font-awesome-icon :icon="['fas', 'robot']" class="text-6xl text-white" />
                  </div>
                </div>
                
                <!-- AI Features Icons -->
                <div class="grid grid-cols-2 gap-4 text-white">
                  <div class="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <font-awesome-icon :icon="['fas', 'brain']" class="text-2xl mb-2" />
                    <p class="text-sm font-medium">Smart Analytics</p>
                  </div>
                  <div class="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <font-awesome-icon :icon="['fas', 'comments']" class="text-2xl mb-2" />
                    <p class="text-sm font-medium">Chat Assistant</p>
                  </div>
                  <div class="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <font-awesome-icon :icon="['fas', 'circle-check']" class="text-2xl mb-2" />
                    <p class="text-sm font-medium">Task Automation</p>
                  </div>
                  <div class="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <font-awesome-icon :icon="['fas', 'chart-line']" class="text-2xl mb-2" />
                    <p class="text-sm font-medium">Predictive Insights</p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Floating Elements -->
            <div class="floating-ai-elements">
              <div class="floating-element floating-element-1">
                <div class="p-3 bg-white rounded-lg shadow-lg">
                  <font-awesome-icon :icon="['fas', 'user-check']" class="text-primary text-xl" />
                </div>
              </div>
              <div class="floating-element floating-element-2">
                <div class="p-3 bg-white rounded-lg shadow-lg">
                  <font-awesome-icon :icon="['fas', 'calendar']" class="text-primary text-xl" />
                </div>
              </div>
              <div class="floating-element floating-element-3">
                <div class="p-3 bg-white rounded-lg shadow-lg">
                  <font-awesome-icon :icon="['fas', 'chart-bar']" class="text-primary text-xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'

export default Vue.extend({
  name: 'AiEmployeeHero'
})
</script>

<style lang="postcss" scoped>
/* CTA Buttons */
.ai-cta-primary {
  padding: 2rem 2rem;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 1.125rem;
  transition: all 0.3s ease;
  transform: scale(1);
  text-align: center;
  color: white;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.ai-cta-primary:hover {
  transform: scale(1.05) translateY(-0.25rem);
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.6);
  text-decoration: none;
  color: white;
}

.ai-cta-secondary {
  padding: 2rem 2rem;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 1.125rem;
  transition: all 0.3s ease;
  transform: scale(1);
  background-color: #f3f4f6;
  color: #1f2937;
  border: 2px solid #e5e7eb;
}

.ai-cta-secondary:hover {
  transform: scale(1.05) translateY(-0.25rem);
  background-color: #e5e7eb;
  border-color: #d1d5db;
}

/* AI Robot Container */
.ai-robot-container {
  position: relative;
  transform: perspective(1000px) rotateY(-5deg);
  transition: transform 0.5s ease;
}

.ai-robot-container:hover {
  transform: perspective(1000px) rotateY(0deg) scale(1.02);
}

.ai-robot-bg {
  box-shadow: 0 20px 40px rgba(112, 58, 149, 0.3);
}

/* Floating Elements Animation */
.floating-ai-elements {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.floating-element {
  position: absolute;
  animation: float 6s ease-in-out infinite;
}

.floating-element-1 {
  top: 20%;
  left: -10%;
  animation-delay: 0s;
}

.floating-element-2 {
  top: 60%;
  right: -10%;
  animation-delay: 2s;
}

.floating-element-3 {
  bottom: 20%;
  left: -5%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(5deg);
  }
  66% {
    transform: translateY(10px) rotate(-5deg);
  }
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .ai-robot-container {
    transform: none;
  }
  
  .floating-ai-elements {
    display: none;
  }
}

@media screen and (max-width: 768px) {
  .ai-employee-hero {
    padding-top: 4rem;
    padding-bottom: 4rem;
  }
  
  .ai-employee-hero h1 {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
  
  .ai-employee-hero p {
    font-size: 1.125rem;
    line-height: 1.75rem;
  }
  
  .ai-robot-container {
    max-width: 280px;
  }
}

@media screen and (max-width: 640px) {
  .grid.grid-cols-3 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1rem;
  }
  
  .flex.flex-col.sm\\:flex-row {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .ai-cta-primary,
  .ai-cta-secondary {
    width: 100%;
    justify-content: center;
  }
}
</style>