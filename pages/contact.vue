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
    <div class="contact-details py-10 bg-gray-100">
      <div class="container m-auto">
        <div class="flex items-center">
          <div class="w-1/4">dfkgjhfd</div>
          <div class="w-1/4">dfkgjhfd</div>
          <div class="w-1/4">dfkgjhfd</div>
          <div class="w-1/4">dfkgjhfd</div>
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
</style>
