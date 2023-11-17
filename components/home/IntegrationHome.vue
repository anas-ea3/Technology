<template>
  <div class="integrated-with relative">
    <div class="container mx-auto py-14 px-3">
      <h1 class="text-2xl font-semibold text-center">
        Integrate with<span class="text-primary"> other applications</span>
      </h1>

      <p
        class="text-gray-500 text-center mt-3 mb-5 leading-8 max-w-[800px] m-auto"
      >
        RadixHR offers seamless integrations with your essential apps, and our
        flexible internal process management system allows you to customize and
        enhance how RadixHR connects with external systems. Our list of
        integrations continues to expand daily.
      </p>

      <div
        class="flex items-center flex-wrap justify-center max-w-[800px] m-auto"
      >
        <div class="integration-item">
          <img src="~/assets/icons/slack.png" alt="slack" class="" />
        </div>

        <div class="integration-item">
          <img src="~/assets/icons/office.png" alt="office" />
        </div>

        <div class="integration-item">
          <img src="~/assets/icons/teams.png" alt="teams" />
        </div>

        <div class="integration-item">
          <img src="~/assets/icons/excel.png" alt="search" />
        </div>

        <div class="integration-item">
          <img src="~/assets/svg/airtable-icon.svg" alt="sendgrid" />
        </div>

        <div class="integration-item">
          <img src="~/assets/icons/zoom.png" alt="teams" />
        </div>

        <div class="integration-item">
          <img src="~/assets/svg/twilio-icon.svg" alt="search" />
        </div>

        <div class="integration-item">
          <img src="~/assets/svg/sendgrid-icon.svg" alt="sendgrid" />
        </div>
        <div class="integration-item">
          <img src="~/assets/icons/search.webp" alt="teams" />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss">
.integration-item {
  @apply bg-white md:min-w-[100px] rounded-md shadow-md m-3;
}

.integration-item img {
  @apply w-[80px] h-[80px] md:w-[100px] md:h-[100px] rounded-md p-3 object-cover;
}
</style>
