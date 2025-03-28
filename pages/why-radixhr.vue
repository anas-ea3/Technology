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

          <NuxtLink to="/contact">
            <button class="btn btn-primary">
              <font-awesome-icon class="mr-2" :icon="['fas', 'circle-play']" />
              Get Started
            </button>
          </NuxtLink>
        </div>
      </div>
    </div>
    <AllModules />

    <div class="about-pricing justify-center items-center flex-col p-2 md:p-0">
      <h1
        class="text-center text-white text-3xl font-semibold max-w-[500px] m-auto"
      >
        Elevate Your Team's Performance with RadixHR
      </h1>
      <p class="mb-4 text-gray-300 max-w-[500px] m-auto text-center">
        Empower your team's success with RadixHR's all-in-one management
        solution. Simplify HR processes, foster collaboration, and boost
        productivity effortlessly. Start your free 7-day trial today to
        experience the future of efficient HR management.
      </p>
      <NuxtLink to="/contact">
        <button class="btn bg-white text-primary">
          <font-awesome-icon class="mr-2" :icon="['fas', 'circle-play']" />
          Get Started
        </button>
      </NuxtLink>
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
            <h1>Fast & Effortless Implementation</h1>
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
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Dedicated support team
              </li>

              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Training & Documentation
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Data import & export
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Account Setup
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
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
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Workflow based data import/export
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Multiple file format for export
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Save & Re-run data jobs anytime
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Export to external database
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Export to external REST endpoint
              </li>

              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Your data is available for you at any time
              </li>
              <li>
                <div>
                  <font-awesome-icon
                    :icon="['fas', 'check']"
                    class="text-primary mr-2"
                  />
                </div>
                Design your own data transformation Documentation
              </li>
              <li>
                <div>
                  <font-awesome-icon
                    :icon="['fas', 'check']"
                    class="text-primary mr-2"
                  />
                </div>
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

    <IntegrationHome />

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
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Encrypted through TLS
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                2 Layer authentication system
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Enforces https
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Customer owns the data
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="text-primary mr-2"
                />
                Data stored in Azure/Aws data centers
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="about-pricing text-center md:p-0 p-2">
      <div class="about-pricing-container">
        <h1
          class="text-center text-white text-3xl font-semibold max-w-[500px] m-auto"
        >
          Discover the Future of HR Management with RadixHR
        </h1>
        <p class="mb-4 text-gray-300">
          Join our platform today for a free 7-day trial and experience the
          power of streamlined HR management firsthand
        </p>
        <NuxtLink to="/contact">
          <button class="btn bg-white text-primary">Get Started</button>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Button from '~/components/ux/Button.vue'
import AllModules from '~/components/whyRadixHr/AllModules.vue'
import IntegrationHome from '~/components/home/IntegrationHome.vue'
import BackgroundBanner from '~/components/BackgroundBanner.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  head() {
    return {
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
          hid: 'keywords',
          name: 'keywords',
          content:
            'Best HR Software in Duabi, HR Payroll Software in Duabi,Free HR Software for Dubai, easy HR Software Dubai, HR Management Software Dubai, HR & Payroll software Dubai, HR Payroll Software Dubai, HR Software Solutions Dubai, Best HR Solution for Small Business,  Cloud Based HR & Payroll Solution, People Management Solution In Dubai',
        },
        {
          name: 'canonical',
          content: 'https://radixhr.com/product/why-radixhr',
        },
        {
          hid: 'og:title',
          name: 'og:title',
          content:
            "Empower Your Business with RadixHR's Comprehensive Tools and Infrastructure Support",
        },
        {
          hid: 'og:description',
          name: 'og:description',
          content:
            "Set your business up for success with RadixHR's comprehensive suite of tools and infrastructure support. Empower your workforce to efficiently manage all organizational data and processes, regardless of their location. With RadixHR, you gain access to a robust system that ensures seamless operations and enables effective collaboration. Whether your team is in the office or working remotely, our solution equips you with the necessary tools to streamline workflows and maximize productivity. Trust RadixHR to provide the essential infrastructure and support needed for your business to thrive.",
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
            "Empower Your Business with RadixHR's Comprehensive Tools and Infrastructure Support",
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            "Set your business up for success with RadixHR's comprehensive suite of tools and infrastructure support. Empower your workforce to efficiently manage all organizational data and processes, regardless of their location. With RadixHR, you gain access to a robust system that ensures seamless operations and enables effective collaboration. Whether your team is in the office or working remotely, our solution equips you with the necessary tools to streamline workflows and maximize productivity. Trust RadixHR to provide the essential infrastructure and support needed for your business to thrive.",
        },
        {
          hid: 'twitter:url',
          name: 'twitter:url',
          content: 'https://radixhr.com/why-radixhr',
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
  components: { Button, IntegrationHome, AllModules, BackgroundBanner },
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
  padding-top: 100px;
  padding-bottom: 140px;
}

.about-container-body h5 {
  color: var(--primary-color);
}

.about-pricing {
  @apply min-h-[250px] bg-primary text-white flex flex-col justify-center py-10;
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
  font-size: 14px;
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
