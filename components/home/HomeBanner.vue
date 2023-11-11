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

    <div class="w-[900px] mt-10">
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
.home-banner {
}

.app-screenshot {
  width: 800px;
  max-width: 800px;
}

.col-primary {
  color: var(--primary-color);
}

.home-banner-caption h2 {
  color: var(--primary-color);
}

.head-shape-r {
  position: absolute;
  right: 0;
  top: 0;
  width: 40%;
  -o-object-fit: cover;
  object-fit: cover;
  -o-object-position: right;
  object-position: right;
  z-index: -1;
}
.animated {
  -webkit-animation-duration: 1s;
  animation-duration: 1s;
  -webkit-animation-fill-mode: both;
  animation-fill-mode: both;
}

.head-shape-l {
  position: absolute;
  left: 0;
  top: 25%;
  height: 40%;
  -o-object-fit: cover;
  object-fit: cover;
  -o-object-position: left;
  object-position: left;
  z-index: -1;
}

img.sm-circle {
  left: -50px;
  top: -50px;
  -webkit-animation: rotate-center-data-v-74549250 20s linear infinite both
    reverse;
  animation: rotate-center-data-v-74549250 20s linear infinite both reverse;
  position: absolute;
  -o-object-fit: contain;
  object-fit: contain;
  z-index: -1;
}

@-webkit-keyframes rotate-center {
  0% {
    -webkit-transform: rotate(0);
    transform: rotate(0);
  }
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}

@keyframes rotate-center {
  0% {
    -webkit-transform: rotate(0);
    transform: rotate(0);
  }
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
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

img.lg-circle {
  left: 40px;
  bottom: -50px;
  z-index: -1;
  -webkit-animation: rotate-center 50s linear infinite both;
  animation: rotate-center 50s linear infinite both;
  position: absolute;
  -o-object-fit: contain;
  object-fit: contain;
}
.banner {
  z-index: 3;
  animation: scale_up_down 5s ease-in-out alternate both;
}

@media screen and (max-width: 1280px) {
  .home-banner {
    height: 100%;
  }
  .home-banner-ct {
    padding: 40px 20px;
    max-width: 100% !important;
    text-align: center;
  }

  .app-screenshot {
    width: 100%;
    max-width: 100%;
  }
}
</style>
