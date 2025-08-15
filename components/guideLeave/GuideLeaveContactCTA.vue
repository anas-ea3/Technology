<template>
  <section
    class="guide-contact-cta-section py-20 bg-gradient-to-b from-gray-900 to-gray-800 text-white"
  >
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-4xl mx-auto text-center">
        <!-- Main CTA Content -->
        <div class="mb-16">
          <div
            class="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <font-awesome-icon
              :icon="['fas', 'handshake']"
              class="text-white text-3xl"
            />
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Transform Your
            <span
              class="text-gradient-safe bg-gradient-to-r from-purple-400 to-pink-400"
              >Leave Management?</span
            >
          </h2>
          <p class="text-xl text-gray-300 mb-8 leading-relaxed">
            Take the next step towards efficient, compliant, and
            employee-friendly leave management. Our experts are ready to help
            you implement the perfect solution for your organization.
          </p>
        </div>

        <!-- CTA Options Grid -->
        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <!-- Free Consultation -->
          <div
            class="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300"
          >
            <div
              class="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center mx-auto mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'user-tie']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold mb-4">Free Consultation</h3>
            <p class="text-gray-300 text-sm mb-6">
              Get expert advice on your leave management challenges and discover
              the best approach for your organization.
            </p>
            <ul class="text-sm text-gray-400 mb-6 space-y-2">
              <li class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-green-400 mr-2"
                />
                60-minute strategy session
              </li>
              <li class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-green-400 mr-2"
                />
                Current system assessment
              </li>
              <li class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-green-400 mr-2"
                />
                Custom recommendations
              </li>
            </ul>
            <NuxtLink to="/contact">
              <button
                class="w-full bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors duration-300"
              >
                Book Consultation
              </button>
            </NuxtLink>
          </div>

          <!-- System Demo -->
          <div
            class="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300"
          >
            <div
              class="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'desktop']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold mb-4">Live System Demo</h3>
            <p class="text-gray-300 text-sm mb-6">
              See RadixHR's leave management system in action with a
              personalized demo tailored to your industry needs.
            </p>
            <ul class="text-sm text-gray-400 mb-6 space-y-2">
              <li class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-blue-400 mr-2"
                />
                30-minute live demonstration
              </li>
              <li class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-blue-400 mr-2"
                />
                Feature walkthrough
              </li>
              <li class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-blue-400 mr-2"
                />
                Q&A session included
              </li>
            </ul>
            <NuxtLink to="/contact">
              <button
                class="w-full bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-300"
              >
                Schedule Demo
              </button>
            </NuxtLink>
          </div>

          <!-- Free Trial -->
          <div
            class="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 relative"
          >
            <div class="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span
                class="bg-purple-500 text-white text-xs px-3 py-1 rounded-full"
                >Most Popular</span
              >
            </div>
            <div
              class="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center mx-auto mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'rocket']"
                class="text-white text-2xl"
              />
            </div>
            <h3 class="text-xl font-bold mb-4">Free 30-Day Trial</h3>
            <p class="text-gray-300 text-sm mb-6">
              Experience the full power of RadixHR's leave management system
              with no commitment and complete setup support.
            </p>
            <ul class="text-sm text-gray-400 mb-6 space-y-2">
              <li class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-400 mr-2"
                />
                Full system access
              </li>
              <li class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-400 mr-2"
                />
                Complete setup assistance
              </li>
              <li class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-purple-400 mr-2"
                />
                Dedicated support team
              </li>
            </ul>
            <NuxtLink to="/contact">
              <button
                class="w-full bg-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors duration-300"
              >
                Start Free Trial
              </button>
            </NuxtLink>
          </div>
        </div>

        <!-- Contact Information -->
        <div
          class="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
        >
          <h3 class="text-2xl font-bold mb-6">Get In Touch</h3>
          <div class="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div
                class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mx-auto mb-4"
              >
                <font-awesome-icon
                  :icon="['fas', 'phone']"
                  class="text-white text-xl"
                />
              </div>
              <h4 class="font-semibold mb-2">Call Us</h4>
              <a
                href="tel:+971528621714"
                class="text-purple-400 hover:text-purple-300 transition-colors duration-300"
              >
                +971 52 86 21714
              </a>
            </div>

            <div>
              <div
                class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mx-auto mb-4"
              >
                <font-awesome-icon
                  :icon="['fas', 'envelope']"
                  class="text-white text-xl"
                />
              </div>
              <h4 class="font-semibold mb-2">Email Us</h4>
              <a
                href="mailto:info@radixhr.com"
                class="text-purple-400 hover:text-purple-300 transition-colors duration-300"
              >
                info@radixhr.com
              </a>
            </div>

            <div>
              <div
                class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mx-auto mb-4"
              >
                <font-awesome-icon
                  :icon="['fas', 'map-marker-alt']"
                  class="text-white text-xl"
                />
              </div>
              <h4 class="font-semibold mb-2">Visit Us</h4>
              <p class="text-gray-300 text-sm">Dubai, UAE</p>
            </div>
          </div>
        </div>

        <!-- Final Message -->
        <div class="mt-12">
          <p class="text-gray-400 text-sm">
            Join hundreds of organizations across the UAE who have transformed
            their HR operations with RadixHR.
            <span class="text-purple-400"
              >Your journey to efficient leave management starts today.</span
            >
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuideLeaveContactCTA',
})
</script>

<style lang="postcss" scoped>
.text-gradient-safe {
  background: linear-gradient(135deg, #a855f7, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #a855f7;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #a855f7 !important;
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

  .md\:grid-cols-3 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
}
</style>
