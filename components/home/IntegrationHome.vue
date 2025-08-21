<template>
  <div
    class="integrated-with bg-gradient-to-br from-primaryLight via-white to-gray-50 relative overflow-hidden"
  >
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-5">
      <svg class="w-full h-full" viewBox="0 0 100 100" fill="none">
        <defs>
          <pattern
            id="integration-grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="m 20,0 0,20 -20,0"
              stroke="#703a95"
              stroke-width="0.5"
              fill="none"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#integration-grid)" />
      </svg>
    </div>

    <div class="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="inline-flex items-center gap-2 bg-primaryLight text-primary px-5 py-2.5 rounded-full text-sm font-semibold mb-6 shadow-md"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M13.5 2c-5.621 0-10.211 4.443-10.5 10H0l3 4 3-4H3.5c.249-4.564 3.963-8 8.5-8 4.694 0 8.5 3.806 8.5 8.5s-3.806 8.5-8.5 8.5c-1.967 0-3.78-.674-5.218-1.804L5.25 18.225C7.176 19.357 9.527 20 12 20c5.514 0 10-4.486 10-10S17.514 2 12 2z"
            />
          </svg>
          Seamless Integrations
        </div>

        <h2
          class="text-4xl lg:text-5xl font-bold mb-6 leading-tight"
        >
          <span class="text-gray-900">Connect with</span>
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-[#703a95] to-[#9700ff]"
            >Every Tool You Love</span
          >
        </h2>

        <p
          class="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12"
        >
          RadixHR seamlessly integrates with 200+ popular business applications.
          From communication tools to productivity suites, connect your entire
          digital ecosystem and streamline your workflow like never before.
        </p>

        <!-- Integration Stats -->
        <div
          class="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16"
        >
          <div class="text-center bg-white rounded-xl p-4 shadow-sm hover:shadow-lg transition-all">
            <div class="text-3xl font-bold bg-gradient-to-r from-primary to-[#9700ff] bg-clip-text text-transparent mb-2">200+</div>
            <div class="text-sm text-gray-600 font-medium">App Integrations</div>
          </div>
          <div class="text-center bg-white rounded-xl p-4 shadow-sm hover:shadow-lg transition-all">
            <div class="text-3xl font-bold bg-gradient-to-r from-primary to-[#9700ff] bg-clip-text text-transparent mb-2">99.9%</div>
            <div class="text-sm text-gray-600 font-medium">Uptime SLA</div>
          </div>
          <div class="text-center bg-white rounded-xl p-4 shadow-sm hover:shadow-lg transition-all">
            <div class="text-3xl font-bold bg-gradient-to-r from-primary to-[#9700ff] bg-clip-text text-transparent mb-2">< 5min</div>
            <div class="text-sm text-gray-600 font-medium">Setup Time</div>
          </div>
          <div class="text-center bg-white rounded-xl p-4 shadow-sm hover:shadow-lg transition-all">
            <div class="text-3xl font-bold bg-gradient-to-r from-primary to-[#9700ff] bg-clip-text text-transparent mb-2">24/7</div>
            <div class="text-sm text-gray-600 font-medium">API Support</div>
          </div>
        </div>
      </div>

      <!-- Integration Categories -->
      <div class="mb-16">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Communication & Collaboration -->
          <div
            class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-primaryLight hover:border-primary group"
          >
            <div class="flex items-center mb-6">
              <div class="bg-primaryLight text-primary p-3 rounded-xl mr-4 group-hover:bg-primary group-hover:text-white transition-all">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                  />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-900">
                Communication & Collaboration
              </h3>
            </div>
            <p class="text-gray-600 text-sm mb-6">
              Stay connected with your team through integrated messaging, video
              calls, and file sharing platforms.
            </p>
            <div class="grid grid-cols-3 gap-3">
              <div class="integration-card group">
                <img
                  src="~/assets/icons/slack.png"
                  alt="Slack"
                  class="integration-icon"
                />
                <span class="integration-tooltip">Slack</span>
              </div>
              <div class="integration-card group">
                <img
                  src="~/assets/icons/teams.png"
                  alt="Microsoft Teams"
                  class="integration-icon"
                />
                <span class="integration-tooltip">Teams</span>
              </div>
              <div class="integration-card group">
                <img
                  src="~/assets/icons/zoom.png"
                  alt="Zoom"
                  class="integration-icon"
                />
                <span class="integration-tooltip">Zoom</span>
              </div>
            </div>
          </div>

          <!-- Productivity & Office -->
          <div
            class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-primaryLight hover:border-primary group"
          >
            <div class="flex items-center mb-6">
              <div class="bg-primaryLight text-primary p-3 rounded-xl mr-4 group-hover:bg-primary group-hover:text-white transition-all">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"
                  />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-900">
                Productivity & Office
              </h3>
            </div>
            <p class="text-gray-600 text-sm mb-6">
              Enhance productivity with seamless connections to your favorite
              office and document management tools.
            </p>
            <div class="grid grid-cols-3 gap-3">
              <div class="integration-card group">
                <img
                  src="~/assets/icons/office.png"
                  alt="Microsoft Office"
                  class="integration-icon"
                />
                <span class="integration-tooltip">Office 365</span>
              </div>
              <div class="integration-card group">
                <img
                  src="~/assets/icons/excel.png"
                  alt="Excel"
                  class="integration-icon"
                />
                <span class="integration-tooltip">Excel</span>
              </div>
              <div class="integration-card group">
                <img
                  src="~/assets/svg/airtable-icon.svg"
                  alt="Airtable"
                  class="integration-icon"
                />
                <span class="integration-tooltip">Airtable</span>
              </div>
            </div>
          </div>

          <!-- Development & APIs -->
          <div
            class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-primaryLight hover:border-primary group"
          >
            <div class="flex items-center mb-6">
              <div class="bg-primaryLight text-primary p-3 rounded-xl mr-4 group-hover:bg-primary group-hover:text-white transition-all">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"
                  />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-900">
                Development & APIs
              </h3>
            </div>
            <p class="text-gray-600 text-sm mb-6">
              Build custom integrations and automate workflows with our robust
              APIs and developer-friendly tools.
            </p>
            <div class="grid grid-cols-3 gap-3">
              <div class="integration-card group">
                <img
                  src="~/assets/svg/twilio-icon.svg"
                  alt="Twilio"
                  class="integration-icon"
                />
                <span class="integration-tooltip">Twilio</span>
              </div>
              <div class="integration-card group">
                <img
                  src="~/assets/svg/sendgrid-icon.svg"
                  alt="SendGrid"
                  class="integration-icon"
                />
                <span class="integration-tooltip">SendGrid</span>
              </div>
              <div class="integration-card group">
                <div
                  class="bg-gray-100 rounded-lg p-3 flex items-center justify-center h-12"
                >
                  <svg
                    class="w-8 h-8 text-gray-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M13.5 2c-5.621 0-10.211 4.443-10.5 10H0l3 4 3-4H3.5c.249-4.564 3.963-8 8.5-8 4.694 0 8.5 3.806 8.5 8.5s-3.806 8.5-8.5 8.5c-1.967 0-3.78-.674-5.218-1.804L5.25 18.225C7.176 19.357 9.527 20 12 20c5.514 0 10-4.486 10-10S17.514 2 12 2z"
                    />
                  </svg>
                </div>
                <span class="integration-tooltip">REST API</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Popular Integrations Grid -->
      <div class="mb-16">
        <div class="text-center mb-12">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">
            Popular Integrations
          </h3>
          <p class="text-gray-600">
            Connect with the tools your team already loves and uses every day
          </p>
        </div>

        <div
          class="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-4 max-w-5xl mx-auto"
        >
          <div class="popular-integration-card group">
            <img
              src="~/assets/icons/slack.png"
              alt="Slack"
              class="popular-integration-icon"
            />
            <div class="integration-overlay">
              <span class="text-xs font-semibold text-white">Slack</span>
            </div>
          </div>

          <div class="popular-integration-card group">
            <img
              src="~/assets/icons/office.png"
              alt="Office 365"
              class="popular-integration-icon"
            />
            <div class="integration-overlay">
              <span class="text-xs font-semibold text-white">Office 365</span>
            </div>
          </div>

          <div class="popular-integration-card group">
            <img
              src="~/assets/icons/teams.png"
              alt="Microsoft Teams"
              class="popular-integration-icon"
            />
            <div class="integration-overlay">
              <span class="text-xs font-semibold text-white">Teams</span>
            </div>
          </div>

          <div class="popular-integration-card group">
            <img
              src="~/assets/icons/zoom.png"
              alt="Zoom"
              class="popular-integration-icon"
            />
            <div class="integration-overlay">
              <span class="text-xs font-semibold text-white">Zoom</span>
            </div>
          </div>

          <div class="popular-integration-card group">
            <img
              src="~/assets/icons/excel.png"
              alt="Excel"
              class="popular-integration-icon"
            />
            <div class="integration-overlay">
              <span class="text-xs font-semibold text-white">Excel</span>
            </div>
          </div>

          <div class="popular-integration-card group">
            <img
              src="~/assets/svg/airtable-icon.svg"
              alt="Airtable"
              class="popular-integration-icon"
            />
            <div class="integration-overlay">
              <span class="text-xs font-semibold text-white">Airtable</span>
            </div>
          </div>

          <div class="popular-integration-card group">
            <img
              src="~/assets/svg/twilio-icon.svg"
              alt="Twilio"
              class="popular-integration-icon"
            />
            <div class="integration-overlay">
              <span class="text-xs font-semibold text-white">Twilio</span>
            </div>
          </div>

          <div class="popular-integration-card group">
            <img
              src="~/assets/svg/sendgrid-icon.svg"
              alt="SendGrid"
              class="popular-integration-icon"
            />
            <div class="integration-overlay">
              <span class="text-xs font-semibold text-white">SendGrid</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div
        class="bg-gradient-to-br from-[#703a95] via-[#8a4ab0] to-[#9700ff] rounded-2xl p-10 text-center relative overflow-hidden shadow-2xl"
      >
        <div class="absolute inset-0 opacity-10">
          <svg class="w-full h-full" viewBox="0 0 100 100" fill="none">
            <defs>
              <pattern
                id="cta-pattern"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="10" cy="10" r="1" fill="white" opacity="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#cta-pattern)" />
          </svg>
        </div>

        <div class="relative z-10">
          <h3 class="text-3xl font-bold text-white mb-4">
            Can't Find Your App?
          </h3>
          <p class="text-white text-opacity-90 mb-8 max-w-2xl mx-auto text-lg">
            We're constantly adding new integrations. Can't find what you're
            looking for? Our flexible API and webhook system make it easy to
            connect any application.
          </p>

          <div
            class="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <NuxtLink
              to="/integrations"
              class="group bg-white text-primary px-8 py-4 rounded-xl hover:bg-primaryLight hover:scale-105 transform transition-all font-semibold inline-flex items-center gap-3 shadow-lg"
            >
              <svg
                class="w-5 h-5 group-hover:rotate-12 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
              View All Integrations
            </NuxtLink>

            <NuxtLink
              to="/contact"
              class="group bg-primaryDark text-white px-8 py-4 rounded-xl hover:bg-primary hover:scale-105 transform transition-all font-semibold inline-flex items-center gap-3 shadow-lg border-2 border-white border-opacity-20"
            >
              <svg
                class="w-5 h-5 group-hover:scale-110 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              Request Integration
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss">
/* Integration Cards */
.integration-card {
  @apply bg-gray-50 hover:bg-white rounded-xl p-3 transition-all duration-300 cursor-pointer border border-gray-200 hover:border-primary hover:shadow-lg relative;
}

.integration-icon {
  @apply w-12 h-12 rounded-lg object-contain mx-auto;
}

.integration-tooltip {
  @apply absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10;
}

/* Popular Integration Cards */
.popular-integration-card {
  @apply bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-primary hover:scale-105 relative overflow-hidden;
}

.popular-integration-icon {
  @apply w-full h-16 object-contain p-3;
}

.integration-overlay {
  @apply absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-2;
}

/* Animation for floating effect */
@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

.popular-integration-card:nth-child(odd) {
  animation: float 3s ease-in-out infinite;
}

.popular-integration-card:nth-child(even) {
  animation: float 3s ease-in-out infinite 1.5s;
}
</style>
