<template>
  <div class="blob-inner levitate">
    <svg
      class="organic-blob"
      width="300"
      height="300"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter class="goo">
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation="10"
            result="blur"
          ></feGaussianBlur>
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="goo"
          ></feColorMatrix>
          <feComposite
            in="SourceGraphic"
            in2="goo"
            operator="atop"
          ></feComposite>
        </filter>
      </defs>
      <circle class="circle-1" cx="150" cy="145" r="100"></circle>
      <circle class="circle-2" cx="150" cy="155" r="100"></circle>
      <circle class="circle-3" cx="145" cy="150" r="100"></circle>
      <circle class="circle-4" cx="155" cy="150" r="100"></circle>
    </svg>
  </div>
</template>

<style lang="postcss">
.blob-inner {
  width: 400px;
  height: 400px;
}

.levitate {
  -webkit-animation-name: levitate;
  animation-name: levitate;
  -webkit-animation-duration: 3s;
  animation-duration: 3s;
  -webkit-animation-iteration-count: infinite;
  animation-iteration-count: infinite;
  -webkit-animation-timing-function: ease-in-out;
  animation-timing-function: ease-in-out;
}

.blob-inner svg circle,
.blob-inner svg circle {
  fill: var(--primary-light);
}

.blob-inner .circle-1 {
  -webkit-animation: from0to360-34423847 3s linear infinite;
  animation: from0to360-34423847 3s linear infinite;
  transform-origin: 145px 150px;
}

.blob-inner .circle-2 {
  -webkit-animation: from360to0-34423847 4s linear infinite;
  animation: from360to0-34423847 4s linear infinite;
  transform-origin: 155px 150px;
}

.blob-inner .circle-3 {
  -webkit-animation: from0to360-34423847 5s linear infinite;
  animation: from0to360-34423847 5s linear infinite;
  transform-origin: 150px 145px;
}

.blob-inner .circle-4 {
  -webkit-animation: from360to0-34423847 4.5s linear infinite;
  animation: from360to0-34423847 4.5s linear infinite;
  transform-origin: 150px 155px;
}

.blob-inner.is-secondary svg[data-v-34423847],
.blob-inner.is-secondary svg circle[data-v-34423847] {
  fill: var(--wrap-muted-color);
}
.blob-inner svg[data-v-34423847],
.blob-inner svg circle[data-v-34423847] {
  fill: var(--primary);
}
.blob-inner .circle-1[data-v-34423847] {
  -webkit-animation: from0to360-34423847 3s linear infinite;
  animation: from0to360-34423847 3s linear infinite;
  transform-origin: 145px 150px;
}
.blob-inner .circle-2[data-v-34423847] {
  -webkit-animation: from360to0-34423847 4s linear infinite;
  animation: from360to0-34423847 4s linear infinite;
  transform-origin: 155px 150px;
}
.blob-inner .circle-3[data-v-34423847] {
  -webkit-animation: from0to360-34423847 5s linear infinite;
  animation: from0to360-34423847 5s linear infinite;
  transform-origin: 150px 145px;
}
.blob-inner .circle-4[data-v-34423847] {
  -webkit-animation: from360to0-34423847 4.5s linear infinite;
  animation: from360to0-34423847 4.5s linear infinite;
  transform-origin: 150px 155px;
}
@-webkit-keyframes from0to360-34423847 {
  0% {
    transform: rotate(0);
  }
  to {
    transform: rotate(360deg);
  }
}
@keyframes from0to360-34423847 {
  0% {
    transform: rotate(0);
  }
  to {
    transform: rotate(360deg);
  }
}
@-webkit-keyframes from360to0-34423847 {
  0% {
    transform: rotate(360deg);
  }
  to {
    transform: rotate(0);
  }
}
@keyframes from360to0-34423847 {
  0% {
    transform: rotate(360deg);
  }
  to {
    transform: rotate(0);
  }
}
</style>
