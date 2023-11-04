<template>
  <button
    :class="'btn' + `btn-${type}` + `btn-${this.size}`"
    @click="$emit('onClick')"
  >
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
  computed: {
    className() {
      return `btn btn-${this.type}`
    },
  },
})
</script>

<style lang="postcss" scoped>
.btn {
  @apply rounded-md shadow-md text-base;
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
