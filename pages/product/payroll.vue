<template>
  <div class="product product-payroll">
    <div class="container m-auto">
      <ProductBanner
        :subTitle="'Payroll'"
        :title="'Payroll'"
        :desc="' It doesnt take hours or days to process your monthly payroll, you can do it with RadixHR in minutes with just one click from our payroll page.'"
        :imageName="'payroll.webp'"
      />

      <!-- Features -->
      <div class="product-features">
        <!-- Feature 1  -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img
                src="~/assets/icons/autoamte-payroll.png"
                alt="Automated payrolls"
              />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1 class="">Automated payrolls</h1>
            <p class="mb-10">
              Each month's payroll can be calculated automatically as well as
              edited or deleted.You can see all the payroll related data for
              your organization at a glance using our intuitive interface.
            </p>
          </div>
        </div>

        <!-- Feature 2 -->
        <div class="product-features-item">
          <div class="product-features-item-body md:mr-8">
            <h1>Payroll groups</h1>
            <p class="mb-10">
              Create custom payroll groups to customize your employee's salary
              calculation. Payroll groups provide a range of customizable
              payroll options that can meet the majority of your payroll needs.
            </p>
          </div>

          <div
            class="product-features-item-banner product-features-item-banner-right"
          >
            <div class="product-features-item-img">
              <img src="~/assets/icons/Metrics-pana.png" alt="Payroll group" />
            </div>
          </div>
        </div>

        <!-- Feature 3 -->
        <div class="product-features-item product-features-item-reverse">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/icons/Emails-cuate.png" alt="Payslips" />
            </div>
          </div>

          <div class="product-features-item-body">
            <h1>Payslips</h1>
            <p class="mb-10">
              Payslips can be automatically generated and sent to employees via
              email, web portal, or mobile application. With our Flows engine,
              payslips can even be sent via communication apps like WhatsApp,
              Messenger, Microsoft Teams, Slack, etc.
            </p>
          </div>
        </div>

        <!-- Feature 4 -->
        <div class="product-features-item">
          <div class="product-features-item-body md:mr-8">
            <h1 class="text-3xl mb-10">Employee loans</h1>
            <p class="mb-10">
              RadixHR offers employee loans and repayment schedules and history
              management. With our payroll portal, employee loans can be easily
              managed and various reporting options are available.
            </p>
          </div>
          <div
            class="product-features-item-banner product-features-item-banner-right"
          >
            <div class="product-features-item-img">
              <img
                src="~/assets/icons/Investment data-rafiki.png"
                alt="Employee loans"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="product-more-feature">
      <div class="container m-auto">
        <h1 class="text-center text-2xl font-semibold">More Features</h1>
        <div class="product-more-feature-list">
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/fines.png" alt="Fines Management" />
            <p>Fines Management</p>
          </div>
          <div class="product-more-feature-list-item">
            <img src="~/assets/icons/loan.png" alt="Loans Management" />
            <p>Loans Management</p>
          </div>
          <div class="product-more-feature-list-item">
            <img
              src="~/assets/icons/payment-method.png"
              alt="Final Settlement"
            />
            <p>Final Settlement</p>
          </div>
          <div class="product-more-feature-list-item">
            <img
              src="~/assets/icons/salary-revision.png"
              alt="Salary Revision"
            />
            <p>Salary Revision</p>
          </div>
        </div>
      </div>
    </div>
    <div class="demo-container">
      <div class="container m-auto justify-center flex flex-col items-center">
        <h1>Schedule Demo</h1>
        <p>
          Schedule a demo to learn more about payroll.You can always contact us
          for assistance.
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
import FaqCard from '~/components/FaqCard.vue'
import Button from '~/components/ux/Button.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  head() {
    return {
      title:
        'Efficient Payroll Software for Seamless Payroll Management | RadixHR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            "Simplify payroll management in UAE with RadixHR's powerful payroll system software. Automate calculations, streamline processes, and ensure accurate and timely payroll processing. Experience seamless integration and compliance with RadixHR's tailored payroll software. Optimize your payroll operations with RadixHR, a trusted name in HR technology solutions in UAE",
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'Payroll system UAE, Payroll software UAE, Payroll management UAE, Payroll processing UAE, UAE payroll solution, Payroll automation UAE, Employee payroll UAE, Payroll calculations UAE, Wage management software UAE, Tax compliance UAE',
        },
        {
          name: 'canonical',
          content: 'https://radixhr.com/product/payroll',
        },
        {
          hid: 'og:title',
          name: 'og:title',
          content:
            'Efficient Payroll Software for Seamless Payroll Management | RadixHR',
        },
        {
          hid: 'og:description',
          name: 'og:description',
          content:
            "Simplify payroll management in UAE with RadixHR's powerful payroll system software. Automate calculations, streamline processes, and ensure accurate and timely payroll processing. Experience seamless integration and compliance with RadixHR's tailored payroll software. Optimize your payroll operations with RadixHR, a trusted name in HR technology solutions in UAE",
        },
        {
          hid: 'og:url',
          name: 'og:url',
          content: 'https://radixhr.com/product/payroll',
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
          content:
            'Efficient Payroll Software for Seamless Payroll Management | RadixHR',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            "Simplify payroll management in UAE with RadixHR's powerful payroll system software. Automate calculations, streamline processes, and ensure accurate and timely payroll processing. Experience seamless integration and compliance with RadixHR's tailored payroll software. Optimize your payroll operations with RadixHR, a trusted name in HR technology solutions in UAE",
        },
        {
          hid: 'twitter:url',
          name: 'twitter:url',
          content: 'https://radixhr.com/product/payroll',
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
  components: { ProductBanner, FaqCard, Button },
  props: {
    title: {
      type: String,
    },
  },
})
</script>
