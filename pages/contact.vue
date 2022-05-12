<template>
  <div class="contact">
    <div class="container m-auto">
      <div class="md:flex md:flex-row page-section justify-center">
        <div
          class="contact-container-body md:w-1/3 items-center justify-center"
        >
          <h1 class="text-4xl mb-5">Talk to our Product Experts</h1>

          <div class="md:w-1/2 w-full about-implementation-banner relative">
            <div class="about-implementation-banner-img">
              <img src="@/static/svg/working.svg" alt="" />
            </div>
          </div>
        </div>
        <div class="contactForm text-gray-500 pl-5">
          <from>
            <div class="flex">
              <div class="inputBox mr-2">
                <input
                  type="text"
                  name=""
                  placeholder="First Name"
                  required="required"
                />
              </div>
              <div class="inputBox ml-2">
                <input
                  type="text"
                  name=""
                  placeholder="Last Name"
                  required="required"
                />
              </div>
            </div>
            <div class="inputBox">
              <input
                type="text"
                name=""
                placeholder="Company Name"
                required="required"
              />
            </div>
            <div class="inputBox">
              <input
                type="text"
                name=""
                placeholder=" Company Email Address"
                required="required"
              />
            </div>
            <div class="items-center input box">
              <label for="Company Size"></label>
              <select id="Company Size">
                <option value="Company Size"> Company Size</option>
                <option value="1-50">1-50</option>
                <option value="51-200">51-200</option>
                <option value="201-500">201-500</option>
                <option value="501-1000">501-1000</option>
                <option value="1001-2000">1001-2000</option>
                <option value="&gt;2000">&gt;2000</option>
              </select>
            </div>
            <div class="items-center inputBox">
              <label for="Country"></label>
              <select id="Country">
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
            </div>
            <div class="inputBox">
              <textarea
                text="text"
                required="required"
                placeholder="Your Message"
              ></textarea>
            </div>
            <div class="inputBox text-white">
              <input type="submit" name="" value="submit Request" />
            </div>
          </from>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  layout: 'IndexLayout',
})
</script>

<style>
.contact-haeder {
}
.contact-container-body h1 {
  font-size: 40px;
}

.contactForm {
  width: 40%;
  padding: 40px;
}

.contactForm .inputBox {
  position: relative;
  width: 100%;
  margin-top: 10px;
}

.contactForm .inputBox input {
  width: 100%;
  padding: 15px 0;
  font-size: 16px;
  margin: 10px 0;
}
.contactForm .inputBox textarea {
  width: 100%;
  height: 100px;
  padding: 15px 0;
  font-size: 16px;
  margin: 0;
}
.contactForm .inputBox [type='submit'] {
  widows: 100px;
  background: #703a95;
  cursor: pointer;
  padding: 10px;
  font-size: 18px;
}

.about-implementation-banner-img {
  top: 41px;
  height: 350px;
  width: 500px;
  z-index: 200;
  left: 10px;
}
select {
  width: 100%;
  padding: 12px 20px;
  margin: 8px 0;
  display: inline-block;
  padding: 15px 0;
  font-size: 16px;
  margin: 10px 0;
}
.about-implementation-banner-img img {
  @apply w-full h-full;
  object-fit: contain;
}
</style>
