<template>
  <div class="faq-data">
    <div class="container m-auto page-section">
      <div class="section-header pricing-header xl:flex xl:items-center">
        <div class="pricing-header-caption">
          <h1>FAQ</h1>
          <p class="mb-4">
            Frequently asked questions about the platform. If you coudn't find
            the answer to your question, please contact us. We are here to help
            you at any time.
          </p>
          <ButtonVue
            ><NuxtLink to="/contact"
              ><font-awesome-icon
                class="mr-2"
                :icon="['fas', 'envelope']"
              />Contact us</NuxtLink
            ></ButtonVue
          >
        </div>
        <div class="pricing-header-banner xl:w-1/2">
          <img src="~/assets/icons/Consulting-rafiki.png" alt="" />
        </div>
      </div>
      <div class="section-body">
        <div class="product-faq-list">
          <div
            class="product-faq-list-item"
            v-for="(item, index) in faqs"
            :key="index"
          >
            <FaqCard
              :question="item.question"
              :answer="item.answer"
              :isOpen="selectedFaq === index ? true : false"
              @toggle-open="
                selectedFaq === index
                  ? (selectedFaq = -1)
                  : (selectedFaq = index)
              "
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import Vue from 'vue'
import ButtonVue from '~/components/ux/Button.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  components: {
    ButtonVue,
  },
  data() {
    return {
      faqs: [
        {
          question: 'What is the purpose of the platform?',
          answer:
            'The purpose of the platform is to provide a platform for businesses to manage their whole business process. The platform will help businesses to manage their business processes and also to communicate with each other.',
        },
        {
          question: 'How do I get started?',
          answer:
            'To get started, you need to register on the platform. You can register as a business or as a user. If you are a business, you can register as a business and then create a business profile. If you are a user, you can register as a user and then you can create a user profile.',
        },
        {
          question: 'How do I create a business profile?',
          answer:
            'To create a business profile, login to the platform and click on the “Create Business Profile” button. Fill in the required fields and click on the “Create” button. Upload your business logo and click on the “Create” button.',
        },
        {
          question: 'How do I create a user profile?',
          answer:
            'To create a user profile, you need to login to the platform. Then you can click on the “Create User Profile” button. You can then fill in the required fields and click on the “Create” button. You can then upload your profile picture and then click on the “Create” button.',
        },
        {
          question: 'How do I login?',
          answer:
            'To login, click on the “Login” button. Fill in the required fields and click on the “Login” button.',
        },
        {
          question: 'How do I logout?',
          answer:
            'To log out, you need to click on the "Logout" button.',
        },
        {
          question: 'How do I change my password?',
          answer:
            'To change your password, click on the "Change Password" button. Fill in the required fields and click on the "Change Password" button.',
        },
        {
          question: 'How do I change my email?',
          answer:
            'To change your email, you need to click on the "Change Email" button. Then you can fill in the required fields and click on the "Change Email" button.',
        },
        {
          question: 'How do I change my phone number?',
          answer:
            'To change your phone number, you need to click on the “Change Phone Number” button. Then you can fill in the required fields and click on the “Change Phone Number” button.',
        },

        {
          question: 'How do I change my profile picture?',
          answer:
            'To change your profile picture, you need to click on the “Change Profile Picture” button. Then you can upload your profile picture and then click on the “Change Profile Picture” button.',
        },
      ],
      selectedFaq: 0,
    }
  },
})
</script>
<style>

.pricing-header-caption {
  max-width: 600px;
  margin: auto;
}
</style>
