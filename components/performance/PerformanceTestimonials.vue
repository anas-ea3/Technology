<template>
  <section class="performance-testimonials-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          What Our
          <span class="text-gradient bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Clients Say
          </span>
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Real results from organizations transforming their performance management.
        </p>
      </div>

      <!-- Testimonials Grid -->
      <div class="testimonials-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="(testimonial, index) in testimonials" :key="index" 
             class="testimonial-card bg-gray-50 p-8 rounded-2xl border border-gray-100"
             :style="{ animationDelay: (index * 200) + 'ms' }">
          <div class="testimonial-content mb-6">
            <div class="quote-icon text-4xl text-green-500 mb-4">"</div>
            <p class="text-gray-600 leading-relaxed mb-6">{{ testimonial.content }}</p>
          </div>
          <div class="testimonial-author flex items-center">
            <img :src="testimonial.avatar" :alt="testimonial.name" class="w-12 h-12 rounded-full mr-4">
            <div>
              <div class="author-name text-gray-800 font-semibold">{{ testimonial.name }}</div>
              <div class="author-role text-gray-500 text-sm">{{ testimonial.role }}</div>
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
  name: 'PerformanceTestimonials',
  data() {
    return {
      testimonials: [
        {
          content: "RadixHR's performance management has transformed how we handle reviews. The automation saves us 75% of our time, and employees are more engaged than ever.",
          name: "Sarah Johnson",
          role: "HR Director, Tech Solutions Inc",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
        },
        {
          content: "The 360-degree feedback feature gives us comprehensive insights. We've seen a 40% improvement in goal achievement since implementing RadixHR.",
          name: "Ahmed Al-Rashid",
          role: "Operations Manager, Emirates Group",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
        },
        {
          content: "The real-time analytics help us make data-driven decisions about our team's development. It's exactly what we needed for our growing company.",
          name: "Priya Sharma",
          role: "CEO, Digital Innovations",
          avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
.testimonial-card {
  opacity: 0;
  transform: translateY(30px);
  animation: card-appear 0.8s ease-out forwards;
  transition: all 0.3s ease;
}

.testimonial-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

@keyframes card-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>