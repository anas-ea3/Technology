<template>
  <div class="guide-attendance-types py-16 lg:py-24 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Types of <span class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600">Attendance Management</span> Systems
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From traditional methods to cutting-edge biometric solutions, explore different attendance tracking approaches 
            and find the perfect fit for your organization.
          </p>
        </div>

        <!-- Manual Systems Section -->
        <div class="system-section mb-16">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div class="content-column">
              <div class="section-badge bg-red-100 text-red-700 px-4 py-2 rounded-full inline-block mb-4">
                <span class="text-sm font-medium">Traditional Approach</span>
              </div>
              <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Manual Attendance Systems</h3>
              <p class="text-gray-600 mb-6 leading-relaxed">
                Traditional paper-based and card-punch systems that have been the foundation of attendance tracking for decades.
              </p>
              
              <div class="features-list space-y-3 mb-6">
                <div class="feature-item flex items-center gap-3">
                  <div class="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span class="text-gray-700">Paper-based sign-in sheets</span>
                </div>
                <div class="feature-item flex items-center gap-3">
                  <div class="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span class="text-gray-700">Physical punch cards and time clocks</span>
                </div>
                <div class="feature-item flex items-center gap-3">
                  <div class="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span class="text-gray-700">Manual logbook entries</span>
                </div>
              </div>

              <div class="pros-cons grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="pros bg-green-50 p-4 rounded-xl">
                  <h4 class="font-semibold text-green-800 mb-3 flex items-center">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="mr-2 text-green-600" />
                    Advantages
                  </h4>
                  <ul class="space-y-2 text-sm text-green-700">
                    <li>• Low initial cost</li>
                    <li>• Simple to implement</li>
                    <li>• No technology dependency</li>
                  </ul>
                </div>
                <div class="cons bg-red-50 p-4 rounded-xl">
                  <h4 class="font-semibold text-red-800 mb-3 flex items-center">
                    <font-awesome-icon :icon="['fas', 'times-circle']" class="mr-2 text-red-600" />
                    Limitations
                  </h4>
                  <ul class="space-y-2 text-sm text-red-700">
                    <li>• Prone to errors and fraud</li>
                    <li>• Time-consuming processing</li>
                    <li>• Difficult to track remote workers</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div class="image-column">
              <div class="system-illustration bg-gray-100 rounded-2xl p-8 text-center">
                <font-awesome-icon :icon="['fas', 'clipboard-list']" class="text-6xl text-gray-400 mb-4" />
                <div class="text-lg font-semibold text-gray-700">Traditional Time Tracking</div>
                <div class="text-sm text-gray-500 mt-2">Paper-based attendance systems</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Digital Systems Section -->
        <div class="system-section mb-16">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div class="image-column lg:order-1">
              <div class="system-illustration bg-blue-50 rounded-2xl p-8 text-center">
                <font-awesome-icon :icon="['fas', 'laptop']" class="text-6xl text-blue-500 mb-4" />
                <div class="text-lg font-semibold text-blue-700">Digital Attendance</div>
                <div class="text-sm text-blue-600 mt-2">Cloud-based tracking solutions</div>
              </div>
            </div>
            
            <div class="content-column lg:order-2">
              <div class="section-badge bg-blue-100 text-blue-700 px-4 py-2 rounded-full inline-block mb-4">
                <span class="text-sm font-medium">Modern Solution</span>
              </div>
              <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Digital Attendance Systems</h3>
              <p class="text-gray-600 mb-6 leading-relaxed">
                Software-based solutions that leverage web and mobile technologies for flexible, accurate attendance tracking.
              </p>
              
              <div class="features-list space-y-3 mb-6">
                <div class="feature-item flex items-center gap-3">
                  <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span class="text-gray-700">Web-based time clock software</span>
                </div>
                <div class="feature-item flex items-center gap-3">
                  <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span class="text-gray-700">Mobile attendance applications</span>
                </div>
                <div class="feature-item flex items-center gap-3">
                  <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span class="text-gray-700">Cloud-based data storage</span>
                </div>
                <div class="feature-item flex items-center gap-3">
                  <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span class="text-gray-700">Real-time reporting and analytics</span>
                </div>
              </div>

              <div class="pros-cons grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="pros bg-green-50 p-4 rounded-xl">
                  <h4 class="font-semibold text-green-800 mb-3 flex items-center">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="mr-2 text-green-600" />
                    Advantages
                  </h4>
                  <ul class="space-y-2 text-sm text-green-700">
                    <li>• Automated calculations</li>
                    <li>• Remote accessibility</li>
                    <li>• Integration capabilities</li>
                    <li>• Real-time insights</li>
                  </ul>
                </div>
                <div class="cons bg-yellow-50 p-4 rounded-xl">
                  <h4 class="font-semibold text-yellow-800 mb-3 flex items-center">
                    <font-awesome-icon :icon="['fas', 'exclamation-triangle']" class="mr-2 text-yellow-600" />
                    Considerations
                  </h4>
                  <ul class="space-y-2 text-sm text-yellow-700">
                    <li>• Requires internet connectivity</li>
                    <li>• Initial setup and training</li>
                    <li>• Potential security concerns</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Biometric Systems Section -->
        <div class="system-section mb-16">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div class="content-column">
              <div class="section-badge bg-purple-100 text-purple-700 px-4 py-2 rounded-full inline-block mb-4">
                <span class="text-sm font-medium">High Security</span>
              </div>
              <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Biometric Attendance Systems</h3>
              <p class="text-gray-600 mb-6 leading-relaxed">
                Advanced systems using unique biological characteristics for highly accurate and secure attendance tracking.
              </p>
              
              <div class="features-list space-y-3 mb-6">
                <div class="feature-item flex items-center gap-3">
                  <font-awesome-icon :icon="['fas', 'fingerprint']" class="text-purple-500" />
                  <span class="text-gray-700">Fingerprint scanners</span>
                </div>
                <div class="feature-item flex items-center gap-3">
                  <font-awesome-icon :icon="['fas', 'eye']" class="text-purple-500" />
                  <span class="text-gray-700">Iris recognition systems</span>
                </div>
                <div class="feature-item flex items-center gap-3">
                  <font-awesome-icon :icon="['fas', 'user-circle']" class="text-purple-500" />
                  <span class="text-gray-700">Facial recognition technology</span>
                </div>
                <div class="feature-item flex items-center gap-3">
                  <font-awesome-icon :icon="['fas', 'hand-paper']" class="text-purple-500" />
                  <span class="text-gray-700">Palm vein recognition</span>
                </div>
              </div>

              <div class="accuracy-badge bg-purple-50 border border-purple-200 rounded-xl p-4">
                <div class="flex items-center justify-between">
                  <span class="text-purple-800 font-semibold">Accuracy Rate:</span>
                  <span class="text-2xl font-bold text-purple-600">99.9%</span>
                </div>
                <div class="text-sm text-purple-600 mt-1">Eliminates buddy punching completely</div>
              </div>
            </div>
            
            <div class="image-column">
              <div class="system-illustration bg-purple-50 rounded-2xl p-8 text-center">
                <font-awesome-icon :icon="['fas', 'fingerprint']" class="text-6xl text-purple-500 mb-4" />
                <div class="text-lg font-semibold text-purple-700">Biometric Security</div>
                <div class="text-sm text-purple-600 mt-2">Unique biological identification</div>
              </div>
            </div>
          </div>
        </div>

        <!-- GPS and Location-Based Systems Section -->
        <div class="system-section mb-16">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div class="image-column lg:order-1">
              <div class="system-illustration bg-green-50 rounded-2xl p-8 text-center">
                <font-awesome-icon :icon="['fas', 'map-marker-alt']" class="text-6xl text-green-500 mb-4" />
                <div class="text-lg font-semibold text-green-700">GPS Tracking</div>
                <div class="text-sm text-green-600 mt-2">Location-based attendance verification</div>
              </div>
            </div>
            
            <div class="content-column lg:order-2">
              <div class="section-badge bg-green-100 text-green-700 px-4 py-2 rounded-full inline-block mb-4">
                <span class="text-sm font-medium">Remote Ready</span>
              </div>
              <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">GPS & Location-Based Systems</h3>
              <p class="text-gray-600 mb-6 leading-relaxed">
                Modern solutions that use GPS and geofencing technology to track attendance based on employee location, 
                perfect for remote and field workers.
              </p>
              
              <div class="features-list space-y-3 mb-6">
                <div class="feature-item flex items-center gap-3">
                  <font-awesome-icon :icon="['fas', 'mobile-alt']" class="text-green-500" />
                  <span class="text-gray-700">Mobile GPS tracking</span>
                </div>
                <div class="feature-item flex items-center gap-3">
                  <font-awesome-icon :icon="['fas', 'map-marked-alt']" class="text-green-500" />
                  <span class="text-gray-700">Geofencing technology</span>
                </div>
                <div class="feature-item flex items-center gap-3">
                  <font-awesome-icon :icon="['fas', 'route']" class="text-green-500" />
                  <span class="text-gray-700">Route tracking for field workers</span>
                </div>
                <div class="feature-item flex items-center gap-3">
                  <font-awesome-icon :icon="['fas', 'clock']" class="text-green-500" />
                  <span class="text-gray-700">Real-time location monitoring</span>
                </div>
              </div>

              <div class="use-cases bg-green-50 rounded-xl p-4">
                <h4 class="font-semibold text-green-800 mb-3">Ideal For:</h4>
                <div class="grid grid-cols-2 gap-2 text-sm text-green-700">
                  <div>• Sales teams</div>
                  <div>• Field service workers</div>
                  <div>• Delivery personnel</div>
                  <div>• Remote employees</div>
                  <div>• Construction crews</div>
                  <div>• Healthcare workers</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Comparison Table -->
        <div class="comparison-section">
          <div class="text-center mb-12">
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">System Comparison</h3>
            <p class="text-gray-600">Choose the right attendance management system based on your organization's needs</p>
          </div>

          <div class="comparison-table bg-white rounded-2xl shadow-lg overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-6 py-4 text-left font-semibold text-gray-900">Feature</th>
                    <th class="px-6 py-4 text-center font-semibold text-gray-900">Manual</th>
                    <th class="px-6 py-4 text-center font-semibold text-gray-900">Digital</th>
                    <th class="px-6 py-4 text-center font-semibold text-gray-900">Biometric</th>
                    <th class="px-6 py-4 text-center font-semibold text-gray-900">GPS</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                  <tr>
                    <td class="px-6 py-4 font-medium text-gray-900">Security Level</td>
                    <td class="px-6 py-4 text-center text-red-600">Low</td>
                    <td class="px-6 py-4 text-center text-yellow-600">Medium</td>
                    <td class="px-6 py-4 text-center text-green-600">Very High</td>
                    <td class="px-6 py-4 text-center text-green-600">High</td>
                  </tr>
                  <tr class="bg-gray-50">
                    <td class="px-6 py-4 font-medium text-gray-900">Implementation Cost</td>
                    <td class="px-6 py-4 text-center text-green-600">Low</td>
                    <td class="px-6 py-4 text-center text-yellow-600">Medium</td>
                    <td class="px-6 py-4 text-center text-red-600">High</td>
                    <td class="px-6 py-4 text-center text-yellow-600">Medium</td>
                  </tr>
                  <tr>
                    <td class="px-6 py-4 font-medium text-gray-900">Accuracy</td>
                    <td class="px-6 py-4 text-center text-red-600">60-70%</td>
                    <td class="px-6 py-4 text-center text-yellow-600">85-90%</td>
                    <td class="px-6 py-4 text-center text-green-600">99.9%</td>
                    <td class="px-6 py-4 text-center text-green-600">95-98%</td>
                  </tr>
                  <tr class="bg-gray-50">
                    <td class="px-6 py-4 font-medium text-gray-900">Remote Work Support</td>
                    <td class="px-6 py-4 text-center text-red-600">No</td>
                    <td class="px-6 py-4 text-center text-green-600">Yes</td>
                    <td class="px-6 py-4 text-center text-red-600">No</td>
                    <td class="px-6 py-4 text-center text-green-600">Yes</td>
                  </tr>
                  <tr>
                    <td class="px-6 py-4 font-medium text-gray-900">Real-time Reporting</td>
                    <td class="px-6 py-4 text-center text-red-600">No</td>
                    <td class="px-6 py-4 text-center text-green-600">Yes</td>
                    <td class="px-6 py-4 text-center text-green-600">Yes</td>
                    <td class="px-6 py-4 text-center text-green-600">Yes</td>
                  </tr>
                </tbody>
              </table>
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
  name: 'GuideAttendanceTypes',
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

/* System Section Animations */
.system-section {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.system-section:nth-child(2) { animation-delay: 0.2s; }
.system-section:nth-child(3) { animation-delay: 0.4s; }
.system-section:nth-child(4) { animation-delay: 0.6s; }
.system-section:nth-child(5) { animation-delay: 0.8s; }

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* System Illustration Hover Effects */
.system-illustration {
  transition: all 0.3s ease;
}

.system-illustration:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

/* Feature Item Animations */
.feature-item {
  opacity: 0;
  transform: translateX(-20px);
  animation: slideInLeft 0.6s ease-out forwards;
}

.feature-item:nth-child(1) { animation-delay: 0.1s; }
.feature-item:nth-child(2) { animation-delay: 0.2s; }
.feature-item:nth-child(3) { animation-delay: 0.3s; }
.feature-item:nth-child(4) { animation-delay: 0.4s; }

@keyframes slideInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Table Styling */
.comparison-table {
  border-collapse: separate;
  border-spacing: 0;
}

.comparison-table th,
.comparison-table td {
  border-right: 1px solid #e5e7eb;
}

.comparison-table th:last-child,
.comparison-table td:last-child {
  border-right: none;
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .grid.grid-cols-1.lg\\:grid-cols-2 {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .lg\\:order-1 {
    order: 1;
  }
  
  .lg\\:order-2 {
    order: 2;
  }
  
  .pros-cons.grid {
    grid-template-columns: 1fr;
  }
}

@media screen and (max-width: 768px) {
  .comparison-table {
    font-size: 0.875rem;
  }
  
  .comparison-table th,
  .comparison-table td {
    padding: 0.75rem 0.5rem;
  }
  
  .use-cases .grid.grid-cols-2 {
    grid-template-columns: 1fr;
  }
}
</style>