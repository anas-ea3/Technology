<template>
  <div class="ai-features-section py-20 bg-gray-50">
    <div class="container mx-auto px-4">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
          <span class="text-primary text-sm font-medium">
            <font-awesome-icon :icon="['fas', 'shield']" class="mr-2" />
            AI Capabilities
          </span>
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold mb-6">
          What Your 
          <span style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important; background-clip: text !important;">AI Employee</span> 
          Can Do
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover the powerful AI capabilities that transform your HR operations from reactive to proactive, 
          enabling smarter decisions and seamless employee experiences.
        </p>
      </div>

      <!-- Features Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Feature 1: Intelligent Automation -->
        <div class="feature-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
          <div class="feature-icon mb-6">
            <div class="w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
              <font-awesome-icon :icon="['fas', 'robot']" class="text-2xl text-white" />
            </div>
          </div>
          <h3 class="text-xl font-bold mb-4 text-gray-900">Intelligent Automation</h3>
          <p class="text-gray-600 mb-6 leading-relaxed">
            Automate repetitive HR tasks like leave approvals, timesheet processing, and employee onboarding with AI-powered workflows.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Automated leave management
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Smart workflow routing
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Intelligent notifications
            </li>
          </ul>
        </div>

        <!-- Feature 2: Predictive Analytics -->
        <div class="feature-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
          <div class="feature-icon mb-6">
            <div class="w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
              <font-awesome-icon :icon="['fas', 'chart-line']" class="text-2xl text-white" />
            </div>
          </div>
          <h3 class="text-xl font-bold mb-4 text-gray-900">Predictive Analytics</h3>
          <p class="text-gray-600 mb-6 leading-relaxed">
            Get AI-powered insights and predictions about employee behavior, turnover risks, and performance trends.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Turnover prediction
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Performance forecasting
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Trend analysis
            </li>
          </ul>
        </div>

        <!-- Feature 3: Natural Language Processing -->
        <div class="feature-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
          <div class="feature-icon mb-6">
            <div class="w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
              <font-awesome-icon :icon="['fas', 'comments']" class="text-2xl text-white" />
            </div>
          </div>
          <h3 class="text-xl font-bold mb-4 text-gray-900">Smart Chat Assistant</h3>
          <p class="text-gray-600 mb-6 leading-relaxed">
            Enable employees to interact with HR systems using natural language queries and get instant, accurate responses.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Natural language queries
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              24/7 instant support
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Multi-language support
            </li>
          </ul>
        </div>

        <!-- Feature 4: Document Intelligence -->
        <div class="feature-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
          <div class="feature-icon mb-6">
            <div class="w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
              <font-awesome-icon :icon="['fas', 'file']" class="text-2xl text-white" />
            </div>
          </div>
          <h3 class="text-xl font-bold mb-4 text-gray-900">Document Intelligence</h3>
          <p class="text-gray-600 mb-6 leading-relaxed">
            Automatically extract, process, and analyze information from resumes, contracts, and HR documents.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Resume parsing
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Contract analysis
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Data extraction
            </li>
          </ul>
        </div>

        <!-- Feature 5: Smart Recommendations -->
        <div class="feature-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
          <div class="feature-icon mb-6">
            <div class="w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
              <font-awesome-icon :icon="['fas', 'lightbulb']" class="text-2xl text-white" />
            </div>
          </div>
          <h3 class="text-xl font-bold mb-4 text-gray-900">Smart Recommendations</h3>
          <p class="text-gray-600 mb-6 leading-relaxed">
            Receive AI-powered recommendations for hiring, training, promotions, and employee development initiatives.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Candidate matching
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Training suggestions
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Career path guidance
            </li>
          </ul>
        </div>

        <!-- Feature 6: Compliance Monitoring -->
        <div class="feature-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
          <div class="feature-icon mb-6">
            <div class="w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
              <font-awesome-icon :icon="['fas', 'desktop']" class="text-2xl text-white" />
            </div>
          </div>
          <h3 class="text-xl font-bold mb-4 text-gray-900">Compliance Monitoring</h3>
          <p class="text-gray-600 mb-6 leading-relaxed">
            Continuously monitor compliance requirements and automatically flag potential issues before they become problems.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Regulatory updates
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Risk assessment
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-primary mr-2 text-xs" />
              Automated alerts
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'

export default Vue.extend({
  name: 'AiEmployeeFeatures'
})
</script>

<style lang="postcss" scoped>
.feature-card {
  border: 1px solid #f3f4f6;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-0.5rem);
  box-shadow: 0 20px 40px rgba(112, 58, 149, 0.15);
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.feature-card:hover::before {
  transform: scaleX(1);
}

.feature-icon {
  position: relative;
}

@media screen and (max-width: 768px) {
  .ai-features-section .grid {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
  
  .feature-card {
    padding: 1.5rem;
  }
  
  .ai-features-section h2 {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
}
</style>