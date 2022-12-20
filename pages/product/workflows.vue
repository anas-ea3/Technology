<template>
  <div class="product product-payroll">
    <div class="container m-auto">
      <ProductBanner
        :subTitle="'Workflows'"
        :title="'Flows & Approval process'"
        :desc="'The RadixHR Flows engine allows you to automate your business processes with over 100 external integrations. You dont have to worry about repetitive tasks. Just configure them in our flow system and it will perform them at specified intervals or events.'"
        :imageName="'payroll.png'"
      />

      <!-- Features -->
      <div class="product-features">
        <!-- Feature 1  -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/icons/Accountant-bro.png" alt="Workflows" />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1 class="">Automate extensively</h1>
            <p class="mb-10">
              Workflows allow you to do a multitude of routine tasks
              effectively, freeing up the time you would otherwise spend on
              productive work. Your business' core is what you should focus on.
            </p>
          </div>
        </div>

        <!-- Feature 2 -->
        <div class="product-features-item">
          <div class="product-features-item-body mr-8">
            <h1>Orchestrate an efficient process</h1>
            <p class="mb-10">
              Develop workflows that connect information across departments with
              your team. Establish business processes that automate your daily
              office activities and people management tasks in coordination with
              your team.
            </p>
          </div>

          <div
            class="
              product-features-item-banner product-features-item-banner-right
            "
          >
            <div class="product-features-item-img">
              <img
                src="~/assets/icons/Invoice-amico.svg"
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
                src="~/assets/icons/banks.png"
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
          <div class="product-features-item-body mr-8">
            <h1 class="text-3xl mb-10">Approval chains</h1>
            <p class="mb-10">
              Design your own approval flows for employee requests and
              documents. You can design flow diagrams with our intuitive user
              interface and then connect to our flow engine to do additional
              work on approvals.
            </p>
          </div>
          <div
            class="
              product-features-item-banner product-features-item-banner-right
            "
          >
            <div class="product-features-item-img">
              <img
                src="~/assets/icons/Data extraction-pana.png"
                alt="Approval chains"
              />
            </div>
          </div>
        </div>

        <!-- Feature 5 -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/icons/banks.png" alt="Cron Jobs" />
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
    <div class="home-pricing">
      <h1>Schedule Demo</h1>
      <p class="text-gray-500 mb-5">
        Schedule a demo to learn more about workflows.You can always count on us
        for assistance.
      </p>
      <Button>
        <NuxtLink to="/contact"
          ><font-awesome-icon
            class="mr-2"
            :icon="['fas', 'circle-play']"
          />Schedule Demo</NuxtLink
        >
      </Button>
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
  head: {
    title: 'RadixHR | Flows & Approval process',
    meta: [
      {
        hid: 'description',
        name: 'description',
        content:
          'The RadixHR Flows engine allows you to automate your business processes with over 100 external integrations. You dont have to worry about repetitive tasks. Just configure them in our flow system and it will perform them at specified intervals or events.',
      },
    ],
  },
  props: {
    title: {
      type: String,
    },
  },
})
</script>
