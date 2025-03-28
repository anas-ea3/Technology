<template>
  <!-- <div class="my-10 md:my-0">
    <div class="container m-auto px-5">
      <div
        class="grid grid-cols-1 md:grid-cols-2 gap-5 h-auto md:h-[500px] place-items-center"
      >
        <div class="md:px-10">
          <h2 class="text-primary text-sm">Pricing</h2>
          <h1 class="text-2xl font-semibold">
            Choose the plan that's right for your team
          </h1>
          <p class="mt-2 text-gray-500 text-sm leading-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum rem
            alias aliquam temporibus modi provident similique aliquid atque id,
            eius laborum accusantium, consequatur architecto nulla in.
            Repellendus natus earum ea?
          </p>
          <Button type="gray-border" class="btn btn-primary mt-6">
            View Plans
          </Button>
        </div>
        <div class="w-full md:w-[400px] lg:w-[600px]">
          <img
            src="~/assets/icons/pricing.png"
            alt="pricing"
            class="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>

    <div class="pricing-list page-section">
      <div class="container mx-auto px-4">
        <div class="section-header pricing-section-header text-center mb-8">
          <h1 class="text-2xl md:text-3xl font-semibold">
            Join RadixHR today and don’t pay a cent until you’re ready to run
            payroll.
          </h1>
        </div>
        <div
          class="flex flex-wrap items-center lg:flex-nowrap justify-center gap-2"
        >

          <div class="pricing-list-item w-full md:w-1/2 lg:w-1/4">
            <div class="pricing-list-item-popular text-center mb-6">
              <h3 class="text-md font-semibold">Most Popular</h3>
            </div>
            <h2 class="text-2xl font-semibold mb-2">Starter</h2>
            <p class="text-gray-500 pricing-list-item-desc mb-4">
              For smaller businesses with simple salaries, wages, and pay
              schedules.
            </p>
            <div class="my-4 py-4 text-center border-t border-b">
              <h1 class="text-primary text-3xl">
                AED 50 <sup>/ user/ mo</sup>
              </h1>
              <p class="text-gray-500 mt-3">Starts at AED 8 Includes 5 users</p>
            </div>
            <h3 class="mb-5 font-medium text-gray-600">Plan Detail:</h3>
            <ul class="mb-4">
              <li class="mb-3">
                <div>
                  <div class="feature-icon inline-block"></div>
                </div>
                <p class="text-gray-600">
                  Full-service payroll including W-2s and 1099s
                </p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Employee profiles and self-service</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">
                  Gusto-brokered health insurance administration
                </p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">
                  Employee health and financial benefits
                </p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">
                  Integrations for accounting, time tracking, and more
                </p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Friendly support</p>
              </li>
            </ul>
            <div class="text-center my-10">
              <NuxtLink to="/contact">
                <button class="btn btn-primary">Get Started</button>
              </NuxtLink>
            </div>
          </div>

          <div class="pricing-list-item w-full md:w-1/2 lg:w-1/4">
            <div class="pricing-list-item-popular text-center mb-6">
              <h3 class="text-md font-semibold">Most Popular</h3>
            </div>
            <h2 class="text-2xl font-semibold mb-2">Premium</h2>
            <p class="text-gray-500 pricing-list-item-desc mb-4">
              For businesses with complex hiring, payroll, and team management
              needs.
            </p>
            <div class="my-4 py-4 text-center border-t border-b">
              <h1 class="text-primary text-3xl">
                AED 80 <sup>/ user/ mo</sup>
              </h1>
              <p class="text-gray-500 mt-3">
                Starts at AED 8 Includes 10 users
              </p>
            </div>
            <h3 class="mb-5 font-medium text-gray-600">Plan Detail:</h3>
            <ul class="mb-4">
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Everything in our Core plan, plus:</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Next-day direct deposit</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Time tracking and PTO management</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Hiring and onboarding tools</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">
                  Project tracking and workforce cost reports
                </p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Team management tools</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Performance reviews</p>
              </li>
            </ul>
            <div class="text-center my-10">
              <NuxtLink to="/contact">
                <button class="btn btn-primary">Get Started</button>
              </NuxtLink>
            </div>
          </div>

          <div class="pricing-list-item w-full md:w-1/2 lg:w-1/4">
            <div class="pricing-list-item-popular text-center mb-6">
              <h3 class="text-md font-semibold">Most Popular</h3>
            </div>
            <h2 class="text-2xl font-semibold mb-2">Starter</h2>
            <p class="text-gray-500 pricing-list-item-desc mb-4">
              For smaller businesses with simple salaries, wages, and pay
              schedules.
            </p>
            <div class="my-4 py-4 text-center border-t border-b">
              <h1 class="text-primary text-3xl">
                AED 50 <sup>/ user/ mo</sup>
              </h1>
              <p class="text-gray-500 mt-3">Starts at AED 8 Includes 5 users</p>
            </div>
            <h3 class="mb-5 font-medium text-gray-600">Plan Detail:</h3>
            <ul class="mb-4">
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">
                  Full-service payroll including W-2s and 1099s
                </p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Employee profiles and self-service</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">
                  Gusto-brokered health insurance administration
                </p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">
                  Employee health and financial benefits
                </p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">
                  Integrations for accounting, time tracking, and more
                </p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Friendly support</p>
              </li>
            </ul>
            <div class="text-center my-10">
              <NuxtLink to="/contact">
                <button class="btn btn-primary">Get Started</button>
              </NuxtLink>
            </div>
          </div>

          <div class="pricing-list-item w-full md:w-1/2 lg:w-1/4">
            <div class="pricing-list-item-popular text-center mb-6">
              <h3 class="text-md font-semibold">Most Popular</h3>
            </div>
            <h2 class="text-2xl font-semibold mb-2">Premium</h2>
            <p class="text-gray-500 pricing-list-item-desc mb-4">
              For businesses with complex hiring, payroll, and team management
              needs.
            </p>
            <div class="my-4 py-4 text-center border-t border-b">
              <h1 class="text-primary text-3xl">
                AED 80 <sup>/ user/ mo</sup>
              </h1>
              <p class="text-gray-500 mt-3">
                Starts at AED 8 Includes 10 users
              </p>
            </div>
            <h3 class="mb-5 font-medium text-gray-600">Plan Detail:</h3>
            <ul class="mb-4">
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Everything in our Core plan, plus:</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Next-day direct deposit</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Time tracking and PTO management</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Hiring and onboarding tools</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">
                  Project tracking and workforce cost reports
                </p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Team management tools</p>
              </li>
              <li class="mb-3">
                <div>
                  <div class="feature-icon"></div>
                </div>
                <p class="text-gray-600">Performance reviews</p>
              </li>
            </ul>
            <div class="text-center my-10">
              <NuxtLink to="/contact">
                <button class="btn btn-primary">Get Started</button>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="pricing-features page-section p-3">
      <div class="section-header pricing-section-header">
        <h1>What's included in the plan?</h1>
      </div>

      <div class="pricing-features-card">
        <div class="pricing-features-card-table">
          <div class="pricing-features-card-table-header">
            <div
              class="pricing-features-card-table-header-item pricing-features-card-table-header-item-feature"
            >
              <h1 class="font-semibold">Features</h1>
            </div>
            <div
              class="pricing-features-card-table-header-item pricing-features-card-table-header-item-feature-price"
            >
              <h1 class="font-semibold">Starter</h1>
            </div>
            <div
              class="pricing-features-card-table-header-item pricing-features-card-table-header-item-feature-price"
            >
              <h1 class="font-semibold">Premium</h1>
            </div>
            <div
              class="pricing-features-card-table-header-item pricing-features-card-table-header-item-feature-price"
            >
              <h1 class="font-semibold">Platinum</h1>
            </div>
          </div>
          <div class="pricing-features-card-table-body">
            <div class="pricing-features-card-table-header-item">
              <h2>Monthly Fees</h2>
            </div>
            <div
              class="pricing-features-card-table-header-item pricing-features-card-table-header-price justify-center"
            >
              <h3 class="font-medium">$39 + $6 per person</h3>
            </div>
            <div
              class="pricing-features-card-table-header-item pricing-features-card-table-header-price justify-center"
            >
              <h3 class="font-medium">$39 + $6 per person</h3>
            </div>
            <div
              class="pricing-features-card-table-header-item pricing-features-card-table-header-price justify-center"
            >
              <h3 class="font-medium">$39 + $6 per person</h3>
            </div>
          </div>
          <div class="feature-table-list">
            <div
              class="pricing-features-card-table-body p-3"
              style="background: var(--light-gray-color)"
            >
              <h2 class="font-semibold">Full Payroll Service</h2>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2 class="feature-icon-text">
                  Full-service payroll including W-2s and 1099s11
                </h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Employee profiles and self-service</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2 class="feature-icon-text">
                  Gusto-brokered health insurance administration
                </h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Employee health and financial benefits</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Integrations for accounting, time tracking, and more</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Friendly support</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
          </div>
          <div class="feature-table-list">
            <div
              class="pricing-features-card-table-body p-3"
              style="background: var(--light-gray-color)"
            >
              <h2 class="font-semibold">Next-day direct deposit</h2>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Next-day direct deposit</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Time tracking and PTO management</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Hiring and onboarding tools</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Project tracking and workforce cost reports</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Team management tools</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Performance reviews</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
          </div>
          <div class="feature-table-list">
            <div
              class="pricing-features-card-table-body p-3"
              style="background: var(--light-gray-color)"
            >
              <h2 class="font-semibold">Full Payroll Service</h2>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Full-service payroll including W-2s and 1099s</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Employee profiles and self-service</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Gusto-brokered health insurance administration</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Employee health and financial benefits</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Integrations for accounting, time tracking, and more</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Friendly support</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
          </div>
          <div class="feature-table-list">
            <div
              class="pricing-features-card-table-body p-3"
              style="background: var(--light-gray-color)"
            >
              <h2 class="font-semibold">Next-day direct deposit</h2>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Next-day direct deposit</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Time tracking and PTO management</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Hiring and onboarding tools</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Project tracking and workforce cost reports</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Team management tools</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
            <div class="pricing-features-card-table-body">
              <div
                class="pricing-features-card-table-header-item"
                style="text-align: left"
              >
                <h2>Performance reviews</h2>
              </div>
              <div class="pricing-features-card-table-header-item text-center">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
              <div class="pricing-features-card-table-header-item">
                <img
                  src="~/assets/icons/check.png"
                  class="w-4 h-4 m-auto"
                  alt="pricing"
                />
              </div>
            </div>
          </div>
          <div class="flex items-center">
            <div class="pricing-features-card-table-header-item justify-center">
              <h2></h2>
            </div>
            <div class="pricing-features-card-table-header-item justify-center">
              <Button type="gray-border" size="sm">Get Started</Button>
            </div>
            <div class="pricing-features-card-table-header-item justify-center">
              <Button type="gray-border" size="sm">Get Started</Button>
            </div>
            <div class="pricing-features-card-table-header-item justify-center">
              <Button type="gray-border" size="sm">Get Started</Button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="pricing-subscribe page-section p-3">
      <div class="container m-auto">
        <div class="md:flex items-center">
          <div class="pricing-subscribe-list md:w-1/2 flex flex-col">
            <div
              class="section-header pricing-section-header"
              style="margin-bottom: 2rem !important"
            >
              <h1 class="text-left">
                Customize your plan to fit your business needs
              </h1>
            </div>

            <p class="text-gray-500 mb-3">
              For contractor-only businesses who haven’t hired W-2 employees
              yet.
            </p>
            <div>
              <h3 class="my-3 font-medium text-gray-600">Plan Detail:</h3>
              <ul>
                <li
                  class="mb-3 flex items-center"
                  v-for="(items, index) in [
                    'Unlimited contractor payments across all 50 states',
                    '4-day direct deposit',
                    '1099-NECs at the end of the year',
                    'New hire reporting (if required in your state)',
                  ]"
                  :key="index"
                >
                  <div>
                    <div class="feature-icon"></div>
                  </div>
                  <p class="text-gray-600">
                    {{ items }}
                  </p>
                </li>
              </ul>
            </div>
          </div>
          <div class="pricing-subscribe-banner md:w-1/2 ml-4">
            <div class="w-full md:w-[300px] lg:w-[500px]">
              <img
                src="~/assets/icons/Update-pana.png"
                class="h-full w-full"
                alt="pricing"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="pricing-add-ons page-section">
      <div class="container m-auto px-4">
        <div class="md:flex items-start md:items-center w-full flex-wrap">

          <div class="pricing-add-ons-banner md:w-1/2 w-full mb-8 md:mb-0">
            <div
              class="section-header pricing-section-header"
              style="margin-bottom: 2rem !important"
            >
              <h1 class="text-left text-2xl md:text-3xl font-semibold">
                Add extra powerful benefits and tools to your plan.
              </h1>
            </div>
            <div class="pricing-add-ons-banner-img">
              <img
                src="~/assets/icons/Market launch-bro.png"
                class="h-full w-full"
                alt="pricing"
              />
            </div>
          </div>

          <div
            class="pricing-add-ons-list md:flex md:flex-wrap items-start md:w-1/2 w-full"
          >
            <div class="pricing-add-ons-list-item w-full sm:w-1/2 mb-6 md:mb-0">
              <h1>RadixHR Flows</h1>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam, ipsam! Modi necessitatibus omnis magni quibusdam
                perferendis, nobis ex id fugit accusamus error repellendus
                tempore velit numquam sunt, explicabo debitis veritatis.
              </p>
              <NuxtLink to="/why-radixhr">
                <button class="btn btn-primary mt-5">
                  <NuxtLink to="/why-radixhr">
                    Know More
                    <font-awesome-icon
                      :icon="['fas', 'arrow-right']"
                      class="ml-2"
                    />
                  </NuxtLink>
                </button>
              </NuxtLink>
            </div>
            <div class="pricing-add-ons-list-item w-full sm:w-1/2 mb-6 md:mb-0">
              <h1>Radix Report Editor</h1>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam, ipsam! Modi necessitatibus omnis magni quibusdam
                perferendis, nobis ex id fugit accusamus error repellendus
                tempore velit numquam sunt, explicabo debitis veritatis.
              </p>
              <NuxtLink to="/why-radixhr">
                <button class="btn btn-primary mt-5">
                  <NuxtLink to="/why-radixhr">
                    Know More
                    <font-awesome-icon
                      :icon="['fas', 'arrow-right']"
                      class="ml-2"
                    />
                  </NuxtLink>
                </button>
              </NuxtLink>
            </div>
            <div class="pricing-add-ons-list-item w-full sm:w-1/2">
              <h1>Radix DMS</h1>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam, ipsam! Modi necessitatibus omnis magni quibusdam
                perferendis, nobis ex id fugit accusamus error repellendus
                tempore velit numquam sunt, explicabo debitis veritatis.
              </p>
              <NuxtLink to="/why-radixhr">
                <button class="btn btn-primary mt-5">
                  <NuxtLink to="/why-radixhr">
                    Know More
                    <font-awesome-icon
                      :icon="['fas', 'arrow-right']"
                      class="ml-2"
                    />
                  </NuxtLink>
                </button>
              </NuxtLink>
            </div>
            <div class="pricing-add-ons-list-item w-full sm:w-1/2">
              <h1>Radix DMS</h1>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam, ipsam! Modi necessitatibus omnis magni quibusdam
                perferendis, nobis ex id fugit accusamus error repellendus
                tempore velit numquam sunt, explicabo debitis veritatis.
              </p>
              <NuxtLink to="/why-radixhr">
                <button class="btn btn-primary mt-5">
                  <NuxtLink to="/why-radixhr">
                    Know More
                    <font-awesome-icon
                      :icon="['fas', 'arrow-right']"
                      class="ml-2"
                    />
                  </NuxtLink>
                </button>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="pricing-subscribe page-section"
      style="margin-bottom: 0px !important"
    >
      <div class="container m-auto">
        <div class="md:flex flex-row-reverse items-center w-full">
          <div class="pricing-subscribe-banner md:w-1/2 mr-4">
            <div class="w-full md:w-[300px] lg:w-[500px]">
              <img
                src="~/assets/icons/Subscriber-bro.png"
                class="h-full w-full"
                alt="pricing"
              />
            </div>
          </div>
          <div class="pricing-subscribe-list md:w-1/3 flex flex-col">
            <h1 class="text-left text-4xl pricing-list-header"></h1>
            <div
              class="section-header pricing-section-header"
              style="margin-bottom: 1rem !important"
            >
              <h1 class="text-left">Start your free 14 days trial today.</h1>
            </div>
            <p class="text-gray-500 mb-3">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex ipsa
              dolorum blanditiis magni. I
            </p>
            <div class="flex items-center">
              <div class="pricing-subscribe-form">
                <input
                  type="email"
                  class="w-[300px] h-[50px] px-4 border border-gray-300 rounded-md"
                  placeholder="Email Address"
                />
              </div>
              <button class="btn btn-primary h-[50px] ml-2">
                Send Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div> -->
</template>

<script lang="ts">
// import Vue from 'vue'
// import Button from '~/components/ux/Button.vue'
// export default Vue.extend({
//   layout: 'IndexLayout',
//   components: { Button },

//   data() {
//     return {
//       pricing: [
//         {
//           name: 'Starter',
//           description:
//             'For smaller businesses with simple salaries, wages, and pay schedules.',
//           price: '50',
//           perPerson: '5',
//           features: [
//             'Full-service payroll including W-2s and 1099s',
//             'Employee profiles and self-service',
//             'Gusto-brokered health insurance administration',
//             'Employee health and financial benefits',
//             'Integrations for accounting, time tracking, and more',
//             'Friendly support',
//           ],
//         },
//         {
//           name: 'Premium',
//           description:
//             'For businesses with complex hiring, payroll, and team management needs.',
//           price: '80',
//           perPerson: '10',
//           features: [
//             'Everything in our Core plan, plus:',
//             'Next-day direct deposit',
//             'Time tracking and PTO management',
//             'Hiring and onboarding tools',
//             'Project tracking and workforce cost reports',
//             'Team management tools',
//             'Performance reviews',
//           ],
//         },
//         {
//           popular: true,
//           name: 'Starter',
//           description:
//             'For smaller businesses with simple salaries, wages, and pay schedules.',
//           price: '50',
//           perPerson: '5',
//           features: [
//             'Full-service payroll including W-2s and 1099s',
//             'Employee profiles and self-service',
//             'Gusto-brokered health insurance administration',
//             'Employee health and financial benefits',
//             'Integrations for accounting, time tracking, and more',
//             'Friendly support',
//           ],
//         },
//         {
//           name: 'Premium',
//           description:
//             'For businesses with complex hiring, payroll, and team management needs.',
//           price: '80',
//           perPerson: '10',
//           features: [
//             'Everything in our Core plan, plus:',
//             'Next-day direct deposit',
//             'Time tracking and PTO management',
//             'Hiring and onboarding tools',
//             'Project tracking and workforce cost reports',
//             'Team management tools',
//             'Performance reviews',
//           ],
//         },
//       ],
//       features: [
//         {
//           name: 'Full Payroll Service',
//           features: [
//             {
//               name: 'Full-service payroll including W-2s and 1099s',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Employee profiles and self-service',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Gusto-brokered health insurance administration',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Employee health and financial benefits',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Integrations for accounting, time tracking, and more',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Friendly support',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//           ],
//         },
//         {
//           name: 'Next-day direct deposit',
//           features: [
//             {
//               name: 'Next-day direct deposit',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Time tracking and PTO management',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Hiring and onboarding tools',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Project tracking and workforce cost reports',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Team management tools',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Performance reviews',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//           ],
//         },
//         {
//           name: 'Full Payroll Service',
//           features: [
//             {
//               name: 'Full-service payroll including W-2s and 1099s',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Employee profiles and self-service',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Gusto-brokered health insurance administration',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Employee health and financial benefits',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Integrations for accounting, time tracking, and more',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Friendly support',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//           ],
//         },
//         {
//           name: 'Next-day direct deposit',
//           features: [
//             {
//               name: 'Next-day direct deposit',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Time tracking and PTO management',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Hiring and onboarding tools',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Project tracking and workforce cost reports',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Team management tools',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//             {
//               name: 'Performance reviews',
//               description:
//                 'We will send you a W-2 and 1099 for each employee you manage.',
//             },
//           ],
//         },
//       ],
//     }
//   },
// })
</script>

<style lang="postcss">
/* .pricing-header {
  @apply flex items-center;
  height: 500px;
}

.pricing-header-caption {
  max-width: 630px;
  margin: auto;
}

.pricing-header-banner {
  @apply w-1/2;
}

.pricing-list {
  @apply mt-24 py-20;
  background-color: var(--light-gray-color);
}

.pricing-list-header {
  max-width: 700px;
  margin: auto;
  margin-bottom: 2rem !important;
}

.pricing-list-item {
  @apply border-gray-200 border mr-3 rounded-md bg-white cursor-pointer p-10 relative;
  min-width: 200px;
  max-width: 350px;
  min-height: 850px;
}

.pricing-list-item h1 {
  color: var(--primary-color);
  font-weight: 500;
}

.pricing-list-item .pricing-list-item-desc {
  height: 75px;
}

.pricing-list-item h1 sup {
  @apply text-gray-500 text-base;
}

.pricing-list-item ul {
  min-height: 300px;
}

.pricing-list-item ul li {
  @apply flex items-center;
}

.feature-icon {
  width: 8px;
  height: 8px;
  @apply mr-3 rounded-full;
  background-color: var(--primary-color);
}

.pricing-list-item-popular {
  background: var(--primary-color);
  border: 1px dashed var(--primary-color);
  color: white;
  border-top-right-radius: 0.375rem;
  padding: 0.5rem;
  font-weight: 500;
  position: absolute;
  top: 0;
  right: 0;
  font-size: 14px;
}

.pricing-add-ons-banner-img {
  @apply h-auto max-h-[300px] md:max-h-[500px];
}

.pricing-add-ons-list-item {
  @apply py-5 px-4 border-b sm:border-r border-gray-300;
}

.pricing-add-ons-list-item:nth-child(even) {
  @apply sm:border-r-0;
}

.pricing-add-ons-list-item:nth-last-child(2),
.pricing-add-ons-list-item:last-child {
  @apply sm:border-b-0;
}

.pricing-add-ons-list-item h1 {
  @apply text-lg md:text-xl mb-3;
}

.pricing-add-ons-list-item p {
  @apply text-gray-500 mb-3 leading-7;
}

.pricing-features-card {
  @apply shadow-md border m-auto rounded-md bg-white;
  max-width: 1200px;
  min-height: 800px;
}

.pricing-features-card-table-header {
  @apply flex items-center border-b;
}

.pricing-features-card-table-header-item {
  @apply flex-1 text-center;
}

.pricing-features-card-table-body {
  @apply flex items-center border-b;
}

.pricing-features-card-table-header-item {
  @apply border-r p-3;
  height: 60px;
  display: flex;
  align-items: center;
}
@media screen and (max-width: 768px) {
  .pricing-features-card-table-header-item-feature h1 {
    width: 100px;
  }
  .pricing-features-card-table-header-item-feature-price h1 {
    width: auto;
  }
  .pricing-features-card-table-header-item h2 {
    height: 100%;
    width: 100px;
    align-content: center;
    text-align: left;
  }
  .pricing-features-card-table-header-item {
    @apply border-r p-3 text-center justify-center text-sm;
    height: 140px;
    width: 100px;
    display: flex;
  }
}

.pricing-subscribe {
  background-color: var(--light-gray-color);
  @apply py-10;
}

.pricing-subscribe-banner-img {
  width: 400px;
  height: 400px;
  margin: auto;
}

.pricing-subscribe-banner-img img {
  object-fit: contain;
}

.pricing-subscribe-form {
  @apply flex items-center relative;
}

.pricing-subscribe-form button {
  @apply absolute right-2;
}

.pricing-subscribe-form input {
  height: 58px;
}

.pricing-features-card-table-header-item h1 {
  color: var(--primary-color);
}

.pricing-section-header {
  max-width: 800px;
  margin-bottom: 3rem !important;
  margin: auto;
  text-align: center;
} */
</style>
