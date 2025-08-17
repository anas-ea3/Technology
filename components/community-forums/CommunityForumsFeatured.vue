<template>
  <section class="featured-discussions py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="inline-flex items-center px-6 py-3 rounded-full bg-gray-100 border border-gray-200 mb-6"
        >
          <font-awesome-icon
            :icon="['fas', 'fire']"
            class="text-orange-600 mr-2"
          />
          <span class="text-gray-700 font-medium">Hot Discussions</span>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Featured
          <span
            class="relative inline-block"
            style="
              background: linear-gradient(
                135deg,
                #f59e0b 0%,
                #d97706 100%
              ) !important;
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            "
          >
            Discussions
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Join the most engaging conversations happening in our community right
          now
        </p>
      </div>

      <!-- Discussions Grid -->
      <div class="grid lg:grid-cols-2 gap-8 mb-12">
        <!-- Discussion 1 -->
        <div
          class="discussion-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
        >
          <!-- Header -->
          <div class="flex items-start justify-between mb-6">
            <div class="flex items-center space-x-4">
              <img
                src="https://images.unsplash.com/photo-1494790108755-2616b056d8c2?w=48&h=48&fit=crop&crop=face"
                alt="Sarah Chen"
                class="w-12 h-12 rounded-full"
              />
              <div>
                <h4 class="font-semibold text-gray-800">Sarah Chen</h4>
                <p class="text-sm text-gray-500">HR Director • 2 hours ago</p>
              </div>
            </div>
            <div
              class="px-3 py-1 rounded-full text-xs font-medium text-white"
              style="
                background: linear-gradient(
                  135deg,
                  #3b82f6 0%,
                  #1d4ed8 100%
                ) !important;
              "
            >
              Hot Topic
            </div>
          </div>

          <!-- Content -->
          <h3
            class="text-xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300"
          >
            How to Implement Hybrid Work Policies That Actually Work?
          </h3>

          <p class="text-gray-600 mb-6 leading-relaxed">
            We're struggling with creating a hybrid work policy that balances
            flexibility with team collaboration. What frameworks have worked for
            your organizations? Looking for practical examples...
          </p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2 mb-6">
            <span
              class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
              >#RemoteWork</span
            >
            <span
              class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium"
              >#Policy</span
            >
            <span
              class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium"
              >#Leadership</span
            >
          </div>

          <!-- Footer Stats -->
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-6 text-sm text-gray-500">
              <div class="flex items-center">
                <font-awesome-icon :icon="['fas', 'comment']" class="mr-2" />
                <span>24 replies</span>
              </div>
              <div class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'heart']"
                  class="mr-2 text-red-500"
                />
                <span>89 likes</span>
              </div>
              <div class="flex items-center">
                <font-awesome-icon :icon="['fas', 'eye']" class="mr-2" />
                <span>1.2k views</span>
              </div>
            </div>
            <button
              class="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-300"
            >
              Join Discussion →
            </button>
          </div>
        </div>

        <!-- Discussion 2 -->
        <div
          class="discussion-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
        >
          <!-- Header -->
          <div class="flex items-start justify-between mb-6">
            <div class="flex items-center space-x-4">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face"
                alt="Marcus Johnson"
                class="w-12 h-12 rounded-full"
              />
              <div>
                <h4 class="font-semibold text-gray-800">Marcus Johnson</h4>
                <p class="text-sm text-gray-500">CHRO • 4 hours ago</p>
              </div>
            </div>
            <div
              class="px-3 py-1 rounded-full text-xs font-medium text-white"
              style="
                background: linear-gradient(
                  135deg,
                  #10b981 0%,
                  #059669 100%
                ) !important;
              "
            >
              Trending
            </div>
          </div>

          <!-- Content -->
          <h3
            class="text-xl font-bold text-gray-800 mb-4 group-hover:text-green-600 transition-colors duration-300"
          >
            AI in Recruitment: Game Changer or Overhyped?
          </h3>

          <p class="text-gray-600 mb-6 leading-relaxed">
            We've been testing AI-powered screening tools for 6 months. The
            results are mixed - great for efficiency but concerns about bias.
            What's your experience with AI recruitment tools?
          </p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2 mb-6">
            <span
              class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium"
              >#AI</span
            >
            <span
              class="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium"
              >#Recruitment</span
            >
            <span
              class="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-xs font-medium"
              >#Technology</span
            >
          </div>

          <!-- Footer Stats -->
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-6 text-sm text-gray-500">
              <div class="flex items-center">
                <font-awesome-icon :icon="['fas', 'comment']" class="mr-2" />
                <span>31 replies</span>
              </div>
              <div class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'heart']"
                  class="mr-2 text-red-500"
                />
                <span>67 likes</span>
              </div>
              <div class="flex items-center">
                <font-awesome-icon :icon="['fas', 'eye']" class="mr-2" />
                <span>890 views</span>
              </div>
            </div>
            <button
              class="text-green-600 hover:text-green-700 font-medium text-sm transition-colors duration-300"
            >
              Join Discussion →
            </button>
          </div>
        </div>

        <!-- Discussion 3 -->
        <div
          class="discussion-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
        >
          <!-- Header -->
          <div class="flex items-start justify-between mb-6">
            <div class="flex items-center space-x-4">
              <img
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=48&h=48&fit=crop&crop=face"
                alt="Elena Rodriguez"
                class="w-12 h-12 rounded-full"
              />
              <div>
                <h4 class="font-semibold text-gray-800">Elena Rodriguez</h4>
                <p class="text-sm text-gray-500">VP People • 6 hours ago</p>
              </div>
            </div>
            <div
              class="px-3 py-1 rounded-full text-xs font-medium text-white"
              style="
                background: linear-gradient(
                  135deg,
                  #8b5cf6 0%,
                  #7c3aed 100%
                ) !important;
              "
            >
              Expert
            </div>
          </div>

          <!-- Content -->
          <h3
            class="text-xl font-bold text-gray-800 mb-4 group-hover:text-purple-600 transition-colors duration-300"
          >
            Mental Health Support: Building Comprehensive Employee Wellness
          </h3>

          <p class="text-gray-600 mb-6 leading-relaxed">
            After implementing our new mental health initiative, we've seen a
            40% increase in usage. Here's what worked, what didn't, and key
            learnings for other organizations...
          </p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2 mb-6">
            <span
              class="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-medium"
              >#Wellness</span
            >
            <span
              class="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium"
              >#MentalHealth</span
            >
            <span
              class="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-medium"
              >#Benefits</span
            >
          </div>

          <!-- Footer Stats -->
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-6 text-sm text-gray-500">
              <div class="flex items-center">
                <font-awesome-icon :icon="['fas', 'comment']" class="mr-2" />
                <span>18 replies</span>
              </div>
              <div class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'heart']"
                  class="mr-2 text-red-500"
                />
                <span>124 likes</span>
              </div>
              <div class="flex items-center">
                <font-awesome-icon :icon="['fas', 'eye']" class="mr-2" />
                <span>650 views</span>
              </div>
            </div>
            <button
              class="text-purple-600 hover:text-purple-700 font-medium text-sm transition-colors duration-300"
            >
              Join Discussion →
            </button>
          </div>
        </div>

        <!-- Discussion 4 -->
        <div
          class="discussion-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
        >
          <!-- Header -->
          <div class="flex items-start justify-between mb-6">
            <div class="flex items-center space-x-4">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop&crop=face"
                alt="David Kim"
                class="w-12 h-12 rounded-full"
              />
              <div>
                <h4 class="font-semibold text-gray-800">David Kim</h4>
                <p class="text-sm text-gray-500">HR Manager • 8 hours ago</p>
              </div>
            </div>
            <div
              class="px-3 py-1 rounded-full text-xs font-medium text-white"
              style="
                background: linear-gradient(
                  135deg,
                  #ef4444 0%,
                  #dc2626 100%
                ) !important;
              "
            >
              Urgent
            </div>
          </div>

          <!-- Content -->
          <h3
            class="text-xl font-bold text-gray-800 mb-4 group-hover:text-red-600 transition-colors duration-300"
          >
            Performance Review Season: New Approaches to Fair Evaluations
          </h3>

          <p class="text-gray-600 mb-6 leading-relaxed">
            Traditional annual reviews aren't working. We're exploring
            continuous feedback models and skills-based assessments. What
            performance management changes have you made recently?
          </p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2 mb-6">
            <span
              class="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium"
              >#Performance</span
            >
            <span
              class="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium"
              >#Reviews</span
            >
            <span
              class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
              >#Management</span
            >
          </div>

          <!-- Footer Stats -->
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-6 text-sm text-gray-500">
              <div class="flex items-center">
                <font-awesome-icon :icon="['fas', 'comment']" class="mr-2" />
                <span>42 replies</span>
              </div>
              <div class="flex items-center">
                <font-awesome-icon
                  :icon="['fas', 'heart']"
                  class="mr-2 text-red-500"
                />
                <span>98 likes</span>
              </div>
              <div class="flex items-center">
                <font-awesome-icon :icon="['fas', 'eye']" class="mr-2" />
                <span>1.5k views</span>
              </div>
            </div>
            <button
              class="text-red-600 hover:text-red-700 font-medium text-sm transition-colors duration-300"
            >
              Join Discussion →
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom CTA -->
      <div class="text-center">
        <div
          class="inline-block p-8 rounded-2xl text-white mb-8"
          style="
            background: linear-gradient(
              135deg,
              #667eea 0%,
              #764ba2 100%
            ) !important;
          "
        >
          <h3 class="text-2xl font-bold mb-4">Start Your Own Discussion</h3>
          <p class="text-white/90 mb-6 max-w-md">
            Have a question or topic you'd like to discuss? Share it with our
            community of HR professionals.
          </p>
          <button
            class="px-8 py-3 rounded-xl font-semibold bg-white text-gray-800 hover:bg-gray-100 transition-all duration-300 hover:transform hover:scale-105"
          >
            Create New Topic
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CommunityForumsFeatured',
})
</script>

<style lang="postcss" scoped>
.discussion-card {
  position: relative;
  overflow: hidden;
}

.discussion-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #f59e0b, #d97706);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.discussion-card:hover::before {
  transform: scaleX(1);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .discussion-card {
    @apply p-6;
  }

  .discussion-card h3 {
    @apply text-lg;
  }
}
</style>
