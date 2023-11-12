<template>
  <div class="product-details page-section">
    <div class="container m-auto">
      <!-- Payroll -->
      <div class="product-details-item product-details-item-border">
        <div class="product-details-item-data">
          <div class="product-details-item-data-tag">
            <span> Payroll </span>
          </div>
          <h1>Smart & easy to use payroll</h1>
          <p>
            Our smart and intuitive user interface lets you handle your payroll
            in as much detail as you need. It only takes a few clicks to pay
            your employees. By using our automation engine, you can make the
            platform work for you on a monthly basis. It supports multiple
            custom salary types that can be used in your own custom formulas.
            Create your own custom payroll export files and payslips using our
            custom reporting engine and integrate them into the payroll
            workflow.
          </p>

          <NuxtLink to="/product/payroll">
            <button class="btn btn-primary mt-3">
              <span>Learn More</span>
            </button>
          </NuxtLink>
        </div>
        <div class="product-details-item-image relative">
          <div class="product-details-item-image-wrapper py-10 px-4">
            <img
              src="../../assets/images/payroll-screenshot.jpg"
              alt="payroll-management-system"
              class="w-[400px] h-[400px] rounded-md object-cover"
            />
          </div>

          <div class="payroll-details">
            <div class="flex items-center justify-between">
              <h3 class="font-semibold">AED 45060.00</h3>
              <font-awesome-icon icon="wallet" class="text-green-500" />
            </div>
            <p class="text-gray-500 text-xs mt-1">
              Last Payroll Run (2 Mins Taken)
            </p>
          </div>
        </div>
      </div>

      <!-- Attendance -->
      <div
        class="product-details-item product-details-item-border flex-row-reverse"
      >
        <div class="product-details-item-data">
          <div class="product-details-item-data-tag">
            <span> Attendance </span>
          </div>
          <h1>Track your attendance with ease</h1>
          <p>
            Our attendance module provides easy management of employee
            schedules, absences, and calendars. The schedule can be customized
            to fit the working patterns of your employees to the extent that you
            desire. Receive real-time alerts and notifications about attendance
            and calendar events.
          </p>

          <NuxtLink to="/product/attendance">
            <button class="btn btn-primary mt-3">
              <span>Learn More</span>
            </button>
          </NuxtLink>
        </div>
        <div class="product-details-item-image !justify-start relative">
          <div class="product-details-item-image-wrapper py-10 px-4">
            <img
              src="../../assets/images/attendance-screenshot.jpg"
              alt="payroll-management-system"
              class="w-[400px] h-[400px] rounded-md object-cover"
            />
          </div>

          <div class="payroll-details md:!right-[70px] !left-[auto]">
            <div class="flex items-center justify-between">
              <h3 class="font-semibold">120 Employees</h3>
              <font-awesome-icon icon="clock" class="text-blue-500" />
            </div>
            <p class="text-gray-500 text-xs mt-1">On Time (90% Employees)</p>
          </div>
        </div>
      </div>

      <!-- Workflows -->
      <div class="product-details-item">
        <div class="product-details-item-data">
          <div class="product-details-item-data-tag">
            <span> Workflows </span>
          </div>
          <h1>Workflows & Automations</h1>
          <p>
            Use our powerful workflow and automation engine to automate your
            daily processes. The platform can be customized through the workflow
            engine, which allows you to change any default flow to make it your
            own. Various workflows and automations are available, such as
            automating document movements and alerting you if a document
            expires.
          </p>

          <NuxtLink to="/product/workflows">
            <button class="btn btn-primary mt-3">
              <span>Learn More</span>
            </button>
          </NuxtLink>
        </div>
        <div class="product-details-item-image relative">
          <div class="product-details-item-image-wrapper py-10 px-4">
            <img
              src="../../assets/images/workflow-screenshot.jpg"
              alt="payroll-management-system"
              class="w-[400px] h-[400px] rounded-md object-cover"
            />
          </div>

          <div class="workflow-details">
            <h3 class="font-normal text-sm text-gray-500 flex-1">
              <strong>John Doe</strong> has submitted a leave request for 2 days
            </h3>
            <div class="flex items-center">
              <div
                class="mr-2 w-[30px] h-[30px] bg-green-500 shadow-md rounded-full flex items-center justify-center"
              >
                <font-awesome-icon icon="check" class="text-white" />
              </div>
              <div
                class="w-[30px] h-[30px] bg-red-500 shadow-md rounded-full flex items-center justify-center"
              >
                <font-awesome-icon
                  icon="xmark"
                  class="text-white cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
export default Vue.extend({})
</script>

<style lang="postcss">
.product-details-item {
  @apply flex flex-wrap max-w-[1100px] m-auto relative;
}

.product-details-item-data,
.product-details-item-image {
  @apply md:w-1/2;
}

.product-details-item-border {
  border-bottom: 3px solid #e2e8f0;
  @apply pb-10 mb-10;
}

.product-details-item-image-wrapper {
  @apply bg-gray-100 w-[380px] md:w-[400px] h-[450px] flex justify-center items-center rounded-md shadow-md;
}

.product-details-item-image {
  @apply justify-end flex items-center mt-5 md:mt-0;
}

.product-details-item-data-tag {
  @apply bg-primaryLight text-primary rounded-xl mb-3 px-4 p-1 text-sm;
  width: fit-content;
}

.product-details-item-data h1 {
  @apply text-2xl font-semibold mb-3;
}

.product-details-item-data p {
  @apply text-gray-500 mt-3 leading-8 max-w-[500px];
}

.payroll-details {
  @apply bg-white rounded-md shadow-md p-4 mt-4 w-[200px] absolute bottom-[30px] left-0 md:left-[70px];
}

.workflow-details {
  @apply bg-white rounded-md shadow-md p-4 mt-4 w-full md:w-[78%] absolute bottom-[30px] flex items-center left-0 md:left-[25%];
}
</style>
