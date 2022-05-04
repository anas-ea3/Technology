<template>
  <div class="integrated-with">
    <div class="container m-auto">
      <div class="integrated-with-body">
        <div class="integrated-with-header">
          <h1 class="text-4xl mb-6">Integration With Other Applications</h1>
          <p class="text-sm leading-7 text-gray-600">
            Connecting your organization with day to day apps are important.
            RadixHR provides integrations to most of your day to day apps.
            Without our internal process management system you can customize the
            integration and can re-design the way RadixHR is talking to the
            external systems. The number of integrations are keep growing day by
            day
          </p>
        </div>
      </div>

      <div class="integrated-with-list">
        <div
          class="integrated-with-list-item"
          v-for="(data, index) in records"
          :key="index"
        >
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img :src="data.icon" alt="" class="w-full h-full rounded-md p-3" />
          </div>
          <h1 class="text-sm">{{ data.name }}</h1>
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
      records: [
        {
          name: 'Slack',
          icon: require('@/static/icons/slack.png'),
        },
        {
          name: 'Office 365',
          icon: require('@/static/icons/office.png'),
        },
        {
          name: 'Quick Books',
          icon: null,
        },
        {
          name: 'Teams',
          icon: require('@/static/icons/teams.png'),
        },
        {
          name: 'Google Workspace',
          icon: require('@/static/icons/search.png'),
        },
        {
          name: 'Excel',
          icon: require('@/static/icons/excel.png'),
        },
        {
          name: 'Air Table',
          icon: null,
        },
        {
          name: 'SAP',
          icon: require('@/static/icons/sap.png'),
        },
        {
          name: 'Zoom',
          icon: require('@/static/icons/zoom.png'),
        },
        {
          name: 'Twiolio',
          icon: null,
        },
        {
          name: 'SendGrid',
          icon: null,
        },
      ],
    }
  },

  methods: {},
})
</script>

<style lang="postcss">
.integrated-with {
  background-color: var(--primary-light);
  padding-top: 140px;
  padding-bottom: 140px;
}

.integrated-with-header {
  @apply text-center;
}

.integrated-with-list {
  @apply flex flex-wrap items-center justify-center;
  max-width: 900px;
  margin-top: 60px !important;
  margin: 0 auto;
}

.integrated-with-list-item {
  width: 130px;
  @apply mb-8 flex flex-col items-center justify-center
    text-center;
}

.integrated-with-list-item-icon {
  width: 100px;
  height: 100px;
  @apply rounded-md bg-white;
}

.integrated-with-body {
  max-width: 700px;
  margin: 0 auto;
}
</style>
