<template>
  <div class="about-modules page-section relative">
    <div class="container m-auto flex flex-wrap-reverse">
      <div
        class="module-icons md:w-1/2 w-full flex flex-wrap justify-center mt-10 md:mt-0"
      >
        <div class="mr-3 md:mt-[40px]">
          <div
            class="mb-3 module-icons-item border px-2 flex-col rounded-xl w-[100px] md:w-[130px] md:h-[130px] h-[120px] shadow-xl flex items-center justify-center"
          >
            <img
              src="~/assets/icons/calendar.png"
              alt="calendar"
              class="w-[45px] h-[45px]"
            />
            <h1
              class="text-center leading-5 text-xs md:text-sm mt-3 font-medium"
            >
              Leave <br />
              Management
            </h1>
          </div>

          <div
            class="module-icons-item border px-2 flex-col rounded-xl w-[100px] md:w-[130px] md:h-[130px] h-[120px] shadow-xl flex items-center justify-center"
          >
            <img
              src="~/assets/icons/team-management.png"
              alt="calendar"
              class="w-[45px] h-[45px]"
            />
            <h1
              class="text-center leading-5 text-xs md:text-sm mt-3 font-medium"
            >
              People <br />
              Management
            </h1>
          </div>
        </div>

        <div>
          <div
            class="module-icons-item mb-3 border px-2 flex-col rounded-xl w-[100px] md:w-[130px] md:h-[130px] h-[120px] shadow-xl flex items-center justify-center"
          >
            <img
              src="~/assets/icons/schedule.webp"
              alt="calendar"
              class="w-[45px] h-[45px]"
            />
            <h1
              class="text-center leading-5 text-xs md:text-sm mt-3 font-medium"
            >
              Time & <br />
              Attendance
            </h1>
          </div>

          <div
            class="module-icons-item border px-2 flex-col rounded-xl w-[100px] md:w-[130px] md:h-[130px] h-[120px] shadow-xl flex items-center justify-center"
          >
            <img
              src="~/assets/icons/agile.png"
              alt="calendar"
              class="w-[45px] h-[45px]"
            />
            <h1
              class="text-center leading-5 text-xs md:text-sm mt-3 font-medium"
            >
              Workflow <br />
              Automation
            </h1>
          </div>
        </div>

        <div class="ml-3 md:mt-[-40px]">
          <div
            class="module-icons-item mb-3 border px-2 flex-col rounded-xl w-[100px] md:w-[130px] md:h-[130px] h-[120px] shadow-xl flex items-center justify-center"
          >
            <img
              src="~/assets/icons/employee.png"
              alt="calendar"
              class="w-[45px] h-[45px]"
            />
            <h1
              class="text-center leading-5 text-xs md:text-sm mt-3 font-medium"
            >
              Employee Self <br />
              Service Portal
            </h1>
          </div>

          <div
            class="module-icons-item border px-2 flex-col rounded-xl w-[100px] md:w-[130px] md:h-[130px] h-[120px] shadow-xl flex items-center justify-center"
          >
            <img
              src="~/assets/icons/salary.webp"
              alt="calendar"
              class="w-[45px] h-[45px]"
            />
            <h1
              class="text-center leading-5 text-xs md:text-sm mt-3 font-medium"
            >
              Payroll <br />
              Management
            </h1>
          </div>
        </div>
      </div>

      <div class="module-details md:w-1/2 w-full">
        <h1 class="text-2xl font-semibold">
          All your organization needs
          <span class="text-primary">under one platform</span>
        </h1>
        <p class="text-gray-500 mt-3 leading-8 max-w-[500px]">
          Regardless of the size of your organization, RadixHR offers an
          all-in-one platform that manages all of your organization's people,
          processes, documents, and many more.
        </p>
        <NuxtLink to="/why-radixhr">
          <button class="btn btn-primary mt-5">
            <NuxtLink to="/why-radixhr">
              Know More
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
            </NuxtLink>
          </button>
        </NuxtLink>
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
