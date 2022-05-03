<template>
  <button :class="className">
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
  @apply py-2 px-5 rounded-md;
}

.btn-primary {
  color: #fff;
  background-color: var(--primary-color);
}

.btn-gray {
  color: black;
  background-color: var(--gary-color);
}
</style>
