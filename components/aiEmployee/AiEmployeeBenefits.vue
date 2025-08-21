<template>
  <div class="ai-benefits-section py-20 bg-white">
    <div class="container mx-auto px-4">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
          <span class="text-primary text-sm font-medium">
            <font-awesome-icon :icon="['fas', 'trophy']" class="mr-2" />
            Business Impact
          </span>
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold mb-6">
          Transform Your 
          <span style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important; background-clip: text !important;">HR Operations</span>
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          See how AI Employee revolutionizes your HR department with measurable improvements 
          in efficiency, accuracy, and employee satisfaction.
        </p>
      </div>

      <div class="lg:flex lg:items-center lg:space-x-16">
        <!-- Left Side - Benefits List -->
        <div class="lg:w-1/2 mb-12 lg:mb-0">
          <div class="space-y-8">
            <!-- Benefit 1 -->
            <div class="benefit-item flex items-start space-x-4 group">
              <div class="benefit-icon flex-shrink-0">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
                  <font-awesome-icon :icon="['fas', 'clock']" class="text-white text-lg" />
                </div>
              </div>
              <div>
                <h3 class="text-xl font-bold mb-2 text-gray-900">Save 85% Processing Time</h3>
                <p class="text-gray-600 leading-relaxed">
                  Automate routine HR tasks and reduce manual processing time from hours to minutes. 
                  Focus on strategic initiatives while AI handles the repetitive work.
                </p>
              </div>
            </div>

            <!-- Benefit 2 -->
            <div class="benefit-item flex items-start space-x-4 group">
              <div class="benefit-icon flex-shrink-0">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
                  <font-awesome-icon :icon="['fas', 'bullseye']" class="text-white text-lg" />
                </div>
              </div>
              <div>
                <h3 class="text-xl font-bold mb-2 text-gray-900">99% Accuracy in Data Processing</h3>
                <p class="text-gray-600 leading-relaxed">
                  Eliminate human errors in payroll calculations, leave tracking, and compliance reporting. 
                  AI ensures consistent and accurate processing every time.
                </p>
              </div>
            </div>

            <!-- Benefit 3 -->
            <div class="benefit-item flex items-start space-x-4 group">
              <div class="benefit-icon flex-shrink-0">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
                  <font-awesome-icon :icon="['fas', 'users']" class="text-white text-lg" />
                </div>
              </div>
              <div>
                <h3 class="text-xl font-bold mb-2 text-gray-900">Improve Employee Experience</h3>
                <p class="text-gray-600 leading-relaxed">
                  Provide instant responses to employee queries, streamline self-service options, 
                  and create a more responsive HR environment.
                </p>
              </div>
            </div>

            <!-- Benefit 4 -->
            <div class="benefit-item flex items-start space-x-4 group">
              <div class="benefit-icon flex-shrink-0">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
                  <font-awesome-icon :icon="['fas', 'chart-bar']" class="text-white text-lg" />
                </div>
              </div>
              <div>
                <h3 class="text-xl font-bold mb-2 text-gray-900">Data-Driven Decision Making</h3>
                <p class="text-gray-600 leading-relaxed">
                  Access real-time insights and predictive analytics to make informed decisions 
                  about workforce planning, retention, and development.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Side - Visual Metrics -->
        <div class="lg:w-1/2">
          <div class="metrics-container bg-gray-50 rounded-3xl p-8 lg:p-12">
            <h3 class="text-2xl font-bold mb-8 text-center text-gray-900">
              Measurable Results
            </h3>
            
            <!-- Metrics Grid -->
            <div class="grid grid-cols-2 gap-6 mb-8">
              <div class="metric-card bg-white rounded-2xl p-6 text-center shadow-sm">
                <div class="text-3xl font-bold text-primary mb-2">85%</div>
                <div class="text-sm text-gray-600">Time Reduction</div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div class="bg-primary h-2 rounded-full" style="width: 85%"></div>
                </div>
              </div>
              
              <div class="metric-card bg-white rounded-2xl p-6 text-center shadow-sm">
                <div class="text-3xl font-bold text-primary mb-2">99%</div>
                <div class="text-sm text-gray-600">Accuracy Rate</div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div class="bg-primary h-2 rounded-full" style="width: 99%"></div>
                </div>
              </div>
              
              <div class="metric-card bg-white rounded-2xl p-6 text-center shadow-sm">
                <div class="text-3xl font-bold text-primary mb-2">70%</div>
                <div class="text-sm text-gray-600">Cost Savings</div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div class="bg-primary h-2 rounded-full" style="width: 70%"></div>
                </div>
              </div>
              
              <div class="metric-card bg-white rounded-2xl p-6 text-center shadow-sm">
                <div class="text-3xl font-bold text-primary mb-2">24/7</div>
                <div class="text-sm text-gray-600">Availability</div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div class="bg-primary h-2 rounded-full" style="width: 100%"></div>
                </div>
              </div>
            </div>

            <!-- ROI Calculator -->
            <div class="roi-section bg-white rounded-2xl p-6">
              <h4 class="text-lg font-bold mb-4 text-gray-900 text-center">Estimated ROI</h4>
              <div class="text-center">
                <div class="text-4xl font-bold mb-2" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important; background-clip: text !important;">
                  300%
                </div>
                <div class="text-sm text-gray-600 mb-4">Return on Investment in First Year</div>
                <div class="flex items-center justify-center space-x-4 text-xs text-gray-500">
                  <span class="flex items-center">
                    <div class="w-2 h-2 bg-primary rounded-full mr-1"></div>
                    Time Savings
                  </span>
                  <span class="flex items-center">
                    <div class="w-2 h-2 bg-primary rounded-full mr-1"></div>
                    Error Reduction
                  </span>
                  <span class="flex items-center">
                    <div class="w-2 h-2 bg-primary rounded-full mr-1"></div>
                    Productivity Gain
                  </span>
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
  name: 'AiEmployeeBenefits'
})
</script>

<style lang="postcss" scoped>
.benefit-item {
  transition: all 0.3s ease;
}

.benefit-item:hover {
  transform: translateX(0.5rem);
}

.metrics-container {
  box-shadow: 0 10px 30px rgba(112, 58, 149, 0.1);
  border: 1px solid rgba(112, 58, 149, 0.1);
}

.metric-card {
  transition: all 0.3s ease;
  border: 1px solid rgba(112, 58, 149, 0.1);
}

.metric-card:hover {
  transform: translateY(-0.25rem);
  box-shadow: 0 8px 20px rgba(112, 58, 149, 0.15);
}

.roi-section {
  border: 2px solid rgba(112, 58, 149, 0.1);
  position: relative;
  overflow: hidden;
}

.roi-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;
}

@media screen and (max-width: 1024px) {
  .ai-benefits-section .lg\:flex {
    display: block;
  }
  
  .ai-benefits-section .lg\:w-1\/2 {
    width: 100%;
  }
  
  .ai-benefits-section .lg\:space-x-16 {
    margin-left: 0;
    margin-right: 0;
  }
}

@media screen and (max-width: 768px) {
  .metrics-container {
    padding: 1.5rem;
  }
  
  .grid.grid-cols-2 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1rem;
  }
  
  .metric-card {
    padding: 1rem;
  }
  
  .ai-benefits-section h2 {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
}
</style>