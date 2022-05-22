<template>
  <div class="home">
    <HomeBanner />
    <ClientLogos />
    <Features />
    <Product />
    <Technology />
    <div class="page-section">
      <div class="container m-auto">
        <div class="product-faq-list mt-20">
          <div
            class="product-faq-list-item"
            v-for="(item, index) in faqs"
            :key="index"
          >
            <FaqCard
              :question="item.question"
              :answer="item.answer"
              :isOpen="selectedFaq === index ? true : false"
              @toggle-open="selectedFaq = index"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import HomeBanner from '~/components/home/HomeBanner.vue'
import ClientLogos from '~/components/home/ClientLogos.vue'
import Features from '~/components/home/Features.vue'
import Product from '~/components/home/Product.vue'
import Technology from '~/components/home/Technology.vue'

export default Vue.extend({
  name: 'IndexPage',
  layout: 'IndexLayout',
  components: { HomeBanner, ClientLogos, Features, Product, Technology },
  data() {
    return {
      faqs: [
        {
          question: 'What is payroll?',
          answer:
            'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat laboriosam error, repudiandae ipsa obcaecati voluptatibus fuga. Exercitationem est suscipit rem, cumque commodi placeat porro perferendis provident ipsum, quibusdam atque veniam!',
        },
        {
          question: 'How to create payroll?',
          answer:
            'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat laboriosam error, repudiandae ipsa obcaecati voluptatibus fuga. Exercitationem est suscipit rem, cumque commodi placeat porro perferendis provident ipsum, quibusdam atque veniam!',
        },
        {
          question: 'How to process payroll?',
          answer:
            'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat laboriosam error, repudiandae ipsa obcaecati voluptatibus fuga. Exercitationem est suscipit rem, cumque commodi placeat porro perferendis provident ipsum, quibusdam atque veniam!',
        },
        {
          question: 'How to Use RadixHR  Payroll?',
          answer:
            'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat laboriosam error, repudiandae ipsa obcaecati voluptatibus fuga. Exercitationem est suscipit rem, cumque commodi placeat porro perferendis provident ipsum, quibusdam atque veniam!',
        },
        {
          question: 'What is payroll?',
          answer:
            'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat laboriosam error, repudiandae ipsa obcaecati voluptatibus fuga. Exercitationem est suscipit rem, cumque commodi placeat porro perferendis provident ipsum, quibusdam atque veniam!',
        },
      ],
      selectedFaq: null,
    }
  },
})
</script>
