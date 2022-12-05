<template>
  <div class="about-modules page-section relative">
    <div class="container m-auto">
      <div class="about-modules-container-body section-header">
        <h1>All your organization needs under one platform</h1>
        <p>
          Regardless of the size of your organization, RadixHR offers an
          all-in-one platform that manages all of your organization's people,
          processes, documents, and many more.
        </p>
      </div>
      <div class="about-modules-list mt-14">
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img src="~/assets/icons/salary.png" alt="" class="w-full h-full" />
          </div>
          <h2>Payroll Management</h2>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/calendar.png"
              alt=""
              class="w-full h-full"
            />
          </div>
          <h2>Leave Management</h2>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/onboarding.png"
              alt=""
              class="w-full h-full"
            />
          </div>
          <h2>Onboarding & Offboarding</h2>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/team-management.png"
              alt=""
              class="w-full h-full"
            />
          </div>
          <h2>People Management</h2>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/schedule.png"
              alt=""
              class="w-full h-full"
            />
          </div>
          <h2>Time & Attendance</h2>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/analysis.png"
              alt=""
              class="w-full h-full"
            />
          </div>
          <h2>Reports & Analytics</h2>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/approval.png"
              alt=""
              class="w-full h-full"
            />
          </div>
          <h2>Approval Workflows</h2>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img src="~/assets/icons/agile.png" alt="" class="w-full h-full" />
          </div>
          <h2>Workflow Automation</h2>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/computer.png"
              alt=""
              class="w-full h-full"
            />
          </div>
          <h2>Custom Form & Extension</h2>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img src="~/assets/icons/manage.png" alt="" class="w-full h-full" />
          </div>
          <h2>Document Management</h2>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/employee.png"
              alt=""
              class="w-full h-full"
            />
          </div>
          <h2>Employee Self Service Portal</h2>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/to-do-list.png"
              alt=""
              class="w-full h-full"
            />
          </div>
          <h2>Task & Reminders</h2>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss">
.about-modules-list {
  @apply flex items-center flex-wrap justify-center;
  max-width: 1200px;
  margin: auto;
}

.about-modules-container-body {
  max-width: 700px;
  margin: auto;
  text-align: center;
  margin-bottom: 50px;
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
  @apply text-gray-600;
}

.ser_shap_l {
  position: absolute;
  left: 0;
  bottom: 30%;
  z-index: -1;
  -webkit-transition: all 5s ease;
  -o-transition: all 5s ease;
  transition: all 5s ease;
}

.ser_shap_r {
  position: absolute;
  right: 0;
  top: 25%;
}
</style>
