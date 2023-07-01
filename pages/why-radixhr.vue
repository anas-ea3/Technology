<template>
  <div class="about">
    <div class="about-data">
      <div class="container m-auto">
        <div class="about-container-body section-header">
          <h2>The RadixHR Platform</h2>
          <h1>
            An all-in-one platform for managing your people, process, payroll,
            documents, and more.
          </h1>
          <p class="mb-5">
            A well-supported infrastructure and tools are essential to your
            business success. RadixHR provides all the tools you need to support
            your workforce in managing all your organisation's data and
            processes in an efficient and effective way, no matter where they
            are located.
          </p>
          <Button
            ><NuxtLink to="/contact"
              ><font-awesome-icon class="mr-2" :icon="['fas', 'circle-play']" />
              Get Started</NuxtLink
            ></Button
          >
        </div>
      </div>
    </div>
    <ModulesList />

    <div class="about-pricing text-center">
      <div class="section-header">
        <!-- <h5 style="color: white" class="mb-2 font-medium">
          Prices start at just 5 AED / Employee / Month
        </h5> -->
        <h1>Get your team working with RadixHR.</h1>
        <Button>
          <NuxtLink to="/contact">
            <font-awesome-icon class="mr-2" :icon="['fas', 'circle-play']" />
            Get Started
          </NuxtLink></Button
        >
      </div>
    </div>

    <div class="container m-auto page-section">
      <div class="product-features product-features-section">
        <div class="product-features-item">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/icons/fast-effortless.png" alt="perfomance" />
            </div>
          </div>

          <div class="product-features-item-body">
            <h2>Perfomance</h2>
            <h1 class="text-3xl mb-10">Fast & Effortless Implementation</h1>
            <p>
              With RadixHR, you can set up your organization instantly and have
              access to it immediately. We will support you throughout the
              implementation process, and you can import your data to the
              platform using our pre-built tools for onboarding. Managing access
              rights and setting up your users.
              <br />
              <br />
              During the implementation phase, you will be able to create your
              own process and workflows customized for your organization
            </p>
            <ul>
              <li>
                <div class="feature-icon-item"></div>
                Dedicated support team
              </li>

              <li>
                <div class="feature-icon-item"></div>
                Training & Documentation
              </li>
              <li>
                <div class="feature-icon-item"></div>
                Data import & export
              </li>
              <li>
                <div class="feature-icon-item"></div>
                Account Setup
              </li>
              <li>
                <div class="feature-icon-item"></div>
                Migration from your existing system
              </li>
            </ul>
          </div>
        </div>

        <div
          class="product-features-item product-features-item-data-import"
          style="padding-bottom: 0px; margin-bottom: 0px"
        >
          <div class="product-features-item-body">
            <h2>Perfomance</h2>
            <h1 class="text-3xl mb-10">Seamless Data Import & Export</h1>
            <p>
              RadixHR offers tools for exporting and importing data. Using our
              workflow based data processor, you can manage any data structure
              from any of the external platforms available in RadixHR. In the
              same way, all the data inside RadixHR can be exported in the
              structure you want.
              <br />
              <br />
              You can create several customized data workflows to transform your
              data however you wish. You can save these workflows and run them
              at any time to export/import your data. The export format can be
              excel, csv, or even to an external database.
            </p>
            <ul>
              <li>
                <div class="feature-icon-item"></div>
                Workflow based data import/export
              </li>
              <li>
                <div class="feature-icon-item"></div>
                Multiple file format for export
              </li>
              <li>
                <div class="feature-icon-item"></div>
                Save & Re-run data jobs anytime
              </li>
              <li>
                <div class="feature-icon-item"></div>
                Export to external database
              </li>
              <li>
                <div class="feature-icon-item"></div>
                Export to external REST endpoint
              </li>

              <li>
                <div class="feature-icon-item"></div>
                Your data is available for you at any time
              </li>
              <li>
                <div><div class="feature-icon-item"></div></div>
                Design your own data transformation Documentation
              </li>
              <li>
                <div><div class="feature-icon-item"></div></div>
                Import From external database, file, & Rest Endpoint
              </li>
            </ul>
          </div>

          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/icons/seamless-export.png" alt="export" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <Integration />

    <div class="container m-auto">
      <div
        class="product-features product-features-section"
        style="margin-top: 0px"
      >
        <div class="product-features-item product-features-item-security">
          <div class="product-features-item-banner">
            <div class="product-features-item-img">
              <img src="~/assets/icons/secure-data.png" alt="security" />
            </div>
          </div>

          <div class="product-features-item-body">
            <h2>Security</h2>
            <h1 class="text-3xl mb-10">
              Data Protection & Information Security
            </h1>
            <p>
              Protecting your data is important to us. Therefore, we have
              implemented and keep on developing technical measures to secure
              your data and your organization processes through the RadixHR We
              always follow the best practices based on the legal frameworks
              Like GDPR as well as the common standards and guidelines. All of
              our data transmits are encrypted using Transport Layer
              Security(TLS)
            </p>
            <ul>
              <li>
                <div class="feature-icon-item"></div>
                Encrypted through TLS
              </li>
              <li>
                <div class="feature-icon-item"></div>
                2 Layer authentication system
              </li>
              <li>
                <div class="feature-icon-item"></div>
                Enforces https
              </li>
              <li>
                <div class="feature-icon-item"></div>
                Customer owns the data
              </li>
              <li>
                <div class="feature-icon-item"></div>
                Data stored in Azure/Aws data centers
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- <div class="about-pricing text-center">
      <div class="about-pricing-container section-header">
        <h1>Dedicated customer support</h1>
        <p style="color: white" class="mb-4">
          With our selected plans you will get your own dedicated customer
          success manager for expert guidance, data-migration, tips, training,
          and more. Find out more about the right plans for your business
        </p>
        <Button type="gray"><NuxtLink to="/contact">Get Started</NuxtLink></Button>
      </div>
    </div> -->
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Button from '~/components/ux/Button.vue'
import ModulesList from '~/components/whyRadixHr/ModulesList.vue'
import Integration from '~/components/whyRadixHr/Integration.vue'
import BackgroundBanner from '~/components/BackgroundBanner.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  head: {
    title:
      "Empower Your Business with RadixHR's Comprehensive Tools and Infrastructure Support",
    meta: [
      {
        hid: 'description',
        name: 'description',
        content:
          "Set your business up for success with RadixHR's comprehensive suite of tools and infrastructure support. Empower your workforce to efficiently manage all organizational data and processes, regardless of their location. With RadixHR, you gain access to a robust system that ensures seamless operations and enables effective collaboration. Whether your team is in the office or working remotely, our solution equips you with the necessary tools to streamline workflows and maximize productivity. Trust RadixHR to provide the essential infrastructure and support needed for your business to thrive.",
      },
      {
        name: 'canonical',
        content: 'https://radixhr.com/product/why-radixhr',
      },
    ],
  },
  components: { Button, Integration, ModulesList, BackgroundBanner },
})
</script>

<style>
.about-data {
  background-image: url('~/assets/svg/Banner-7.png');
  background-position: bottom;
  background-size: cover;
  background-repeat: no-repeat;
  height: 750px;
}

.about-container-body {
  max-width: 700px;
  margin: auto;
  text-align: center;
  padding-top: 140px;
  padding-bottom: 140px;
}

.about-container-body h5 {
  color: var(--primary-color);
}

.about-pricing {
  padding-top: 50px;
  padding-bottom: 50px;
  background-color: var(--primary-color);
  color: white;
}

.about-pricing h1 {
  max-width: 600px;
  margin: 20px auto;
}

.about-pricing-container {
  max-width: 700px;
  margin: auto;
}

.product-features-section ul {
  @apply flex flex-wrap mt-5;
}

.product-features-section ul li {
  @apply flex items-center w-1/2 mb-4;
}

.why-radixhr-banner img {
  width: 500px;
  height: 500px;
}

.feature-icon-item {
  width: 15px;
  height: 15px;
  background-color: var(--primary-color);
  margin-right: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 100px;
  border-width: 1px;
}
</style>
