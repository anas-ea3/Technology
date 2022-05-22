<template>
  <div class="testmonials">
    <div class="container m-auto">
      <div class="text-center">
        <h2>Testmonials</h2>
        <h1>What our clients say about us</h1>
      </div>

      <div
        class="flex flex-wrap items-center justify-center overflow-auto w-full"
      >
        <div class="testmonials-card mr-4 mb-4" v-for="item in 5" :key="item">
          <div class="testmonials-card-header">
            <div class="testmonials-card-client">
              <div class="avatar">
                <img src="https://i.pravatar.cc/150?img=18" alt="" />
              </div>
              <div class="ml-4 flex flex-col flex-1">
                <h3 class="mb-0 text-lg">Hashim Ea</h3>
                <p class="text-gray-500 text-sm">Founder @GutWork</p>
              </div>
              <div class="testmonials-card-logo">
                <img
                  src="https://radixhr.com/assets/images/barakat-logo.svg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <p class="text-sm text-gray-500 mt-3">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Error ipsa
            esse itaque omnis a excepturi, sequi sit ipsam. Delectus sint
            adipisci suscipit itaque odit placeat vel nam esse quaerat possimus.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss">
.testmonials {
  background: #f5f6fa;
  min-height: 600px;
  padding: 100px 0px;
}

.testmonials h2 {
  @apply text-lg;
  font-weight: 500;
}

.testmonials h1 {
  @apply text-4xl mb-14;
  font-weight: 500;
}

.testmonials-card {
  @apply bg-white shadow-md border rounded-md p-5;
  min-width: 200px;
  max-width: 500px;
}

.testmonials-card-client {
  @apply flex items-center;
}

.avatar {
  width: 50px;
  height: 50px;
}

.avatar img {
  border-radius: 50%;
}

.testmonials-card-logo img {
  width: 80px;
  height: 80px;
}
</style>
