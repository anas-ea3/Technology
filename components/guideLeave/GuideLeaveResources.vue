<template>
  <section class="guide-resources-section py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center bg-rose-100 text-rose-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <font-awesome-icon :icon="['fas', 'book']" class="mr-2" />
            Additional Resources
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold mb-6">
            Helpful
            <span class="text-gradient-safe">Resources</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Access additional tools, templates, and resources to support your
            leave management implementation and ongoing optimization efforts.
          </p>
        </div>

        <!-- Resources Grid -->
        <div class="grid lg:grid-cols-3 gap-8 mb-16">
          <!-- Templates & Forms -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'file-alt']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Templates & Forms
            </h3>
            <p class="text-gray-600 mb-6">
              Ready-to-use policy templates and application forms compliant with
              UAE labor law.
            </p>
            <ul class="space-y-3 text-sm text-gray-600 mb-6">
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'download']"
                  class="text-blue-500 mr-2 mt-1"
                />
                Leave policy template
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'download']"
                  class="text-blue-500 mr-2 mt-1"
                />
                Application forms (multiple languages)
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'download']"
                  class="text-blue-500 mr-2 mt-1"
                />
                Medical certificate templates
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'download']"
                  class="text-blue-500 mr-2 mt-1"
                />
                Employee handbook sections
              </li>
            </ul>
            <NuxtLink to="/contact">
              <button
                class="w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-300"
              >
                <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
                Download Templates
              </button>
            </NuxtLink>
          </div>

          <!-- Calculators & Tools -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'calculator']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Calculators & Tools
            </h3>
            <p class="text-gray-600 mb-6">
              Online calculators and tools to help with leave calculations and
              planning.
            </p>
            <ul class="space-y-3 text-sm text-gray-600 mb-6">
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'link']"
                  class="text-green-500 mr-2 mt-1"
                />
                Leave accrual calculator
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'link']"
                  class="text-green-500 mr-2 mt-1"
                />
                End-of-service calculator
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'link']"
                  class="text-green-500 mr-2 mt-1"
                />
                Pro-rata calculation tool
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'link']"
                  class="text-green-500 mr-2 mt-1"
                />
                Compliance checklist
              </li>
            </ul>
            <NuxtLink to="/contact">
              <button
                class="w-full bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors duration-300"
              >
                <font-awesome-icon
                  :icon="['fas', 'external-link-alt']"
                  class="mr-2"
                />
                Access Tools
              </button>
            </NuxtLink>
          </div>

          <!-- Training & Guides -->
          <div
            class="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div
              class="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style="background: linear-gradient(135deg, #9333ea 0%, #7c3aed 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'graduation-cap']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-4">
              Training & Guides
            </h3>
            <p class="text-gray-600 mb-6">
              Comprehensive training materials and step-by-step implementation
              guides.
            </p>
            <ul class="space-y-3 text-sm text-gray-600 mb-6">
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'play']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Implementation video series
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'play']"
                  class="text-purple-500 mr-2 mt-1"
                />
                HR manager training modules
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'play']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Employee onboarding guides
              </li>
              <li class="flex items-start">
                <font-awesome-icon
                  :icon="['fas', 'play']"
                  class="text-purple-500 mr-2 mt-1"
                />
                Best practices webinars
              </li>
            </ul>
            <NuxtLink to="/contact">
              <button
                class="w-full bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors duration-300"
              >
                <font-awesome-icon :icon="['fas', 'play']" class="mr-2" />
                Start Training
              </button>
            </NuxtLink>
          </div>
        </div>

        <!-- Quick Links Section -->
        <div
          class="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-16"
        >
          <h3 class="text-2xl font-bold text-gray-800 mb-8 text-center">
            Quick Reference Links
          </h3>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <NuxtLink to="/product/leave-management" class="group">
              <div
                class="bg-gray-50 p-6 rounded-xl hover:bg-blue-50 transition-colors duration-300 text-center"
              >
                <font-awesome-icon
                  :icon="['fas', 'calendar-check']"
                  class="text-blue-500 text-2xl mb-3"
                />
                <h4
                  class="font-semibold text-gray-800 group-hover:text-blue-600"
                >
                  Leave Management System
                </h4>
                <p class="text-sm text-gray-600 mt-2">
                  Explore our comprehensive solution
                </p>
              </div>
            </NuxtLink>

            <NuxtLink to="/statutory-compliance" class="group">
              <div
                class="bg-gray-50 p-6 rounded-xl hover:bg-red-50 transition-colors duration-300 text-center"
              >
                <font-awesome-icon
                  :icon="['fas', 'gavel']"
                  class="text-red-500 text-2xl mb-3"
                />
                <h4
                  class="font-semibold text-gray-800 group-hover:text-red-600"
                >
                  UAE Labor Law Guide
                </h4>
                <p class="text-sm text-gray-600 mt-2">
                  Stay compliant with regulations
                </p>
              </div>
            </NuxtLink>

            <NuxtLink to="/contact" class="group">
              <div
                class="bg-gray-50 p-6 rounded-xl hover:bg-green-50 transition-colors duration-300 text-center"
              >
                <font-awesome-icon
                  :icon="['fas', 'comments']"
                  class="text-green-500 text-2xl mb-3"
                />
                <h4
                  class="font-semibold text-gray-800 group-hover:text-green-600"
                >
                  Expert Consultation
                </h4>
                <p class="text-sm text-gray-600 mt-2">
                  Get personalized guidance
                </p>
              </div>
            </NuxtLink>

            <NuxtLink to="/blogs" class="group">
              <div
                class="bg-gray-50 p-6 rounded-xl hover:bg-purple-50 transition-colors duration-300 text-center"
              >
                <font-awesome-icon
                  :icon="['fas', 'blog']"
                  class="text-purple-500 text-2xl mb-3"
                />
                <h4
                  class="font-semibold text-gray-800 group-hover:text-purple-600"
                >
                  HR Blog & Insights
                </h4>
                <p class="text-sm text-gray-600 mt-2">Latest trends and tips</p>
              </div>
            </NuxtLink>
          </div>
        </div>

        <!-- Newsletter Signup -->
        <div
          class="rounded-2xl p-8 text-white text-center"
          style="background: linear-gradient(90deg, #e11d48 0%, #ec4899 100%) !important;"
        >
          <div
            class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <font-awesome-icon
              :icon="['fas', 'envelope']"
              class="text-white text-2xl"
            />
          </div>
          <h3 class="text-2xl font-bold mb-4">
            Stay Updated with HR Best Practices
          </h3>
          <p class="text-rose-100 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest leave management
            insights, compliance updates, and HR best practices delivered to
            your inbox.
          </p>
          <div class="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email address"
              class="flex-1 px-4 py-3 rounded-lg text-gray-800 placeholder-gray-500"
            />
            <button
              class="bg-white text-rose-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              Subscribe
            </button>
          </div>
          <p class="text-rose-200 text-sm mt-3">
            No spam, unsubscribe at any time
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuideLeaveResources',
})
</script>

<style lang="postcss" scoped>
.text-gradient-safe {
  background: linear-gradient(135deg, #e11d48, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #e11d48;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #e11d48 !important;
    background: none !important;
  }
}

@media screen and (max-width: 768px) {
  .grid {
    gap: 1.5rem;
  }

  .text-4xl {
    font-size: 2.5rem;
  }

  .text-xl {
    font-size: 1.125rem;
  }

  .lg\:grid-cols-3 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }

  .lg\:grid-cols-4 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }

  .max-w-md {
    max-width: 100%;
  }

  .flex {
    flex-direction: column;
  }

  .flex input {
    margin-bottom: 0.75rem;
  }
}
</style>
