<template>
  <div class="modal-overlay">
    <div class="modal">
      <div class="flex h-full">
        <div class="left_container bg-white w-2/5">
          <img src="@/assets/icons/attendance-management.png" />
        </div>
        <div
          class="right_container w-3/5 flex justify-center items-center p-10 flex-col relative"
        >
          <div class="absolute right-10 top-5">
            <span
              style="var(--primary-color)"
              class="cursor-pointer"
              @click="$emit('onClose')"
              >Close</span
            >
          </div>
          <img class="w-20" src="@/assets/brand-icon-img.svg" />
          <h4 class="text-2xl font-semibold mt-4 mb-4" style="color: #284b64">
            Welcome to Radixhr
          </h4>
          <p style="color: #bec9d0" class="mb-4">
            Please enter your company domain.
          </p>
          <input type="text" class="input mb-4" placeholder="Company domain" />
          <Button class="btn_action mt-4" @click="checkDomainExists"
            >Continiue</Button
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  methods: {
    async checkDomainExists() {
      const data = this.$fetch(`http://radixhrapi.com:3000/api/tenant/radix`)
      console.log(data)
    },
  },
})
</script>
<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  background-color: #b0b0b0da;
}

.modal {
  text-align: center;
  background-color: #f5f5f5;
  width: 920px;
  height: 400px;
  margin-top: 10%;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
  border-radius: 20px;
}
.left_container {
  border-top-left-radius: 20px;
  border-bottom-left-radius: 20px;
}

.right-container {
  display: flex;
  justify-content: center;
  align-items: center;
}
.btn_action {
  width: 100%;
  background: var(--primary-color);
  padding: 10px 0;
  color: white;
  border-radius: 10px;
}
</style>
