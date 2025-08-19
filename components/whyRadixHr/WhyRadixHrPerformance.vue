<template>
  <div class="container m-auto page-section">
    <div class="product-features product-features-section">
      <!-- Fast & Effortless Implementation -->
      <div class="product-features-item">
        <div class="product-features-item-banner">
          <div class="product-features-item-img">
            <img src="~/assets/icons/fast-effortless.png" alt="performance" />
          </div>
        </div>

        <div class="product-features-item-body">
          <h2>Performance</h2>
          <h1>Fast & <span style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important; background-clip: text !important;">Effortless</span> Implementation</h1>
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

      <!-- Seamless Data Import & Export -->
      <div
        class="product-features-item product-features-item-data-import"
        style="padding-bottom: 0px; margin-bottom: 0px"
      >
        <div class="product-features-item-body">
          <h2>Performance</h2>
          <h1 class="text-3xl mb-10">Seamless Data <span style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important; background-clip: text !important;">Import & Export</span></h1>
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
</template>

<script>
import Vue from 'vue'

export default Vue.extend({
  name: 'WhyRadixHrPerformance'
})
</script>

<style lang="postcss" scoped>
.product-features-section ul {
  @apply flex flex-wrap mt-5;
}

.product-features-section ul li {
  @apply flex items-center w-1/2 mb-4;
  font-size: 14px;
}

.product-features-item-body h2 {
  color: var(--primary-color);
  @apply text-sm font-medium mb-2 uppercase tracking-wide;
}

.product-features-item-body h1 {
  @apply text-3xl lg:text-4xl font-bold mb-6 leading-tight;
}

.product-features-item-body p {
  @apply text-gray-600 leading-7 mb-6;
}

@media screen and (max-width: 768px) {
  .product-features-section ul li {
    @apply w-full;
  }
  
  .product-features-item-body h1 {
    @apply text-2xl;
  }
}
</style>