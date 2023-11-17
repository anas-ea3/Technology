<template>
  <div class="about-modules page-section relative">
    <div class="container m-auto">
      <div class="flex flex-col justify-center w-full">
        <h1 class="text-2xl font-semibold text-center">
          All your organization needs
          <span class="text-primary">under one platform</span>
        </h1>
        <p
          class="text-gray-500 mt-3 leading-8 max-w-[500px] m-auto text-center"
        >
          Regardless of the size of your organization, RadixHR offers an
          all-in-one platform that manages all of your organization's people,
          processes, documents, and many more.
        </p>
      </div>

      <div class="module-icons">
        <div
          v-for="(module, index) in modules"
          :key="index"
          class="module-icons-item"
        >
          <img
            :src="module.icon"
            :alt="module.title"
            class="w-[45px] h-[45px]"
          />
          <h1 class="text-center leading-5 text-xs md:text-sm mt-3 font-medium">
            {{ module.title }}
          </h1>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import LeaveIcon from '~/assets/icons/calendar.png'
import PeopleIcon from '~/assets/icons/team-management.png'
import ScheduleIcon from '~/assets/icons/schedule.webp'
import AgileIcon from '~/assets/icons/agile.png'
import EmployeeIcon from '~/assets/icons/employee.png'
import SalaryIcon from '~/assets/icons/salary.webp'
import OnBoardingIcon from '~/assets/icons/onboarding.png'
import AnalysisIcon from '~/assets/icons/analysis.png'
import ApprovalIcon from '~/assets/icons/approval.png'
import ComputerIcon from '~/assets/icons/computer.png'
import ManageIcon from '~/assets/icons/manage.png'
import TodoIcon from '~/assets/icons/to-do-list.webp'

export default Vue.extend({
  data() {
    return {
      modules: [
        {
          icon: LeaveIcon,
          title: 'Leave Management',
        },
        {
          icon: PeopleIcon,
          title: 'People Management',
        },
        {
          icon: ScheduleIcon,
          title: 'Time & Attendance',
        },
        {
          icon: AgileIcon,
          title: 'Workflow Automation',
        },
        {
          icon: EmployeeIcon,
          title: 'Employee Self Service Portal',
        },
        {
          icon: SalaryIcon,
          title: 'Payroll Management',
        },
        {
          icon: OnBoardingIcon,
          title: 'Onboarding & Offboarding',
        },
        {
          icon: AnalysisIcon,
          title: 'Reports & Analytics',
        },
        {
          icon: ApprovalIcon,
          title: 'Approval Workflows',
        },
        {
          icon: ComputerIcon,
          title: 'Custom Form & Extension',
        },
        {
          icon: ManageIcon,
          title: 'Document Management',
        },
        {
          icon: TodoIcon,
          title: 'Task & Reminders',
        },
      ],
    }
  },
})
</script>

<style lang="postcss" scoped>
.module-icons {
  @apply w-full  mt-10 max-w-[900px] m-auto grid md:grid-cols-6 grid-cols-3 gap-4;
}

.module-icons-item {
  @apply border px-2 py-3 flex-col rounded-xl w-[100px] h-[110px] md:w-[130px] md:h-[130px] shadow-xl flex items-center justify-center;
  transition: all 0.3s ease-in-out;
}
</style>
