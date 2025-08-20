<template>
  <footer class="w-full bg-white">
    <!-- Newsletter Section -->
    <div class="relative overflow-hidden" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
      <!-- Decorative Pattern -->
      <div class="absolute inset-0 opacity-10">
        <svg class="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="newsletter-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="white" />
              <circle cx="12" cy="12" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#newsletter-pattern)" />
        </svg>
      </div>
      
      <!-- Animated Background Shapes -->
      <div class="absolute top-0 left-0 w-40 h-40 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div class="absolute bottom-0 right-0 w-60 h-60 bg-white opacity-5 rounded-full translate-x-1/3 translate-y-1/3"></div>
      
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="text-2xl md:text-3xl font-bold text-white mb-3">
            Stay Updated with <span class="bg-clip-text text-transparent" style="background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%) !important; -webkit-background-clip: text !important;">RadixHR</span>
          </h2>
          <p class="text-white text-opacity-90 mb-6 max-w-xl mx-auto">
            Get the latest HR insights and exclusive product updates
          </p>
          
          <!-- Email Form -->
          <div class="max-w-md mx-auto">
            <div class="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-1.5">
              <div class="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  class="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-30 transition-all"
                />
                <button
                  class="px-6 py-3 rounded-lg font-semibold bg-white transform transition-all duration-200 shadow-md hover:shadow-lg"
                  style="color: #703a95 !important;"
                >
                  Subscribe
                </button>
              </div>
            </div>
            
            <!-- Trust Indicators -->
            <div class="flex items-center justify-center gap-6 mt-4">
              <div class="flex items-center gap-1.5 text-white text-opacity-75">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                <span class="text-xs">No spam</span>
              </div>
              <div class="flex items-center gap-1.5 text-white text-opacity-75">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/>
                </svg>
                <span class="text-xs">Unsubscribe anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Footer Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <!-- Company Info and WhatsApp -->
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
        <div class="lg:col-span-1">
          <img src="~/assets/logo.svg" alt="RadixHR Logo" class="h-12 mb-4" />
          <p class="text-gray-600 text-sm mb-6 leading-relaxed">
            Transform your HR operations with RadixHR's comprehensive
            cloud-based solution. Streamline attendance, payroll, and people
            management for modern businesses.
          </p>

          <!-- WhatsApp Contact -->
          <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <a
              href="https://wa.me/971501234567"
              target="_blank"
              class="flex items-center gap-3 group"
            >
              <div
                class="bg-green-500 text-white p-2 rounded-full group-hover:bg-green-600 transition-colors"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"
                  />
                </svg>
              </div>
              <div>
                <p
                  class="text-sm font-semibold text-gray-900 group-hover:text-green-600 transition-colors"
                >
                  Quick Support
                </p>
                <p class="text-xs text-gray-600">Message us on WhatsApp</p>
              </div>
            </a>
          </div>
        </div>

        <!-- Links Columns -->
        <div class="lg:col-span-3">
          <div class="grid grid-cols-2 md:grid-cols-5 gap-6">
            <!-- Product Column -->
            <div>
              <h3
                class="text-gray-900 font-semibold text-base mb-4 flex items-center"
              >
                <span class="w-6 h-0.5 bg-primary mr-2"></span>
                Product
              </h3>
              <ul class="space-y-2">
                <li>
                  <NuxtLink
                    to="/hr-software"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >HR Software</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/product/payroll"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Payroll Software</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/product/leave-management"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Leave Management</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/product/attendance"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Attendance Management</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/product/performance"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Performance Management</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/product/self-service"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Employee Self Service</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/product/engagement"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Employee Engagement</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/marketplace"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Unite Marketplace</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/recruitment"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Recruitment Software</NuxtLink
                  >
                </li>
                <li>
                  <a
                    href="https://status.radixhr.com"
                    target="_blank"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >RadixHR Service Status</a
                  >
                </li>
              </ul>
            </div>

            <!-- HR & Payroll Administration Column -->
            <div>
              <h3
                class="text-gray-900 font-semibold text-base mb-4 flex items-center"
              >
                <span class="w-6 h-0.5 bg-primary mr-2"></span>
                HR & Payroll
              </h3>
              <ul class="space-y-2">
                <li>
                  <NuxtLink
                    to="/what-is-hrms"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >What is HRMS?</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/what-is-payroll"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >What is Payroll?</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/statutory-compliance"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >What is Statutory Compliance?</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/guide-leave-management"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Guide to Leave Management</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/guide-attendance-management"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Guide to Attendance Management</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/guide-performance-management"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Guide to Performance Management</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/holiday-lists-2023"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Holiday Lists 2023</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/holiday-lists-2024"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Holiday Lists 2024</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/holiday-lists-2025"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Holiday Lists 2025</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/gender-inclusivity-report-2024"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Gender Inclusivity Report 2024</NuxtLink
                  >
                </li>
              </ul>
            </div>

            <!-- Resources Column -->
            <div>
              <h3
                class="text-gray-900 font-semibold text-base mb-4 flex items-center"
              >
                <span class="w-6 h-0.5 bg-primary mr-2"></span>
                Resources
              </h3>
              <ul class="space-y-2">
                <li>
                  <NuxtLink
                    to="/blogs"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Blogs</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/guides"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Guides</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/templates"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Templates</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/webinars"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Webinars</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/podcasts"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Podcasts</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/academy"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Academy</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/community-forums"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Community Forums</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/statutory-wiki"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Statutory Wiki</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/case-studies"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Case Studies</NuxtLink
                  >
                </li>
              </ul>
            </div>

            <!-- RadixHR Customers Column -->
            <div>
              <h3
                class="text-gray-900 font-semibold text-base mb-4 flex items-center"
              >
                <span class="w-6 h-0.5 bg-primary mr-2"></span>
                RadixHR Customers
              </h3>
              <ul class="space-y-2">
                <li>
                  <a
                    href="https://help.radixhr.com"
                    target="_blank"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >RadixHR Help</a
                  >
                </li>
                <li>
                  <a
                    href="https://app.radixhr.com/login"
                    target="_blank"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Login</a
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/videos"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Videos</NuxtLink
                  >
                </li>
              </ul>

              <!-- App Store Buttons -->
              <div class="mt-6 space-y-3">
                <a href="#" class="block hover:scale-105 transition-transform">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Get it on Google Play"
                    class="h-10"
                  />
                </a>
                <a href="#" class="block hover:scale-105 transition-transform">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                    alt="Download on the App Store"
                    class="h-10"
                  />
                </a>
              </div>
            </div>

            <!-- Company Column -->
            <div>
              <h3
                class="text-gray-900 font-semibold text-base mb-4 flex items-center"
              >
                <span class="w-6 h-0.5 bg-primary mr-2"></span>
                Company
              </h3>
              <ul class="space-y-2">
                <li>
                  <NuxtLink
                    to="/about"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >About</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/customers"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Customers</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/payroll-service-providers"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Payroll Service Providers</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/partners"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Partners</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/pricing"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Plans & Pricing</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/newsroom"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Newsroom</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/careers"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Careers</NuxtLink
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/contact"
                    class="text-gray-600 hover:text-primary text-sm transition-colors"
                    >Contact us</NuxtLink
                  >
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Global Presence Section -->
    <!-- <div class="bg-gray-50 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-900 mb-4">
            Our Global Presence
          </h3>
          <p class="text-gray-600 text-lg">
            Serving clients across Middle East and Asia with dedicated support
            and local expertise
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          <div
            class="group bg-white border border-primaryLight rounded-xl p-8 hover:shadow-xl transition-all duration-300"
          >
            <div class="flex items-start gap-6">
              <div
                class="bg-primary text-white p-4 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform"
              >
                <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                  />
                </svg>
              </div>
              <div class="flex-1">
                <h4 class="font-bold text-gray-900 text-xl mb-2">
                  Dubai Headquarters
                </h4>
                <p class="text-primary text-sm font-semibold mb-4">
                  Main Operations Center
                </p>
                <address class="text-gray-700 not-italic leading-relaxed mb-6">
                  Office 201, Building A2<br />
                  Dubai Digital Park<br />
                  Dubai Silicon Oasis<br />
                  Dubai - United Arab Emirates
                </address>
                <a
                  href="tel:+971501234567"
                  class="text-primary hover:text-primaryDark flex items-center gap-2 font-medium transition-colors"
                >
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  +971 50 123 4567
                </a>
              </div>
            </div>
          </div>

          <div
            class="group bg-white border border-primaryLight rounded-xl p-8 hover:shadow-xl transition-all duration-300"
          >
            <div class="flex items-start gap-6">
              <div
                class="bg-primary text-white p-4 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform"
              >
                <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                  />
                </svg>
              </div>
              <div class="flex-1">
                <h4 class="font-bold text-gray-900 text-xl mb-2">
                  India Development Center
                </h4>
                <p class="text-primary text-sm font-semibold mb-4">
                  Technology & Support Hub
                </p>
                <address class="text-gray-700 not-italic leading-relaxed mb-6">
                  InfoPark Campus<br />
                  Kakkanad<br />
                  Cochin, Kerala - 682030<br />
                  India
                </address>
                <a
                  href="tel:+914841234567"
                  class="text-primary hover:text-primaryDark flex items-center gap-2 font-medium transition-colors"
                >
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  +91 484 123 4567
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          class="rounded-2xl p-8 text-center relative overflow-hidden"
          style="background: linear-gradient(90deg, #703a95 0%, #9700ff 100%) !important;"
        >
          <div class="absolute inset-0 opacity-10">
            <svg class="w-full h-full" viewBox="0 0 100 100" fill="none">
              <defs>
                <pattern
                  id="grid"
                  width="10"
                  height="10"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="m 10,0 0,10 -10,0"
                    stroke="white"
                    stroke-width="0.5"
                    fill="none"
                  />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>

          <div class="relative z-10">
            <h4 class="text-2xl font-bold text-white mb-3">
              Need Support in Your Region?
            </h4>
            <p class="text-primaryLight mb-8 max-w-2xl mx-auto">
              Our dedicated teams are ready to help you succeed with
              personalized support and local expertise tailored to your business
              needs.
            </p>

            <div
              class="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <NuxtLink
                to="/contact"
                class="group bg-white text-primary px-8 py-4 rounded-xl hover:bg-primaryLight transition-all font-semibold inline-flex items-center gap-3 shadow-lg"
              >
                <svg
                  class="w-6 h-6 group-hover:rotate-12 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Contact Our Team
              </NuxtLink>

              <a
                href="https://wa.me/971501234567"
                target="_blank"
                class="group bg-green-500 text-white px-8 py-4 rounded-xl hover:bg-green-600 transition-all font-semibold inline-flex items-center gap-3 shadow-lg border-2 border-green-500 hover:border-green-600"
              >
                <svg
                  class="w-6 h-6 group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"
                  />
                </svg>
                WhatsApp Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </div> -->

    <!-- Trust Indicators Section -->
    <div class="bg-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div class="group">
            <p
              class="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform"
            >
              500+
            </p>
            <p class="text-sm text-gray-600">Trusted Companies</p>
          </div>
          <div class="group">
            <p
              class="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform"
            >
              50K+
            </p>
            <p class="text-sm text-gray-600">Active Users</p>
          </div>
          <div class="group">
            <p
              class="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform"
            >
              99.9%
            </p>
            <p class="text-sm text-gray-600">Uptime</p>
          </div>
          <div class="group">
            <p
              class="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform"
            >
              24/7
            </p>
            <p class="text-sm text-gray-600">Support</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="bg-gray-100 border-t border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div
          class="flex flex-col lg:flex-row justify-between items-center gap-6"
        >
          <!-- Copyright and Links -->
          <div
            class="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-600"
          >
            <span>&copy; {{ currentYear }} RadixHR Software Pvt. Ltd.</span>
            <div class="flex items-center gap-4">
              <NuxtLink
                to="/policy"
                class="hover:text-primary transition-colors"
                >Privacy Policy</NuxtLink
              >
              <span class="text-gray-400">|</span>
              <NuxtLink
                to="/terms"
                class="hover:text-primary transition-colors"
                >Terms of Use</NuxtLink
              >
            </div>
          </div>

          <!-- Social Media Icons -->
          <div class="flex items-center gap-3">
            <a
              href="https://www.facebook.com/radixhrapp"
              target="_blank"
              class="bg-white hover:bg-blue-50 text-blue-600 border border-gray-200 rounded-full p-2.5 hover:border-blue-200 transition-all"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                />
              </svg>
            </a>
            <a
              href="https://twitter.com/radix_hr"
              target="_blank"
              class="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 rounded-full p-2.5 hover:border-gray-400 transition-all"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/radix-hr"
              target="_blank"
              class="bg-white hover:bg-blue-50 text-blue-700 border border-gray-200 rounded-full p-2.5 hover:border-blue-200 transition-all"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/radix_hr/"
              target="_blank"
              class="bg-white hover:bg-pink-50 text-pink-600 border border-gray-200 rounded-full p-2.5 hover:border-pink-200 transition-all"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12c0-3.403 2.759-6.162 6.162-6.162s6.162 2.759 6.162 6.162-2.759 6.162-6.162 6.162-6.162-2.759-6.162-6.162zm6.162 4.035c2.209 0 4.035-1.826 4.035-4.035s-1.826-4.035-4.035-4.035-4.035 1.826-4.035 4.035 1.826 4.035 4.035 4.035zm6.406-10.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.44-.645 1.44-1.44-.644-1.44-1.44-1.44z"
                />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@radixhr"
              target="_blank"
              class="bg-white hover:bg-red-50 text-red-600 border border-gray-200 rounded-full p-2.5 hover:border-red-200 transition-all"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'Footer',
  data() {
    return {
      currentYear: new Date().getFullYear(),
    }
  },
})
</script>

<style scoped>
.nuxt-link-exact-active {
  @apply text-primary;
}
</style>
