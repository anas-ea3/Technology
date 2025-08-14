<template>
  <section class="page-section bg-white">
    <div class="container mx-auto px-4 page-section-container">
      <div class="text-center section-header mb-16">
        <h2 class="text-primary text-lg font-semibold mb-2">Common Questions</h2>
        <h1 class="text-4xl font-bold text-gray-900 mb-6">HRMS FAQ</h1>
        <p class="text-gray-600 max-w-3xl mx-auto">
          Find answers to the most frequently asked questions about Human Resource Management Systems and discover how HRMS can transform your organization.
        </p>
      </div>

      <div class="faq-container max-w-4xl mx-auto">
        <div 
          v-for="(faq, index) in faqs" 
          :key="index"
          class="faq-item"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div 
            class="faq-question" 
            @click="toggleFaq(index)" 
            :class="{ active: activeFaq === index }"
          >
            <h3 class="faq-title">{{ faq.question }}</h3>
            <div class="faq-toggle">
              <font-awesome-icon :icon="['fas', activeFaq === index ? 'minus' : 'plus']" />
            </div>
          </div>
          <div class="faq-answer" :class="{ active: activeFaq === index }">
            <div class="faq-content">
              <p>{{ faq.answer }}</p>
              <div v-if="faq.benefits" class="faq-benefits">
                <div 
                  v-for="benefit in faq.benefits" 
                  :key="benefit"
                  class="benefit-point"
                >
                  <font-awesome-icon :icon="['fas', 'check']" class="benefit-icon" />
                  <span>{{ benefit }}</span>
                </div>
              </div>
              <div v-if="faq.features" class="faq-features">
                <h4 class="features-title">Key Features:</h4>
                <div class="features-grid">
                  <div 
                    v-for="feature in faq.features" 
                    :key="feature"
                    class="feature-tag"
                  >
                    {{ feature }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- FAQ Categories -->
      <div class="faq-categories mt-16 pt-16 border-t border-gray-100">
        <div class="text-center mb-12">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Browse by Category</h3>
          <p class="text-gray-600">Find specific information about different aspects of HRMS</p>
        </div>
        
        <div class="categories-grid">
          <div 
            v-for="category in faqCategories" 
            :key="category.title"
            class="category-card"
          >
            <div class="category-icon" :class="category.iconClass">
              <font-awesome-icon :icon="category.icon" />
            </div>
            <h4 class="category-title">{{ category.title }}</h4>
            <p class="category-desc">{{ category.description }}</p>
            <div class="category-count">{{ category.count }} Questions</div>
          </div>
        </div>
      </div>

      <!-- Additional Help -->
      <div class="faq-extras mt-12">
        <div class="text-center">
          <h3 class="text-xl font-semibold text-gray-900 mb-4">Need More Information?</h3>
          <p class="text-gray-600 mb-6">Browse our knowledge base or contact our experts for personalized guidance.</p>
          <div class="flex flex-wrap justify-center gap-4">
            <NuxtLink to="/contact" class="btn-secondary">
              <font-awesome-icon :icon="['fas', 'headset']" class="mr-2" />
              Contact Support
            </NuxtLink>
            <NuxtLink to="/blogs" class="btn-outline">
              <font-awesome-icon :icon="['fas', 'book-open']" class="mr-2" />
              Knowledge Base
            </NuxtLink>
            <a href="tel:+971528621714" class="btn-phone">
              <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
              Call Expert
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'HrmsFaq',
  data() {
    return {
      activeFaq: -1,
      faqs: [
        {
          question: 'What is the difference between HRMS, HRIS, and HCM?',
          answer: 'HRMS (Human Resource Management System) is a comprehensive platform that includes HRIS (Human Resource Information System) for data management and HCM (Human Capital Management) for strategic workforce planning. HRMS is the broadest term encompassing all HR functions.',
          benefits: [
            'HRIS focuses on data storage and basic reporting',
            'HCM emphasizes strategic workforce management',
            'HRMS combines both with additional automation features',
            'Integrated approach provides complete HR solution'
          ]
        },
        {
          question: 'How much does HRMS implementation cost?',
          answer: 'HRMS costs vary based on company size, features, and deployment method. Cloud-based solutions typically cost $15-50 per employee per month, while on-premise solutions require $50,000+ in initial licensing fees plus implementation costs.',
          benefits: [
            'Cloud solutions have lower upfront costs',
            'On-premise offers more control but higher initial investment',
            'ROI typically achieved within 12-18 months',
            'Scalable pricing based on organization size'
          ]
        },
        {
          question: 'How long does HRMS implementation take?',
          answer: 'Implementation typically takes 8-12 weeks for cloud-based solutions and 3-6 months for on-premise systems. Timeline depends on company size, customization requirements, data migration complexity, and user training needs.',
          features: ['Cloud: 6-10 weeks', 'On-premise: 3-6 months', 'Phased rollout available', 'Training included']
        },
        {
          question: 'Is HRMS suitable for small businesses?',
          answer: 'Yes, modern cloud-based HRMS solutions are designed for businesses of all sizes. Small businesses benefit from automated payroll, compliance management, and employee self-service features that reduce administrative overhead.',
          benefits: [
            'Scalable pricing based on employee count',
            'Essential features available in basic packages',
            'Reduces manual work for small HR teams',
            'Grows with your business needs'
          ]
        },
        {
          question: 'What security features does HRMS provide?',
          answer: 'Modern HRMS platforms include role-based access control, data encryption, audit trails, two-factor authentication, and compliance with standards like GDPR, SOC 2, and ISO 27001 to protect sensitive employee data.',
          features: ['Bank-level encryption', 'Role-based access', 'Audit trails', 'Two-factor authentication', 'GDPR compliant']
        },
        {
          question: 'Can HRMS integrate with existing business systems?',
          answer: 'Yes, modern HRMS solutions offer extensive integration capabilities with ERP systems, accounting software, time clocks, email systems, and other business applications through APIs and pre-built connectors.',
          benefits: [
            'Pre-built integrations with popular software',
            'Custom API development available',
            'Real-time data synchronization',
            'Seamless workflow automation'
          ]
        },
        {
          question: 'What kind of support and training is provided?',
          answer: 'Comprehensive support includes initial setup assistance, user training programs, ongoing technical support, regular system updates, and access to knowledge base resources and documentation.',
          features: ['24/7 technical support', 'User training programs', 'Documentation library', 'Regular updates', 'Dedicated account manager']
        },
        {
          question: 'How does HRMS improve compliance management?',
          answer: 'HRMS automates compliance tracking, generates required reports, maintains audit trails, ensures data accuracy, and keeps up with changing regulations to reduce compliance risks and penalties.',
          benefits: [
            'Automated regulatory reporting',
            'Built-in compliance checks',
            'Audit trail maintenance',
            'Regular law updates included'
          ]
        }
      ],
      faqCategories: [
        {
          title: 'Getting Started',
          description: 'Basic information about HRMS and implementation',
          icon: ['fas', 'rocket'],
          iconClass: 'getting-started',
          count: 5
        },
        {
          title: 'Features & Modules',
          description: 'Detailed information about HRMS capabilities',
          icon: ['fas', 'cogs'],
          iconClass: 'features',
          count: 8
        },
        {
          title: 'Pricing & ROI',
          description: 'Cost, pricing models, and return on investment',
          icon: ['fas', 'dollar-sign'],
          iconClass: 'pricing',
          count: 4
        },
        {
          title: 'Security & Compliance',
          description: 'Data protection, security, and regulatory compliance',
          icon: ['fas', 'shield-alt'],
          iconClass: 'security',
          count: 6
        }
      ]
    }
  },
  methods: {
    toggleFaq(index: number) {
      this.activeFaq = this.activeFaq === index ? -1 : index
    }
  }
})
</script>

<style lang="postcss" scoped>
.faq-container {
  @apply space-y-4;
}

.faq-item {
  @apply bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden;
  animation: fadeInUp 0.6s ease-out both;
}

.faq-question {
  @apply p-6 cursor-pointer hover:bg-gray-50 transition-colors flex items-center justify-between;
}

.faq-question.active {
  background-color: rgba(112, 58, 149, 0.05);
  @apply border-b border-gray-200;
}

.faq-title {
  @apply text-lg font-semibold text-gray-900 flex-1;
}

.faq-toggle {
  @apply text-primary text-xl ml-4;
}

.faq-answer {
  @apply max-h-0 overflow-hidden transition-all duration-300;
}

.faq-answer.active {
  @apply max-h-96;
}

.faq-content {
  @apply p-6 pt-0 text-gray-600;
}

.faq-benefits {
  @apply mt-4 space-y-2;
}

.benefit-point {
  @apply flex items-center text-sm;
}

.benefit-icon {
  @apply text-green-500 mr-3;
}

.faq-features {
  @apply mt-4;
}

.features-title {
  @apply text-sm font-semibold text-gray-900 mb-3;
}

.features-grid {
  @apply flex flex-wrap gap-2;
}

.feature-tag {
  @apply bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium;
}

/* FAQ Categories */
.categories-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6;
}

.category-card {
  @apply bg-white rounded-lg p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1;
}

.category-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-4;
}

.getting-started {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.features {
  background: linear-gradient(135deg, #10b981, #059669);
}

.pricing {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.security {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.category-title {
  @apply text-lg font-semibold text-gray-900 mb-2;
}

.category-desc {
  @apply text-gray-600 text-sm mb-4;
}

.category-count {
  @apply text-primary text-sm font-medium;
}

/* Buttons */
.btn-secondary, .btn-outline, .btn-phone {
  @apply px-6 py-3 rounded-lg font-medium transition-all duration-300 inline-flex items-center;
}

.btn-secondary {
  @apply bg-primary text-white hover:bg-primaryDark;
}

.btn-outline {
  @apply border border-primary text-primary hover:bg-primary hover:text-white;
}

.btn-phone {
  @apply bg-green-500 text-white hover:bg-green-600;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .faq-question {
    @apply p-4;
  }
  
  .faq-content {
    @apply p-4 pt-0;
  }
  
  .categories-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .category-card {
    @apply p-4;
  }
  
  .category-icon {
    @apply w-12 h-12 text-xl mb-3;
  }
}
</style>