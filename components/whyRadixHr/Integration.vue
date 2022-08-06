<template>
  <div class="integrated-with page-section">
    <div class="container m-auto">
      <div class="integrated-with-body">
        <div class="integrated-with-header section-header">
          <h1>Integration With Other Applications</h1>
          <p>
            Connecting your organization with day to day apps are important.
            RadixHR provides integrations to most of your day to day apps.
            Without our internal process management system you can customize the
            integration and can re-design the way RadixHR is talking to the
            external systems. The number of integrations are keep growing day by
            day
          </p>
        </div>
      </div>

      <div class="integrated-with-list">
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="@/static/icons/slack.png"
              alt=""
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Slack</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="@/static/icons/office.png"
              alt=""
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Office 365</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="@/static/icons/teams.png"
              alt=""
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Teams</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="@/static/icons/search.png"
              alt=""
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Google Workspace</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="@/static/icons/excel.png"
              alt=""
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Excel</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="@/static/svg/airtable-icon.svg"
              alt=""
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Air Table</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="@/static/svg/airtable-icon.svg"
              alt=""
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Air Table</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="@/static/icons/sap.png"
              alt=""
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">SAP</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="@/static/icons/zoom.png"
              alt=""
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Zoom</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="@/static/svg/twilio-icon.svg"
              alt=""
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">Twilio</h1>
        </div>
        <div class="integrated-with-list-item">
          <div class="integrated-with-list-item-icon mb-4 shadow-md">
            <img
              src="@/static/svg/sendgrid-icon.svg"
              alt=""
              class="w-full h-full rounded-md p-3"
            />
          </div>
          <h1 class="">SendGrid</h1>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss">
.integrated-with {
  padding-top: 80px;
  padding-bottom: 60px;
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
  width: 130px;
  @apply mb-8 flex flex-col items-center justify-center
    text-center;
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
</style>
