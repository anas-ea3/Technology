<template>
  <div class="home-banner relative flex flex-col items-center my-[2rem]">
    <div class="bg-primaryLight px-4 py-1 rounded-xl">
      <h5 class="text-primary text-sm font-medium">
        People, Process Management
      </h5>
    </div>
    <h1 class="text-[60px] text-center font-bold leading-[65px] my-[1rem]">
      The <span class="text-primary">one-stop shop</span> <br />
      for all your organization needs
    </h1>
    <p class="text-center max-w-[600px] my-3 text-gray-500">
      RadixHR is a modern, all-in-one HR and people management solution for
      SMEs. It reduces the daily hassle of managing your processes and automates
      them.
    </p>
    <div class="mt-3">
      <NuxtLink to="/why-radixhr">
        <button class="btn btn-primary">
          Learn More
          <font-awesome-icon
            :icon="['fas', 'arrow-right']"
            class="ml-2 text-sm"
          />
        </button>
      </NuxtLink>
      <NuxtLink to="/contact">
        <button class="btn btn-outline">Start Your 7 Days Free Trial</button>
      </NuxtLink>
    </div>

    <div class="sm:w-[400px] md:w-[600px] lg:w-[900px] mt-10">
      <img
        src="~/assets/images/home-banner-screenshot.webp"
        alt="app-screenshot"
        class="banner"
      />
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  data() {
    return {}
  },
})
</script>

<style lang="postcss" scoped>
.app-screenshot {
  width: 800px;
  max-width: 800px;
}

@-webkit-keyframes scale_up_down {
  0% {
    -webkit-transform: scale(0.9);
    transform: scale(0.9);
  }
  100% {
    -webkit-transform: scale(1);
    transform: scale(1);
  }
}

@keyframes scale_up_down {
  0% {
    -webkit-transform: scale(0.9);
    transform: scale(0.9);
  }
  100% {
    -webkit-transform: scale(1);
    transform: scale(1);
  }
}

.banner {
  z-index: 3;
  animation: scale_up_down 5s ease-in-out alternate both;
}

@media screen and (max-width: 1280px) {
  .home-banner {
    height: 100%;
  }

  .app-screenshot {
    width: 100%;
    max-width: 100%;
  }
}
</style>
