<template>
  <div class="container m-auto">
    <div
      class="product-features product-features-section"
      style="margin-top: 0px"
    >
      <div class="product-features-item product-features-item-security">
        <div class="product-features-item-banner">
          <div class="product-features-item-img">
            <img src="~/assets/icons/secure-data.png" alt="security" />
          </div>
        </div>

        <div class="product-features-item-body">
          <h2>Security</h2>
          <h1 class="text-3xl mb-10">
            Data <span style="background: linear-gradient(135deg, #703a95 0%, #9700ff 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important; background-clip: text !important;">Protection</span> & Information Security
          </h1>
          <p>
            Protecting your data is important to us. Therefore, we have
            implemented and keep on developing technical measures to secure
            your data and your organization processes through the RadixHR We
            always follow the best practices based on the legal frameworks
            Like GDPR as well as the common standards and guidelines. All of
            our data transmits are encrypted using Transport Layer
            Security(TLS)
          </p>
          <ul>
            <li>
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-primary mr-2"
              />
              Encrypted through TLS
            </li>
            <li>
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-primary mr-2"
              />
              2 Layer authentication system
            </li>
            <li>
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-primary mr-2"
              />
              Enforces https
            </li>
            <li>
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-primary mr-2"
              />
              Customer owns the data
            </li>
            <li>
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-primary mr-2"
              />
              Data stored in Azure/Aws data centers
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'

export default Vue.extend({
  name: 'WhyRadixHrSecurity'
})
</script>

<style lang="postcss" scoped>
.product-features-section ul {
  @apply flex flex-wrap mt-5;
}

.product-features-section ul li {
  @apply flex items-center w-1/2 mb-4;
  font-size: 14px;
}

.product-features-item-body h2 {
  color: var(--primary-color);
  @apply text-sm font-medium mb-2 uppercase tracking-wide;
}

.product-features-item-body h1 {
  @apply text-3xl lg:text-4xl font-bold mb-6 leading-tight;
}

.product-features-item-body p {
  @apply text-gray-600 leading-7 mb-6;
}

@media screen and (max-width: 768px) {
  .product-features-section ul li {
    @apply w-full;
  }
  
  .product-features-item-body h1 {
    @apply text-2xl;
  }
}
</style>