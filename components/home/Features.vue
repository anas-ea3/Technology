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
            'Lorem ipsum, dolor sit amet consectetur adipisicing elit. praesentium unde, quia non repudiandae veritatis dignissimos nam',
        },
        {
          text: 'Fully Customizable',
          icon: 'users-gear',
          description:
            'Lorem ipsum, dolor sit amet consectetur adipisicing elit. praesentium unde, quia non repudiandae veritatis dignissimos nam',
        },
        {
          text: 'Realtime Reporting',
          icon: 'chart-line',
          description:
            'Lorem ipsum, dolor sit amet consectetur adipisicing elit. praesentium unde, quia non repudiandae veritatis dignissimos nam',
        },
        {
          text: 'App Integration',
          icon: 'mobile-screen',
          description:
            'Lorem ipsum, dolor sit amet consectetur adipisicing elit. praesentium unde, quia non repudiandae veritatis dignissimos nam',
        },
        {
          text: 'Efficient Payroll Processing',
          icon: 'hand-holding-dollar',
          description:
            'Lorem ipsum, dolor sit amet consectetur adipisicing elit. praesentium unde, quia non repudiandae veritatis dignissimos nam',
        },
        {
          text: 'Suitable for Small & Large Scale firms',
          icon: 'hand-holding-dollar',
          description:
            'Lorem ipsum, dolor sit amet consectetur adipisicing elit. praesentium unde, quia non repudiandae veritatis dignissimos nam',
        },
        {
          text: 'Efficient Payroll Processing',
          icon: 'hand-holding-dollar',
          description:
            'Lorem ipsum, dolor sit amet consectetur adipisicing elit. praesentium unde, quia non repudiandae veritatis dignissimos nam',
        },
        {
          text: 'Suitable for Small & Large Scale firms',
          icon: 'hand-holding-dollar',
          description:
            'Lorem ipsum, dolor sit amet consectetur adipisicing elit. praesentium unde, quia non repudiandae veritatis dignissimos nam',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.features-list {
  @apply flex items-center flex-wrap;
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
