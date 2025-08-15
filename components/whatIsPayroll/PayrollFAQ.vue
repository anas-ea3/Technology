<template>
  <section class="payroll-faq py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'question-circle']"
              class="mr-2 text-white"
            />
            <span class="text-white font-semibold"
              >Frequently Asked Questions</span
            >
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
            >Payroll</span
          >
          Questions Answered
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Get answers to the most common questions about payroll management
          systems and how they can benefit your organization.
        </p>
      </div>

      <!-- FAQ Items -->
      <div class="faq-container max-w-4xl mx-auto">
        <div class="faq-item" v-for="(faq, index) in faqs" :key="index">
          <button
            class="faq-question"
            @click="toggleFAQ(index)"
            :class="{ active: openFAQ === index }"
          >
            <span>{{ faq.question }}</span>
            <font-awesome-icon
              :icon="['fas', 'chevron-down']"
              class="faq-icon"
              :class="{ rotated: openFAQ === index }"
            />
          </button>
          <div class="faq-answer" :class="{ open: openFAQ === index }">
            <div class="faq-answer-content">
              <p>{{ faq.answer }}</p>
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
  name: 'PayrollFAQ',
  data() {
    return {
      openFAQ: null as number | null,
      faqs: [
        {
          question: 'What is payroll management and why is it important?',
          answer:
            "Payroll management is the comprehensive process of calculating, processing, and distributing employee salaries while ensuring compliance with labor laws and tax regulations. It's crucial for maintaining employee satisfaction, legal compliance, and accurate financial records.",
        },
        {
          question: 'How does automated payroll processing work?',
          answer:
            'Automated payroll processing uses software to calculate salaries, taxes, deductions, and benefits automatically. It integrates with attendance systems, applies predefined rules, and processes payments with minimal manual intervention, ensuring accuracy and efficiency.',
        },
        {
          question: 'Is payroll software compliant with UAE labor laws?',
          answer:
            'Yes, modern payroll software like RadixHR is designed to comply with UAE labor laws, including end-of-service benefits, overtime calculations, leave management, and statutory reporting requirements specific to the UAE market.',
        },
        {
          question: 'How secure is cloud-based payroll management?',
          answer:
            'Cloud-based payroll systems use enterprise-grade security including data encryption, secure access controls, regular backups, and compliance with international security standards like ISO 27001 and SOC 2 to protect sensitive employee information.',
        },
        {
          question: 'Can payroll systems integrate with other HR modules?',
          answer:
            'Yes, modern payroll systems seamlessly integrate with other HR modules like attendance management, leave management, performance evaluation, and employee self-service portals for a comprehensive HR management solution.',
        },
        {
          question: 'What are the cost benefits of using payroll software?',
          answer:
            'Payroll software reduces costs by eliminating manual processing errors, saving time on administrative tasks, reducing compliance risks, minimizing paper usage, and allowing HR teams to focus on strategic activities rather than routine calculations.',
        },
      ],
    }
  },
  methods: {
    toggleFAQ(index: number) {
      this.openFAQ = this.openFAQ === index ? null : index
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe with Production Fallback */
.text-gradient-safe {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #8b5cf6 !important;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
  }
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  color: white !important;
}

/* FAQ Styling */
.faq-item {
  @apply mb-4 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden;
}

.faq-question {
  @apply w-full p-6 text-left flex justify-between items-center text-gray-800 font-semibold transition-all duration-200;
  font-family: 'Rubik', sans-serif;
}

.faq-question:hover {
  @apply bg-gray-50;
}

.faq-question.active {
  @apply bg-purple-50 text-purple-700;
}

.faq-icon {
  @apply text-purple-600 transition-transform duration-300;
}

.faq-icon.rotated {
  transform: rotate(180deg);
}

.faq-answer {
  @apply overflow-hidden transition-all duration-300;
  max-height: 0;
}

.faq-answer.open {
  max-height: 200px;
}

.faq-answer-content {
  @apply p-6 pt-0 text-gray-600 leading-relaxed;
  font-family: 'Asap', sans-serif;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .faq-question {
    @apply p-4 text-sm;
  }

  .faq-answer-content {
    @apply p-4 pt-0 text-sm;
  }
}
</style>
