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
            <img
              src="~/assets/icons/salary.webp"
              alt="salary"
              class="w-full h-full"
            />
          </div>
          <h1>Payroll Management</h1>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/calendar.png"
              alt="calendar"
              class="w-full h-full"
            />
          </div>
          <h1>Leave Management</h1>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/onboarding.png"
              alt="onboarding"
              class="w-full h-full"
            />
          </div>
          <h1>Onboarding & Offboarding</h1>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/team-management.png"
              alt="team-management"
              class="w-full h-full"
            />
          </div>
          <h1>People Management</h1>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/schedule.webp"
              alt="time-Attendance"
              class="w-full h-full"
            />
          </div>
          <h1>Time & Attendance</h1>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/analysis.png"
              alt="reports-analytics"
              class="w-full h-full"
            />
          </div>
          <h1>Reports & Analytics</h1>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/approval.png"
              alt="approval-workflows"
              class="w-full h-full"
            />
          </div>
          <h1>Approval Workflows</h1>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/agile.png"
              alt="Workflow"
              class="w-full h-full"
            />
          </div>
          <h1>Workflow Automation</h1>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/computer.png"
              alt="workflow-automation"
              class="w-full h-full"
            />
          </div>
          <h1>Custom Form & Extension</h1>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/manage.png"
              alt="document"
              class="w-full h-full"
            />
          </div>
          <h1>Document Management</h1>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/employee.png"
              alt="employee"
              class="w-full h-full"
            />
          </div>
          <h1>Employee Self Service Portal</h1>
        </div>
        <div class="about-modules-list-item">
          <div class="about-modules-list-item-icon">
            <img
              src="~/assets/icons/to-do-list.webp"
              alt="tasks"
              class="w-full h-full"
            />
          </div>
          <h1>Task & Reminders</h1>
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

.about-modules-list-item h1 {
  @apply text-gray-600 text-sm;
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
