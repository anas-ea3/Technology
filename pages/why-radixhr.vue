<template>
  <div class="about">
    <div class="about-data">
      <div class="container m-auto">
        <div class="about-container-body">
          <h5 class="text-sm mb-3">The RadixHR Platform</h5>
          <h1 class="text-4xl">
            All-in-one platform for managing your people, process, payroll,
            documents, and more.
          </h1>
          <p class="my-8 leading-6 text-gray-600">
            A well-supported infrastructure and tools are essential to your
            business success. RadixHR provides all the tools you need to support
            your workforce in managing all your organisation's data and
            processes in an efficient and effective way, no matter where they
            work.
          </p>
          <Button>Get Started</Button>
        </div>
      </div>
    </div>
    <ModulesList />

    <!-- Pricing -->
    <div class="about-pricing text-center">
      <h5 class="text-sm mb-3">Prices start at just 5 AED / Employee</h5>
      <h1 class="text-4xl mb-8">Get your team working with RadixHR.</h1>
      <Button type="gray">Get Started</Button>
    </div>

    <div class="about-implementation md:flex md:flex-row page-section">
      <div class="md:w-1/2 w-full about-implementation-content">
        <h1 class="text-4xl mb-5">Fast & Effortless Implementation</h1>
        <p class="text-gary-600 mb-10 font-light leading-8">
          With RadixHR, you can set up your organization instantly and have
          access to it immediately. We will support you all through the
          implementation process, and you can import your data to the platform
          using our pre-built tools for onboarding. Managing access rights and
          setting up your users is a simple process, so you can start using the
          platform quickly.
          <br />
          <br />
          During the implementation phase, you will be able to create your own
          process and workflows customized for your organization. During the
          implementation phase, you will be able to create your own process and
          workflows customized for your organization.
        </p>
        <ul>
          <li>
            <img src="@/static/icons/check.png" alt="" />
            Dedicated contact person
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />Migration from your
            existing system
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />Training &
            Documentation
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />Data import & export
          </li>
          <li><img src="@/static/icons/check.png" alt="" />Account Setup</li>
        </ul>
      </div>
      <div
        class="md:w-1/2 w-full about-implementation-banner relative flex items-center justify-center"
      >
        <div class="about-implementation-banner-bg"></div>
        <div class="about-implementation-banner-img">
          <img src="@/static/icons/Visual data-pana.png" alt="" />
        </div>
      </div>
    </div>

    <div class="about-implementation md:flex md:flex-row page-section">
      <div class="md:w-1/2 w-full about-implementation-content">
        <h1 class="text-4xl mb-5">Seamless Data Import & Export</h1>
        <p class="text-gary-600 mb-10 font-light leading-8">
          RadixHR offers tools for exporting and importing data. Using our
          workflowbased data processor, you can manage any data structure from
          any of the external platforms available in RadixHR. In the same way,
          all the data inside RadixHR can be exported in the structure you want.
          <br />
          <br />
          Several customized data workflows can be created to transform your
          data however you wish. You can save and run these workflows at any
          time to export/import your data. The export format can be excel, csv,
          or even to an external database
        </p>
        <ul>
          <li>
            <img src="@/static/icons/check.png" alt="" />
            Workflow based data import/export
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />Multiple file format
            for export
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />Design your own data
            transformation Documentation
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />Export to external
            database
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />Your data is available
            for you at any time
          </li>

          <li>
            <img src="@/static/icons/check.png" alt="" />Export to external REST
            endpoint
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />Save & Re-run data jobs
            anytime
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />Import From external
            database, file, & Rest Endpoint
          </li>
        </ul>
      </div>

      <div
        class="md:w-1/2 w-full about-implementation-banner relative flex items-center justify-center"
      >
        <div class="about-implementation-banner-bg"></div>
        <div class="about-implementation-banner-img">
          <img src="@/static/icons/Performance overview-amico.png" alt="" />
        </div>
      </div>
    </div>

    <Integration />

    <div class="about-implementation md:flex md:flex-row page-section">
      <div class="md:w-1/2 w-full about-implementation-content">
        <h1 class="text-4xl mb-5">Data Protection & Information Security</h1>
        <p class="text-gary-600 mb-10 font-light leading-8">
          Protecting your data is important to us. Therefore, we have
          implemented and keep on developing technical measures to secure your
          data and your organization processes through the RadixHR
          <br />
          <br />
          We always follow the best practices based on the legal frameworks Like
          GDPR as well as the common standards and guidelines. All of our data
          transmits are encrypted using Transport Layer Security(TLS)
        </p>
        <ul>
          <li>
            <img src="@/static/icons/check.png" alt="" />
            Encrypted through TLS
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />
            2 Layer authentication system
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />
            Enforces https
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />
            Customer owns the data
          </li>
          <li>
            <img src="@/static/icons/check.png" alt="" />Data stored in
            Azure/Aws data centers
          </li>
        </ul>
      </div>

      <div
        class="md:w-1/2 w-full about-implementation-banner relative flex items-center justify-center"
      >
        <div class="about-implementation-banner-bg"></div>
        <div class="about-implementation-banner-img">
          <img src="@/static/icons/GDPR-pana.png" alt="" />
        </div>
      </div>
    </div>

    <!-- Pricing -->
    <div class="about-pricing text-center">
      <div class="about-pricing-container">
        <h1 class="text-4xl">Dedicated customer support</h1>
        <p class="my-6">
          With our selected plans you will get your own dedicated customer
          success manager for expert guidance, data-migration, tips, training,
          and more. Find out more about the right plans for your business
        </p>
        <Button type="gray">Get Started</Button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Button from '~/components/ux/Button.vue'
import ModulesList from '~/components/whyRadixHr/ModulesList.vue'
import Integration from '~/components/whyRadixHr/Integration.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  components: { Button, Integration, ModulesList },
})
</script>

<style>
.about-data {
  background-image: url('@/static/svg/Banner-7.png');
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
  padding-top: 70px;
  padding-bottom: 70px;
  background-color: var(--primary-color);
  color: white;
}

.about-pricing-container {
  max-width: 700px;
  margin: auto;
}

.about-implementation {
  max-width: 1200px;
  margin: auto;
}

.about-implementation-content {
  max-width: 600px;
  margin: 0 auto;
}

.about-implementation-content ul {
  @apply flex flex-wrap;
}

.about-implementation-content ul li {
  @apply mb-5 w-1/2   flex items-center text-sm font-normal;
}

.about-implementation-content ul li img {
  width: 15px;
  @apply mr-2;
}

.about-implementation-banner-bg {
  width: 500px;
  height: 400px;
  margin: auto;
  background: var(--primary-light);
  border-radius: 0.375rem;
  position: relative;
  bottom: 0px;
}

.about-implementation-banner-bg::after {
  background: url('@/static/svg/left-bg.svg');
  content: ' ';
  right: 0;
  width: 130px;
  z-index: 2;
  top: 0;
  height: 400px;
  position: absolute;
  background-repeat: no-repeat;
  background-color: white;
  transform: rotate(180deg);
}

.about-implementation-banner-img {
  @apply shadow-md rounded-md absolute bg-white;
  top: 41px;
  height: 350px;
  width: 500px;
  z-index: 200;
  right: 10px;
}

.about-implementation-banner-img img {
  @apply w-full h-full;
  object-fit: contain;
}
</style>
