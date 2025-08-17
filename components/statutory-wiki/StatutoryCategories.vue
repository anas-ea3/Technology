<template>
  <section class="categories-section py-20 lg:py-32 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-6"
        >
          <font-awesome-icon :icon="['fas', 'bookmark']" class="mr-2" />
          Statutory Categories
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
          Explore Legal
          <span
            class="relative inline-block"
            style="
              background: linear-gradient(135deg, #3b82f6, #8b5cf6) !important;
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            "
          >
            Knowledge Areas
          </span>
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Navigate through comprehensive legal and statutory knowledge organized
          by categories. From labor laws to tax regulations, find expert-curated
          content for every compliance need.
        </p>
      </div>

      <!-- Categories Grid -->
      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >
        <!-- Labor Laws Category -->
        <div class="category-card group">
          <div class="category-icon-wrapper mb-6">
            <div class="category-icon labor-laws-icon">
              <font-awesome-icon :icon="['fas', 'hammer']" class="text-2xl" />
            </div>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">Labor Laws</h3>
          <p class="text-gray-600 text-sm mb-4 leading-relaxed">
            UAE Employment Act, working hours, minimum wages, and employee
            rights regulations.
          </p>
          <div class="category-stats mb-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Articles</span>
              <span class="font-semibold text-blue-600">125</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Last Updated</span>
              <span class="font-semibold text-green-600">2 days ago</span>
            </div>
          </div>
          <button class="category-btn w-full">
            <span>Explore Category</span>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        <!-- Tax Regulations Category -->
        <div class="category-card group">
          <div class="category-icon-wrapper mb-6">
            <div class="category-icon tax-regulations-icon">
              <font-awesome-icon :icon="['fas', 'receipt']" class="text-2xl" />
            </div>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">Tax Regulations</h3>
          <p class="text-gray-600 text-sm mb-4 leading-relaxed">
            VAT, corporate tax, income tax, and payroll tax compliance
            requirements for UAE businesses.
          </p>
          <div class="category-stats mb-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Articles</span>
              <span class="font-semibold text-blue-600">89</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Last Updated</span>
              <span class="font-semibold text-green-600">1 week ago</span>
            </div>
          </div>
          <button class="category-btn w-full">
            <span>Explore Category</span>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        <!-- Employment Acts Category -->
        <div class="category-card group">
          <div class="category-icon-wrapper mb-6">
            <div class="category-icon employment-acts-icon">
              <font-awesome-icon
                :icon="['fas', 'file-contract']"
                class="text-2xl"
              />
            </div>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">Employment Acts</h3>
          <p class="text-gray-600 text-sm mb-4 leading-relaxed">
            Maternity benefits, gratuity calculations, bonus acts, and
            end-of-service provisions.
          </p>
          <div class="category-stats mb-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Articles</span>
              <span class="font-semibold text-blue-600">67</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Last Updated</span>
              <span class="font-semibold text-green-600">3 days ago</span>
            </div>
          </div>
          <button class="category-btn w-full">
            <span>Explore Category</span>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        <!-- Compliance Requirements Category -->
        <div class="category-card group">
          <div class="category-icon-wrapper mb-6">
            <div class="category-icon compliance-icon">
              <font-awesome-icon
                :icon="['fas', 'certificate']"
                class="text-2xl"
              />
            </div>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">Compliance</h3>
          <p class="text-gray-600 text-sm mb-4 leading-relaxed">
            PF, ESI, professional tax, WPS, and statutory compliance
            requirements for employers.
          </p>
          <div class="category-stats mb-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Articles</span>
              <span class="font-semibold text-blue-600">94</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Last Updated</span>
              <span class="font-semibold text-green-600">5 days ago</span>
            </div>
          </div>
          <button class="category-btn w-full">
            <span>Explore Category</span>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        <!-- HR Policies Category -->
        <div class="category-card group">
          <div class="category-icon-wrapper mb-6">
            <div class="category-icon hr-policies-icon">
              <font-awesome-icon
                :icon="['fas', 'clipboard-list']"
                class="text-2xl"
              />
            </div>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">HR Policies</h3>
          <p class="text-gray-600 text-sm mb-4 leading-relaxed">
            Leave policies, performance management, disciplinary procedures, and
            employee handbooks.
          </p>
          <div class="category-stats mb-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Articles</span>
              <span class="font-semibold text-blue-600">156</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Last Updated</span>
              <span class="font-semibold text-green-600">1 day ago</span>
            </div>
          </div>
          <button class="category-btn w-full">
            <span>Explore Category</span>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        <!-- Statutory Forms Category -->
        <div class="category-card group">
          <div class="category-icon-wrapper mb-6">
            <div class="category-icon statutory-forms-icon">
              <font-awesome-icon :icon="['fas', 'file-alt']" class="text-2xl" />
            </div>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">Statutory Forms</h3>
          <p class="text-gray-600 text-sm mb-4 leading-relaxed">
            Form 16, Form 12BB, PF forms, ESI forms, and other mandatory
            statutory documentation.
          </p>
          <div class="category-stats mb-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Articles</span>
              <span class="font-semibold text-blue-600">73</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Last Updated</span>
              <span class="font-semibold text-green-600">4 days ago</span>
            </div>
          </div>
          <button class="category-btn w-full">
            <span>Explore Category</span>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        <!-- Legal Updates Category -->
        <div class="category-card group">
          <div class="category-icon-wrapper mb-6">
            <div class="category-icon legal-updates-icon">
              <font-awesome-icon :icon="['fas', 'bell']" class="text-2xl" />
            </div>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">Legal Updates</h3>
          <p class="text-gray-600 text-sm mb-4 leading-relaxed">
            Latest amendments, new regulations, court decisions, and legal
            notices affecting businesses.
          </p>
          <div class="category-stats mb-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Articles</span>
              <span class="font-semibold text-blue-600">42</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Last Updated</span>
              <span class="font-semibold text-green-600">Today</span>
            </div>
          </div>
          <button class="category-btn w-full">
            <span>Explore Category</span>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        <!-- Industry Specific Category -->
        <div class="category-card group">
          <div class="category-icon-wrapper mb-6">
            <div class="category-icon industry-specific-icon">
              <font-awesome-icon :icon="['fas', 'industry']" class="text-2xl" />
            </div>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">
            Industry Specific
          </h3>
          <p class="text-gray-600 text-sm mb-4 leading-relaxed">
            Banking, healthcare, construction, and other industry-specific legal
            requirements and regulations.
          </p>
          <div class="category-stats mb-4">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Articles</span>
              <span class="font-semibold text-blue-600">58</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Last Updated</span>
              <span class="font-semibold text-green-600">6 days ago</span>
            </div>
          </div>
          <button class="category-btn w-full">
            <span>Explore Category</span>
            <font-awesome-icon
              :icon="['fas', 'arrow-right']"
              class="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </div>

      <!-- Quick Access Section -->
      <div class="mt-20">
        <div
          class="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-100"
        >
          <div class="text-center mb-8">
            <h3 class="text-3xl font-bold text-gray-900 mb-4">
              Quick Access Tools
            </h3>
            <p class="text-gray-600 max-w-2xl mx-auto">
              Frequently used resources and tools to help you navigate statutory
              requirements efficiently.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Compliance Checker -->
            <div class="quick-access-card">
              <div class="quick-access-icon compliance-checker-icon">
                <font-awesome-icon :icon="['fas', 'check-circle']" />
              </div>
              <h4 class="font-bold text-gray-900 mb-2">Compliance Checker</h4>
              <p class="text-gray-600 text-sm mb-4">
                Verify your organization's compliance status across all
                statutory requirements.
              </p>
              <button class="quick-access-btn">Check Compliance</button>
            </div>

            <!-- Document Generator -->
            <div class="quick-access-card">
              <div class="quick-access-icon document-generator-icon">
                <font-awesome-icon :icon="['fas', 'file-export']" />
              </div>
              <h4 class="font-bold text-gray-900 mb-2">Document Generator</h4>
              <p class="text-gray-600 text-sm mb-4">
                Generate statutory forms, policies, and legal documents
                automatically.
              </p>
              <button class="quick-access-btn">Generate Documents</button>
            </div>

            <!-- Legal Calendar -->
            <div class="quick-access-card">
              <div class="quick-access-icon legal-calendar-icon">
                <font-awesome-icon :icon="['fas', 'calendar-alt']" />
              </div>
              <h4 class="font-bold text-gray-900 mb-2">Legal Calendar</h4>
              <p class="text-gray-600 text-sm mb-4">
                Stay updated with important statutory deadlines and filing
                dates.
              </p>
              <button class="quick-access-btn">View Calendar</button>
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
  name: 'StatutoryCategories',
})
</script>

<style lang="postcss" scoped>
.categories-section {
  position: relative;
}

/* Category Cards */
.category-card {
  @apply bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
}

.category-card:hover {
  border-color: rgba(99, 102, 241, 0.2);
}

.category-icon-wrapper {
  @apply flex justify-center;
}

.category-icon {
  @apply w-16 h-16 rounded-xl flex items-center justify-center text-white shadow-lg;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

/* Category Icon Styles with inline gradients replacement */
.labor-laws-icon {
  background: linear-gradient(135deg, #dc2626, #991b1b) !important;
}

.tax-regulations-icon {
  background: linear-gradient(135deg, #059669, #047857) !important;
}

.employment-acts-icon {
  background: linear-gradient(135deg, #7c3aed, #6d28d9) !important;
}

.compliance-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.hr-policies-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.statutory-forms-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.legal-updates-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626) !important;
}

.industry-specific-icon {
  background: linear-gradient(135deg, #6366f1, #4f46e5) !important;
}

.category-stats {
  @apply py-3 px-4 bg-gray-50 rounded-lg;
}

.category-btn {
  @apply px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
  color: white !important;
}

.category-btn:hover {
  background: linear-gradient(135deg, #4f46e5, #7c3aed) !important;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4);
}

/* Quick Access Cards */
.quick-access-card {
  @apply bg-gray-50 rounded-xl p-6 text-center transition-all duration-300 hover:bg-white hover:shadow-lg;
  border: 2px solid transparent;
}

.quick-access-card:hover {
  border-color: rgba(99, 102, 241, 0.2);
}

.quick-access-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white mx-auto mb-4;
}

.compliance-checker-icon {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.document-generator-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.legal-calendar-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.quick-access-btn {
  @apply px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
  color: white !important;
}

.quick-access-btn:hover {
  background: linear-gradient(135deg, #4f46e5, #7c3aed) !important;
  transform: translateY(-1px);
}

/* Animation for cards on scroll */
.category-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.category-card:nth-child(1) {
  animation-delay: 0.1s;
}
.category-card:nth-child(2) {
  animation-delay: 0.2s;
}
.category-card:nth-child(3) {
  animation-delay: 0.3s;
}
.category-card:nth-child(4) {
  animation-delay: 0.4s;
}
.category-card:nth-child(5) {
  animation-delay: 0.5s;
}
.category-card:nth-child(6) {
  animation-delay: 0.6s;
}
.category-card:nth-child(7) {
  animation-delay: 0.7s;
}
.category-card:nth-child(8) {
  animation-delay: 0.8s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media screen and (max-width: 768px) {
  .category-card {
    @apply p-4;
  }

  .category-icon {
    @apply w-12 h-12;
  }

  .category-icon .text-2xl {
    @apply text-lg;
  }

  .quick-access-card {
    @apply p-4;
  }
}
</style>
