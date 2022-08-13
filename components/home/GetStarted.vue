<template>
  <div class="modal-overlay">
    <div class="modal">
      <div class="flex h-full">
        <div class="left_container bg-white w-2/5">
          <img src="@/static/icons/attendance-management.png" />
        </div>
        <div class="right_container w-3/5">
          <img src="@/static/logo.svg" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {}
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
</style>
