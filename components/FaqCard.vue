<template>
  <div class="faq-card" @click="toggleOpen()">
    <div class="flex items-center mb-3 cursor-pointer">
      <h1>{{ question }}</h1>
      <img
        src="~/assets/svg/chevron-down-outline.svg"
        alt="faq"
        v-if="isOpen"
      />
      <img src="~/assets/svg/chevron-forward-outline.svg" alt="faq" v-else />
    </div>
    <div class="faq-answer" v-if="isOpen">
      <p>
        {{ answer }}
      </p>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  name: 'FaqCard',

  methods: {
    toggleOpen() {
      this.$emit('toggle-open')
    },
  },
  props: {
    question: {
      type: String,
      required: true,
    },
    answer: {
      type: String,
      required: true,
    },
    isOpen: {
      type: Boolean,
      default: false,
      required: false,
    },
  },
})
</script>

<style lang="postcss">
.faq-card {
  margin-bottom: 30px;
}

.faq-card h1 {
  @apply text-xl font-medium hover:bg-gray-100 pl-1 px-3 py-1 rounded-md;
}

.faq-answer {
  @apply rounded-md px-5 py-8 bg-gray-100;
}

.faq-card img {
  @apply ml-10;
  width: 20px;
  height: 20px;
}
</style>
