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
    <div class="about-modules">
      <div class="container m-auto">
        <div class="about-modules-container-body">
          <h1 class="text-4xl mb-3">
            All your organisation needs under single platform
          </h1>
          <p class="text-gray-600 leading-6">
            Regardless of the size of your organization, RadixHR offers an
            all-in-one platform that manages all of your organisation's people,
            processes, documents, and many more.
          </p>
        </div>
        <div class="about-modules-list mt-14">
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/salary.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>Payroll Management</h2>
          </div>
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/calendar.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>Leave Management</h2>
          </div>
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/onboarding.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>Onboarding & Offboarding</h2>
          </div>
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/team-management.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>People Management</h2>
          </div>
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/schedule.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>Time & Attendance</h2>
          </div>
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/analysis.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>Reports & Analysis</h2>
          </div>
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/approval.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>Approval Workflows</h2>
          </div>
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/agile.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>Workflow Automation</h2>
          </div>
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/agile.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>Custom Form & Extension</h2>
          </div>
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/manage.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>Document Management</h2>
          </div>
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/employee.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>Employee Self Service Portal</h2>
          </div>
          <div class="about-modules-list-item">
            <div class="about-modules-list-item-icon">
              <img
                src="@/static/icons/to-do-list.png"
                alt=""
                class="w-full h-full"
              />
            </div>
            <h2>Task & Reminders</h2>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Button from '~/components/ux/Button.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  components: { Button },
})
</script>

<style>
.about-data {
  background-image: url('https://prod.gusto-assets.com/wp-content/uploads/Hero_Desktop-LG%402x.png.webp');
  background-position: left bottom;
  background-size: cover;
  background-repeat: no-repeat;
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

.about-modules-list {
  @apply flex items-center flex-wrap justify-center;
  max-width: 1200px;
  margin: auto;
}

.about-modules-container-body {
  padding-top: 140px;
  padding-bottom: 40px;
  max-width: 700px;
  margin: auto;
  text-align: center;
}

.about-modules-list-item {
  @apply flex flex-col items-center mr-8 mb-8  text-center cursor-pointer hover:shadow-md py-3 rounded-md;
  width: 120px;
}

.about-modules-list-item-icon {
  width: 50px;
  height: 50px;
  @apply mb-3;
}

.about-modules-list-item h2 {
  @apply text-gray-600 text-sm;
}
</style>
