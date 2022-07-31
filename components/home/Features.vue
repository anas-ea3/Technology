<template>
  <div class="features">
    <div class="container m-auto">
      <div class="features-list">
        <div
          class="features-list-item"
          v-for="(item, index) in features"
          :key="index"
        >
          <div class="features-list-icon">
            <font-awesome-icon :icon="['fas', item.icon]" />
          </div>
          <h1 class="my-4">{{ item.text }}</h1>
          <p class="text-gray-500 text-sm leading-6">
            {{ item.description }}
          </p>
        </div>
      </div>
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
            ' RadixHR is committed to data protection and information security. Our technical and organizational measures are continually being developed to ensure secure processing of information.',
        },
        {
          text: 'Fully Customizable',
          icon: 'folder-tree',
          description:
            'Supporting your unique needs and adapting to your business and organizational changes on demand are our top priorities. A wide range of customization options are available on our platform to accommodate your day-to-day business needs',
        },
        {
          text: 'Realtime Reporting',
          icon: 'chart-line',
          description:
            'We provide you with built-in reporting tools that will help you better understand your business. A variety of reports and visualisations will help you make the best business decisions.',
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
            'With RadixHR, you can perform all your payroll calculations in a secure and accurate manner thanks to its simple and intuitive interface',
        },
        {
          text: 'Suitable for Small & Large Scale firms',
          icon: 'building',
          description:
            "It doesn't matter how big your organization is. With deep integration to existing tools, our platform can be scaled to meet any level and complexity.",
        },
        {
          text: 'Customizable workflows',
          icon: 'code-branch',
          description:
            "You don't need to change your workflow or patterns. We offer a platform that can be adapted to your current workflow and can be used with your own processes.",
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
.features-list {
  @apply flex items-start flex-wrap;
}

.features-list-item {
  @apply w-1/4 pr-5 mb-10;
}

.features-list-icon {
  @apply rounded-md bg-gray-100 border-gray-300 flex items-center justify-center;
  width: 45px;
  height: 45px;
  background-color: var(--primary-light);
}

.features-list-item h1 {
  font-weight: 500;
}

.features-list-icon {
  color: var(--primary-color);
}
</style>
