<template>
  <div class="product page-section">
    <div class="container m-auto">
      <div class="product-overview">
        <div class="text-center product-header">
          <h2>RadixHR Application</h2>
          <h1>Say Hello to Productive Meetings</h1>
        </div>
        <div class="product-overview-banner">
          <img src="@/static/dashboard.png" class="h-full w-full" alt="" />
        </div>
        <div class="product-overview-features">
          <div class="product-overview-features-item">
            <h1>Easy to Use Interfaces</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem est
              quod unde et iste
            </p>
          </div>
          <div class="product-overview-features-item">
            <h1>Compliance with labour laws</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem est
              quod unde et iste
            </p>
          </div>
          <div class="product-overview-features-item">
            <h1>Accurate Processing</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem est
              quod unde et iste
            </p>
          </div>
        </div>
      </div>
      <div class="product-features-section">
        <div class="product-features-section-item">
          <div class="product-features-section-item-left">
            <div class="product-features-section-body">
              <h2>Attendance</h2>
              <h1>Run effective meetings</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quos
                quidem tibi studiose et diligenter tractandos magnopere censeo.
                Duo Reges: constructio interrete. Ad eas enim res ab Epicuro
                praecepta dantur. Lorem ipsum dolor sit amet, consectetur
                adipiscing elit. Quos quidem tibi studiose et diligenter
                tractandos magnopere censeo. Duo Reges: constructio interrete.
                Ad eas enim res ab Epicuro praecepta dantur.
              </p>
              <a href="">
                Learn More
                <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
              /></a>
            </div>
          </div>
          <div class="product-features-section-item-right relative">
            <div class="product-features-section-wrapper">
              <BackgroundBanner />
            </div>
            <img src="@/static/meeting-feature-1.png" alt="" />
          </div>
        </div>
        <div class="product-features-section-item">
          <div class="product-features-section-item-right relative">
            <div class="product-features-section-wrapper">
              <BackgroundBanner />
            </div>
            <img src="@/static/meeting-feature-1.png" alt="" />
          </div>
          <div class="product-features-section-item-left">
            <div class="product-features-section-body">
              <h2>Attendance</h2>
              <h1>Run effective meetings</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quos
                quidem tibi studiose et diligenter tractandos magnopere censeo.
                Duo Reges: constructio interrete. Ad eas enim res ab Epicuro
                praecepta dantur. Lorem ipsum dolor sit amet, consectetur
                adipiscing elit. Quos quidem tibi studiose et diligenter
                tractandos magnopere censeo. Duo Reges: constructio interrete.
                Ad eas enim res ab Epicuro praecepta dantur.
              </p>
              <a href="">
                Learn More
                <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
              /></a>
            </div>
          </div>
        </div>
        <div class="product-features-section-item">
          <div class="product-features-section-item-left">
            <div class="product-features-section-body">
              <h2>Integrations</h2>
              <h1>Integrate your workflow</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quos
                quidem tibi studiose et diligenter tractandos magnopere censeo.
                Duo Reges: constructio interrete. Ad eas enim res ab Epicuro
                praecepta dantur. Lorem ipsum dolor sit amet, consectetur
                adipiscing elit. Quos quidem tibi studiose et diligenter
                tractandos magnopere censeo. Duo Reges: constructio interrete.
                Ad eas enim res ab Epicuro praecepta dantur.
              </p>
              <a href="">
                Learn More
                <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
              /></a>
            </div>
          </div>
          <div class="product-features-section-item-right relative">
            <img src="@/static/meeting-feature-7.png" alt="" />
          </div>
        </div>
        <div class="product-features-section-item">
          <div class="product-features-section-item-right relative">
            <img src="@/static/meeting-feature-3.png" alt="" />
          </div>
          <div class="product-features-section-item-left">
            <div class="product-features-section-body">
              <h2>Feedback</h2>
              <h1>Encourage continuous improvement</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quos
                quidem tibi studiose et diligenter tractandos magnopere censeo.
                Duo Reges: constructio interrete. Ad eas enim res ab Epicuro
                praecepta dantur. Lorem ipsum dolor sit amet, consectetur
                adipiscing elit. Quos quidem tibi studiose et diligenter
                tractandos magnopere censeo. Duo Reges: constructio interrete.
                Ad eas enim res ab Epicuro praecepta dantur.
              </p>
              <a href="">
                Learn More
                <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
              /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import BackgroundBanner from '~/components/BackgroundBanner.vue'
export default Vue.extend({
  components: {
    BackgroundBanner,
  },
})
</script>

<style lang="postcss">
.product-header {
  @apply mb-5;
}

.product-header h2 {
  color: var(--primary-color);
  @apply text-lg;
  font-weight: 500;
}
.product-header h1 {
  @apply text-4xl mb-14;
  font-weight: 500;
}

.product-overview-banner {
  width: 1100px;
  height: 700px;
  margin: auto;
}

.product-overview-banner img {
  @apply border border-gray-200 rounded-xl shadow-md;
}

.product-overview-features {
  @apply flex items-center mt-14 justify-center flex-wrap;
}

.product-overview-features-item {
  @apply w-1/3 pr-5;
}

.product-overview-features-item h1 {
  @apply mb-2;
  font-weight: 500;
}

.product-overview-features-item p {
  @apply text-sm text-gray-500;
}

.product-features-section {
  margin-top: 150px;
}

.product-features-section-item {
  @apply flex items-center;
  margin-top: 100px;
}

.product-features-section-item-left,
.product-features-section-item-right {
  @apply w-1/2;
}

.product-features-section-item-left {
  @apply pr-10;
}

.product-features-section-item h2 {
  color: var(--primary-color);
  font-weight: 500;
}

.product-features-section-item h1 {
  @apply text-4xl pb-5 pt-1;
  font-weight: 500;
}

.product-features-section-item p {
  @apply text-base text-gray-500 leading-7 mb-5;
}

.product-features-section-item a {
  @apply underline flex items-center;
  color: var(--primary-color);
  font-weight: 500;
}

.product-features-section-wrapper {
  position: absolute;
  transform: scale(1.8);
  opacity: 1;
  z-index: -3;
  left: 100px;
}

.product-features-section-body {
  width: 80%;
  margin: auto;
}
</style>
