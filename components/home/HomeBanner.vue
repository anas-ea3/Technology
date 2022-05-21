<template>
  <div class="home-banner">
    <div class="container m-auto md:flex items-center justify-center">
      <div class="home-banner-caption md:w-1/2">
        <h1 class="text-6xl font-semibold">
          Try team meetings like you never did before.
        </h1>
        <p class="py-8 text-gray-500 text-xl">
          This is the place where teams gather to build collaborative meeting
          agendas, record decisions, and task assignments.
        </p>
        <div class="flex items-center">
          <Button>Free Trail</Button>
          <Button type="gray" class="ml-4">Learn More</Button>
        </div>
      </div>
      <div class="home-banner-img md:w-1/2 flex">
        <div class="flex-1"></div>
        <div class="home-banner-img-wrap relative">
          <img
            src="@/static/home-banner.jpg"
            class="home-banner-curly-img"
            alt=""
          />
          <div class="floating-box floating-box-1">
            <div class="floating-box-content">
              <div class="mb-4 icon-header flex items-center">
                <div class="pastel-icon mr-2">
                  <div class="icon-box is-success">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      xmlns:xlink="http://www.w3.org/1999/xlink"
                      aria-hidden="true"
                      role="img"
                      class="iconify iconify--uiw"
                      width="1em"
                      height="1em"
                      preserveAspectRatio="xMidYMid meet"
                      viewBox="0 0 20 20"
                      data-icon="uiw:safety"
                    >
                      <path
                        fill="currentColor"
                        d="M2.842 3.865v7.434c0 4.047 3.205 7.327 7.158 7.327c3.953 0 7.158-3.28 7.158-7.327v-7.43L9.957 1.446L2.842 3.865ZM9.955 0L18.5 2.874v8.425C18.5 16.104 14.694 20 10 20s-8.5-3.896-8.5-8.701V2.874L9.955 0Zm4.419 6.485a.66.66 0 0 0-.948.057L9.11 11.511L6.322 8.426a.66.66 0 0 0-.948-.038a.698.698 0 0 0-.037.971l3.29 3.64a.66.66 0 0 0 .995-.01l4.807-5.534a.698.698 0 0 0-.055-.97Z"
                      ></path>
                    </svg>
                  </div>
                </div>
                <span class="font-semibold flex-1">Security</span>
                <div class="header-stat is-positive">
                  <span>+12.4%</span>
                </div>
              </div>
              <div class="inner-text-content">
                <p class="text-sm text-gray-500">
                  Communications security has significantly improved.
                </p>
              </div>
            </div>
          </div>
          <div class="floating-box floating-box-2">
            <div class="floating-box-content">
              <div class="mb-4 icon-header flex items-center">
                <div class="pastel-icon mr-2">
                  <div class="icon-box is-success">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      xmlns:xlink="http://www.w3.org/1999/xlink"
                      aria-hidden="true"
                      role="img"
                      class="iconify iconify--uiw"
                      width="1em"
                      height="1em"
                      preserveAspectRatio="xMidYMid meet"
                      viewBox="0 0 20 20"
                      data-icon="uiw:safety"
                    >
                      <path
                        fill="currentColor"
                        d="M2.842 3.865v7.434c0 4.047 3.205 7.327 7.158 7.327c3.953 0 7.158-3.28 7.158-7.327v-7.43L9.957 1.446L2.842 3.865ZM9.955 0L18.5 2.874v8.425C18.5 16.104 14.694 20 10 20s-8.5-3.896-8.5-8.701V2.874L9.955 0Zm4.419 6.485a.66.66 0 0 0-.948.057L9.11 11.511L6.322 8.426a.66.66 0 0 0-.948-.038a.698.698 0 0 0-.037.971l3.29 3.64a.66.66 0 0 0 .995-.01l4.807-5.534a.698.698 0 0 0-.055-.97Z"
                      ></path>
                    </svg>
                  </div>
                </div>
                <span class="font-semibold flex-1">Security</span>
              </div>
              <div class="inner-text-content">
                <p class="text-sm text-gray-500">
                  Communications security has significantly improved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Button from '../ux/Button.vue'
import Vue from 'vue'
export default Vue.extend({
  components: { Button },
})
</script>

<style lang="postcss">
.home-banner {
  min-height: 90vh;
  background: #f5f6fa;
  @apply flex items-center;
}

.home-banner-curly-img {
  max-height: 540px;
  border-radius: 0 5rem;
}

.floating-box {
  position: absolute;
  background: white;
  padding: 0.85rem;
  border: 1px solid #eee;
  border-radius: 1rem;
  transition: background-color 0.3s, border-color 0.3s;
  @apply shadow-md;
}

.floating-box-1 {
  bottom: 4rem;
  right: -4rem;
  max-width: 240px;
  min-width: 240px;
}

.pastel-icon {
  width: 2.5rem;
  height: 2.5rem;
  @apply flex items-center justify-center rounded-md;
  background: var(--primary-light);
}

.icon-box {
  font-size: 18px;
  color: var(--primary-color);
}

.header-stat {
  @apply text-sm font-semibold;
  color: var(--primary-color);
}

.floating-box-2 {
  top: 4rem;
  left: -6rem;
  max-width: 180px;
  min-width: 180px;
}
</style>
