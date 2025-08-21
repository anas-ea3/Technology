<template>
  <div class="recruitment-page">
    <RecruitmentBanner />
    <RecruitmentServices />
    <RecruitmentProcess />
    <IndustriesWeServe />
    <WhyChooseUs />
    <RecruitmentContact />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import RecruitmentBanner from '~/components/recruitment/RecruitmentBanner.vue'
import RecruitmentServices from '~/components/recruitment/RecruitmentServices.vue'
import RecruitmentProcess from '~/components/recruitment/RecruitmentProcess.vue'
import IndustriesWeServe from '~/components/recruitment/IndustriesWeServe.vue'
import WhyChooseUs from '~/components/recruitment/WhyChooseUs.vue'
import RecruitmentContact from '~/components/recruitment/RecruitmentContact.vue'

export default Vue.extend({
  name: 'RecruitmentPage',
  layout: 'IndexLayout',
  components: {
    RecruitmentBanner,
    RecruitmentServices,
    RecruitmentProcess,
    IndustriesWeServe,
    WhyChooseUs,
    RecruitmentContact,
  },
  head() {
    return {
      title: 'Recruitment Services | RadixHR - Expert Talent Acquisition Solutions',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Transform your hiring process with RadixHR\'s comprehensive recruitment services. Expert talent acquisition, end-to-end recruitment solutions, and industry-specific hiring strategies for UAE businesses.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content: 'recruitment services, talent acquisition, hiring solutions, recruitment agency UAE, Dubai recruitment, software recruitment, IT recruitment, executive search, candidate screening, UAE hiring',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Recruitment Services | RadixHR - Expert Talent Acquisition Solutions',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'Transform your hiring process with RadixHR\'s comprehensive recruitment services. Expert talent acquisition and industry-specific hiring strategies for UAE businesses.',
        },
        {
          hid: 'og:type',
          property: 'og:type',
          content: 'website',
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/product/recruitment',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Recruitment Services | RadixHR - Expert Talent Acquisition Solutions',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content: 'Transform your hiring process with RadixHR\'s comprehensive recruitment services. Expert talent acquisition for UAE businesses.',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.recruitment-page {
  @apply flex flex-col;
}
</style>