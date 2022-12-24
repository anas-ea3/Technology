<template>
  <button :class="className" @click="onPressButton">
    <slot />
  </button>
</template>

<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  name: 'Button',
  props: {
    type: {
      type: String,
      default: 'primary',
    },
    size: {
      type: String,
      default: 'md',
    },
    onClick: {
      type: Function,
      default: () => {},
    },
  },
  methods: {
    onPressButton() {
      this.$emit('onClick')
    },
  },
  computed: {
    className() {
      return `btn btn-${this.type} btn-${this.size}`
    },
  },
})
</script>

<style lang="postcss">
.btn {
  color: #fff;
  @apply py-3 px-7;
  border-radius: 4px;
}

.btn-primary {
  color: #fff;
  background-color: var(--primary-color);
}

.btn-gray {
  color: black;
  background-color: var(--gary-color);
}

.btn-gray-border {
  color: var(--primary-color);
  border: 1px solid var(--primary-color);
}

.btn-light {
  color: var(--primary-color);
  background-color: var(--primary-light);
  border: 1px solid;
}

.btn-sm {
  @apply py-2 px-3;
}
</style>
