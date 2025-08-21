<template>
  <div class="community-forums">
    <CommunityForumsBanner />
    <CommunityForumsCategories />
    <CommunityForumsStats />
    <CommunityForumsFeatured />
    <CommunityForumsCTA />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import CommunityForumsBanner from '~/components/community-forums/CommunityForumsBanner.vue'
import CommunityForumsCategories from '~/components/community-forums/CommunityForumsCategories.vue'
import CommunityForumsStats from '~/components/community-forums/CommunityForumsStats.vue'
import CommunityForumsFeatured from '~/components/community-forums/CommunityForumsFeatured.vue'
import CommunityForumsCTA from '~/components/community-forums/CommunityForumsCTA.vue'

export default Vue.extend({
  name: 'CommunityForumsPage',
  layout: 'IndexLayout',
  components: {
    CommunityForumsBanner,
    CommunityForumsCategories,
    CommunityForumsStats,
    CommunityForumsFeatured,
    CommunityForumsCTA,
  },
  head() {
    return {
      title: 'Community Forums - RadixHR',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Join RadixHR community forums to connect with HR professionals, share insights, and discuss best practices.',
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'HR community, forums, discussions, HR professionals, RadixHR community',
        },
      ],
    }
  },
})
</script>

<style lang="postcss">
.community-forums {
  @apply flex flex-col;
}
</style>
