<template>
  <section class="international-holidays-section py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <div class="inline-block mb-4">
            <span class="bg-green-100 text-green-800 px-6 py-2 rounded-full text-sm font-semibold flex items-center">
              <font-awesome-icon :icon="['fas', 'earth-americas']" class="mr-2" />
              International Observances 2024
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Global Awareness &
            <span class="text-gradient-safe">International Days</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay connected with global movements and international awareness days. 
            Demonstrate corporate social responsibility and engage with worldwide initiatives throughout 2024.
          </p>
        </div>

        <!-- Category Filter -->
        <div class="filter-section mb-8">
          <div class="filter-container">
            <label class="filter-label">Filter by Category:</label>
            <div class="category-filters">
              <button 
                v-for="category in categories" 
                :key="category.id"
                :class="['filter-btn', { active: selectedCategory === category.id }]"
                @click="filterByCategory(category.id)"
              >
                <font-awesome-icon :icon="category.icon" class="mr-2" />
                {{ category.name }}
              </button>
            </div>
          </div>
        </div>

        <!-- International Days Grid -->
        <div class="holidays-grid">
          <div v-for="holiday in filteredInternationalDays" :key="holiday.id" class="holiday-card international-card">
            <div class="holiday-date-badge" :class="holiday.category">
              <div class="date-month">{{ holiday.month }}</div>
              <div class="date-day">{{ holiday.day }}</div>
              <div class="date-year">{{ holiday.year }}</div>
            </div>
            
            <div class="holiday-content">
              <div class="holiday-header">
                <h3 class="holiday-title">{{ holiday.name }}</h3>
                <div class="holiday-categories">
                  <span class="category-badge" :class="holiday.category">
                    {{ holiday.categoryName }}
                  </span>
                  <span v-if="holiday.isUN" class="un-badge">
                    UN Recognized
                  </span>
                </div>
              </div>
              
              <p class="holiday-description">{{ holiday.description }}</p>
              
              <div class="holiday-details">
                <div class="detail-item">
                  <font-awesome-icon :icon="['fas', 'calendar-check']" class="detail-icon" />
                  <span class="detail-text">{{ holiday.observance }}</span>
                </div>
                <div class="detail-item">
                  <font-awesome-icon :icon="['fas', 'globe']" class="detail-icon" />
                  <span class="detail-text">{{ holiday.scope }}</span>
                </div>
                <div v-if="holiday.workplaceAction" class="detail-item">
                  <font-awesome-icon :icon="['fas', 'briefcase']" class="detail-icon" />
                  <span class="detail-text">{{ holiday.workplaceAction }}</span>
                </div>
              </div>
            </div>
            
            <div class="holiday-actions">
              <button class="action-btn" @click="addToCalendar(holiday)">
                <font-awesome-icon :icon="['fas', 'calendar-plus']" />
                Add to Calendar
              </button>
              <button class="action-btn secondary" @click="getInvolved(holiday)">
                <font-awesome-icon :icon="['fas', 'hands-helping']" />
                Get Involved
              </button>
            </div>
          </div>
        </div>

        <!-- Corporate Engagement Section -->
        <div class="engagement-section">
          <div class="engagement-card">
            <div class="engagement-header">
              <h3 class="text-2xl font-bold text-gray-900 mb-6">
                Corporate Social Responsibility & International Engagement
              </h3>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div class="engagement-item">
                <div class="engagement-icon">
                  <font-awesome-icon :icon="['fas', 'lightbulb']" />
                </div>
                <div class="engagement-content">
                  <h4 class="engagement-title">Awareness Campaigns</h4>
                  <p class="engagement-description">
                    Create internal awareness campaigns around international days to educate employees and promote global consciousness.
                  </p>
                </div>
              </div>
              
              <div class="engagement-item">
                <div class="engagement-icon">
                  <font-awesome-icon :icon="['fas', 'hands-helping']" />
                </div>
                <div class="engagement-content">
                  <h4 class="engagement-title">Volunteer Programs</h4>
                  <p class="engagement-description">
                    Organize volunteer opportunities and community service projects aligned with international awareness themes.
                  </p>
                </div>
              </div>
              
              <div class="engagement-item">
                <div class="engagement-icon">
                  <font-awesome-icon :icon="['fas', 'donate']" />
                </div>
                <div class="engagement-content">
                  <h4 class="engagement-title">Charitable Giving</h4>
                  <p class="engagement-description">
                    Support relevant causes through corporate donations or employee giving programs tied to international observances.
                  </p>
                </div>
              </div>
              
              <div class="engagement-item">
                <div class="engagement-icon">
                  <font-awesome-icon :icon="['fas', 'users']" />
                </div>
                <div class="engagement-content">
                  <h4 class="engagement-title">Employee Engagement</h4>
                  <p class="engagement-description">
                    Host lunch-and-learns, panel discussions, or cultural events to engage employees with global issues and perspectives.
                  </p>
                </div>
              </div>
              
              <div class="engagement-item">
                <div class="engagement-icon">
                  <font-awesome-icon :icon="['fas', 'bullhorn']" />
                </div>
                <div class="engagement-content">
                  <h4 class="engagement-title">Social Media Campaigns</h4>
                  <p class="engagement-description">
                    Amplify awareness through corporate social media channels and encourage employee participation in online movements.
                  </p>
                </div>
              </div>
              
              <div class="engagement-item">
                <div class="engagement-icon">
                  <font-awesome-icon :icon="['fas', 'leaf']" />
                </div>
                <div class="engagement-content">
                  <h4 class="engagement-title">Sustainability Initiatives</h4>
                  <p class="engagement-description">
                    Implement or highlight environmental and sustainability programs during relevant international awareness days.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Impact Measurement -->
        <div class="impact-section">
          <div class="impact-card">
            <div class="impact-header">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">
                Measuring International Engagement Impact
              </h3>
              <p class="text-gray-600 mb-6">
                Track and measure your organization's participation in global awareness initiatives.
              </p>
            </div>
            
            <div class="metrics-grid">
              <div class="metric-item">
                <div class="metric-icon">
                  <font-awesome-icon :icon="['fas', 'chart-line']" />
                </div>
                <div class="metric-content">
                  <div class="metric-number">75%</div>
                  <div class="metric-label">Employee Participation Rate</div>
                  <div class="metric-description">Average participation in international awareness activities</div>
                </div>
              </div>
              
              <div class="metric-item">
                <div class="metric-icon">
                  <font-awesome-icon :icon="['fas', 'heart']" />
                </div>
                <div class="metric-content">
                  <div class="metric-number">$50K</div>
                  <div class="metric-label">Annual Charitable Impact</div>
                  <div class="metric-description">Corporate and employee donations to global causes</div>
                </div>
              </div>
              
              <div class="metric-item">
                <div class="metric-icon">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                </div>
                <div class="metric-content">
                  <div class="metric-number">500</div>
                  <div class="metric-label">Volunteer Hours</div>
                  <div class="metric-description">Employee volunteer hours for international causes</div>
                </div>
              </div>
              
              <div class="metric-item">
                <div class="metric-icon">
                  <font-awesome-icon :icon="['fas', 'share-alt']" />
                </div>
                <div class="metric-content">
                  <div class="metric-number">25K</div>
                  <div class="metric-label">Social Media Reach</div>
                  <div class="metric-description">Impressions from international awareness posts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface InternationalDay {
  id: string
  name: string
  month: string
  day: string
  year: string
  category: string
  categoryName: string
  description: string
  observance: string
  scope: string
  workplaceAction?: string
  isUN: boolean
  date: string
}

interface Category {
  id: string
  name: string
  icon: string[]
}

export default Vue.extend({
  name: 'International2024Holidays',
  data() {
    return {
      selectedCategory: 'all',
      categories: [
        { id: 'all', name: 'All Categories', icon: ['fas', 'globe'] },
        { id: 'environment', name: 'Environment', icon: ['fas', 'leaf'] },
        { id: 'health', name: 'Health', icon: ['fas', 'heart'] },
        { id: 'education', name: 'Education', icon: ['fas', 'graduation-cap'] },
        { id: 'human-rights', name: 'Human Rights', icon: ['fas', 'scale-balanced'] },
        { id: 'peace', name: 'Peace & Justice', icon: ['fas', 'dove'] },
        { id: 'awareness', name: 'Social Awareness', icon: ['fas', 'users'] }
      ] as Category[],
      internationalDays: [
        {
          id: 'world-cancer-day',
          name: 'World Cancer Day',
          month: 'FEB',
          day: '04',
          year: '2024',
          category: 'health',
          categoryName: 'Health',
          description: 'Raising awareness about cancer prevention, detection, and treatment.',
          observance: 'February 4th annually',
          scope: 'Global recognition and awareness campaigns',
          workplaceAction: 'Health screenings and wellness programs',
          isUN: true,
          date: '2024-02-04'
        },
        {
          id: 'international-womens-day',
          name: "International Women's Day",
          month: 'MAR',
          day: '08',
          year: '2024',
          category: 'human-rights',
          categoryName: 'Human Rights',
          description: 'Celebrating women\'s achievements and advocating for gender equality.',
          observance: 'March 8th annually',
          scope: 'Worldwide celebrations and advocacy',
          workplaceAction: 'Gender equality initiatives and recognition',
          isUN: true,
          date: '2024-03-08'
        },
        {
          id: 'world-water-day',
          name: 'World Water Day',
          month: 'MAR',
          day: '22',
          year: '2024',
          category: 'environment',
          categoryName: 'Environment',
          description: 'Focusing attention on the importance of freshwater and sustainable water management.',
          observance: 'March 22nd annually',
          scope: 'Global water conservation awareness',
          workplaceAction: 'Water conservation programs and education',
          isUN: true,
          date: '2024-03-22'
        },
        {
          id: 'earth-day',
          name: 'Earth Day',
          month: 'APR',
          day: '22',
          year: '2024',
          category: 'environment',
          categoryName: 'Environment',
          description: 'Demonstrating support for environmental protection and climate action.',
          observance: 'April 22nd annually',
          scope: 'Global environmental activism',
          workplaceAction: 'Green initiatives and sustainability programs',
          isUN: false,
          date: '2024-04-22'
        },
        {
          id: 'world-health-day',
          name: 'World Health Day',
          month: 'APR',
          day: '07',
          year: '2024',
          category: 'health',
          categoryName: 'Health',
          description: 'Promoting global health awareness and access to healthcare.',
          observance: 'April 7th annually',
          scope: 'WHO-led global health campaigns',
          workplaceAction: 'Employee wellness and health education',
          isUN: true,
          date: '2024-04-07'
        },
        {
          id: 'international-workers-day',
          name: "International Workers' Day",
          month: 'MAY',
          day: '01',
          year: '2024',
          category: 'human-rights',
          categoryName: 'Human Rights',
          description: 'Celebrating laborers and the working classes, promoting workers\' rights.',
          observance: 'May 1st annually',
          scope: 'Global labor rights recognition',
          workplaceAction: 'Worker appreciation and rights awareness',
          isUN: false,
          date: '2024-05-01'
        },
        {
          id: 'world-environment-day',
          name: 'World Environment Day',
          month: 'JUN',
          day: '05',
          year: '2024',
          category: 'environment',
          categoryName: 'Environment',
          description: 'Encouraging worldwide awareness and action for environmental protection.',
          observance: 'June 5th annually',
          scope: 'Global environmental action campaigns',
          workplaceAction: 'Environmental initiatives and eco-friendly practices',
          isUN: true,
          date: '2024-06-05'
        },
        {
          id: 'international-literacy-day',
          name: 'International Literacy Day',
          month: 'SEP',
          day: '08',
          year: '2024',
          category: 'education',
          categoryName: 'Education',
          description: 'Highlighting the importance of literacy as a matter of dignity and human rights.',
          observance: 'September 8th annually',
          scope: 'Global literacy promotion',
          workplaceAction: 'Educational support and literacy programs',
          isUN: true,
          date: '2024-09-08'
        },
        {
          id: 'international-peace-day',
          name: 'International Day of Peace',
          month: 'SEP',
          day: '21',
          year: '2024',
          category: 'peace',
          categoryName: 'Peace & Justice',
          description: 'Promoting peace among all nations and peoples.',
          observance: 'September 21st annually',
          scope: 'Worldwide peace and non-violence promotion',
          workplaceAction: 'Conflict resolution and peace-building activities',
          isUN: true,
          date: '2024-09-21'
        },
        {
          id: 'world-mental-health-day',
          name: 'World Mental Health Day',
          month: 'OCT',
          day: '10',
          year: '2024',
          category: 'health',
          categoryName: 'Health',
          description: 'Raising awareness of mental health issues and mobilizing support.',
          observance: 'October 10th annually',
          scope: 'Global mental health advocacy',
          workplaceAction: 'Mental health support and awareness programs',
          isUN: true,
          date: '2024-10-10'
        },
        {
          id: 'international-tolerance-day',
          name: 'International Day for Tolerance',
          month: 'NOV',
          day: '16',
          year: '2024',
          category: 'awareness',
          categoryName: 'Social Awareness',
          description: 'Promoting tolerance, respect, and understanding between different cultures.',
          observance: 'November 16th annually',
          scope: 'Global tolerance and diversity promotion',
          workplaceAction: 'Diversity and inclusion initiatives',
          isUN: true,
          date: '2024-11-16'
        },
        {
          id: 'human-rights-day',
          name: 'Human Rights Day',
          month: 'DEC',
          day: '10',
          year: '2024',
          category: 'human-rights',
          categoryName: 'Human Rights',
          description: 'Commemorating the adoption of the Universal Declaration of Human Rights.',
          observance: 'December 10th annually',
          scope: 'Global human rights advocacy',
          workplaceAction: 'Human rights education and policy review',
          isUN: true,
          date: '2024-12-10'
        }
      ] as InternationalDay[]
    }
  },
  computed: {
    filteredInternationalDays(): InternationalDay[] {
      if (this.selectedCategory === 'all') {
        return this.internationalDays
      }
      return this.internationalDays.filter(day => day.category === this.selectedCategory)
    }
  },
  methods: {
    filterByCategory(categoryId: string) {
      this.selectedCategory = categoryId
    },
    addToCalendar(holiday: InternationalDay) {
      console.log('Adding to calendar:', holiday.name)
    },
    getInvolved(holiday: InternationalDay) {
      console.log('Getting involved with:', holiday.name)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe - Production compatible */
.text-gradient-safe {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #703a95 !important;
    background: none !important;
  }
}

/* Filter Section */
.filter-section {
  @apply flex justify-center mb-8;
}

.filter-container {
  @apply bg-white rounded-2xl p-6 border border-gray-200 shadow-sm max-w-5xl w-full;
}

.filter-label {
  @apply text-sm font-semibold text-gray-700 mb-3 block text-center;
}

.category-filters {
  @apply flex flex-wrap justify-center gap-2;
}

.filter-btn {
  @apply px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 border border-gray-300 min-h-[44px] flex items-center;
  background: white;
  color: #6b7280;
}

.filter-btn:hover {
  @apply border-green-300 text-green-700;
  background: #f0fdf4;
}

.filter-btn.active {
  background: linear-gradient(135deg, #22c55e, #4ade80) !important;
  color: white !important;
  border-color: #22c55e;
}

/* Holidays Grid */
.holidays-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16;
}

/* Holiday Cards */
.holiday-card {
  @apply bg-white rounded-2xl overflow-hidden border transition-all duration-300 hover:shadow-lg flex flex-col;
  min-height: 400px;
}

.international-card {
  @apply border-green-200 hover:border-green-300;
}

.international-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 15px 35px rgba(34, 197, 94, 0.1);
}

/* Holiday Date Badge */
.holiday-date-badge {
  @apply text-center text-white p-4;
}

.holiday-date-badge.environment {
  background: linear-gradient(135deg, #22c55e, #4ade80) !important;
}

.holiday-date-badge.health {
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
}

.holiday-date-badge.education {
  background: linear-gradient(135deg, #3b82f6, #60a5fa) !important;
}

.holiday-date-badge.human-rights {
  background: linear-gradient(135deg, #7c3aed, #a855f7) !important;
}

.holiday-date-badge.peace {
  background: linear-gradient(135deg, #0891b2, #06b6d4) !important;
}

.holiday-date-badge.awareness {
  background: linear-gradient(135deg, #f59e0b, #fbbf24) !important;
}

.date-month {
  @apply text-sm font-bold opacity-90;
}

.date-day {
  @apply text-3xl font-bold;
}

.date-year {
  @apply text-sm opacity-90;
}

/* Holiday Content */
.holiday-content {
  @apply p-6 flex-1;
}

.holiday-header {
  @apply mb-4;
}

.holiday-title {
  @apply text-xl font-bold text-gray-900 mb-2;
}

.holiday-categories {
  @apply flex flex-wrap gap-1 mb-2;
}

.category-badge {
  @apply px-2 py-1 rounded text-xs font-semibold;
}

.category-badge.environment {
  @apply bg-green-100 text-green-800;
}

.category-badge.health {
  @apply bg-red-100 text-red-800;
}

.category-badge.education {
  @apply bg-blue-100 text-blue-800;
}

.category-badge.human-rights {
  @apply bg-purple-100 text-purple-800;
}

.category-badge.peace {
  @apply bg-cyan-100 text-cyan-800;
}

.category-badge.awareness {
  @apply bg-yellow-100 text-yellow-800;
}

.un-badge {
  @apply bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold;
}

.holiday-description {
  @apply text-gray-600 mb-4 leading-relaxed;
}

/* Holiday Details */
.holiday-details {
  @apply space-y-2 mb-4;
}

.detail-item {
  @apply flex items-start space-x-2;
}

.detail-icon {
  @apply text-green-500 mt-0.5 flex-shrink-0;
}

.detail-text {
  @apply text-sm text-gray-700;
}

/* Holiday Actions */
.holiday-actions {
  @apply px-6 pb-6 flex space-x-2 mt-auto;
}

.action-btn {
  @apply flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all duration-300 min-h-[44px] flex items-center justify-center;
  background: linear-gradient(135deg, #22c55e, #4ade80) !important;
  color: white !important;
}

.action-btn:hover {
  background: linear-gradient(135deg, #16a34a, #22c55e) !important;
  transform: translateY(-1px);
}

.action-btn.secondary {
  background: transparent !important;
  color: #22c55e !important;
  border: 1px solid #22c55e;
}

.action-btn.secondary:hover {
  background: #22c55e !important;
  color: white !important;
}

/* Engagement Section */
.engagement-section {
  @apply mb-16;
}

.engagement-card {
  @apply bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200;
}

.engagement-item {
  @apply bg-white rounded-xl p-6 border border-green-100;
}

.engagement-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4;
  background: linear-gradient(135deg, #22c55e, #4ade80) !important;
}

.engagement-title {
  @apply text-lg font-bold text-gray-900 mb-3;
}

.engagement-description {
  @apply text-gray-600 leading-relaxed;
}

/* Impact Section */
.impact-section {
  @apply mb-8;
}

.impact-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200;
}

.metrics-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6;
}

.metric-item {
  @apply text-center bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100;
}

.metric-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white mx-auto mb-4;
  background: linear-gradient(135deg, #22c55e, #4ade80) !important;
}

.metric-number {
  @apply text-2xl font-bold text-green-600 mb-1;
}

.metric-label {
  @apply text-sm font-semibold text-gray-900 mb-1;
}

.metric-description {
  @apply text-xs text-gray-600;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .holidays-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
  
  .metrics-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
}

@media screen and (max-width: 768px) {
  .holidays-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .holiday-card {
    min-height: auto;
  }
  
  .holiday-content {
    @apply p-4;
  }
  
  .holiday-actions {
    @apply px-4 pb-4 flex-col space-x-0 space-y-2;
  }
  
  .action-btn {
    @apply w-full;
  }
  
  .engagement-card {
    @apply p-6;
  }
  
  .engagement-item {
    @apply p-4 mb-4;
  }
  
  .impact-card {
    @apply p-6;
  }
  
  .metrics-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .category-filters {
    @apply grid grid-cols-2 gap-2;
  }
  
  .filter-btn {
    @apply text-xs px-3 py-2;
  }
}

@media screen and (max-width: 640px) {
  .category-filters {
    @apply grid-cols-1;
  }
  
  .filter-btn {
    @apply w-full justify-center;
  }
}
</style>