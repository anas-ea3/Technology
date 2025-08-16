<template>
  <div class="guide-attendance-challenges py-16 lg:py-24 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Common <span class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600">Challenges</span> & Solutions
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Understand the most frequent attendance management challenges organizations face 
            and discover proven solutions to overcome them effectively.
          </p>
        </div>

        <!-- Challenge Cards -->
        <div class="challenges-grid space-y-8 mb-16">
          <!-- Challenge 1: Time Theft & Buddy Punching -->
          <div class="challenge-card bg-white rounded-2xl p-8 shadow-lg">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div class="challenge-content">
                <div class="challenge-header flex items-center mb-6">
                  <div class="challenge-icon bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                    <font-awesome-icon :icon="['fas', 'exclamation-triangle']" class="text-2xl text-red-600" />
                  </div>
                  <div>
                    <h3 class="text-2xl font-bold text-gray-900">Time Theft & Buddy Punching</h3>
                    <p class="text-red-600 font-medium">High Impact Challenge</p>
                  </div>
                </div>
                
                <div class="challenge-description mb-6">
                  <p class="text-gray-600 mb-4">
                    Employees clocking in for absent colleagues or manipulating time records costs 
                    organizations millions annually. Studies show that buddy punching alone can 
                    account for 2-8% of total payroll expenses.
                  </p>
                  <div class="impact-stats grid grid-cols-2 gap-4">
                    <div class="stat-item bg-red-50 p-3 rounded-lg text-center">
                      <div class="text-xl font-bold text-red-600">$11B</div>
                      <div class="text-xs text-red-700">Annual US losses</div>
                    </div>
                    <div class="stat-item bg-red-50 p-3 rounded-lg text-center">
                      <div class="text-xl font-bold text-red-600">43%</div>
                      <div class="text-xs text-red-700">Of employees admit to it</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="solutions-content">
                <h4 class="text-xl font-semibold text-gray-900 mb-4">
                  <font-awesome-icon :icon="['fas', 'lightbulb']" class="text-yellow-500 mr-2" />
                  Effective Solutions
                </h4>
                <div class="solutions-list space-y-4">
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">Biometric Authentication</h5>
                      <p class="text-sm text-gray-600">Fingerprint, facial, or iris recognition ensures only the actual employee can clock in</p>
                    </div>
                  </div>
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">GPS Location Verification</h5>
                      <p class="text-sm text-gray-600">Mobile apps with GPS tracking verify employee location during clock-in</p>
                    </div>
                  </div>
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">Photo Capture</h5>
                      <p class="text-sm text-gray-600">Automatic photo capture during clock-in for additional verification</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Challenge 2: Remote Work Management -->
          <div class="challenge-card bg-white rounded-2xl p-8 shadow-lg">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div class="challenge-content lg:order-2">
                <div class="challenge-header flex items-center mb-6">
                  <div class="challenge-icon bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                    <font-awesome-icon :icon="['fas', 'home']" class="text-2xl text-blue-600" />
                  </div>
                  <div>
                    <h3 class="text-2xl font-bold text-gray-900">Remote Work Tracking</h3>
                    <p class="text-blue-600 font-medium">Growing Challenge</p>
                  </div>
                </div>
                
                <div class="challenge-description mb-6">
                  <p class="text-gray-600 mb-4">
                    The shift to remote and hybrid work models has created new challenges for 
                    attendance tracking. Traditional time clocks become obsolete, and managers 
                    struggle to monitor productivity and working hours effectively.
                  </p>
                  <div class="impact-stats grid grid-cols-2 gap-4">
                    <div class="stat-item bg-blue-50 p-3 rounded-lg text-center">
                      <div class="text-xl font-bold text-blue-600">58%</div>
                      <div class="text-xs text-blue-700">Remote workers globally</div>
                    </div>
                    <div class="stat-item bg-blue-50 p-3 rounded-lg text-center">
                      <div class="text-xl font-bold text-blue-600">73%</div>
                      <div class="text-xs text-blue-700">Want flexible work</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="solutions-content lg:order-1">
                <h4 class="text-xl font-semibold text-gray-900 mb-4">
                  <font-awesome-icon :icon="['fas', 'lightbulb']" class="text-yellow-500 mr-2" />
                  Modern Solutions
                </h4>
                <div class="solutions-list space-y-4">
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">Mobile Time Tracking</h5>
                      <p class="text-sm text-gray-600">Cloud-based apps enable clock-in/out from anywhere with internet access</p>
                    </div>
                  </div>
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">Activity Monitoring</h5>
                      <p class="text-sm text-gray-600">Optional productivity tracking with computer activity and screenshot features</p>
                    </div>
                  </div>
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">Flexible Time Tracking</h5>
                      <p class="text-sm text-gray-600">Support for various work schedules, time zones, and flexible hour arrangements</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Challenge 3: Complex Scheduling -->
          <div class="challenge-card bg-white rounded-2xl p-8 shadow-lg">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div class="challenge-content">
                <div class="challenge-header flex items-center mb-6">
                  <div class="challenge-icon bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                    <font-awesome-icon :icon="['fas', 'calendar-alt']" class="text-2xl text-purple-600" />
                  </div>
                  <div>
                    <h3 class="text-2xl font-bold text-gray-900">Complex Shift Scheduling</h3>
                    <p class="text-purple-600 font-medium">Operational Challenge</p>
                  </div>
                </div>
                
                <div class="challenge-description mb-6">
                  <p class="text-gray-600 mb-4">
                    Organizations with multiple shifts, rotating schedules, or 24/7 operations 
                    face difficulties in managing attendance across different time patterns, 
                    break schedules, and overtime calculations.
                  </p>
                  <div class="challenge-examples bg-purple-50 p-4 rounded-lg">
                    <h6 class="font-semibold text-purple-800 mb-2">Common Scenarios:</h6>
                    <ul class="text-sm text-purple-700 space-y-1">
                      <li>• Healthcare facilities with 12-hour rotating shifts</li>
                      <li>• Manufacturing plants with multiple shift patterns</li>
                      <li>• Retail stores with varying seasonal schedules</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div class="solutions-content">
                <h4 class="text-xl font-semibold text-gray-900 mb-4">
                  <font-awesome-icon :icon="['fas', 'lightbulb']" class="text-yellow-500 mr-2" />
                  Smart Solutions
                </h4>
                <div class="solutions-list space-y-4">
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">Automated Shift Recognition</h5>
                      <p class="text-sm text-gray-600">System automatically identifies which shift an employee belongs to based on clock-in time</p>
                    </div>
                  </div>
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">Flexible Grace Periods</h5>
                      <p class="text-sm text-gray-600">Configurable grace periods for different shifts and departments</p>
                    </div>
                  </div>
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">Break Time Management</h5>
                      <p class="text-sm text-gray-600">Automated break tracking with compliance alerts for labor regulations</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Challenge 4: Integration Difficulties -->
          <div class="challenge-card bg-white rounded-2xl p-8 shadow-lg">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div class="challenge-content lg:order-2">
                <div class="challenge-header flex items-center mb-6">
                  <div class="challenge-icon bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mr-4">
                    <font-awesome-icon :icon="['fas', 'plug']" class="text-2xl text-orange-600" />
                  </div>
                  <div>
                    <h3 class="text-2xl font-bold text-gray-900">System Integration</h3>
                    <p class="text-orange-600 font-medium">Technical Challenge</p>
                  </div>
                </div>
                
                <div class="challenge-description mb-6">
                  <p class="text-gray-600 mb-4">
                    Many organizations struggle to integrate attendance systems with existing 
                    HR software, payroll systems, and other business applications, leading to 
                    data silos and manual data transfer processes.
                  </p>
                  <div class="integration-pain-points bg-orange-50 p-4 rounded-lg">
                    <h6 class="font-semibold text-orange-800 mb-2">Common Pain Points:</h6>
                    <ul class="text-sm text-orange-700 space-y-1">
                      <li>• Data inconsistencies between systems</li>
                      <li>• Manual export/import processes</li>
                      <li>• Duplicate data entry requirements</li>
                      <li>• Limited real-time synchronization</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div class="solutions-content lg:order-1">
                <h4 class="text-xl font-semibold text-gray-900 mb-4">
                  <font-awesome-icon :icon="['fas', 'lightbulb']" class="text-yellow-500 mr-2" />
                  Integration Solutions
                </h4>
                <div class="solutions-list space-y-4">
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">API-First Architecture</h5>
                      <p class="text-sm text-gray-600">Modern systems with robust APIs for seamless integration with existing software</p>
                    </div>
                  </div>
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">Pre-built Connectors</h5>
                      <p class="text-sm text-gray-600">Ready-made integrations for popular HR and payroll software platforms</p>
                    </div>
                  </div>
                  <div class="solution-item flex items-start gap-3">
                    <div class="solution-check bg-green-100 w-6 h-6 rounded-full flex items-center justify-center mt-1">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <div>
                      <h5 class="font-semibold text-gray-900">Real-time Sync</h5>
                      <p class="text-sm text-gray-600">Automatic data synchronization ensures consistency across all systems</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Prevention Strategies -->
        <div class="prevention-strategies bg-white rounded-3xl p-8 lg:p-12 shadow-lg">
          <div class="text-center mb-12">
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Prevention Strategies
            </h3>
            <p class="text-gray-600 max-w-2xl mx-auto">
              Implement these proactive measures to prevent attendance challenges before they impact your organization
            </p>
          </div>

          <div class="strategies-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="strategy-card p-6 rounded-2xl" style="background: linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%) !important;">
              <div class="strategy-icon bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-xl text-blue-600" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-3">Clear Policies</h4>
              <p class="text-sm text-gray-600 mb-4">Establish comprehensive attendance policies with specific consequences for violations.</p>
              <ul class="text-xs text-gray-600 space-y-1">
                <li>• Define acceptable tardiness limits</li>
                <li>• Specify break time rules</li>
                <li>• Outline disciplinary procedures</li>
              </ul>
            </div>

            <div class="strategy-card p-6 rounded-2xl" style="background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%) !important;">
              <div class="strategy-icon bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <font-awesome-icon :icon="['fas', 'graduation-cap']" class="text-xl text-green-600" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-3">Regular Training</h4>
              <p class="text-sm text-gray-600 mb-4">Provide ongoing training on proper attendance procedures and system usage.</p>
              <ul class="text-xs text-gray-600 space-y-1">
                <li>• System operation training</li>
                <li>• Policy awareness sessions</li>
                <li>• Manager training programs</li>
              </ul>
            </div>

            <div class="strategy-card p-6 rounded-2xl" style="background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%) !important;">
              <div class="strategy-icon bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <font-awesome-icon :icon="['fas', 'chart-line']" class="text-xl text-purple-600" />
              </div>
              <h4 class="text-lg font-semibold text-gray-900 mb-3">Regular Monitoring</h4>
              <p class="text-sm text-gray-600 mb-4">Implement continuous monitoring and regular audits of attendance data.</p>
              <ul class="text-xs text-gray-600 space-y-1">
                <li>• Weekly attendance reviews</li>
                <li>• Pattern analysis reports</li>
                <li>• Exception monitoring alerts</li>
              </ul>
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
  name: 'GuideAttendanceChallenges',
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

/* Challenge Card Animations */
.challenge-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.challenge-card:nth-child(1) { animation-delay: 0.1s; }
.challenge-card:nth-child(2) { animation-delay: 0.2s; }
.challenge-card:nth-child(3) { animation-delay: 0.3s; }
.challenge-card:nth-child(4) { animation-delay: 0.4s; }

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Solution Item Animations */
.solution-item {
  opacity: 0;
  transform: translateX(-20px);
  animation: slideInLeft 0.6s ease-out forwards;
}

.solution-item:nth-child(1) { animation-delay: 0.2s; }
.solution-item:nth-child(2) { animation-delay: 0.3s; }
.solution-item:nth-child(3) { animation-delay: 0.4s; }

@keyframes slideInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Strategy Card Animations */
.strategy-card {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
  transition: all 0.3s ease;
}

.strategy-card:nth-child(1) { animation-delay: 0.1s; }
.strategy-card:nth-child(2) { animation-delay: 0.2s; }
.strategy-card:nth-child(3) { animation-delay: 0.3s; }

.strategy-card:hover {
  transform: translateY(-5px);
}

/* Stat Item Styling */
.stat-item {
  transition: all 0.2s ease;
}

.stat-item:hover {
  transform: scale(1.05);
}

/* Icon Animations */
.challenge-icon,
.strategy-icon {
  transition: all 0.3s ease;
}

.challenge-card:hover .challenge-icon,
.strategy-card:hover .strategy-icon {
  transform: scale(1.1);
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .challenge-card .grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .lg\\:order-1 {
    order: 1;
  }
  
  .lg\\:order-2 {
    order: 2;
  }
  
  .strategies-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  .challenge-card {
    padding: 1.5rem;
  }
  
  .prevention-strategies {
    padding: 1.5rem;
  }
  
  .strategies-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .impact-stats {
    grid-template-columns: 1fr;
  }
  
  .challenge-header {
    flex-direction: column;
    text-align: center;
  }
  
  .challenge-header .challenge-icon {
    margin-right: 0;
    margin-bottom: 1rem;
  }
}
</style>