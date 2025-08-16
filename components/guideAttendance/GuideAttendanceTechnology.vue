<template>
  <div class="guide-attendance-technology py-16 lg:py-24 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Technology <span class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600">Solutions</span> Comparison
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Make informed decisions with our comprehensive comparison of attendance management technologies, 
            features, and implementation considerations for your organization.
          </p>
        </div>

        <!-- Technology Comparison Matrix -->
        <div class="technology-matrix bg-gray-50 rounded-3xl p-8 lg:p-12 mb-16">
          <div class="text-center mb-10">
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Technology Comparison Matrix
            </h3>
            <p class="text-gray-600">Compare features, costs, and implementation complexity across different solutions</p>
          </div>

          <div class="comparison-table-container overflow-x-auto">
            <table class="comparison-table w-full bg-white rounded-2xl shadow-lg">
              <thead>
                <tr class="bg-gray-100">
                  <th class="px-6 py-4 text-left font-semibold text-gray-900 rounded-tl-2xl">Feature</th>
                  <th class="px-4 py-4 text-center font-semibold text-gray-900">Manual<br><span class="text-sm font-normal text-gray-600">Paper/Cards</span></th>
                  <th class="px-4 py-4 text-center font-semibold text-gray-900">Digital<br><span class="text-sm font-normal text-gray-600">Software</span></th>
                  <th class="px-4 py-4 text-center font-semibold text-gray-900">Biometric<br><span class="text-sm font-normal text-gray-600">Bio-auth</span></th>
                  <th class="px-4 py-4 text-center font-semibold text-gray-900 rounded-tr-2xl">GPS/Mobile<br><span class="text-sm font-normal text-gray-600">Location</span></th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr>
                  <td class="px-6 py-4 font-medium text-gray-900">Security Level</td>
                  <td class="px-4 py-4 text-center">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Low</span>
                  </td>
                  <td class="px-4 py-4 text-center">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Medium</span>
                  </td>
                  <td class="px-4 py-4 text-center">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Very High</span>
                  </td>
                  <td class="px-4 py-4 text-center">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">High</span>
                  </td>
                </tr>
                <tr class="bg-gray-50">
                  <td class="px-6 py-4 font-medium text-gray-900">Implementation Cost</td>
                  <td class="px-4 py-4 text-center text-green-600 font-semibold">$</td>
                  <td class="px-4 py-4 text-center text-yellow-600 font-semibold">$$</td>
                  <td class="px-4 py-4 text-center text-red-600 font-semibold">$$$</td>
                  <td class="px-4 py-4 text-center text-yellow-600 font-semibold">$$</td>
                </tr>
                <tr>
                  <td class="px-6 py-4 font-medium text-gray-900">Accuracy Rate</td>
                  <td class="px-4 py-4 text-center text-red-600 font-semibold">60-70%</td>
                  <td class="px-4 py-4 text-center text-yellow-600 font-semibold">85-90%</td>
                  <td class="px-4 py-4 text-center text-green-600 font-semibold">99.9%</td>
                  <td class="px-4 py-4 text-center text-green-600 font-semibold">95-98%</td>
                </tr>
                <tr class="bg-gray-50">
                  <td class="px-6 py-4 font-medium text-gray-900">Remote Work Support</td>
                  <td class="px-4 py-4 text-center">
                    <font-awesome-icon :icon="['fas', 'times']" class="text-red-500" />
                  </td>
                  <td class="px-4 py-4 text-center">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-green-500" />
                  </td>
                  <td class="px-4 py-4 text-center">
                    <font-awesome-icon :icon="['fas', 'times']" class="text-red-500" />
                  </td>
                  <td class="px-4 py-4 text-center">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-green-500" />
                  </td>
                </tr>
                <tr>
                  <td class="px-6 py-4 font-medium text-gray-900">Real-time Reporting</td>
                  <td class="px-4 py-4 text-center">
                    <font-awesome-icon :icon="['fas', 'times']" class="text-red-500" />
                  </td>
                  <td class="px-4 py-4 text-center">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-green-500" />
                  </td>
                  <td class="px-4 py-4 text-center">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-green-500" />
                  </td>
                  <td class="px-4 py-4 text-center">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-green-500" />
                  </td>
                </tr>
                <tr class="bg-gray-50">
                  <td class="px-6 py-4 font-medium text-gray-900">Scalability</td>
                  <td class="px-4 py-4 text-center">
                    <span class="text-red-600 font-semibold">Low</span>
                  </td>
                  <td class="px-4 py-4 text-center">
                    <span class="text-green-600 font-semibold">High</span>
                  </td>
                  <td class="px-4 py-4 text-center">
                    <span class="text-yellow-600 font-semibold">Medium</span>
                  </td>
                  <td class="px-4 py-4 text-center">
                    <span class="text-green-600 font-semibold">High</span>
                  </td>
                </tr>
                <tr>
                  <td class="px-6 py-4 font-medium text-gray-900">Integration Capability</td>
                  <td class="px-4 py-4 text-center">
                    <span class="text-red-600 font-semibold">None</span>
                  </td>
                  <td class="px-4 py-4 text-center">
                    <span class="text-green-600 font-semibold">Excellent</span>
                  </td>
                  <td class="px-4 py-4 text-center">
                    <span class="text-yellow-600 font-semibold">Good</span>
                  </td>
                  <td class="px-4 py-4 text-center">
                    <span class="text-green-600 font-semibold">Excellent</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Technology Deep Dive -->
        <div class="technology-deep-dive space-y-12 mb-16">
          <!-- Cloud-Based Solutions -->
          <div class="tech-section rounded-3xl p-8 lg:p-12" style="background: linear-gradient(90deg, #eff6ff 0%, #e0e7ff 100%) !important;">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div class="content-side">
                <div class="tech-badge bg-blue-100 text-blue-700 px-4 py-2 rounded-full inline-block mb-4">
                  <span class="text-sm font-medium">Recommended</span>
                </div>
                <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Cloud-Based Solutions</h3>
                <p class="text-gray-600 mb-6 leading-relaxed">
                  Modern cloud-based attendance systems offer the perfect balance of features, cost-effectiveness, 
                  and scalability for most organizations.
                </p>
                
                <div class="advantages-list space-y-3 mb-6">
                  <div class="advantage-item flex items-center gap-3">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <span class="text-gray-700">No hardware maintenance required</span>
                  </div>
                  <div class="advantage-item flex items-center gap-3">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <span class="text-gray-700">Automatic updates and backups</span>
                  </div>
                  <div class="advantage-item flex items-center gap-3">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <span class="text-gray-700">Access from anywhere, anytime</span>
                  </div>
                  <div class="advantage-item flex items-center gap-3">
                    <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <font-awesome-icon :icon="['fas', 'check']" class="text-green-600 text-xs" />
                    </div>
                    <span class="text-gray-700">Scalable to any organization size</span>
                  </div>
                </div>

                <div class="pricing-info bg-blue-100 p-4 rounded-xl">
                  <h4 class="font-semibold text-blue-800 mb-2">Typical Pricing:</h4>
                  <p class="text-blue-700 text-sm">$3-8 per employee/month depending on features</p>
                </div>
              </div>
              
              <div class="illustration-side">
                <div class="tech-illustration bg-white rounded-2xl p-8 shadow-lg text-center">
                  <font-awesome-icon :icon="['fas', 'cloud']" class="text-6xl text-blue-500 mb-4" />
                  <div class="text-lg font-semibold text-blue-700 mb-2">Cloud-Based Platform</div>
                  <div class="text-sm text-blue-600">SaaS attendance management solution</div>
                  
                  <!-- Feature Icons -->
                  <div class="feature-icons grid grid-cols-3 gap-4 mt-6">
                    <div class="feature-icon-item">
                      <div class="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2" style="background-color: #dbeafe !important;">
                        <font-awesome-icon :icon="['fas', 'mobile-alt']" style="color: #2563eb !important;" />
                      </div>
                      <div class="text-xs text-gray-600">Mobile App</div>
                    </div>
                    <div class="feature-icon-item">
                      <div class="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2" style="background-color: #dbeafe !important;">
                        <font-awesome-icon :icon="['fas', 'chart-line']" style="color: #2563eb !important;" />
                      </div>
                      <div class="text-xs text-gray-600">Analytics</div>
                    </div>
                    <div class="feature-icon-item">
                      <div class="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2" style="background-color: #dbeafe !important;">
                        <font-awesome-icon :icon="['fas', 'sync-alt']" style="color: #2563eb !important;" />
                      </div>
                      <div class="text-xs text-gray-600">Integration</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Hybrid Solutions -->
          <div class="tech-section rounded-3xl p-8 lg:p-12" style="background: linear-gradient(90deg, #faf5ff 0%, #fdf2f8 100%) !important;">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div class="illustration-side lg:order-1">
                <div class="tech-illustration bg-white rounded-2xl p-8 shadow-lg text-center">
                  <font-awesome-icon :icon="['fas', 'layer-group']" class="text-6xl text-purple-500 mb-4" />
                  <div class="text-lg font-semibold text-purple-700 mb-2">Hybrid Solution</div>
                  <div class="text-sm text-purple-600">Cloud + biometric hardware</div>
                  
                  <!-- Feature Icons -->
                  <div class="feature-icons grid grid-cols-3 gap-4 mt-6">
                    <div class="feature-icon-item">
                      <div class="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2" style="background-color: #f3e8ff !important;">
                        <font-awesome-icon :icon="['fas', 'fingerprint']" style="color: #9333ea !important;" />
                      </div>
                      <div class="text-xs text-gray-600">Biometric</div>
                    </div>
                    <div class="feature-icon-item">
                      <div class="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2" style="background-color: #f3e8ff !important;">
                        <font-awesome-icon :icon="['fas', 'shield-alt']" style="color: #9333ea !important;" />
                      </div>
                      <div class="text-xs text-gray-600">Secure</div>
                    </div>
                    <div class="feature-icon-item">
                      <div class="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2" style="background-color: #f3e8ff !important;">
                        <font-awesome-icon :icon="['fas', 'building']" style="color: #9333ea !important;" />
                      </div>
                      <div class="text-xs text-gray-600">On-site</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="content-side lg:order-2">
                <div class="tech-badge bg-purple-100 text-purple-700 px-4 py-2 rounded-full inline-block mb-4">
                  <span class="text-sm font-medium">Enterprise</span>
                </div>
                <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Hybrid Solutions</h3>
                <p class="text-gray-600 mb-6 leading-relaxed">
                  Combine the security of biometric hardware with the flexibility of cloud-based management 
                  for organizations requiring maximum security and reliability.
                </p>
                
                <div class="use-cases mb-6">
                  <h4 class="font-semibold text-gray-900 mb-3">Best For:</h4>
                  <div class="use-cases-grid grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div class="use-case-item bg-purple-100 p-3 rounded-lg">
                      <font-awesome-icon :icon="['fas', 'industry']" class="text-purple-600 mr-2" />
                      <span class="text-sm text-purple-800">Manufacturing</span>
                    </div>
                    <div class="use-case-item bg-purple-100 p-3 rounded-lg">
                      <font-awesome-icon :icon="['fas', 'hospital']" class="text-purple-600 mr-2" />
                      <span class="text-sm text-purple-800">Healthcare</span>
                    </div>
                    <div class="use-case-item bg-purple-100 p-3 rounded-lg">
                      <font-awesome-icon :icon="['fas', 'university']" class="text-purple-600 mr-2" />
                      <span class="text-sm text-purple-800">Government</span>
                    </div>
                    <div class="use-case-item bg-purple-100 p-3 rounded-lg">
                      <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-purple-600 mr-2" />
                      <span class="text-sm text-purple-800">High Security</span>
                    </div>
                  </div>
                </div>

                <div class="investment-info bg-purple-100 p-4 rounded-xl">
                  <h4 class="font-semibold text-purple-800 mb-2">Investment Range:</h4>
                  <p class="text-purple-700 text-sm">$10,000-50,000+ initial setup + monthly fees</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Selection Guide -->
        <div class="selection-guide bg-gray-50 rounded-3xl p-8 lg:p-12">
          <div class="text-center mb-12">
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Technology Selection Guide
            </h3>
            <p class="text-gray-600 max-w-2xl mx-auto">
              Choose the right attendance management technology based on your organization's specific requirements
            </p>
          </div>

          <div class="selection-flowchart space-y-8">
            <!-- Organization Size -->
            <div class="flowchart-section">
              <h4 class="text-xl font-semibold text-gray-900 mb-6 text-center">Step 1: Organization Size</h4>
              <div class="size-options grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="size-option bg-white p-6 rounded-xl shadow-md text-center">
                  <div class="size-icon w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style="background-color: #dcfce7 !important;">
                    <font-awesome-icon :icon="['fas', 'users']" class="text-2xl" style="color: #16a34a !important;" />
                  </div>
                  <h5 class="font-semibold text-gray-900 mb-2">Small (1-50)</h5>
                  <p class="text-sm text-gray-600 mb-4">Simple cloud-based solution with basic features</p>
                  <div class="recommended-tech p-2 rounded" style="background-color: #f0fdf4 !important;">
                    <span class="text-xs font-medium" style="color: #166534 !important;">Recommended: Digital/Cloud</span>
                  </div>
                </div>
                
                <div class="size-option bg-white p-6 rounded-xl shadow-md text-center">
                  <div class="size-icon w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style="background-color: #dbeafe !important;">
                    <font-awesome-icon :icon="['fas', 'building']" class="text-2xl" style="color: #2563eb !important;" />
                  </div>
                  <h5 class="font-semibold text-gray-900 mb-2">Medium (51-500)</h5>
                  <p class="text-sm text-gray-600 mb-4">Advanced cloud solution with integration capabilities</p>
                  <div class="recommended-tech p-2 rounded" style="background-color: #eff6ff !important;">
                    <span class="text-xs font-medium" style="color: #1e40af !important;">Recommended: Cloud + Mobile</span>
                  </div>
                </div>
                
                <div class="size-option bg-white p-6 rounded-xl shadow-md text-center">
                  <div class="size-icon w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style="background-color: #f3e8ff !important;">
                    <font-awesome-icon :icon="['fas', 'city']" class="text-2xl" style="color: #9333ea !important;" />
                  </div>
                  <h5 class="font-semibold text-gray-900 mb-2">Large (500+)</h5>
                  <p class="text-sm text-gray-600 mb-4">Enterprise solution with biometric and advanced features</p>
                  <div class="recommended-tech p-2 rounded" style="background-color: #faf5ff !important;">
                    <span class="text-xs font-medium" style="color: #7c3aed !important;">Recommended: Hybrid Solution</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Security Requirements -->
            <div class="flowchart-section">
              <h4 class="text-xl font-semibold text-gray-900 mb-6 text-center">Step 2: Security Requirements</h4>
              <div class="security-levels grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="security-level bg-white p-6 rounded-xl shadow-md border-2 border-yellow-200">
                  <h5 class="font-semibold text-gray-900 mb-2">Basic Security</h5>
                  <ul class="text-sm text-gray-600 space-y-1 mb-4">
                    <li>• Username/password login</li>
                    <li>• Basic access controls</li>
                    <li>• Standard data encryption</li>
                  </ul>
                  <div class="tech-recommendation bg-yellow-50 p-2 rounded">
                    <span class="text-xs font-medium text-yellow-800">Digital/Cloud Solutions</span>
                  </div>
                </div>
                
                <div class="security-level bg-white p-6 rounded-xl shadow-md border-2 border-orange-200">
                  <h5 class="font-semibold text-gray-900 mb-2">Enhanced Security</h5>
                  <ul class="text-sm text-gray-600 space-y-1 mb-4">
                    <li>• Multi-factor authentication</li>
                    <li>• Role-based access controls</li>
                    <li>• Advanced encryption</li>
                  </ul>
                  <div class="tech-recommendation bg-orange-50 p-2 rounded">
                    <span class="text-xs font-medium text-orange-800">Cloud + GPS/Mobile</span>
                  </div>
                </div>
                
                <div class="security-level bg-white p-6 rounded-xl shadow-md border-2 border-red-200">
                  <h5 class="font-semibold text-gray-900 mb-2">Maximum Security</h5>
                  <ul class="text-sm text-gray-600 space-y-1 mb-4">
                    <li>• Biometric authentication</li>
                    <li>• Physical access controls</li>
                    <li>• Compliance certifications</li>
                  </ul>
                  <div class="tech-recommendation bg-red-50 p-2 rounded">
                    <span class="text-xs font-medium text-red-800">Biometric + Hybrid</span>
                  </div>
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
  name: 'GuideAttendanceTechnology',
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

/* Comparison Table Styling */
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

.comparison-table tbody tr:last-child td:first-child {
  border-bottom-left-radius: 1rem;
}

.comparison-table tbody tr:last-child td:last-child {
  border-bottom-right-radius: 1rem;
}

/* Tech Section Animations */
.tech-section {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.tech-section:nth-child(1) { animation-delay: 0.1s; }
.tech-section:nth-child(2) { animation-delay: 0.2s; }

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Tech Illustration Hover Effects */
.tech-illustration {
  transition: all 0.3s ease;
}

.tech-section:hover .tech-illustration {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

/* Feature Icons Animation */
.feature-icon-item {
  opacity: 0;
  transform: translateY(10px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.feature-icon-item:nth-child(1) { animation-delay: 0.1s; }
.feature-icon-item:nth-child(2) { animation-delay: 0.2s; }
.feature-icon-item:nth-child(3) { animation-delay: 0.3s; }

/* Advantage Items Animation */
.advantage-item {
  opacity: 0;
  transform: translateX(-20px);
  animation: slideInLeft 0.6s ease-out forwards;
}

.advantage-item:nth-child(1) { animation-delay: 0.1s; }
.advantage-item:nth-child(2) { animation-delay: 0.2s; }
.advantage-item:nth-child(3) { animation-delay: 0.3s; }
.advantage-item:nth-child(4) { animation-delay: 0.4s; }

@keyframes slideInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Use Case Items */
.use-case-item {
  transition: all 0.2s ease;
}

.use-case-item:hover {
  transform: translateY(-2px);
}

/* Selection Guide Cards */
.size-option,
.security-level {
  transition: all 0.3s ease;
}

.size-option:hover,
.security-level:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

/* Size Option Animations */
.size-option {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.size-option:nth-child(1) { animation-delay: 0.1s; }
.size-option:nth-child(2) { animation-delay: 0.2s; }
.size-option:nth-child(3) { animation-delay: 0.3s; }

/* Security Level Animations */
.security-level {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.security-level:nth-child(1) { animation-delay: 0.2s; }
.security-level:nth-child(2) { animation-delay: 0.3s; }
.security-level:nth-child(3) { animation-delay: 0.4s; }

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .tech-section .grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .lg\\:order-1 {
    order: 1;
  }
  
  .lg\\:order-2 {
    order: 2;
  }
  
  .comparison-table-container {
    font-size: 0.875rem;
  }
}

@media screen and (max-width: 768px) {
  .tech-section {
    padding: 1.5rem;
  }
  
  .technology-matrix,
  .selection-guide {
    padding: 1.5rem;
  }
  
  .comparison-table th,
  .comparison-table td {
    padding: 0.75rem 0.5rem;
  }
  
  .size-options,
  .security-levels {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .use-cases-grid {
    grid-template-columns: 1fr;
  }
  
  .feature-icons {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
  }
}
</style>