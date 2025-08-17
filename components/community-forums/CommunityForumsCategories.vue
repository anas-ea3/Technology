<template>
  <section class="forum-categories py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="inline-flex items-center px-6 py-3 rounded-full bg-white border border-gray-200 mb-6"
        >
          <font-awesome-icon
            :icon="['fas', 'layer-group']"
            class="text-blue-600 mr-2"
          />
          <span class="text-gray-700 font-medium">Forum Categories</span>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Explore
          <span
            class="relative inline-block"
            style="
              background: linear-gradient(
                135deg,
                #3b82f6 0%,
                #9333ea 100%
              ) !important;
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            "
          >
            Discussion Topics
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Find the perfect community for your interests and expertise level
        </p>
      </div>

      <!-- Categories Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- HR Best Practices -->
        <div
          class="category-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
        >
          <div class="flex items-center mb-6">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center mr-4"
              style="
                background: linear-gradient(
                  135deg,
                  #3b82f6 0%,
                  #1d4ed8 100%
                ) !important;
              "
            >
              <font-awesome-icon
                :icon="['fas', 'lightbulb']"
                class="text-white text-2xl"
              />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800">HR Best Practices</h3>
              <p class="text-sm text-gray-500">2,450 discussions</p>
            </div>
          </div>

          <p class="text-gray-600 mb-6 leading-relaxed">
            Share and discover proven strategies, innovative approaches, and
            industry standards that drive HR excellence.
          </p>

          <div class="flex items-center justify-between">
            <div class="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1494790108755-2616b056d8c2?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <div
                class="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600"
              >
                +23
              </div>
            </div>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="text-blue-600 group-hover:translate-x-1 transition-transform duration-300"
            />
          </div>
        </div>

        <!-- Policy & Compliance -->
        <div
          class="category-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
        >
          <div class="flex items-center mb-6">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center mr-4"
              style="
                background: linear-gradient(
                  135deg,
                  #10b981 0%,
                  #059669 100%
                ) !important;
              "
            >
              <font-awesome-icon
                :icon="['fas', 'gavel']"
                class="text-white text-2xl"
              />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800">
                Policy & Compliance
              </h3>
              <p class="text-sm text-gray-500">1,890 discussions</p>
            </div>
          </div>

          <p class="text-gray-600 mb-6 leading-relaxed">
            Navigate complex regulations, stay compliant, and discuss policy
            implementations with legal experts.
          </p>

          <div class="flex items-center justify-between">
            <div class="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <div
                class="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600"
              >
                +15
              </div>
            </div>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="text-green-600 group-hover:translate-x-1 transition-transform duration-300"
            />
          </div>
        </div>

        <!-- Technology & Tools -->
        <div
          class="category-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
        >
          <div class="flex items-center mb-6">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center mr-4"
              style="
                background: linear-gradient(
                  135deg,
                  #8b5cf6 0%,
                  #7c3aed 100%
                ) !important;
              "
            >
              <font-awesome-icon
                :icon="['fas', 'laptop-code']"
                class="text-white text-2xl"
              />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800">
                Technology & Tools
              </h3>
              <p class="text-sm text-gray-500">3,120 discussions</p>
            </div>
          </div>

          <p class="text-gray-600 mb-6 leading-relaxed">
            Explore HR tech solutions, software integrations, and digital
            transformation strategies.
          </p>

          <div class="flex items-center justify-between">
            <div class="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <div
                class="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600"
              >
                +31
              </div>
            </div>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="text-purple-600 group-hover:translate-x-1 transition-transform duration-300"
            />
          </div>
        </div>

        <!-- Employee Engagement -->
        <div
          class="category-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
        >
          <div class="flex items-center mb-6">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center mr-4"
              style="
                background: linear-gradient(
                  135deg,
                  #f59e0b 0%,
                  #d97706 100%
                ) !important;
              "
            >
              <font-awesome-icon
                :icon="['fas', 'heart']"
                class="text-white text-2xl"
              />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800">
                Employee Engagement
              </h3>
              <p class="text-sm text-gray-500">1,650 discussions</p>
            </div>
          </div>

          <p class="text-gray-600 mb-6 leading-relaxed">
            Build stronger teams through engagement strategies, culture
            building, and employee satisfaction initiatives.
          </p>

          <div class="flex items-center justify-between">
            <div class="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <div
                class="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600"
              >
                +18
              </div>
            </div>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="text-orange-600 group-hover:translate-x-1 transition-transform duration-300"
            />
          </div>
        </div>

        <!-- Q&A Forum -->
        <div
          class="category-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
        >
          <div class="flex items-center mb-6">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center mr-4"
              style="
                background: linear-gradient(
                  135deg,
                  #ef4444 0%,
                  #dc2626 100%
                ) !important;
              "
            >
              <font-awesome-icon
                :icon="['fas', 'question-circle']"
                class="text-white text-2xl"
              />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800">Q&A Forum</h3>
              <p class="text-sm text-gray-500">4,200 discussions</p>
            </div>
          </div>

          <p class="text-gray-600 mb-6 leading-relaxed">
            Get quick answers to specific HR questions from experienced
            professionals and industry experts.
          </p>

          <div class="flex items-center justify-between">
            <div class="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <div
                class="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600"
              >
                +42
              </div>
            </div>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="text-red-600 group-hover:translate-x-1 transition-transform duration-300"
            />
          </div>
        </div>

        <!-- Career Development -->
        <div
          class="category-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
        >
          <div class="flex items-center mb-6">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center mr-4"
              style="
                background: linear-gradient(
                  135deg,
                  #06b6d4 0%,
                  #0891b2 100%
                ) !important;
              "
            >
              <font-awesome-icon
                :icon="['fas', 'chart-line']"
                class="text-white text-2xl"
              />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-800">
                Career Development
              </h3>
              <p class="text-sm text-gray-500">1,340 discussions</p>
            </div>
          </div>

          <p class="text-gray-600 mb-6 leading-relaxed">
            Advance your HR career with mentorship, skill development, and
            professional growth discussions.
          </p>

          <div class="flex items-center justify-between">
            <div class="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1488508872907-592763824245?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=32&h=32&fit=crop&crop=face"
                alt="User"
                class="w-8 h-8 rounded-full border-2 border-white"
              />
              <div
                class="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600"
              >
                +13
              </div>
            </div>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="text-cyan-600 group-hover:translate-x-1 transition-transform duration-300"
            />
          </div>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="text-center mt-16">
        <button
          class="px-8 py-4 rounded-xl font-semibold text-lg text-white transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl"
          style="
            background: linear-gradient(
              135deg,
              #3b82f6 0%,
              #9333ea 100%
            ) !important;
          "
        >
          View All Categories
        </button>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CommunityForumsCategories',
})
</script>

<style lang="postcss" scoped>
.category-card {
  position: relative;
  overflow: hidden;
}

.category-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #3b82f6, #9333ea);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.category-card:hover::before {
  transform: scaleX(1);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .category-card {
    @apply p-6;
  }
}
</style>
