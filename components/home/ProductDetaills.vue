<template>
  <div class="product-details">
    <div class="product-features-section relative h-full">
      <div
        class="product-features-section-item container m-auto"
        v-if="tabState === 0"
      >
        <div class="product-features-section-item-left">
          <div class="product-features-section-body">
            <div class="section-body-header">
              <h2>Attendance</h2>
              <h1>Track your attendance with ease</h1>
            </div>
            <p>
              Our attendance module provides easy management of employee
              schedules, absences, and calendars. The schedule can be customized
              to fit the working patterns of your employees to the extent that
              you desire. Receive real-time alerts and notifications about
              attendance and calendar events.
            </p>
            <nuxt-link to="/product/attendance">
              Learn More
              <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
            /></nuxt-link>
          </div>
        </div>

        <div class="product-features-section-item-right relative">
          <div class="product-features-section-item-right-space" />
          <img src="~/assets/meeting-feature-1.png" alt="" />
        </div>
      </div>

      <div
        class="product-features-section-item container m-auto"
        v-if="tabState === 1"
      >
        <div class="product-features-section-item-left">
          <div class="product-features-section-body">
            <div class="section-body-header">
              <h2>Payroll</h2>
              <h1>Smart & easy to use payroll</h1>
            </div>

            <p>
              Our smart and intuitive user interface lets you handle your
              payroll in as much detail as you need. It only takes a few clicks
              to pay your employees. By using our automation engine, you can
              make the platform work for you on a monthly basis. It supports
              multiple custom salary types that can be used in your own custom
              formulas. Create your own custom payroll export files and payslips
              using our custom reporting engine and integrate them into the
              payroll workflow.
            </p>
            <nuxt-link to="/product/payroll">
              Learn More
              <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
            /></nuxt-link>
          </div>
        </div>

        <div class="product-features-section-item-right relative">
          <div class="product-features-section-item-right-space" />
          <img src="~/assets/payroll-screen.png" alt="" />
        </div>
      </div>

      <div
        class="product-features-section-item container m-auto"
        v-if="tabState === 2"
      >
        <div class="product-features-section-item-left">
          <div class="product-features-section-body">
            <div class="section-body-header">
              <h2>Documents</h2>
              <h1>Centralized access to employee documents</h1>
            </div>

            <p>
              One place to access employee documents. Listed and unlisted
              documents are displayed in each employee's document explorer. This
              document explorer screen allows you to access all types of
              documents that are uploaded or generated. In addition, it provides
              insight into missing documents and document expiry notifications
              when the document status changes.
            </p>
            <a href="">
              Learn More
              <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
            /></a>
          </div>
        </div>

        <div class="product-features-section-item-right relative">
          <div class="product-features-section-item-right-space" />
          <img src="~/assets/document-screen.png" alt="" />
        </div>
      </div>

      <div
        class="product-features-section-item container m-auto"
        v-if="tabState === 3"
      >
        <div class="product-features-section-item-left">
          <div class="product-features-section-body">
            <div class="section-body-header">
              <h2>Workflows</h2>
              <h1>Workflows & Automations</h1>
            </div>

            <p>
              Use our powerful workflow and automation engine to automate your
              daily processes. The platform can be customized through the
              workflow engine, which allows you to change any default flow to
              make it your own. Various workflows and automations are available,
              such as automating document movements and alerting you if a
              document expires.
            </p>
            <a href="">
              Learn More
              <font-awesome-icon class="ml-2" :icon="['fas', 'arrow-right']"
            /></a>
          </div>
        </div>

        <div class="product-features-section-item-right relative">
          <div class="product-features-section-item-right-space" />
          <img src="~/assets/integration.png" alt="" />
        </div>
      </div>

      <div class="product-details-dots">
        <div
          :class="{
            'product-details-dot': true,
            'dot-active': tabState === 0,
          }"
          @click="tabState = 0"
        />
        <div
          :class="{
            'product-details-dot': true,
            'dot-active': tabState === 1,
          }"
          @click="tabState = 1"
        />
        <div
          :class="{
            'product-details-dot': true,
            'dot-active': tabState === 2,
          }"
          @click="tabState = 2"
        />
        <div
          :class="{
            'product-details-dot': true,
            'dot-active': tabState === 3,
          }"
          @click="tabState = 3"
        />
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
export default Vue.extend({
  data() {
    return {
      tabState: 0,
    }
  },
})
</script>

<style lang="postcss">
.product-details {
  height: 700px;
}

.product-features-section-item::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  width: 100%;
  height: 416px;
  z-index: -1;
  bottom: 0;
  @apply bg-gray-100;
}

.product-features-section-item {
  @apply flex items-center;
  height: 90%;
}

.product-features-section-item-left,
.product-features-section-item-right {
  @apply w-1/2;
}

.product-features-section-item-right img {
  position: relative;
  height: 460px;
  width: 720px;
  top: 100px;
  left: 100px;
}

.product-features-section-item-right::before {
  content: '';
  left: -60px;
  right: initial;
  background: url(../../assets/left-bg.svg);
  width: 130px;
  height: 190px;
  z-index: -1;
  bottom: 13.76rem;
  position: absolute;
  background-repeat: no-repeat;
}

.product-features-section-item-right::after {
  content: '';
  left: 70px;
  right: 0;
  background-color: #f3f3f3;
  width: 100vh;
  height: 190px;
  z-index: -1;
  bottom: 13.76rem;
  position: absolute;
}

.product-features-section-item-left {
  @apply pr-10;
}

.product-features-section-item h2,
.product-features-item h2 {
  color: var(--primary-color);
  font-weight: 500;
}

.product-features-section-item h1 {
  @apply text-4xl pt-1;
  font-weight: 500;
  padding-bottom: 20px;
}

.product-features-section-item p {
  @apply text-base text-gray-500 leading-7 mb-5;
  position: relative;
  top: 14px;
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

.product-details-dots {
  @apply flex items-center justify-center;
}

.product-details-dot {
  width: 15px;
  height: 15px;
  background: #666;
  border-radius: 100px;
  margin-right: 10px;
  cursor: pointer;
}

.dot-active {
  background-color: var(--primary-color);
  border: 2px solid var(--primary-color);
}

.section-body-header {
  height: 190px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  justify-content: center;
}
</style>
