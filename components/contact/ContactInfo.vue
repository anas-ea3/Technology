<template>
  <div class="lg:w-1/2 relative">
    <div class="absolute inset-0" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;"></div>
    <div class="absolute inset-0 bg-black/10"></div>
    
    <div class="relative z-10 p-8 lg:p-12 text-white h-full flex flex-col justify-center">
      <div class="contact-info-card bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 class="text-2xl font-bold mb-6 text-white">Why Choose RadixHR?</h3>
        
        <div class="space-y-4">
          <div class="flex items-start space-x-4">
            <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-white" />
            </div>
            <div>
              <h4 class="font-semibold text-white mb-1">UAE Labor Law Compliant</h4>
              <p class="text-gray-200 text-sm">Built specifically for UAE regulations and requirements</p>
            </div>
          </div>
          
          <div class="flex items-start space-x-4">
            <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <font-awesome-icon :icon="['fas', 'users']" class="text-white" />
            </div>
            <div>
              <h4 class="font-semibold text-white mb-1">500+ Companies Trust Us</h4>
              <p class="text-gray-200 text-sm">Join the growing community of satisfied clients</p>
            </div>
          </div>
          
          <div class="flex items-start space-x-4">
            <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <font-awesome-icon :icon="['fas', 'headset']" class="text-white" />
            </div>
            <div>
              <h4 class="font-semibold text-white mb-1">24/7 Expert Support</h4>
              <p class="text-gray-200 text-sm">Our team is always here to help you succeed</p>
            </div>
          </div>
          
          <div class="flex items-start space-x-4">
            <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <font-awesome-icon :icon="['fas', 'robot']" class="text-white" />
            </div>
            <div>
              <h4 class="font-semibold text-white mb-1">AI-Powered Features</h4>
              <p class="text-gray-200 text-sm">Experience the future of HR management today</p>
            </div>
          </div>
        </div>
        
        <div class="mt-8 text-center">
          <img src="~/assets/icons/contact-us.png" alt="Contact RadixHR" class="mx-auto w-32 h-32 object-contain opacity-80" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'

export default Vue.extend({
  name: 'ContactInfo'
})
</script>

<style lang="postcss" scoped>
/* Contact Info Card */
.contact-info-card {
  backdrop-filter: blur(10px);
}
</style>