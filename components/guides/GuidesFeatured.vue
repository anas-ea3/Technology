<template>
  <div class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Featured Guides</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Our most popular and comprehensive guides to help you succeed with HR management
        </p>
      </div>
      
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Featured Guide 1 -->
        <div class="featured-guide-card group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
          <div class="featured-image-container">
            <div class="featured-image"
                 style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;">
              <div class="image-overlay">
                <font-awesome-icon :icon="['fas', 'user-plus']" class="text-white text-4xl" />
              </div>
            </div>
            <div class="featured-badge">
              <span class="badge-text">Most Popular</span>
            </div>
          </div>
          
          <div class="featured-content p-8 flex-1 flex flex-col">
            <div class="featured-meta mb-4">
              <span class="meta-category">Getting Started</span>
              <span class="meta-divider">•</span>
              <span class="meta-time">15 min read</span>
            </div>
            
            <h3 class="featured-title text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
              Complete Employee Onboarding Guide
            </h3>
            
            <p class="featured-description text-gray-600 mb-6 leading-relaxed">
              Learn how to create a seamless onboarding experience that gets new employees 
              productive quickly while ensuring compliance and building engagement from day one.
            </p>
            
            <div class="featured-highlights mb-6">
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Step-by-step process</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Templates included</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Compliance checklist</span>
              </div>
            </div>
            
            <div class="featured-stats mb-6">
              <div class="stat-item">
                <div class="stat-number">4.9</div>
                <div class="stat-label">Rating</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">2.3k</div>
                <div class="stat-label">Readers</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">98%</div>
                <div class="stat-label">Helpful</div>
              </div>
            </div>
            
            <button class="featured-button w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 group mt-auto"
                    style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important; color: white;">
              Read Complete Guide
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <!-- Featured Guide 2 -->
        <div class="featured-guide-card group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
          <div class="featured-image-container">
            <div class="featured-image"
                 style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;">
              <div class="image-overlay">
                <font-awesome-icon :icon="['fas', 'chart-line']" class="text-white text-4xl" />
              </div>
            </div>
            <div class="featured-badge trending">
              <span class="badge-text">Trending</span>
            </div>
          </div>
          
          <div class="featured-content p-8 flex-1 flex flex-col">
            <div class="featured-meta mb-4">
              <span class="meta-category">Performance</span>
              <span class="meta-divider">•</span>
              <span class="meta-time">12 min read</span>
            </div>
            
            <h3 class="featured-title text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">
              Performance Management Mastery
            </h3>
            
            <p class="featured-description text-gray-600 mb-6 leading-relaxed">
              Master the art of performance management with proven strategies for setting goals, 
              conducting reviews, and driving employee development that delivers results.
            </p>
            
            <div class="featured-highlights mb-6">
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Goal setting framework</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Review templates</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Development plans</span>
              </div>
            </div>
            
            <div class="featured-stats mb-6">
              <div class="stat-item">
                <div class="stat-number">4.8</div>
                <div class="stat-label">Rating</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">1.8k</div>
                <div class="stat-label">Readers</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">95%</div>
                <div class="stat-label">Helpful</div>
              </div>
            </div>
            
            <button class="featured-button w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 group mt-auto"
                    style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important; color: white;">
              Read Complete Guide
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <!-- Featured Guide 3 -->
        <div class="featured-guide-card group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col">
          <div class="featured-image-container">
            <div class="featured-image"
                 style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;">
              <div class="image-overlay">
                <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-white text-4xl" />
              </div>
            </div>
            <div class="featured-badge essential">
              <span class="badge-text">Essential</span>
            </div>
          </div>
          
          <div class="featured-content p-8 flex-1 flex flex-col">
            <div class="featured-meta mb-4">
              <span class="meta-category">Compliance</span>
              <span class="meta-divider">•</span>
              <span class="meta-time">20 min read</span>
            </div>
            
            <h3 class="featured-title text-2xl font-bold text-gray-900 mb-4 group-hover:text-yellow-600 transition-colors">
              HR Compliance Made Simple
            </h3>
            
            <p class="featured-description text-gray-600 mb-6 leading-relaxed">
              Navigate complex HR compliance requirements with confidence. This comprehensive 
              guide covers everything from labor laws to documentation best practices.
            </p>
            
            <div class="featured-highlights mb-6">
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Legal requirements</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Audit preparation</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
                <span class="text-sm text-gray-600">Risk mitigation</span>
              </div>
            </div>
            
            <div class="featured-stats mb-6">
              <div class="stat-item">
                <div class="stat-number">4.9</div>
                <div class="stat-label">Rating</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">3.1k</div>
                <div class="stat-label">Readers</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">99%</div>
                <div class="stat-label">Helpful</div>
              </div>
            </div>
            
            <button class="featured-button w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 group mt-auto"
                    style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important; color: white;">
              Read Complete Guide
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuidesFeatured',
})
</script>

<style lang="postcss" scoped>
/* Featured Guide Cards */
.featured-guide-card {
  @apply transition-all duration-300;
}

.featured-guide-card:hover {
  transform: translateY(-8px);
}

/* Featured Image */
.featured-image-container {
  @apply relative;
}

.featured-image {
  @apply w-full h-48 flex items-center justify-center relative;
}

.image-overlay {
  @apply absolute inset-0 flex items-center justify-center;
  background: rgba(0, 0, 0, 0.1);
}

.featured-badge {
  @apply absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold;
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important;
  color: white;
}

.featured-badge.trending {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;
}

.featured-badge.essential {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;
}

/* Featured Content */
.featured-meta {
  @apply flex items-center text-sm text-gray-500;
}

.meta-category {
  @apply font-medium;
}

.meta-divider {
  @apply mx-2;
}

.featured-title {
  @apply transition-colors duration-300;
}

.featured-highlights {
  @apply space-y-2;
}

.highlight-item {
  @apply flex items-center;
}

/* Featured Stats */
.featured-stats {
  @apply flex justify-between items-center;
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply text-lg font-bold text-gray-900;
}

.stat-label {
  @apply text-xs text-gray-500;
}

/* Featured Button */
.featured-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .featured-stats {
    flex-direction: column;
    gap: 1rem;
  }

  .stat-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
}
</style>