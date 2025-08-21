<template>
  <div
    class="features relative flex items-center bg-gray-50 min-h-[500px] px-[20px] md:px-0 pt-[50px] pb-[50px] md:pt-0 md:pb-0"
  >
    <img
      src="../../assets/logos/logo-icon-reverse.png"
      alt=""
      class="md:block hidden w-[200px] absolute bottom-0 left-0"
    />

    <div class="container m-auto flex flex-wrap">
      <div class="md:w-1/2 w-full">
        <h1 class="text-2xl font-semibold">
          Help your business with
          <span class="text-primary">our awesome features</span>
        </h1>
        <p class="text-gray-500 mt-3 leading-8 max-w-[500px]">
          RadixHR is a cloud-based HR and payroll software that helps businesses
          manage their HR operations, payroll processing, and employee
          engagement efficiently from anywhere, anytime
        </p>
        <NuxtLink to="/contact">
          <button class="btn btn-primary mt-3">Book a demo</button>
        </NuxtLink>
      </div>
      <div class="md:w-1/2 w-full mt-8 md:mt-0">
        <div class="flex flex-wrap">
          <div class="feature-item">
            <span>01</span>
            <h1>Secure & Safe</h1>
            <p class="text-gray-500">
              RadixHR is committed to data protection and information security.
              Our technical and organizational measures are continually being
              developed to ensure the secure processing of information.
            </p>
          </div>
          <div class="feature-item">
            <span>02</span>
            <h1>Fully Customizable</h1>
            <p class="text-gray-500">
              Our top priorities are supporting your unique needs and adapting
              to your business and organizational changes on demand. Our
              platform has a wide range of customization options to accommodate
              your day-to-day business needs.
            </p>
          </div>
          <div class="feature-item">
            <span>03</span>
            <h1>Realtime Reporting</h1>
            <p class="text-gray-500">
              We provide you with built-in reporting tools to help you better
              understand your business. A variety of reports and visualisations
              will help you make the best business decisions.
            </p>
          </div>
          <div class="feature-item">
            <span>04</span>
            <h1>App Integration</h1>
            <p class="text-gray-500">
              Take your work with you wherever you go with our integrated mobile
              application. We provide access to all of your information and make
              your daily workflows simple to access via our mobile application
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import 'slick-carousel/slick/slick.css'
import Vue from 'vue'

export default Vue.extend({
  data() {
    return {
      features: [
        {
          text: 'Secure & Safe',
          icon: 'lock',
          description:
            'RadixHR is committed to data protection and information security. Our technical and organizational measures are continually being developed to ensure the secure processing of information.',
        },
        {
          text: 'Fully Customizable',
          icon: 'folder-tree',
          description:
            'Our top priorities are supporting your unique needs and adapting to your business and organizational changes on demand. Our platform has a wide range of customization options to accommodate your day-to-day business needs.',
        },
        {
          text: 'Realtime Reporting',
          icon: 'chart-line',
          description:
            'We provide you with built-in reporting tools to help you better understand your business. A variety of reports and visualisations will help you make the best business decisions.',
        },
        {
          text: 'App Integration',
          icon: 'mobile-screen',
          description:
            'Take your work with you wherever you go with our integrated mobile application. We provide access to all of your information and make your daily workflows simple to access via our mobile application',
        },
        {
          text: 'Efficient Payroll Processing',
          icon: 'hand-holding-dollar',
          description:
            'RadixHR makes it easy to do your payroll calculations securely and accurately, thanks to its simple and intuitive interface.',
        },
        {
          text: 'Suitable for Small & Large Scale firms',
          icon: 'building',
          description:
            "It doesn't matter how big your organization is. With deep integration to existing tools, our platform can be scaled to meet any level of complexity.",
        },
        {
          text: 'Customizable workflows',
          icon: 'code-branch',
          description:
            "You don't need to change your workflow or patterns. We offer a platform that can be adapted to your current workflow and used with your own processes.",
        },
        {
          text: 'Automations',
          icon: 'users-gear',
          description:
            'Use our highly flexible automation engine to automate your daily tasks. With our simple automation designer UI, you can customize your work flow anytime and the platform will handle the rest.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.feature-item {
  @apply w-full md:w-1/2 mb-5 pr-5;
}

.feature-item span {
  @apply text-primary text-xs font-semibold;
}

.feature-item h1 {
  @apply mb-2 font-medium;
}

.feature-item p {
  @apply text-gray-500 max-w-[500px];
}
</style>
