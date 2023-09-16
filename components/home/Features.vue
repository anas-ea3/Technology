<template>
  <div class="features relative flex items-center bg-gray-100">
    <div class="featues-banner-img">
      <img
        src="~/assets/images/computer-white-screen.webp"
        alt=""
        class="w-full h-full object-cover"
      />
    </div>

    <div class="features-list-warpper flex rel">
      <div class="features-list-description mr-5 relative">
        <div class="features-list-description-overlay"></div>
        <div class="features-list-description-data">
          <div>
            <h1 class="font-semibold text-xl mb-4">
              Help your business with our awesome features
            </h1>
            <p class="text-gray-200 text-sm">
              RadixHR is a cloud-based HR and payroll software that helps
              businesses manage their HR operations, payroll processing, and
              employee engagement efficiently from anywhere, anytime.
            </p>
          </div>

          <Button :type="'btn-light'"
            ><NuxtLink to="/contact">
              <font-awesome-icon
                class="mr-2"
                :icon="['fas', 'circle-play']"
              />Get Started</NuxtLink
            ></Button
          >
        </div>
      </div>

      <slick ref="slick" :options="slickOptions" class="features-slick">
        <div
          class="features-list-items bg-white h-full mr-5 md:ml-3"
          v-for="(item, index) in features"
          :key="index"
        >
          <div class="feature">
            <div class="feature-icon mb-5">
              <font-awesome-icon :icon="['fas', item.icon]" />
            </div>

            <h1 class="font-semibold mb-2">{{ item.text }}</h1>
            <p class="text-gray-500 leading-6">
              {{ item.description }}
            </p>
          </div>
        </div>
      </slick>

      <div class="slick-control sm:ml-[240px] flex items-center absolute">
        <div
          @click="prev()"
          class="bg-white cursor-pointer flex items-center justify-center mr-4 rounded-full slick-control-left"
        >
          <font-awesome-icon :icon="['fas', 'arrow-left']" />
        </div>

        <div
          @click="next()"
          class="bg-white cursor-pointer flex items-center justify-center mr-4 rounded-full slick-control-right"
        >
          <font-awesome-icon :icon="['fas', 'arrow-right']" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import 'slick-carousel/slick/slick.css'
import Slick from 'vue-slick'
import Vue from 'vue'
import Button from '../ux/Button.vue'

export default Vue.extend({
  data() {
    return {
      features: [
        {
          text: 'Secure & Safe',
          icon: 'lock',
          description:
            'RadixHR is committed to data protection and information security. Our technical and organizational measures are continually being developed to ensure the secure processing of information.',
        },
        {
          text: 'Fully Customizable',
          icon: 'folder-tree',
          description:
            'Our top priorities are supporting your unique needs and adapting to your business and organizational changes on demand. Our platform has a wide range of customization options to accommodate your day-to-day business needs.',
        },
        {
          text: 'Realtime Reporting',
          icon: 'chart-line',
          description:
            'We provide you with built-in reporting tools to help you better understand your business. A variety of reports and visualisations will help you make the best business decisions.',
        },
        {
          text: 'App Integration',
          icon: 'mobile-screen',
          description:
            'Take your work with you wherever you go with our integrated mobile application. We provide access to all of your information and make your daily workflows simple to access via our mobile application',
        },
        {
          text: 'Efficient Payroll Processing',
          icon: 'hand-holding-dollar',
          description:
            'RadixHR makes it easy to do your payroll calculations securely and accurately, thanks to its simple and intuitive interface.',
        },
        {
          text: 'Suitable for Small & Large Scale firms',
          icon: 'building',
          description:
            "It doesn't matter how big your organization is. With deep integration to existing tools, our platform can be scaled to meet any level of complexity.",
        },
        {
          text: 'Customizable workflows',
          icon: 'code-branch',
          description:
            "You don't need to change your workflow or patterns. We offer a platform that can be adapted to your current workflow and used with your own processes.",
        },
        {
          text: 'Automations',
          icon: 'users-gear',
          description:
            'Use our highly flexible automation engine to automate your daily tasks. With our simple automation designer UI, you can customize your work flow anytime and the platform will handle the rest.',
        },
      ],
      slickOptions: {
        slidesToShow: 3,
        infinite: false,
        responsive: [
          {
            breakpoint: 1200,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
            },
          },
          {
            breakpoint: 900,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
            },
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
        ],
      },
    }
  },

  components: { Slick, Button },
  methods: {
    next() {
      this.$refs.slick && this.$refs.slick.next()
    },

    prev() {
      this.$refs.slick && this.$refs.slick.prev()
    },
  },
})
</script>

<style lang="postcss">
/* new */
.featues-banner-img {
  width: 400px;
  height: 500px;
}

.features-list-warpper {
  @apply relative;
  right: 90px;
  width: 80%;
}

.features-list-description {
  min-width: 300px;
  height: 450px;
  background-image: url('../../assets/images/computer-screen-2.webp');
  background-size: cover;
}

.features-list-description-overlay {
  @apply absolute w-full h-full;
  background: #703a95e0;
  z-index: 0;
}

.features-list-description-data {
  z-index: 2;
  position: absolute;
  color: white;
  padding: 15px;
  @apply flex flex-col justify-between h-full;
}

.features-list-items {
  width: 300px;
  height: 400px;
  @apply border rounded-md border-gray-200 p-8;
}

.feature-icon {
  width: 35px;
  height: 35px;
  background-color: var(--primary-color);
  @apply border flex items-center justify-center border rounded-full mr-2;
}

.feature-icon svg {
  color: var(--light-gray-color);
  width: 20px;
}

.slick-control {
  left: 320px;
  bottom: 10px;
}

.slick-slider {
  width: 80%;
}

.slick-slide {
  margin-right: 10px;
}

.slick-prev,
.slick-next {
  display: none !important;
}

.slick-control-left,
.slick-control-right {
  width: 30px;
  height: 30px;
}
@media screen and (max-width: 1024px) {
  .features-list-items {
    width: 300px;
    height: 400px;
    @apply border rounded-md border-gray-200 p-8;
  }
  .featues-banner-img {
    display: none;
  }

  .features {
    height: 750px;
    margin-bottom: 40px;
  }

  .features-list-warpper {
    right: 0px;
    height: 100%;
    width: 100%;
  }

  .features-slick {
    position: absolute !important;
    width: 97%;
    top: 200px;
    left: 10px;
    z-index: 20;
  }

  .features-list-description {
    width: 100%;
    margin: 0;
    height: 100%;
  }

  .slick-control {
    right: 10px;
    bottom: 80px;
    z-index: 20;
    text-align: end;
    justify-content: end;
  }
}

@media screen and (max-width: 999px) {
  .featues-banner-img {
    display: none;
  }

  .features {
    height: 750px;
    margin-bottom: 40px;
  }

  .features-list-warpper {
    right: 0px;
    height: 100%;
    width: 100%;
  }

  .features-slick {
    position: absolute !important;
    width: 97%;
    top: 200px;
    left: 10px;
    z-index: 20;
  }

  .features-list-description {
    width: 100%;
    margin: 0;
    height: 100%;
  }

  .slick-control {
    right: 10px;
    bottom: 80px;
    z-index: 20;
    text-align: end;
    justify-content: end;
  }
}

@media screen and (max-width: 768px) {
  .featues-banner-img {
    display: none;
  }

  .features {
    height: 750px;
    margin-bottom: 40px;
  }

  .features-list-warpper {
    right: 0px;
    height: 100%;
    width: 100%;
  }

  .features-slick {
    position: absolute !important;
    width: 97%;
    top: 200px;
    left: 10px;
    z-index: 20;
  }

  .features-list-description {
    width: 100%;
    margin: 0;
    height: 100%;
  }

  .slick-control {
    left: 10px;
    bottom: 80px;
    z-index: 20;
    text-align: end;
    justify-content: end;
  }
}
</style>
