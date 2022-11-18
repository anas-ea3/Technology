<template>
  <div class="features">
    <div class="container m-auto">
      <div class="features-body">
        <div class="features-body-header section-header">
          <h1>Other awesome<span class="col-pr"> features</span></h1>
          <p>
            RadixHR has the following awesome features
          </p>
        </div>
      </div>

      <ul
        role="list"
        class="features-list grid mx-5 grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        <li
          class="flex flex-col rounded-lg bg-white text-center border border-gray-100 shadow-md rounded-md"
          v-for="(item, index) in features"
          :key="index"
        >
          <div class="features-list-icon mx-auto">
            <font-awesome-icon :icon="['fas', item.icon]" />
          </div>
          <h3 class="my-3 text-sm font-medium text-gray-900">
            {{ item.text }}
          </h3>
          <p class="text-gray-500 leading-6 p-4 text-center">
            {{ item.description }}
          </p>
        </li>

        <!-- More people... -->
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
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
.features {
  padding-top: 80px;
  padding-bottom: 60px;
}
.features-list {
  margin-top: 60px !important;
}

.features-list-item {
  @apply mr-5 flex flex-col items-center py-3 border border-gray-100 shadow-md rounded-md mb-5;
  height: 390px;
  max-width: 22%;
  width: 22%;
}

.features-body {
  max-width: 1000px;
  margin: 0 auto;
}

.features-body-header {
  @apply text-center;
}

.features-list-icon {
  @apply rounded-md border-gray-300 flex items-center justify-center;
  width: 85px;
  height: 85px;
  /* background-color: var(--primary-light); */
}

.features-list-icon svg {
  width: 50px !important;
  height: 50px;
}

.features-list-item h1 {
  font-weight: 500;
  @apply text-center;
}

.features-list-icon {
  color: var(--primary-color);
}
</style>
