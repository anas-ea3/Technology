<template>
  <div class="integrated-with page-section">
    <div class="container m-auto">
      <div class="integrated-with-body">
        <div class="integrated-with-header section-header">
          <h1>
            Integration With Other
            <span class="text-primary">Applications</span>
          </h1>
          <p>
            It is important for your organization to be connected with everyday
            apps. RadixHR provides integrations for most of your everyday apps.
            Without our internal process management system, you can customize
            the integration and redesign the way RadixHR talks to external
            systems. The number of integrations are keep growing day by day.
          </p>
        </div>
      </div>

      <div class="integrated-with-list">
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="~/assets/icons/slack.png"
              alt="slack"
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1>Slack</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon shadow-md">
            <img
              src="~/assets/icons/office.png"
              alt="office"
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="mt-4">Microsoft 365</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="~/assets/icons/teams.png"
              alt="teams"
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Teams</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="~/assets/icons/excel.png"
              alt="excel"
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Excel</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="~/assets/svg/airtable-icon.svg"
              alt="airtable"
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Air Table</h1>
        </div>
        <!-- <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="~/assets/icons/sap.png"
              alt="sap"
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">SAP</h1>
        </div> -->
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="~/assets/icons/zoom.png"
              alt="zoom"
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Zoom</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="~/assets/svg/twilio-icon.svg"
              alt="twilio"
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Twilio</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="~/assets/svg/sendgrid-icon.svg"
              alt="sendgrid"
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">SendGrid</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon shadow-md">
            <img
              src="~/assets/icons/search.webp"
              alt="search"
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="mt-4">Google Workspace</h1>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss">
.integrated-with {
  @apply bg-gray-100;
}

.integrated-with-header {
  @apply text-center;
}

.integrated-with-list {
  @apply flex flex-wrap items-center justify-center;
  max-width: 900px;
  margin-top: 60px !important;
  margin: 0 auto;
}

.integrated-with-list-item {
  width: 120px;
  @apply mb-8 flex flex-col items-center justify-center text-center;
}

.integrated-with-list-item h1 {
  @apply text-sm;
}

.integrated-with-list-item-icon {
  width: 70px;
  height: 70px;
  @apply rounded-md bg-white;
}

.integrated-with-body {
  max-width: 1000px;
  margin: 0 auto;
}

@media screen and (max-width: 640px) {
  .integrated-with-list-item {
    width: 70px !important;
    margin-left: 20px;
  }

  .integrated-with-list-item-icon {
    width: 70px;
    height: 70px;
    @apply rounded-md bg-white items-center;
  }
}
</style>
