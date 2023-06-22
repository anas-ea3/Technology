<template>
  <section class="bg-white dark:bg-gray-900">
    <div
      class="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16"
      style="display: flex; flex-direction: column; align-items: center"
    >
      <img
        width="350"
        src="https://rxhr-dev-space.fra1.digitaloceanspaces.com/website-assets%2Fradix-logo-horizontal.png"
      />
      <h1 class="mt-10 text-4xl font-semibold leading-none text-primary">
        Help Center
      </h1>
    </div>

    <div class="mb-8 font-normal text-gray-500 sm:px-16 lg:px-48">
      <div class="flex flex-wrap -mx-2">
        <!-- Left column -->
        <div class="w-full md:w-2/3 px-2">
          <div class="mb-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <div
              v-for="(item, index) in faqQuestions"
              :key="index"
              class="mb-4"
            >
              <div class="flex items-start">
                <div class="flex-shrink-0">
                  <span
                    class="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary text-white font-bold"
                    >{{ index + 1 }}</span
                  >
                </div>
                <div class="ml-4">
                  <h3 class="text-base font-medium text-gray-900">
                    {{ item.question }}
                  </h3>
                  <p class="mt-1 text-sm text-gray-600">{{ item.answer }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="mb-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4">
              Contact Support
            </h2>
            <p class="mb-4">
              If you can't find the answer to your question in the help center,
              please contact our support team:
            </p>
            <div
              class="flex items-center"
              style="justify-content: space-between"
            >
              <div>
                <div class="flex items-center">
                  <img
                    src="~/assets/svg/phone.svg"
                    class="h-6 w-6 text-gray-400 mr-2"
                    alt="phone"
                  />
                  <a
                    href="tel:+1234567890"
                    class="text-primary hover:text-primary-dark"
                    >+971 55 55 23570</a
                  >
                </div>
                <div class="flex items-center mt-2">
                  <img
                    src="~/assets/svg/chatbox.svg"
                    class="h-6 w-6 text-gray-400 mr-2"
                    alt="chat"
                  />
                  <a
                    href="mailto:support@radixhr.com"
                    class="text-primary hover:text-primary-dark"
                    >info@radixhr.com</a
                  >
                </div>
              </div>
              <Button>
                <a href="https://help.radixhr.com/"
                  ><font-awesome-icon
                    class="mr-1"
                    :icon="['fas', 'arrow-right']"
                  />
                  View documentation</a
                >
              </Button>
            </div>
          </div>
        </div>
        <!-- Right column -->
        <div class="w-full md:w-1/3 px-2">
          <div class="mb-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4">
              Featured Articles
            </h2>
            <div
              v-for="(article, index) in featuredArticles"
              :key="index"
              class="mb-4"
            >
              <div class="flex items-start">
                <div class="flex-shrink-0">
                  <img
                    :src="article.imageUrl"
                    alt="Article image"
                    class="h-16 w-16 object-cover rounded-full shadow-md"
                  />
                </div>
                <div class="ml-4">
                  <h3 class="text-lg font-medium text-gray-900">
                    {{ article.title }}
                  </h3>
                  <p class="text-gray-600">{{ article.description }}</p>
                  <a :href="article.url" class="text-blue-500 hover:underline"
                    >Read more</a
                  >
                </div>
              </div>
            </div>
            <div>
              <h2 class="text-xl font-bold text-gray-900 mb-4">
                Popular Topics
              </h2>
              <ul class="list-disc pl-4">
                <li>
                  <a
                    href="#"
                    class="text-base font-medium text-gray-900 hover:text-gray-700"
                    >Leave management</a
                  >
                </li>
                <li>
                  <a
                    href="#"
                    class="text-base font-medium text-gray-900 hover:text-gray-700"
                    >Payroll processing</a
                  >
                </li>
                <li>
                  <a
                    href="#"
                    class="text-base font-medium text-gray-900 hover:text-gray-700"
                    >Employee onboarding</a
                  >
                </li>
                <li>
                  <a
                    href="#"
                    class="text-base font-medium text-gray-900 hover:text-gray-700"
                    >Benefits administration</a
                  >
                </li>
                <li>
                  <a
                    href="#"
                    class="text-base font-medium text-gray-900 hover:text-gray-700"
                    >Time and attendance</a
                  >
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
import Vue from 'vue'
import Button from '~/components/ux/Button.vue'
export default Vue.extend({
  data() {
    return {
      featuredArticles: [
        {
          title: 'How to Conduct Effective Performance Reviews',
          date: 'May 10, 2022',
          imageUrl:
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK0gq8pOVuPBpE0PQXTeshGlXGqhF4TEXDuO_uOsKNSIwakMPEOXeYkkuNULtiJgI_mt8&usqp=CAU',
        },
        {
          title: 'The Importance of Employee Engagement',
          date: 'April 22, 2022',
          imageUrl:
            'https://cms-assets.recognizeapp.com/wp-content/uploads/2022/10/15045824/shutterstock_1926916745-scaled.jpg',
        },
        {
          title: 'Maximizing Your HR Technology Investment',
          date: 'March 31, 2022',
          imageUrl:
            'https://www.figtreecapitalventures.com/wp-content/uploads/2019/03/EMERGING-TECHNOLOGIES.jpg',
        },
      ],
      faqQuestions: [
        {
          question: 'What is RadixHR?',
          answer:
            'RadixHR is an HR software that helps manage HR processes such as payroll processing, leave management, employee onboarding, and more.',
        },
        {
          question: 'How can I sign up for RadixHR?',
          answer:
            "You can sign up for RadixHR by visiting our website and clicking the 'Sign Up' button on the homepage.",
        },
        {
          question: 'What kind of support do you offer?',
          answer:
            'We offer 24/7 support via phone, email, and live chat to help you with any issues or questions you may have.',
        },
        {
          question: 'Is my data secure with RadixHR?',
          answer:
            'Yes, we take data security very seriously and use industry-standard security measures to protect your data.',
        },
        {
          question: 'Can I try RadixHR before committing to a subscription?',
          answer:
            'Yes, we offer a free trial period so you can test out our software before committing to a subscription.',
        },
      ],
    }
  },
  components: { Button },
})
</script>
