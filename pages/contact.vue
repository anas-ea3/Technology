<template>
  <div class="contact">
    <div class="container m-auto">
      <div class="contact-form-section">
        <div class="flex items-center">
          <div class="w-1/2 pt-10">
            <div class="contact-banner">
              <img src="@/static/icons/contact-us.png" alt="" />
            </div>
          </div>
          <div class="w-1/2">
            <div
              class="contact-form-card border border-gray-100 shadow-md rounded-md p-5"
            >
              <div class="contact-form">
                <h1 class="text-2xl">Talk to our experts</h1>
                <p class="text-sm text-gray-500">
                  All you need to do is complete the form below.
                </p>
                <form action="#" class="mt-5">
                  <div class="flex items-center mb-4">
                    <input
                      type="text"
                      class="input mr-2"
                      placeholder="First Name"
                    />
                    <input type="text" class="input" placeholder="Last Name" />
                  </div>
                  <input
                    type="text"
                    class="input mb-4"
                    placeholder="Company Name"
                  />
                  <input
                    type="text"
                    class="input mb-4"
                    placeholder="Company Email Address"
                  />
                  <select id="Company Size" class="mb-4">
                    <option value="Company Size" selected>Company Size</option>
                    <option value="1-50">1-50</option>
                    <option value="51-200">51-200</option>
                    <option value="201-500">201-500</option>
                    <option value="501-1000">501-1000</option>
                    <option value="1001-2000">1001-2000</option>
                    <option value="&gt;2000">&gt;2000</option>
                  </select>
                  <select id="Country" class="mb-4">
                    <option value="Country">Country</option>
                    <option value="Usa">USA</option>
                    <option value="Uk">UK</option>
                    <option value="kerala">Kerala</option>
                    <option value="Belgium">Belgium</option>
                    <option value="Gremany">Germany</option>
                    <option value="Italy">Italy</option>
                    <option value="France">France</option>
                    <option value="Others">Others</option>
                  </select>
                  <textarea text="text" placeholder="Your Message"></textarea>
                  <p class="py-3 text-gray-500 text-sm leading-6">
                    By submitting this form I confirm that I have read the
                    privacy policy and agree with the processing of my personal
                    data for the above mentioned purposes. The consent can be
                    revoked any time.
                  </p>
                  <Button>Send Request</Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="contact-details w-full pt-10 py-10 bg-gray-100">
      <div class="m-auto container">
        <div class="contact-details-items justify-between flex mr-8">
          <div>
            <div class="contact-icon">
              <a class="mr-2">
                <img src="@/static/svg/location.svg" class="w-full h-full" />
              </a>
            </div>
            <h3>Address</h3>
            <ul>
              <li>
                335 South 560 West
                <br />
                Lindon,UT 84042-1911
                <br />
                USA
              </li>
            </ul>
          </div>
          <div>
            <div class="contact-icon">
              <a class="mr-2">
                <img src="@/static/svg/phone.svg" class="w-full h-full" />
              </a>
            </div>
            <h3>Office Numbers</h3>
            <ul>
              <li>
                Toll Free:1-856-387-9595
                <br />
                Phone:801-724-6600
              </li>
            </ul>
          </div>
          <div>
            <div class="contact-icon">
              <a class="mr-2">
                <img src="@/static/svg/time.svg" class="w-full h-full" />
              </a>
            </div>
            <h3>Office Hours</h3>
            <ul>
              <li>
                Mon-Fri,8am-5pm(MST)
                <br />
                it's 11:42 am on Thursday in Lindon.
              </li>
            </ul>
          </div>
          <div>
            <div class="contact-icon">
              <a class="mr-2">
                <img src="@/static/svg/chatbox.svg" class="w-full h-full" />
              </a>
            </div>
            <h3>Social</h3>
            <div class="social-icons items-center">
              <div class="social-icon-icon flex items-center">
                <a class="mr-2">
                  <img src="@/static/svg/facebook.svg" class="w-full h-full" />
                </a>
                <div class="mr-2">
                  <img src="@/static/svg/twitter.svg" class="w-full h-full" />
                </div>
                <div class="mr-2">
                  <img src="@/static/svg/instagram.svg" class="w-full h-full" />
                </div>
                <div class="mr-2">
                  <img src="@/static/svg/linked.svg" class="w-full h-full" />
                </div>
                <div class="mr-2">
                  <img src="@/static/svg/youtube.svg" class="w-full h-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import Button from '~/components/ux/Button.vue'
export default Vue.extend({
  layout: 'IndexLayout',
  components: { Button },
})
</script>

<style>
.contact {
  padding-top: 20px;
}
.contact-form-card {
  max-width: 600px;
  margin: auto;
}
.contact-details-items {
  @apply mb-2 text-sm text-gray-500;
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
</style>
