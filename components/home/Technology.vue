<template>
  <div class="home-technology">
    <div class="container m-auto flex items-center py-14">
      <div class="home-technology-left text-white">
        <div class="product-features-section-body">
          <h2>Integrations</h2>
          <h1>External integrations</h1>
          <p>
            Connecting your other apps and systems is integral to your smooth
            operations. More than 200 integrations are available directly from
            your workflows, HR and payroll processes. Ensure uninterrupted
            information flows between your organization's apps.
          </p>
        </div>
      </div>
      <div class="home-technology-right">
        <div class="home-technology-right-img">
          <img
            src="~/assets/integration.png"
            class="h-full w-full object-cover"
            alt="technology"
          />
        </div>
      </div>

      <div class="home-technology-brand-edge">
        <img
          src="~/assets/brand-icon-edge-img-right.svg"
          alt="technology-edge"
        />
      </div>
    </div>
  </div>
</template>

<style lang="postcss">
.home-technology {
  background-color: var(--primary-color);
  padding: 0;
  @apply relative;
}

.home-technology-right {
  @apply w-1/2;
}

.home-technology-right-img {
  width: 600px;
  height: 450px;
}

.home-technology h2 {
  @apply text-lg;
  font-weight: 500;
}

.home-technology h1 {
  @apply text-4xl mb-14;
  font-weight: 500;
}

.home-technology p {
  @apply text-base leading-7 mb-5;
}

.home-technology-brand-edge {
  @apply absolute bottom-0 right-0 bg-white;
  width: 100px;
  height: 100px;
}

.home-technology-brand-edge img {
  @apply w-full h-full object-cover;
}
</style>
