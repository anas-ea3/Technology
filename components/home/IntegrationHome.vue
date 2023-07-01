<template>
  <div class="integrated-with relative">
    <div class="container mx-auto b1">
      <div class="integrated-with-body">
        <div class="integrated-with-header section-header">
          <h1>Integrate with<span class="col-pr"> other applications</span></h1>
          <p>
            It is important for your organization to be connected with everyday
            apps. RadixHR provides integrations for most of your everyday apps.
            Without our internal process management system, you can customize
            the integration and redesign the way RadixHR talks to external
            systems. The number of integrations are keep growing day by day.
          </p>
        </div>
      </div>

      <div class="integrated-with-list content">
        <div
          class="integrated-with-list-item mt-5 sm:width-[80px]"
          style="animation-delay: -0.5s"
        >
          <img
            src="~/assets/icons/slack.png"
            alt="slack"
            class="w-full h-full rounded-md p-3"
          />
        </div>
        <div class="integrated-with-list-item" style="animation-delay: -1s">
          <img
            src="~/assets/icons/office.png"
            alt="office"
            class="w-full h-full rounded-md p-3"
          />
        </div>
        <div class="integrated-with-list-item" style="animation-delay: -1.5s">
          <img
            src="~/assets/icons/teams.png"
            alt="teams"
            class="w-full h-full rounded-md p-3"
          />
        </div>
        <div class="integrated-with-list-item" style="animation-delay: -2s">
          <img
            src="~/assets/icons/search.webp"
            alt="search"
            class="w-full h-full rounded-md p-3"
          />
        </div>

        <div class="integrated-with-list-item" style="animation-delay: -3s">
          <img
            src="~/assets/svg/sendgrid-icon.svg"
            alt="sendgrid"
            class="w-full h-full rounded-md p-3"
          />
        </div>
      </div>
    </div>
    <img src="~/assets/images/intg_back.webp" class="bg" alt="integration-bg" />
  </div>
</template>

<style lang="postcss">
.integrated-with {
  padding-top: 80px;
  padding-bottom: 60px;
  @apply bg-gray-100;
}

.b1 {
  z-index: 10;
}

.content {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  position: relative;
}

.bg {
  position: absolute;
  left: 0;
  bottom: 8%;
  width: 100%;
  max-height: unset;
  -o-object-fit: cover;
  object-fit: cover;
  z-index: 3;
}

.col-pr {
  color: var(--primary-color);
}

.integrated-with-header {
  @apply text-center;
}
.integrated-with-list-item {
  -webkit-animation-delay: -0.5s;
  animation-delay: -0.5s;
  -webkit-animation: slide_up_down 1.7s ease-in-out infinite alternate both;
  animation: slide_up_down 1.7s ease-in-out infinite alternate both;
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
@-webkit-keyframes scale_up_down {
  0% {
    -webkit-transform: scale(0.9);
    transform: scale(0.9);
  }
  100% {
    -webkit-transform: scale(1);
    transform: scale(1);
  }
}

@keyframes scale_up_down {
  0% {
    -webkit-transform: scale(0.9);
    transform: scale(0.9);
  }
  100% {
    -webkit-transform: scale(1);
    transform: scale(1);
  }
}

@-webkit-keyframes slide_up_down {
  0% {
    -webkit-transform: translateY(0);
    transform: translateY(0);
  }
  100% {
    -webkit-transform: translateY(-20px);
    transform: translateY(-20px);
  }
}

@keyframes slide_up_down {
  0% {
    -webkit-transform: translateY(0);
    transform: translateY(0);
  }
  100% {
    -webkit-transform: translateY(-20px);
    transform: translateY(-20px);
  }
}

@media screen and (max-width: 600px) {
  .integrated-with-list-item {
    width: 80px !important;
  }
}
</style>
