<template>
  <section class="featured-articles-section py-20 lg:py-32 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-600 text-sm font-medium mb-6"
        >
          <font-awesome-icon :icon="['fas', 'star']" class="mr-2" />
          Featured Content
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
          Essential
          <span
            class="relative inline-block"
            style="
              background: linear-gradient(135deg, #059669, #10b981) !important;
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            "
          >
            Legal Resources
          </span>
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover our most comprehensive and frequently accessed legal guides,
          statutory requirements, and compliance resources curated by legal
          experts.
        </p>
      </div>

      <!-- Featured Articles Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        <!-- Featured Article 1: UAE Labor Law Guide -->
        <article class="featured-article-card large-card">
          <div class="article-image-container">
            <img
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
              alt="UAE Labor Law Comprehensive Guide"
              class="article-image"
            />
            <div class="article-overlay">
              <div class="article-category-badge labor-law-badge">
                Labor Law
              </div>
              <div class="article-read-time">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                15 min read
              </div>
            </div>
          </div>
          <div class="article-content">
            <div class="article-meta">
              <span class="article-date">Updated March 15, 2024</span>
              <div class="article-tags">
                <span class="article-tag">Essential</span>
                <span class="article-tag">Comprehensive</span>
              </div>
            </div>
            <h3 class="article-title">
              Complete Guide to UAE Labor Law: Rights, Obligations & Best
              Practices
            </h3>
            <p class="article-excerpt">
              Comprehensive overview of UAE Federal Law No. 8 of 1980, covering
              employee rights, employer obligations, contract requirements,
              working hours, overtime calculations, and termination procedures
              with practical examples.
            </p>
            <div class="article-footer">
              <div class="article-author">
                <div class="author-avatar">
                  <font-awesome-icon :icon="['fas', 'user-tie']" />
                </div>
                <div>
                  <div class="author-name">Legal Expert Team</div>
                  <div class="author-title">Employment Law Specialists</div>
                </div>
              </div>
              <button class="article-read-btn">
                Read Guide
                <font-awesome-icon
                  :icon="['fas', 'arrow-right']"
                  class="ml-2"
                />
              </button>
            </div>
          </div>
        </article>

        <!-- Featured Article 2: VAT Compliance -->
        <article class="featured-article-card large-card">
          <div class="article-image-container">
            <img
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
              alt="VAT Compliance and Registration Guide"
              class="article-image"
            />
            <div class="article-overlay">
              <div class="article-category-badge tax-badge">Tax Law</div>
              <div class="article-read-time">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                12 min read
              </div>
            </div>
          </div>
          <div class="article-content">
            <div class="article-meta">
              <span class="article-date">Updated March 10, 2024</span>
              <div class="article-tags">
                <span class="article-tag">New</span>
                <span class="article-tag">Critical</span>
              </div>
            </div>
            <h3 class="article-title">
              VAT Registration & Compliance: Complete Business Guide for UAE
            </h3>
            <p class="article-excerpt">
              Step-by-step guide to VAT registration thresholds, filing
              requirements, input tax recovery, zero-rated supplies, and penalty
              avoidance strategies for businesses operating in the UAE.
            </p>
            <div class="article-footer">
              <div class="article-author">
                <div class="author-avatar">
                  <font-awesome-icon :icon="['fas', 'calculator']" />
                </div>
                <div>
                  <div class="author-name">Tax Advisory Team</div>
                  <div class="author-title">Certified Tax Consultants</div>
                </div>
              </div>
              <button class="article-read-btn">
                Read Guide
                <font-awesome-icon
                  :icon="['fas', 'arrow-right']"
                  class="ml-2"
                />
              </button>
            </div>
          </div>
        </article>
      </div>

      <!-- Additional Featured Articles -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        <!-- Article 3: Gratuity Calculation -->
        <article class="featured-article-card">
          <div class="article-image-container">
            <img
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
              alt="End of Service Gratuity Calculation"
              class="article-image"
            />
            <div class="article-overlay">
              <div class="article-category-badge employment-badge">
                Employment
              </div>
              <div class="article-read-time">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                8 min read
              </div>
            </div>
          </div>
          <div class="article-content">
            <div class="article-meta">
              <span class="article-date">March 8, 2024</span>
            </div>
            <h3 class="article-title">
              End of Service Gratuity: Calculation Formula & Examples
            </h3>
            <p class="article-excerpt">
              Complete guide to calculating end of service benefits under UAE
              labor law with practical examples and common scenarios.
            </p>
            <button class="article-read-btn-small">
              Read More
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1" />
            </button>
          </div>
        </article>

        <!-- Article 4: Employment Visa -->
        <article class="featured-article-card">
          <div class="article-image-container">
            <img
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
              alt="Employment Visa Requirements UAE"
              class="article-image"
            />
            <div class="article-overlay">
              <div class="article-category-badge visa-badge">Immigration</div>
              <div class="article-read-time">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                10 min read
              </div>
            </div>
          </div>
          <div class="article-content">
            <div class="article-meta">
              <span class="article-date">March 5, 2024</span>
            </div>
            <h3 class="article-title">
              Employment Visa Process: Requirements & Documentation
            </h3>
            <p class="article-excerpt">
              Step-by-step process for obtaining employment visas, required
              documents, processing times, and common challenges.
            </p>
            <button class="article-read-btn-small">
              Read More
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1" />
            </button>
          </div>
        </article>

        <!-- Article 5: Maternity Leave -->
        <article class="featured-article-card">
          <div class="article-image-container">
            <img
              src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
              alt="Maternity Leave Rights UAE"
              class="article-image"
            />
            <div class="article-overlay">
              <div class="article-category-badge benefits-badge">Benefits</div>
              <div class="article-read-time">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                6 min read
              </div>
            </div>
          </div>
          <div class="article-content">
            <div class="article-meta">
              <span class="article-date">March 3, 2024</span>
            </div>
            <h3 class="article-title">
              Maternity Leave Benefits: Rights & Employer Obligations
            </h3>
            <p class="article-excerpt">
              Comprehensive guide to maternity leave entitlements, pay
              calculations, and employer responsibilities under UAE law.
            </p>
            <button class="article-read-btn-small">
              Read More
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1" />
            </button>
          </div>
        </article>

        <!-- Article 6: WPS Compliance -->
        <article class="featured-article-card">
          <div class="article-image-container">
            <img
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
              alt="WPS Wage Protection System"
              class="article-image"
            />
            <div class="article-overlay">
              <div class="article-category-badge compliance-badge">
                Compliance
              </div>
              <div class="article-read-time">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                9 min read
              </div>
            </div>
          </div>
          <div class="article-content">
            <div class="article-meta">
              <span class="article-date">March 1, 2024</span>
            </div>
            <h3 class="article-title">
              WPS Compliance: Wage Protection System Requirements
            </h3>
            <p class="article-excerpt">
              Understanding the Wage Protection System (WPS) requirements,
              registration process, and compliance obligations for UAE
              employers.
            </p>
            <button class="article-read-btn-small">
              Read More
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-1" />
            </button>
          </div>
        </article>
      </div>

      <!-- Featured Resources Section -->
      <div class="featured-resources">
        <div
          class="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-100"
          style="
            background: linear-gradient(
              135deg,
              #f8fafc 0%,
              #ffffff 50%,
              #f1f5f9 100%
            ) !important;
          "
        >
          <div class="text-center mb-8">
            <h3 class="text-3xl font-bold text-gray-900 mb-4">
              Most Downloaded Resources
            </h3>
            <p class="text-gray-600 max-w-2xl mx-auto">
              Access our most popular legal templates, checklists, and forms
              used by HR professionals across the UAE.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <!-- Resource 1: Employment Contract Template -->
            <div class="resource-card">
              <div class="resource-icon contract-icon">
                <font-awesome-icon :icon="['fas', 'file-contract']" />
              </div>
              <h4 class="font-bold text-gray-900 mb-2">
                Employment Contract Template
              </h4>
              <p class="text-gray-600 text-sm mb-4">
                Compliant employment contract template with all UAE legal
                requirements.
              </p>
              <div class="resource-stats mb-3">
                <span class="text-xs text-green-600 font-medium"
                  >2.4K downloads</span
                >
              </div>
              <button class="resource-download-btn">
                <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
                Download
              </button>
            </div>

            <!-- Resource 2: Leave Policy Template -->
            <div class="resource-card">
              <div class="resource-icon policy-icon">
                <font-awesome-icon :icon="['fas', 'clipboard-list']" />
              </div>
              <h4 class="font-bold text-gray-900 mb-2">
                Leave Policy Template
              </h4>
              <p class="text-gray-600 text-sm mb-4">
                Comprehensive leave policy template covering all types of leave.
              </p>
              <div class="resource-stats mb-3">
                <span class="text-xs text-green-600 font-medium"
                  >1.8K downloads</span
                >
              </div>
              <button class="resource-download-btn">
                <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
                Download
              </button>
            </div>

            <!-- Resource 3: Compliance Checklist -->
            <div class="resource-card">
              <div class="resource-icon checklist-icon">
                <font-awesome-icon :icon="['fas', 'tasks']" />
              </div>
              <h4 class="font-bold text-gray-900 mb-2">Compliance Checklist</h4>
              <p class="text-gray-600 text-sm mb-4">
                Monthly and annual compliance checklist for UAE businesses.
              </p>
              <div class="resource-stats mb-3">
                <span class="text-xs text-green-600 font-medium"
                  >3.1K downloads</span
                >
              </div>
              <button class="resource-download-btn">
                <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
                Download
              </button>
            </div>

            <!-- Resource 4: Salary Certificate Format -->
            <div class="resource-card">
              <div class="resource-icon certificate-icon">
                <font-awesome-icon :icon="['fas', 'certificate']" />
              </div>
              <h4 class="font-bold text-gray-900 mb-2">
                Salary Certificate Format
              </h4>
              <p class="text-gray-600 text-sm mb-4">
                Standard salary certificate format for visa and loan
                applications.
              </p>
              <div class="resource-stats mb-3">
                <span class="text-xs text-green-600 font-medium"
                  >1.5K downloads</span
                >
              </div>
              <button class="resource-download-btn">
                <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'FeaturedArticles',
})
</script>

<style lang="postcss" scoped>
/* Featured Article Cards */
.featured-article-card {
  @apply bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2;
}

.large-card {
  @apply flex flex-col lg:flex-row;
}

.large-card .article-image-container {
  @apply lg:w-2/5;
}

.large-card .article-content {
  @apply lg:w-3/5 p-6 lg:p-8;
}

.article-image-container {
  @apply relative overflow-hidden;
  height: 250px;
}

.large-card .article-image-container {
  @apply lg:h-auto;
}

.article-image {
  @apply w-full h-full object-cover transition-transform duration-500;
}

.featured-article-card:hover .article-image {
  transform: scale(1.05);
}

.article-overlay {
  @apply absolute top-4 left-4 right-4 flex items-start justify-between;
}

.article-category-badge {
  @apply px-3 py-1 rounded-full text-xs font-semibold text-white;
}

.labor-law-badge {
  background: linear-gradient(135deg, #dc2626, #991b1b) !important;
}

.tax-badge {
  background: linear-gradient(135deg, #059669, #047857) !important;
}

.employment-badge {
  background: linear-gradient(135deg, #7c3aed, #6d28d9) !important;
}

.visa-badge {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.benefits-badge {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.compliance-badge {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.article-read-time {
  @apply px-3 py-1 rounded-full text-xs font-medium bg-black/50 text-white backdrop-blur-sm;
}

.article-content {
  @apply p-6;
}

.article-meta {
  @apply flex items-center justify-between mb-4;
}

.article-date {
  @apply text-sm text-gray-500;
}

.article-tags {
  @apply flex space-x-2;
}

.article-tag {
  @apply px-2 py-1 rounded text-xs font-medium;
  background: linear-gradient(135deg, #e0e7ff, #f3e8ff) !important;
  color: #6366f1 !important;
}

.article-title {
  @apply text-xl lg:text-2xl font-bold text-gray-900 mb-4 leading-tight;
}

.large-card .article-title {
  @apply text-2xl lg:text-3xl;
}

.article-excerpt {
  @apply text-gray-600 leading-relaxed mb-6;
}

.article-footer {
  @apply flex items-center justify-between;
}

.article-author {
  @apply flex items-center space-x-3;
}

.author-avatar {
  @apply w-10 h-10 rounded-full flex items-center justify-center text-white;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
}

.author-name {
  @apply font-semibold text-gray-900;
}

.author-title {
  @apply text-sm text-gray-500;
}

.article-read-btn {
  @apply px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105 flex items-center;
  background: linear-gradient(135deg, #059669, #10b981) !important;
}

.article-read-btn:hover {
  background: linear-gradient(135deg, #047857, #059669) !important;
  box-shadow: 0 8px 25px rgba(5, 150, 105, 0.4);
}

.article-read-btn-small {
  @apply px-4 py-2 rounded-lg font-medium text-white transition-all duration-300 hover:scale-105 flex items-center text-sm;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
}

.article-read-btn-small:hover {
  background: linear-gradient(135deg, #4f46e5, #7c3aed) !important;
  box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
}

/* Resource Cards */
.resource-card {
  @apply bg-white rounded-xl p-6 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1;
  border: 2px solid transparent;
}

.resource-card:hover {
  border-color: rgba(99, 102, 241, 0.2);
}

.resource-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white mx-auto mb-4;
}

.contract-icon {
  background: linear-gradient(135deg, #dc2626, #991b1b) !important;
}

.policy-icon {
  background: linear-gradient(135deg, #7c3aed, #6d28d9) !important;
}

.checklist-icon {
  background: linear-gradient(135deg, #059669, #047857) !important;
}

.certificate-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.resource-download-btn {
  @apply w-full px-4 py-2 rounded-lg font-medium text-white transition-all duration-300 hover:scale-105 flex items-center justify-center text-sm;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
}

.resource-download-btn:hover {
  background: linear-gradient(135deg, #4f46e5, #7c3aed) !important;
  box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
}

/* Animation */
.featured-article-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.featured-article-card:nth-child(1) {
  animation-delay: 0.1s;
}
.featured-article-card:nth-child(2) {
  animation-delay: 0.2s;
}
.featured-article-card:nth-child(3) {
  animation-delay: 0.3s;
}
.featured-article-card:nth-child(4) {
  animation-delay: 0.4s;
}
.featured-article-card:nth-child(5) {
  animation-delay: 0.5s;
}
.featured-article-card:nth-child(6) {
  animation-delay: 0.6s;
}

.resource-card {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.resource-card:nth-child(1) {
  animation-delay: 0.7s;
}
.resource-card:nth-child(2) {
  animation-delay: 0.8s;
}
.resource-card:nth-child(3) {
  animation-delay: 0.9s;
}
.resource-card:nth-child(4) {
  animation-delay: 1s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media screen and (max-width: 768px) {
  .large-card {
    @apply flex-col;
  }

  .large-card .article-image-container {
    @apply w-full;
    height: 200px;
  }

  .large-card .article-content {
    @apply w-full p-4;
  }

  .article-title {
    @apply text-lg;
  }

  .large-card .article-title {
    @apply text-xl;
  }

  .article-footer {
    @apply flex-col space-y-4 items-start;
  }

  .article-read-btn {
    @apply w-full justify-center;
  }

  .resource-card {
    @apply p-4;
  }
}
</style>
