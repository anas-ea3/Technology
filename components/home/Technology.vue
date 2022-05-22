<template>
  <div class="home-technology page-section">
    <div class="container m-auto flex items-center">
      <div class="home-technology-left text-white">
        <div class="product-features-section-body">
          <h2>Technology</h2>
          <h1>Technologies we use to enhance your business</h1>
          <p>
            RadixHR makes more strengthens your management efficiency with its
            latest technology. Following functional specifications are included
            in the product. RadixHR makes more strengthens your management
            efficiency with its latest technology. Following functional
            specifications are included in the product.
          </p>
        </div>
      </div>
      <div class="home-technology-right">
        <div class="home-technology-right-img">
          <img
            src="@/static/creator-feature-3.svg"
            class="h-full w-full"
            alt=""
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="postcss">
.home-technology {
  background-color: var(--primary-color);
  padding: 0;
}

.home-technology-right {
  @apply w-1/2;
}

.home-technology-right-img {
  width: 700px;
  height: 700px;
}

.home-technology h2 {
  @apply text-lg;
  font-weight: 500;
}

.home-technology h1 {
  @apply text-4xl mb-14;
  font-weight: 500;
}

.home-technology p {
  @apply text-base leading-7 mb-5;
}
</style>
