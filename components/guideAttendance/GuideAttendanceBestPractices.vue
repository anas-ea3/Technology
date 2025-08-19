<template>
  <div class="guide-attendance-best-practices py-16 lg:py-24 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Implementation <span class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600">Best Practices</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Learn proven strategies and best practices for successfully implementing and optimizing 
            your attendance management system for maximum efficiency and employee satisfaction.
          </p>
        </div>

        <!-- Best Practices Grid -->
        <div class="best-practices-grid grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <!-- System Selection -->
          <div class="practice-section rounded-2xl p-8" style="background: linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%) !important;">
            <div class="practice-header mb-6">
              <!-- <div class="practice-icon bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <font-awesome-icon :icon="['fas', 'searchengin']" class="text-2xl text-blue-600" />
              </div> -->
              <h3 class="text-2xl font-semibold text-gray-900 mb-3">Choosing the Right System</h3>
              <p class="text-gray-600">Select an attendance system that aligns with your organizational needs and growth plans.</p>
            </div>

            <div class="practice-steps space-y-4">
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">1</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Assess Current Needs</h4>
                  <p class="text-sm text-gray-600">Evaluate workforce size, locations, work patterns, and specific compliance requirements.</p>
                </div>
              </div>
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">2</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Consider Scalability</h4>
                  <p class="text-sm text-gray-600">Choose solutions that can grow with your organization and adapt to changing needs.</p>
                </div>
              </div>
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">3</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Evaluate Integration</h4>
                  <p class="text-sm text-gray-600">Ensure compatibility with existing HR, payroll, and business management systems.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Employee Training -->
          <div class="practice-section rounded-2xl p-8" style="background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%) !important;">
            <div class="practice-header mb-6">
              <!-- <div class="practice-icon bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <font-awesome-icon :icon="['fas', 'chalkboard-teacher']" class="text-2xl text-green-600" />
              </div> -->
              <h3 class="text-2xl font-semibold text-gray-900 mb-3">Employee Training & Adoption</h3>
              <p class="text-gray-600">Ensure smooth adoption with comprehensive training and change management strategies.</p>
            </div>

            <div class="practice-steps space-y-4">
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-green-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">1</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Communicate Benefits</h4>
                  <p class="text-sm text-gray-600">Clearly explain how the new system will benefit both employees and the organization.</p>
                </div>
              </div>
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-green-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">2</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Provide Hands-on Training</h4>
                  <p class="text-sm text-gray-600">Offer multiple training sessions, demonstrations, and practice opportunities.</p>
                </div>
              </div>
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-green-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">3</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Offer Ongoing Support</h4>
                  <p class="text-sm text-gray-600">Create support channels and resources for questions and troubleshooting.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Data Security -->
          <div class="practice-section rounded-2xl p-8" style="background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%) !important;">
            <div class="practice-header mb-6">
              <div class="practice-icon bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <font-awesome-icon :icon="['fas', 'shield']" class="text-2xl text-purple-600" />
              </div>
              <h3 class="text-2xl font-semibold text-gray-900 mb-3">Data Security & Privacy</h3>
              <p class="text-gray-600">Implement robust security measures to protect sensitive employee attendance data.</p>
            </div>

            <div class="practice-steps space-y-4">
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-purple-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">1</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Encryption Standards</h4>
                  <p class="text-sm text-gray-600">Ensure all data transmission and storage uses industry-standard encryption protocols.</p>
                </div>
              </div>
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-purple-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">2</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Access Controls</h4>
                  <p class="text-sm text-gray-600">Implement role-based access controls and regular security audits.</p>
                </div>
              </div>
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-purple-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">3</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Privacy Compliance</h4>
                  <p class="text-sm text-gray-600">Adhere to local and international data privacy regulations and best practices.</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Policy Development -->
          <div class="practice-section rounded-2xl p-8" style="background: linear-gradient(135deg, #fff7ed 0%, #fffbeb 100%) !important;">
            <div class="practice-header mb-6">
              <div class="practice-icon bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <font-awesome-icon :icon="['fas', 'file-contract']" class="text-2xl text-orange-600" />
              </div>
              <h3 class="text-2xl font-semibold text-gray-900 mb-3">Policy Development</h3>
              <p class="text-gray-600">Create clear, comprehensive attendance policies that align with your system capabilities.</p>
            </div>

            <div class="practice-steps space-y-4">
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-orange-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">1</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Define Clear Rules</h4>
                  <p class="text-sm text-gray-600">Establish specific guidelines for clock-in/out procedures, break times, and tardiness.</p>
                </div>
              </div>
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-orange-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">2</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Include Consequences</h4>
                  <p class="text-sm text-gray-600">Outline disciplinary measures for policy violations and attendance issues.</p>
                </div>
              </div>
              <div class="step-item flex items-start gap-3">
                <div class="step-number bg-orange-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">3</div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Regular Updates</h4>
                  <p class="text-sm text-gray-600">Review and update policies regularly to reflect system improvements and legal changes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Implementation Checklist -->
        <div class="implementation-checklist bg-gray-50 rounded-3xl p-8 lg:p-12 mb-16">
          <div class="text-center mb-10">
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Implementation Checklist
            </h3>
            <p class="text-gray-600">Use this comprehensive checklist to ensure a successful attendance management system rollout</p>
          </div>

          <div class="checklist-grid grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Pre-Implementation -->
            <div class="checklist-section">
              <h4 class="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <font-awesome-icon :icon="['fas', 'clipboard-list']" class="mr-3 text-purple-600" />
                Pre-Implementation
              </h4>
              <div class="checklist-items space-y-3">
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-purple-600 rounded mr-3" />
                  <span class="text-gray-700">Conduct needs assessment and requirements gathering</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-purple-600 rounded mr-3" />
                  <span class="text-gray-700">Research and evaluate attendance system options</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-purple-600 rounded mr-3" />
                  <span class="text-gray-700">Budget approval and vendor selection</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-purple-600 rounded mr-3" />
                  <span class="text-gray-700">Plan implementation timeline and milestones</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-purple-600 rounded mr-3" />
                  <span class="text-gray-700">Identify project team and assign responsibilities</span>
                </label>
              </div>
            </div>

            <!-- Implementation Phase -->
            <div class="checklist-section">
              <h4 class="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <font-awesome-icon :icon="['fas', 'shield']" class="mr-3 text-blue-600" />
                Implementation Phase
              </h4>
              <div class="checklist-items space-y-3">
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-600 rounded mr-3" />
                  <span class="text-gray-700">Install and configure hardware/software</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-600 rounded mr-3" />
                  <span class="text-gray-700">Set up employee profiles and access permissions</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-600 rounded mr-3" />
                  <span class="text-gray-700">Configure attendance policies and rules</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-600 rounded mr-3" />
                  <span class="text-gray-700">Integrate with existing HR and payroll systems</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-600 rounded mr-3" />
                  <span class="text-gray-700">Conduct comprehensive system testing</span>
                </label>
              </div>
            </div>

            <!-- Training & Rollout -->
            <div class="checklist-section">
              <h4 class="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <font-awesome-icon :icon="['fas', 'graduation-cap']" class="mr-3 text-green-600" />
                Training & Rollout
              </h4>
              <div class="checklist-items space-y-3">
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-green-600 rounded mr-3" />
                  <span class="text-gray-700">Train HR administrators and managers</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-green-600 rounded mr-3" />
                  <span class="text-gray-700">Conduct employee training sessions</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-green-600 rounded mr-3" />
                  <span class="text-gray-700">Distribute user guides and documentation</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-green-600 rounded mr-3" />
                  <span class="text-gray-700">Run pilot program with select departments</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-green-600 rounded mr-3" />
                  <span class="text-gray-700">Execute full organizational rollout</span>
                </label>
              </div>
            </div>

            <!-- Post-Implementation -->
            <div class="checklist-section">
              <h4 class="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <font-awesome-icon :icon="['fas', 'chart-line']" class="mr-3 text-orange-600" />
                Post-Implementation
              </h4>
              <div class="checklist-items space-y-3">
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-orange-600 rounded mr-3" />
                  <span class="text-gray-700">Monitor system performance and usage</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-orange-600 rounded mr-3" />
                  <span class="text-gray-700">Collect employee feedback and address issues</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-orange-600 rounded mr-3" />
                  <span class="text-gray-700">Analyze attendance data and generate reports</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-orange-600 rounded mr-3" />
                  <span class="text-gray-700">Optimize system settings and processes</span>
                </label>
                <label class="checklist-item flex items-center cursor-pointer">
                  <input type="checkbox" class="form-checkbox h-5 w-5 text-orange-600 rounded mr-3" />
                  <span class="text-gray-700">Plan for ongoing maintenance and updates</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <!-- ROI Measurement -->
        <div class="roi-measurement bg-white rounded-3xl p-8 lg:p-12 shadow-lg">
          <div class="text-center mb-10">
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Measuring ROI & Success
            </h3>
            <p class="text-gray-600 max-w-2xl mx-auto">
              Track these key metrics to measure the success of your attendance management implementation
            </p>
          </div>

          <div class="roi-metrics grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="metric-card bg-blue-50 rounded-2xl p-6 text-center">
              <div class="metric-icon bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'clock']" class="text-2xl text-blue-600" />
              </div>
              <h4 class="font-semibold text-gray-900 mb-2">Time Savings</h4>
              <div class="metric-value text-2xl font-bold text-blue-600 mb-2">75%</div>
              <p class="text-sm text-gray-600">Reduction in admin processing time</p>
            </div>

            <div class="metric-card bg-green-50 rounded-2xl p-6 text-center">
              <div class="metric-icon bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'dollar-sign']" class="text-2xl text-green-600" />
              </div>
              <h4 class="font-semibold text-gray-900 mb-2">Cost Reduction</h4>
              <div class="metric-value text-2xl font-bold text-green-600 mb-2">8%</div>
              <p class="text-sm text-gray-600">Average payroll cost savings</p>
            </div>

            <div class="metric-card bg-purple-50 rounded-2xl p-6 text-center">
              <div class="metric-icon bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'chart-line']" class="text-2xl text-purple-600" />
              </div>
              <h4 class="font-semibold text-gray-900 mb-2">Accuracy</h4>
              <div class="metric-value text-2xl font-bold text-purple-600 mb-2">98%</div>
              <p class="text-sm text-gray-600">Improvement in data accuracy</p>
            </div>

            <div class="metric-card bg-orange-50 rounded-2xl p-6 text-center">
              <div class="metric-icon bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <font-awesome-icon :icon="['fas', 'users']" class="text-2xl text-orange-600" />
              </div>
              <h4 class="font-semibold text-gray-900 mb-2">Employee Satisfaction</h4>
              <div class="metric-value text-2xl font-bold text-orange-600 mb-2">85%</div>
              <p class="text-sm text-gray-600">Positive employee feedback</p>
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
  name: 'GuideAttendanceBestPractices',
})
</script>

<style lang="postcss" scoped>
/* Production-safe gradient text fallbacks */
.text-gradient-safe {
  /* Primary fallback color for all browsers */
  color: #9333ea !important;
  
  /* Gradient implementation with multiple fallbacks */
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Force fallback for production environments */
@supports not (background-clip: text) {
  .text-gradient-safe {
    background: none !important;
    color: #9333ea !important;
  }
}

/* Additional production fallback */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #9333ea !important;
  }
}

/* Practice Section Animations */
.practice-section {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.practice-section:nth-child(1) { animation-delay: 0.1s; }
.practice-section:nth-child(2) { animation-delay: 0.2s; }
.practice-section:nth-child(3) { animation-delay: 0.3s; }
.practice-section:nth-child(4) { animation-delay: 0.4s; }

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Step Items Animation */
.step-item {
  opacity: 0;
  transform: translateX(-20px);
  animation: slideInLeft 0.6s ease-out forwards;
}

.step-item:nth-child(1) { animation-delay: 0.2s; }
.step-item:nth-child(2) { animation-delay: 0.3s; }
.step-item:nth-child(3) { animation-delay: 0.4s; }

@keyframes slideInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Step Number Styling */
.step-number {
  font-family: inherit;
  flex-shrink: 0;
  margin-top: 2px;
}

/* Checklist Styling */
.form-checkbox {
  transition: all 0.2s ease;
}

.form-checkbox:checked {
  background-color: currentColor;
  border-color: currentColor;
}

.checklist-item {
  transition: all 0.2s ease;
  padding: 0.5rem;
  border-radius: 0.5rem;
}

.checklist-item:hover {
  background-color: rgba(0, 0, 0, 0.02);
}

/* Metric Cards Animation */
.metric-card {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
  transition: all 0.3s ease;
}

.metric-card:nth-child(1) { animation-delay: 0.1s; }
.metric-card:nth-child(2) { animation-delay: 0.2s; }
.metric-card:nth-child(3) { animation-delay: 0.3s; }
.metric-card:nth-child(4) { animation-delay: 0.4s; }

.metric-card:hover {
  transform: translateY(-5px);
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .best-practices-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .checklist-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .roi-metrics {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  .practice-section {
    padding: 1.5rem;
  }
  
  .implementation-checklist {
    padding: 1.5rem;
  }
  
  .roi-measurement {
    padding: 1.5rem;
  }
  
  .roi-metrics {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>