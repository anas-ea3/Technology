<template>
  <div class="product product-payroll">
    <div class="container m-auto">
      <ProductBanner
        :subTitle="'Workflows'"
        :title="'Flows & Approval process'"
        :desc="'The RadixHR Flows engine allows you to automate your business processes with over 100 external integrations. You dont have to worry about repetitive tasks. Just configure them in our flow system and it will perform them at specified intervals or events.'"
        :imageName="'process.svg'"
      />

      <!-- Features -->
      <div class="product-features">
        <!-- Feature 1  -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/svg/robotics.svg" alt="Workflows" />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1 class="">Automate extensively</h1>
            <p class="mb-10">
              Workflows allow you to do a multitude of routine tasks
              effectively, freeing up the time you would otherwise spend on
              productive work. Your business core is what you should focus on.
            </p>
          </div>
        </div>

        <!-- Feature 2 -->
        <div class="product-features-item">
          <div class="product-features-item-body md:mr-8">
            <h1>Orchestrate an efficient process</h1>
            <p class="mb-10">
              Develop workflows that connect information across departments with
              your team. Establish business processes that automate your daily
              office activities and people management tasks in coordination with
              your team.
            </p>
          </div>

          <div
            class="product-features-item-banner product-features-item-banner-right"
          >
            <div class="product-features-item-img">
              <img
                src="~/assets/svg/process.svg"
                alt="Orchestrate an efficient proces"
              />
            </div>
          </div>
        </div>

        <!-- Feature 3 -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img
                src="~/assets/svg/integration.svg"
                alt="Connect with your key applications"
              />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1>Connect with your key applications</h1>
            <p class="mb-10">
              RadixHR can be integrated with other applications in your
              organization to create workflows that trigger your external
              applications to support your operations. 100 + applications can be
              integrated with RadixHR.
            </p>
          </div>
        </div>

        <!-- Feature 4 -->
        <div class="product-features-item">
          <div class="product-features-item-body md:mr-8">
            <h1 class="text-3xl mb-10">Approval chains</h1>
            <p class="mb-10">
              Design your own approval flows for employee requests and
              documents. You can design flow diagrams with our intuitive user
              interface and then connect to our flow engine to do additional
              work on approvals.
            </p>
          </div>
          <div
            class="product-features-item-banner product-features-item-banner-right"
          >
            <div class="product-features-item-img">
              <img src="~/assets/svg/network.svg" alt="Approval chains" />
            </div>
          </div>
        </div>

        <!-- Feature 5 -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/svg/chrone-jobs.svg" alt="Cron Jobs" />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1>Cron Jobs</h1>
            <p class="mb-10">
              RadixHR can be integrated with other applications in your
              organization to create workflows that trigger your external
              applications to support your operations. 100 + applications can be
              integrated with RadixHR.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-container">
      <div class="container m-auto justify-center flex flex-col items-center">
        <h1>Schedule Demo</h1>
        <p>
          Schedule a demo to learn more about workflows.You can always contact
          us for assistance.
        </p>
        <NuxtLink to="/contact" class="mt-4">
          <button class="btn bg-white text-primary">
            <font-awesome-icon
              class="mr-2"
              :icon="['fas', 'circle-play']"
            />Schedule Demo
          </button>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import ProductBanner from '~/components/product/ProductBanner.vue'
import Button from '~/components/ux/Button.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  components: { ProductBanner, Button },
  head() {
    return {
      title: 'Flows & Approval process | RadixHR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Automate your business processes seamlessly with RadixHR Flows engine, equipped with over 100 external integrations in the UAE. Say goodbye to repetitive tasks as you effortlessly configure them within our flow system. Watch as your operations run smoothly, with tasks executed at specified intervals or events. Experience the power of streamlined efficiency and maximize productivity with RadixHR Flows in the UAE.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'Business process automation UAE, Workflow automation UAE, External integrations UAE, Repetitive task automation UAE, Flow system UAE, Automated tasks UAE, Interval-based automation UAE, Event-based automation UAE, Streamlined efficiency UAE, Productivity optimization UAE, RadixHR Flows engine UAE, Business process optimization UAE, Task automation software UAE, Seamless workflow UAE,Integrated automation solutions UAE',
        },
        {
          name: 'canonical',
          content: 'https://radixhr.com/product/workflows',
        },
        {
          hid: 'og:title',
          name: 'og:title',
          content: 'Flows & Approval process | RadixHR',
        },
        {
          hid: 'og:description',
          name: 'og:description',
          content:
            'Automate your business processes seamlessly with RadixHR Flows engine, equipped with over 100 external integrations in the UAE. Say goodbye to repetitive tasks as you effortlessly configure them within our flow system. Watch as your operations run smoothly, with tasks executed at specified intervals or events. Experience the power of streamlined efficiency and maximize productivity with RadixHR Flows in the UAE.',
        },
        {
          hid: 'og:url',
          name: 'og:url',
          content: 'https://radixhr.com/product/workflows',
        },
        {
          hid: 'og:image',
          name: 'og:image',
          content:
            'https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets/radix-logo-icon.png',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Flows & Approval process | RadixHR',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            'Automate your business processes seamlessly with RadixHR Flows engine, equipped with over 100 external integrations in the UAE. Say goodbye to repetitive tasks as you effortlessly configure them within our flow system. Watch as your operations run smoothly, with tasks executed at specified intervals or events. Experience the power of streamlined efficiency and maximize productivity with RadixHR Flows in the UAE.',
        },
        {
          hid: 'twitter:url',
          name: 'twitter:url',
          content: 'https://radixhr.com/product/workflows',
        },
        {
          hid: 'twitter:image',
          name: 'twitter:image',
          content:
            'https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets/radix-logo-icon.png',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
      ],
    }
  },
  props: {
    title: {
      type: String,
    },
  },
})
</script>
