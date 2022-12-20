<template>
  <div class="home-banner relative">
    <div
      class="
        container
        home-banner-ct
        flex
        items-center
        justify-center
        mx-auto
        flex-wrap
      "
    >
      <div class="home-banner-caption w-full md:w-1/2">
        <div
          class="fadeInUp"
          v-wow
          data-wow-delay="0.2s"
          data-wow-duration="2s"
        >
          <h1 class="text-3xl sm:text-5xl font-semibold">
            The <span class="col-primary">one-stop shop </span>for all your
            organization needs
          </h1>
          <p class="py-8 text-gray-500 text-base sm:text-lg">
            RadixHR is a modern, all-in-one HR and people management solution
            for SMEs. It reduces the daily hassle of managing your processes and
            automates them.
          </p>
          <div class="items-center hidden md:flex">
            <Button
              ><NuxtLink to="/contact">
                <font-awesome-icon
                  class="mr-2"
                  :icon="['fas', 'circle-play']"
                />Get Started</NuxtLink
              ></Button
            >
          </div>
        </div>
      </div>
      <div class="home-banner-img w-full md:w-1/2 flex mt-0 md:mt-14 relative">
        <img
          src="~/assets/head_shape_t.png"
          alt="screenshot-shape"
          class="sm-circle"
        />
        <img
          src="~/assets/home-banner-screenshot1.png"
          alt="app-screenshot"
          class="banner"
        />
        <img
          src="~/assets/images/about_s5_1_5.png"
          alt="app-screenshot-hidden"
          class="lg-circle hidden"
        />
      </div>

      <div class="items-center flex md:hidden mt-5">
        <Button
          ><NuxtLink to="/contact">
            <font-awesome-icon class="mr-2" :icon="['fas', 'circle-play']" />Get
            Started</NuxtLink
          ></Button
        >
      </div>
    </div>
    <img
      src="~/assets/head_shape_r.png"
      alt="home-head-shape"
      class="head-shape-r wow animated"
      style="visibility: visible"
    />
    <img
      src="~/assets/head_shape_l.png"
      alt="home-head-shape-animated"
      class="head-shape-l wow animated"
      style="visibility: visible"
    />
  </div>
</template>

<script lang="ts">
import Button from '../ux/Button.vue'
import Vue from 'vue'
export default Vue.extend({
  components: { Button },
  data() {
    return {}
  },
})
</script>

<style lang="postcss" scoped>
.home-banner {
  min-height: 40vh;
}

.app-screenshot {
  width: 800px;
  max-width: 800px;
}

.home-banner-ct {
  z-index: 10;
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
  /* -webkit-animation: scale_up_down 5s ease-in-out infinite alternate both;
  animation: scale_up_down 5s ease-in-out infinite alternate both; */
}

@media screen and (max-width: 768px) {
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
