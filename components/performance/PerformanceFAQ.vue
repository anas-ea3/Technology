<template>
  <section class="performance-faq-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Frequently Asked
          <span class="text-gradient-safe bg-gradient-to-r from-purple-600 to-indigo-600">
            Questions
          </span>
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Everything you need to know about our performance management system.
        </p>
      </div>

      <!-- FAQ Accordion -->
      <div class="faq-accordion max-w-4xl mx-auto">
        <div v-for="(faq, index) in faqs" :key="index" 
             class="faq-item border-b border-gray-200 last:border-b-0"
             :style="{ animationDelay: (index * 100) + 'ms' }">
          <button 
            class="faq-question w-full text-left py-6 px-4 flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
            @click="toggleFAQ(index)">
            <span class="text-lg font-semibold text-gray-800">{{ faq.question }}</span>
            <font-awesome-icon 
              :icon="['fas', 'chevron-down']" 
              class="text-gray-500 transition-transform duration-300"
              :class="{ 'rotate-180': openIndex === index }" />
          </button>
          <div 
            class="faq-answer overflow-hidden transition-all duration-300"
            :class="{ 'max-h-96 pb-6': openIndex === index, 'max-h-0': openIndex !== index }">
            <div class="px-4 text-gray-600 leading-relaxed">
              {{ faq.answer }}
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
  name: 'PerformanceFAQ',
  data() {
    return {
      openIndex: null as number | null,
      faqs: [
        {
          question: "How does the goal-setting feature work?",
          answer: "Our SMART goal framework helps you create specific, measurable, achievable, relevant, and time-bound objectives. You can set individual and team goals, track progress in real-time, and receive automated reminders for milestones."
        },
        {
          question: "Can I customize the review cycles?",
          answer: "Yes, absolutely! You can set up quarterly, bi-annual, or annual review cycles, create custom review templates, and configure automated workflows that match your organization's performance management process."
        },
        {
          question: "How does 360-degree feedback work?",
          answer: "Our 360° feedback system collects input from multiple sources including peers, managers, direct reports, and self-assessments. You can configure anonymous feedback options and use our structured questionnaires or create custom forms."
        },
        {
          question: "What kind of analytics and reports are available?",
          answer: "The platform provides comprehensive analytics including performance trends, goal completion rates, feedback scores, team performance heatmaps, and custom reports. All data is presented in easy-to-understand dashboards with exportable formats."
        },
        {
          question: "Is the system integrated with other HR tools?",
          answer: "Yes, RadixHR integrates seamlessly with popular tools like Slack, Microsoft Teams, Google Workspace, and major HRIS systems. We also provide API access for custom integrations with your existing workflows."
        },
        {
          question: "How secure is our performance data?",
          answer: "We employ enterprise-grade security measures including data encryption, secure cloud hosting, regular security audits, and compliance with international data protection standards. Your performance data is completely secure and confidential."
        },
        {
          question: "Do you provide training and support?",
          answer: "We offer comprehensive onboarding, training sessions for administrators and end-users, detailed documentation, video tutorials, and ongoing support through multiple channels including chat, email, and phone support."
        },
        {
          question: "Can I try the system before purchasing?",
          answer: "Yes! We offer a free 14-day trial with full access to all features. Our team can also provide a personalized demo to show how the system would work specifically for your organization's needs."
        }
      ]
    }
  },
  methods: {
    toggleFAQ(index: number) {
      this.openIndex = this.openIndex === index ? null : index
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #8b5cf6, #6366f1);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #8b5cf6; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #8b5cf6 !important;
  background: linear-gradient(135deg, #8b5cf6, #6366f1) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.faq-item {
  opacity: 0;
  transform: translateY(20px);
  animation: item-appear 0.6s ease-out forwards;
}

@keyframes item-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.faq-question:hover {
  background-color: #f9fafb;
}

.faq-answer {
  transition: max-height 0.3s ease-out, padding-bottom 0.3s ease-out;
}
</style>