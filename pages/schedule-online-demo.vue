<template>
  <div class="schedule-demo">
    <div class="container m-auto">
      <div class="product-features-section-item">
        <div class="product-features-section-item-right relative">
          <div class="product-features-section-wrapper">
            <BackgroundBanner />
          </div>
          <img src="~/assets/meeting-feature-1.png" alt="schedule-demo" />
        </div>
        <div class="product-features-section-item-left">
          <div class="product-features-section-body">
            <h2>Scheulde Demo</h2>
            <h1>Schedule your online demo</h1>
            <form action="#" class="mt-5">
              <input type="text" class="input mb-4" placeholder="Fullname" />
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
              <input
                type="date"
                class="input mb-4"
                placeholder="Preffered Date"
              />
              <input
                type="time"
                class="input mb-4"
                placeholder="Preffered Time"
              />
              <textarea text="text" placeholder="Your Message"></textarea>
              <p class="py-3 text-gray-500 leading-6">
                By submitting this form I confirm that I have read the privacy
                policy and agree with the processing of my personal data for the
                above mentioned purposes. The consent can be revoked any time.
              </p>
              <Button>Send Request</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import BackgroundBanner from '~/components/BackgroundBanner.vue'
import Button from '~/components/ux/Button.vue'

export default Vue.extend({
  layout: 'IndexLayout',
  components: {
    BackgroundBanner,
    Button,
  },
})
</script>

<style lang="postcss">
.schedule-demo {
  min-height: 700px;
  padding: 60px 0px;
  @apply flex items-center justify-center;
}
</style>
