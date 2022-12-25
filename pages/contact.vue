<template>
  <div class="contact">
    <div class="container m-auto">
      <div class="contact-form-section">
        <div class="xl:flex xl:items-center">
          <div class="xl:w-1/2 pt-10">
            <div class="contact-banner">
              <img src="~/assets/icons/contact-us.png" alt="contact-banner" />
            </div>
          </div>
          <div class="xl:w-1/2 sm:p-3">
            <div
              class="
                contact-form-card
                border border-gray-100
                shadow-md
                rounded-md
                p-5
              "
            >
              <div class="contact-form">
                <h1 class="text-2xl">Talk to our experts</h1>
                <p class="text-gray-500">
                  All you need to do is complete the form below.
                </p>
                <form action="#" class="mt-5">
                  <div class="flex items-center mb-4">
                    <input
                      type="text"
                      class="input mr-2"
                      placeholder="First Name"
                      v-model="form.firstName"
                    />
                    <input
                      type="text"
                      class="input"
                      placeholder="Last Name"
                      v-model="form.lastName"
                    />
                  </div>
                  <input
                    type="text"
                    class="input mb-4"
                    placeholder="Company Name"
                    v-model="form.companyName"
                  />
                  <input
                    type="text"
                    class="input mb-4"
                    placeholder="Company Email Address"
                    v-model="form.companyMail"
                  />

                  <input
                    type="number"
                    class="input mb-4"
                    placeholder="Contact Number"
                    v-model="form.phone"
                  />

                  <select
                    id="Company Size"
                    class="mb-4"
                    v-model="form.companySize"
                  >
                    <option value="1-50">1-50</option>
                    <option value="51-200">51-200</option>
                    <option value="201-500">201-500</option>
                    <option value="501-1000">501-1000</option>
                    <option value="1001-2000">1001-2000</option>
                    <option value="&gt;2000">&gt;2000</option>
                  </select>
                  <select id="Country" class="mb-4" v-model="form.country">
                    <option value="UAE">UAE</option>
                    <option value="Usa">USA</option>
                    <option value="Uk">UK</option>
                    <option value="Belgium">Belgium</option>
                    <option value="Gremany">Germany</option>
                    <option value="Italy">Italy</option>
                    <option value="France">France</option>
                    <option value="Others">Others</option>
                  </select>
                  <textarea
                    text="text"
                    placeholder="Your Message"
                    v-model="form.message"
                  ></textarea>
                  <p class="py-3 text-gray-500 leading-6"></p>
                  <button
                    @click="submitForm"
                    class="btn btn-primary"
                    :disabled="loading"
                  >
                    <font-awesome-icon
                      class="mr-2"
                      :icon="['fas', 'envelope']"
                    />
                    {{ loading ? 'Sending...' : 'Send Request' }}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="page-section contact-details">
        <div
          class="
            contact-details-items
            item-center
            grid grid-cols-2
            gap-5
            sm:gap-6
            lg:grid-cols-4
          "
        >
          <div>
            <div class="contact-icon">
              <a class="mr-2">
                <img
                  src="~/assets/svg/location.svg"
                  class="w-full h-full"
                  alt="location"
                />
              </a>
            </div>
            <h3>Address</h3>
            <ul>
              <li>
                PO Box 91954,
                <br />
                United Arab Emirates
                <br />
                Dubai
              </li>
            </ul>
          </div>
          <div>
            <div class="contact-icon">
              <a class="mr-2">
                <img
                  src="~/assets/svg/phone.svg"
                  class="w-full h-full"
                  alt="phone"
                />
              </a>
            </div>
            <h3>Office Numbers</h3>
            <ul>
              <li>Phone:+971 55 55 23570</li>
            </ul>
          </div>
          <div>
            <div class="contact-icon">
              <a class="mr-2">
                <img
                  src="~/assets/svg/time.svg"
                  class="w-full h-full"
                  alt="office-hours"
                />
              </a>
            </div>
            <h3>Office Hours</h3>
            <ul>
              <li>Mon-Fri,8am-5pm (MST)</li>
            </ul>
          </div>
          <div>
            <div class="contact-icon">
              <a class="mr-2">
                <img
                  src="~/assets/svg/chatbox.svg"
                  class="w-full h-full"
                  alt="chat"
                />
              </a>
            </div>
            <h3>Reach us on</h3>
            <div class="social-icons items-center">
              <div class="social-icon-icon flex items-center">
                <a
                  class="mr-2"
                  href="https://www.facebook.com/radixhrapp"
                  target="_blank"
                >
                  <img
                    src="~/assets/svg/facebook.svg"
                    class="w-full h-full"
                    alt="facebook"
                  />
                </a>
                <a
                  class="mr-2"
                  href="https://twitter.com/radix_hr"
                  target="_blank"
                >
                  <img
                    src="~/assets/svg/twitter.svg"
                    class="w-full h-full"
                    alt="twitter"
                  />
                </a>
                <a
                  class="mr-2"
                  href="https://www.instagram.com/radix_hr/"
                  target="_blank"
                >
                  <img
                    src="~/assets/svg/instagram.svg"
                    class="w-full h-full"
                    alt="instagram"
                  />
                </a>
                <a
                  href="https://www.linkedin.com/company/radix-hr"
                  target="_blank"
                  class="mr-2"
                >
                  <img
                    src="~/assets/svg/linked.svg"
                    class="w-full h-full"
                    alt="linkedin"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- <div class="product-container m-auto page-section">
        <div class="product-faq section-header text-center">
          <h1>Frequently Asked Questions</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat
            laboriosam error, repudiandae ipsa obcaecati voluptatibus fuga.
            Exercitationem est suscipit rem, cumque commodi placeat porro
            perferendis provident ipsum, quibusdam atque veniam!
          </p>
        </div>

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
      </div> -->
      <div class="page-section">
        <h1 class="text-primary text-xl p-3">Location</h1>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d1845476.4333020241!2d55.443052!3d25.389872!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1620197100389!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style="border: 0"
          allowfullscreen=""
          loading="lazy"
          class="map"
        ></iframe>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Button from '~/components/ux/Button.vue'
import FaqCard from '~/components/FaqCard.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  components: { Button, FaqCard },

  data() {
    return {
      selectedFaq: 0,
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
      form: {
        firstName: '',
        lastName: '',
        phone: '',
        companyName: '',
        companyMail: '',
        companySize: '1-50',
        country: 'UAE',
        message: '',
      },
      loading: false,
    }
  },

  methods: {
    async submitForm(e: any) {
      this.loading = true
      let errors: any = []
      e.preventDefault()
      Object.keys(this.form).map((key: any) => {
        if (!this.form && this.form[key]) errors.push({ key: key })
        return
      })

      if (errors.length > 0) {
        alert('Please fill all fields')
        return
      }

      const response = await fetch(
        'https://radixhr.in/core/contact-us/send-mail',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.form),
        }
      )

      if (response.status === 201) {
        alert(
          'Thank you for submitting your details. You will hear from us soon'
        )
      }

      this.form = {
        firstName: '',
        lastName: '',
        phone: '',
        companyName: '',
        companyMail: '',
        companySize: '1-50',
        country: 'UAE',
        message: '',
      }

      this.loading = false
    },
  },
})
</script>

<style lang="postcss">
.contact {
  padding-top: 20px;
}
.contact-form-card {
  max-width: 600px;
  margin: auto;
}

.contact-details {
  @apply shadow-md border border-gray-200 rounded-md bg-white p-14 px-10;
}

.contact-details-items {
  @apply text-gray-500 mb-2;
}
.contact-details-items h3 {
  font-size: 20px;
  margin-bottom: 10px;
  @apply mb-4 text-black;
}
.contact-icon {
  width: 30px;
}
.social-icon-icon {
  width: 150px;
}

.btn {
  color: #fff;
  @apply py-3 px-7;
  border-radius: 4px;
}

.btn-primary {
  color: #fff;
  background-color: var(--primary-color);
}
</style>
