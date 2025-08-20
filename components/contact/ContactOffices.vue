<template>
  <div class="contact-details-section py-20 mt-16">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold mb-4">
          Visit Our 
          <span style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important; background-clip: text !important;">Offices</span>
        </h2>
        <p class="text-gray-600 text-lg max-w-2xl mx-auto">
          We have offices across multiple locations to serve you better. Visit us or get in touch through any of our contact channels.
        </p>
      </div>
      
      <div class="contact-details-grid grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Dubai Office -->
        <div class="office-card bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div class="office-header p-6" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <font-awesome-icon :icon="['fas', 'building']" class="text-white text-xl" />
              </div>
              <div>
                <h3 class="text-xl font-bold text-white">Dubai Office</h3>
                <p class="text-gray-200 text-sm">Main Headquarters</p>
              </div>
            </div>
          </div>
          
          <div class="office-content p-6">
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <font-awesome-icon :icon="['fas', 'map-location']" class="text-primary text-sm" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Address</h4>
                  <p class="text-gray-600 leading-relaxed">
                    Pulse Star Technical Solutions L.L.C,<br>
                    Tanvi Business Center Port Saeed<br>
                    Dubai - United Arab Emirates
                  </p>
                </div>
              </div>
              
              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <font-awesome-icon :icon="['fas', 'phone']" class="text-primary text-sm" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Phone</h4>
                  <a href="tel:+971528621714" class="text-primary hover:text-primary-dark font-medium">
                    +971 52 86 21714
                  </a>
                </div>
              </div>
            </div>
            
            <div class="mt-6 rounded-xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.3854245113153!2d55.33100521518834!3d25.257616835444374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5d3c0f84bf71%3A0xa03b43f8a38dabf4!2sRadixHR%20-%20All%20in%20one%20hr%20platform!5e0!3m2!1sen!2sin!4v1676633648679!5m2!1sen!2sin"
                width="100%"
                height="300"
                class="border-0"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        <!-- Development Center -->
        <div class="office-card bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div class="office-header p-6" style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important;">
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <font-awesome-icon :icon="['fas', 'code']" class="text-white text-xl" />
              </div>
              <div>
                <h3 class="text-xl font-bold text-white">Development Center</h3>
                <p class="text-gray-200 text-sm">Innovation Hub</p>
              </div>
            </div>
          </div>
          
          <div class="office-content p-6">
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <font-awesome-icon :icon="['fas', 'map-location']" class="text-primary text-sm" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Address</h4>
                  <p class="text-gray-600 leading-relaxed">
                    Thuthiyoor Road, CSEZ P.O,<br>
                    Kakkanad, Ernakulam - 682037,<br>
                    Kerala, India
                  </p>
                </div>
              </div>
              
              <div class="flex items-start space-x-3">
                <div class="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <font-awesome-icon :icon="['fas', 'phone']" class="text-primary text-sm" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">Phone</h4>
                  <div class="space-y-1">
                    <a href="tel:+917034707071" class="text-primary hover:text-primary-dark font-medium block">
                      +91 7034 707071
                    </a>
                    <a href="tel:+917034707072" class="text-primary hover:text-primary-dark font-medium block">
                      +91 7034 707072
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="mt-6 rounded-xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.5950169366215!2d76.3349669!3d10.0091915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c92d22092fb%3A0x61a8c5ae366bc124!2sThuthiyoor%20Rd%2C%20Kochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1714145837912!5m2!1sen!2sin"
                width="100%"
                height="300"
                class="border-0"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'

export default Vue.extend({
  name: 'ContactOffices'
})
</script>

<style lang="postcss" scoped>
/* Office Cards */
.office-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.office-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.office-header {
  position: relative;
  overflow: hidden;
}

.office-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.office-card:hover .office-header::before {
  left: 100%;
}

@media screen and (max-width: 768px) {
  .contact-details-section {
    padding: 4rem 0.5rem;
    margin-top: 2rem;
    overflow-x: hidden;
    width: 100%;
  }
  
  .contact-details-section .container {
    max-width: calc(100vw - 1rem);
    overflow-x: hidden;
    box-sizing: border-box;
  }
  
  .contact-details-section h2 {
    font-size: 2.25rem !important;
    margin-bottom: 2rem !important;
    word-wrap: break-word;
  }
  
  .contact-details-section p {
    font-size: 1rem !important;
    word-wrap: break-word;
  }
  
  .contact-details-grid {
    gap: 2rem;
    width: 100%;
    box-sizing: border-box;
  }
  
  .office-card {
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }
  
  .office-content {
    padding: 1.5rem !important;
    width: 100%;
    box-sizing: border-box;
  }
  
  .office-header {
    padding: 1.5rem !important;
    width: 100%;
    box-sizing: border-box;
  }
  
  .office-header h3 {
    font-size: 1.25rem !important;
  }
  
  iframe {
    height: 250px !important;
    width: 100% !important;
    max-width: 100% !important;
  }
}

@media screen and (max-width: 640px) {
  .contact-details-section {
    padding: 3rem 0.75rem;
  }
  
  .contact-details-section h2 {
    font-size: 1.75rem !important;
  }
  
  .contact-details-section p {
    font-size: 0.95rem !important;
    padding: 0 0.5rem;
  }
  
  .office-content {
    padding: 1.25rem !important;
  }
  
  .office-header {
    padding: 1.25rem !important;
  }
  
  .office-header h3 {
    font-size: 1.125rem !important;
  }
  
  .office-header p {
    font-size: 0.8rem !important;
  }
  
  iframe {
    height: 200px !important;
  }
  
  .space-y-4 > div {
    padding: 0.75rem 0;
  }
  
  .space-y-4 h4 {
    font-size: 0.95rem !important;
    margin-bottom: 0.5rem !important;
  }
  
  .space-y-4 p,
  .space-y-4 a {
    font-size: 0.875rem !important;
  }
}

@media screen and (max-width: 480px) {
  .contact-details-section {
    padding: 2.5rem 0.5rem;
  }
  
  .contact-details-section h2 {
    font-size: 1.5rem !important;
  }
  
  .office-card {
    margin-bottom: 1.5rem;
  }
  
  .office-content {
    padding: 1rem !important;
  }
  
  .office-header {
    padding: 1rem !important;
  }
  
  .office-header .flex {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.75rem;
  }
  
  iframe {
    height: 180px !important;
  }
}
</style>