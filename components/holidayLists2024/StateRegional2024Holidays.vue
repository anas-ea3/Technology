<template>
  <section class="regional-holidays-section py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <div class="inline-block mb-4">
            <span class="bg-blue-100 text-blue-800 px-6 py-2 rounded-full text-sm font-semibold flex items-center">
              <font-awesome-icon :icon="['fas', 'map-marked-alt']" class="mr-2" />
              State & Regional Observances 2024
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            State & Regional
            <span class="text-gradient-safe">Holiday Calendar</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Navigate state-specific holidays and regional observances that may impact your local operations. 
            Essential for multi-state businesses and understanding regional workforce considerations.
          </p>
        </div>

        <!-- State Filter -->
        <div class="filter-section mb-8">
          <div class="filter-container">
            <label class="filter-label">Filter by State:</label>
            <select v-model="selectedState" class="state-selector" @change="filterHolidays">
              <option value="all">All States</option>
              <option value="california">California</option>
              <option value="texas">Texas</option>
              <option value="florida">Florida</option>
              <option value="new-york">New York</option>
              <option value="illinois">Illinois</option>
              <option value="pennsylvania">Pennsylvania</option>
              <option value="ohio">Ohio</option>
              <option value="georgia">Georgia</option>
              <option value="north-carolina">North Carolina</option>
              <option value="michigan">Michigan</option>
            </select>
          </div>
        </div>

        <!-- Regional Holidays Grid -->
        <div class="holidays-grid">
          <div v-for="holiday in filteredHolidays" :key="holiday.id" class="holiday-card regional-card">
            <div class="holiday-date-badge">
              <div class="date-month">{{ holiday.month }}</div>
              <div class="date-day">{{ holiday.day }}</div>
              <div class="date-year">{{ holiday.year }}</div>
            </div>
            
            <div class="holiday-content">
              <div class="holiday-header">
                <h3 class="holiday-title">{{ holiday.name }}</h3>
                <div class="holiday-states">
                  <span v-for="state in holiday.states" :key="state" class="state-badge">
                    {{ state }}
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
                  <font-awesome-icon :icon="['fas', 'building']" class="detail-icon" />
                  <span class="detail-text">{{ holiday.closure }}</span>
                </div>
                <div v-if="holiday.note" class="detail-item">
                  <font-awesome-icon :icon="['fas', 'info-circle']" class="detail-icon" />
                  <span class="detail-text">{{ holiday.note }}</span>
                </div>
              </div>
            </div>
            
            <div class="holiday-actions">
              <button class="action-btn" @click="addToCalendar(holiday)">
                <font-awesome-icon :icon="['fas', 'calendar-plus']" />
                Add to Calendar
              </button>
              <button class="action-btn secondary" @click="viewStateDetails(holiday)">
                <font-awesome-icon :icon="['fas', 'map']" />
                State Details
              </button>
            </div>
          </div>
        </div>

        <!-- State Holiday Insights -->
        <div class="insights-section">
          <div class="insights-card">
            <div class="insights-header">
              <h3 class="text-2xl font-bold text-gray-900 mb-6">
                Regional Holiday Planning Insights
              </h3>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div class="insight-item">
                <div class="insight-icon">
                  <font-awesome-icon :icon="['fas', 'chart-bar']" />
                </div>
                <div class="insight-content">
                  <h4 class="insight-title">Most Common State Holidays</h4>
                  <ul class="insight-list">
                    <li>César Chávez Day (CA, TX, CO)</li>
                    <li>Confederate Memorial Day (AL, FL, GA)</li>
                    <li>Patriots' Day (MA, ME)</li>
                    <li>Alaska Day (AK)</li>
                    <li>Admission Day (CA, HI)</li>
                  </ul>
                </div>
              </div>
              
              <div class="insight-item">
                <div class="insight-icon">
                  <font-awesome-icon :icon="['fas', 'business-time']" />
                </div>
                <div class="insight-content">
                  <h4 class="insight-title">Business Impact Considerations</h4>
                  <ul class="insight-list">
                    <li>Banking closures vary by state</li>
                    <li>School districts may have different schedules</li>
                    <li>Government offices closure patterns</li>
                    <li>Public transportation changes</li>
                    <li>Retail and service industry impacts</li>
                  </ul>
                </div>
              </div>
              
              <div class="insight-item">
                <div class="insight-icon">
                  <font-awesome-icon :icon="['fas', 'users-cog']" />
                </div>
                <div class="insight-content">
                  <h4 class="insight-title">HR Best Practices</h4>
                  <ul class="insight-list">
                    <li>Review state-specific policies annually</li>
                    <li>Communicate regional differences clearly</li>
                    <li>Plan coverage for multi-state operations</li>
                    <li>Consider cultural significance</li>
                    <li>Update employee handbooks accordingly</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- State Comparison Tool -->
        <div class="comparison-section">
          <div class="comparison-card">
            <div class="comparison-header">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">
                Multi-State Holiday Comparison
              </h3>
              <p class="text-gray-600 mb-6">
                Compare holiday policies across different states for better workforce planning.
              </p>
            </div>
            
            <div class="comparison-tool">
              <div class="comparison-controls">
                <div class="control-group">
                  <label class="control-label">Compare States:</label>
                  <div class="state-selectors">
                    <select v-model="compareState1" class="compare-selector">
                      <option value="">Select State 1</option>
                      <option value="california">California</option>
                      <option value="texas">Texas</option>
                      <option value="florida">Florida</option>
                      <option value="new-york">New York</option>
                    </select>
                    <span class="vs-text">vs</span>
                    <select v-model="compareState2" class="compare-selector">
                      <option value="">Select State 2</option>
                      <option value="california">California</option>
                      <option value="texas">Texas</option>
                      <option value="florida">Florida</option>
                      <option value="new-york">New York</option>
                    </select>
                  </div>
                </div>
                <button class="compare-btn" @click="runComparison" :disabled="!compareState1 || !compareState2">
                  <font-awesome-icon :icon="['fas', 'balance-scale']" class="mr-2" />
                  Compare Holidays
                </button>
              </div>
              
              <div v-if="showComparison" class="comparison-results">
                <div class="result-summary">
                  <div class="summary-item">
                    <div class="summary-number">{{ comparisonData.uniqueHolidays }}</div>
                    <div class="summary-label">Unique Holidays</div>
                  </div>
                  <div class="summary-item">
                    <div class="summary-number">{{ comparisonData.sharedHolidays }}</div>
                    <div class="summary-label">Shared Holidays</div>
                  </div>
                  <div class="summary-item">
                    <div class="summary-number">{{ comparisonData.totalDifference }}</div>
                    <div class="summary-label">Days Difference</div>
                  </div>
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

interface RegionalHoliday {
  id: string
  name: string
  month: string
  day: string
  year: string
  states: string[]
  description: string
  observance: string
  closure: string
  note?: string
  date: string
}

export default Vue.extend({
  name: 'StateRegional2024Holidays',
  data() {
    return {
      selectedState: 'all',
      compareState1: '',
      compareState2: '',
      showComparison: false,
      comparisonData: {
        uniqueHolidays: 0,
        sharedHolidays: 0,
        totalDifference: 0
      },
      regionalHolidays: [
        {
          id: 'cesar-chavez-day',
          name: 'César Chávez Day',
          month: 'MAR',
          day: '31',
          year: '2024',
          states: ['CA', 'TX', 'CO'],
          description: 'Honoring the civil rights and labor leader César Chávez.',
          observance: 'March 31st annually',
          closure: 'State offices closed in observing states',
          note: 'Optional holiday in some jurisdictions',
          date: '2024-03-31'
        },
        {
          id: 'patriots-day',
          name: "Patriots' Day",
          month: 'APR',
          day: '15',
          year: '2024',
          states: ['MA', 'ME'],
          description: 'Commemorating the battles of Lexington and Concord.',
          observance: 'Third Monday in April',
          closure: 'State offices closed',
          note: 'Boston Marathon is held on this day',
          date: '2024-04-15'
        },
        {
          id: 'confederate-memorial-day',
          name: 'Confederate Memorial Day',
          month: 'APR',
          day: '22',
          year: '2024',
          states: ['AL', 'FL', 'GA'],
          description: 'Honoring Confederate soldiers who died in the Civil War.',
          observance: 'Various dates by state',
          closure: 'State offices closed in some areas',
          note: 'Dates vary by state',
          date: '2024-04-22'
        },
        {
          id: 'admission-day-ca',
          name: 'Admission Day',
          month: 'SEP',
          day: '09',
          year: '2024',
          states: ['CA'],
          description: 'Celebrating California\'s admission to the Union.',
          observance: 'September 9th annually',
          closure: 'Not a state holiday since 2010',
          note: 'Observed but not a legal holiday',
          date: '2024-09-09'
        },
        {
          id: 'alaska-day',
          name: 'Alaska Day',
          month: 'OCT',
          day: '18',
          year: '2024',
          states: ['AK'],
          description: 'Commemorating the transfer of Alaska from Russia to the United States.',
          observance: 'October 18th annually',
          closure: 'State offices closed',
          date: '2024-10-18'
        },
        {
          id: 'nevada-day',
          name: 'Nevada Day',
          month: 'OCT',
          day: '25',
          year: '2024',
          states: ['NV'],
          description: 'Celebrating Nevada\'s admission to the Union.',
          observance: 'Last Friday in October',
          closure: 'State offices closed',
          date: '2024-10-25'
        },
        {
          id: 'election-day',
          name: 'Election Day',
          month: 'NOV',
          day: '05',
          year: '2024',
          states: ['DE', 'HI', 'IL', 'IN', 'LA', 'MT', 'NH', 'NJ', 'NY', 'OH', 'PA', 'RI', 'WV'],
          description: 'General Election Day in the United States.',
          observance: 'First Tuesday after first Monday in November',
          closure: 'State holiday in some states',
          note: 'Varies by state and local jurisdiction',
          date: '2024-11-05'
        },
        {
          id: 'lincoln-birthday',
          name: "Lincoln's Birthday",
          month: 'FEB',
          day: '12',
          year: '2024',
          states: ['IL', 'CT', 'MO', 'NY'],
          description: 'Honoring the 16th President of the United States.',
          observance: 'February 12th annually',
          closure: 'State offices closed in some states',
          date: '2024-02-12'
        },
        {
          id: 'robert-e-lee-day',
          name: 'Robert E. Lee Day',
          month: 'JAN',
          day: '15',
          year: '2024',
          states: ['AL', 'MS'],
          description: 'Honoring Confederate General Robert E. Lee.',
          observance: 'Third Monday in January',
          closure: 'Combined with MLK Day in some states',
          note: 'Controversial observance',
          date: '2024-01-15'
        },
        {
          id: 'kuhio-day',
          name: 'Prince Kūhiō Day',
          month: 'MAR',
          day: '26',
          year: '2024',
          states: ['HI'],
          description: 'Honoring Prince Jonah Kūhiō Kalanianaʻole.',
          observance: 'March 26th annually',
          closure: 'State offices closed',
          date: '2024-03-26'
        }
      ] as RegionalHoliday[]
    }
  },
  computed: {
    filteredHolidays(): RegionalHoliday[] {
      if (this.selectedState === 'all') {
        return this.regionalHolidays
      }
      return this.regionalHolidays.filter(holiday => 
        holiday.states.some(state => state.toLowerCase() === this.selectedState.toLowerCase() || 
                           this.getFullStateName(state).toLowerCase() === this.selectedState.toLowerCase())
      )
    }
  },
  methods: {
    filterHolidays() {
      // Method is reactive through computed property
    },
    getFullStateName(abbreviation: string): string {
      const stateMap: Record<string, string> = {
        'AL': 'alabama', 'AK': 'alaska', 'CA': 'california', 'CO': 'colorado',
        'CT': 'connecticut', 'DE': 'delaware', 'FL': 'florida', 'GA': 'georgia',
        'HI': 'hawaii', 'IL': 'illinois', 'IN': 'indiana', 'LA': 'louisiana',
        'MA': 'massachusetts', 'ME': 'maine', 'MI': 'michigan', 'MO': 'missouri',
        'MS': 'mississippi', 'MT': 'montana', 'NH': 'new-hampshire', 'NJ': 'new-jersey',
        'NV': 'nevada', 'NY': 'new-york', 'OH': 'ohio', 'PA': 'pennsylvania',
        'RI': 'rhode-island', 'TX': 'texas', 'WV': 'west-virginia'
      }
      return stateMap[abbreviation] || abbreviation.toLowerCase()
    },
    addToCalendar(holiday: RegionalHoliday) {
      console.log('Adding to calendar:', holiday.name)
    },
    viewStateDetails(holiday: RegionalHoliday) {
      console.log('Viewing state details for:', holiday.name)
    },
    runComparison() {
      this.showComparison = true
      // Mock comparison data
      this.comparisonData = {
        uniqueHolidays: Math.floor(Math.random() * 5) + 2,
        sharedHolidays: Math.floor(Math.random() * 3) + 1,
        totalDifference: Math.floor(Math.random() * 10) + 1
      }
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
  @apply flex justify-center;
}

.filter-container {
  @apply flex items-center space-x-4 bg-white rounded-xl p-4 border border-gray-200 shadow-sm;
}

.filter-label {
  @apply text-sm font-semibold text-gray-700;
}

.state-selector {
  @apply px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-h-[44px];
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

.regional-card {
  @apply border-blue-200 hover:border-blue-300;
}

.regional-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 15px 35px rgba(59, 130, 246, 0.1);
}

/* Holiday Date Badge */
.holiday-date-badge {
  @apply text-center text-white p-4;
  background: linear-gradient(135deg, #3b82f6, #60a5fa) !important;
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

.holiday-states {
  @apply flex flex-wrap gap-1 mb-2;
}

.state-badge {
  @apply bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-semibold;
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
  @apply text-blue-500 mt-0.5 flex-shrink-0;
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
  background: linear-gradient(135deg, #3b82f6, #60a5fa) !important;
  color: white !important;
}

.action-btn:hover {
  background: linear-gradient(135deg, #2563eb, #3b82f6) !important;
  transform: translateY(-1px);
}

.action-btn.secondary {
  background: transparent !important;
  color: #3b82f6 !important;
  border: 1px solid #3b82f6;
}

.action-btn.secondary:hover {
  background: #3b82f6 !important;
  color: white !important;
}

/* Insights Section */
.insights-section {
  @apply mb-16;
}

.insights-card {
  @apply bg-gray-50 rounded-2xl p-8 border border-gray-200;
}

.insight-item {
  @apply bg-white rounded-xl p-6 border border-gray-100;
}

.insight-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4;
  background: linear-gradient(135deg, #3b82f6, #60a5fa) !important;
}

.insight-title {
  @apply text-lg font-bold text-gray-900 mb-3;
}

.insight-list {
  @apply space-y-1;
}

.insight-list li {
  @apply text-sm text-gray-600;
}

/* Comparison Section */
.comparison-section {
  @apply mb-8;
}

.comparison-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200;
}

.comparison-tool {
  @apply space-y-6;
}

.comparison-controls {
  @apply flex flex-col lg:flex-row lg:items-end lg:space-x-6 space-y-4 lg:space-y-0;
}

.control-group {
  @apply flex-1;
}

.control-label {
  @apply block text-sm font-semibold text-gray-700 mb-2;
}

.state-selectors {
  @apply flex items-center space-x-3;
}

.compare-selector {
  @apply flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-h-[44px];
}

.vs-text {
  @apply text-gray-500 font-semibold;
}

.compare-btn {
  @apply px-6 py-3 rounded-lg font-semibold transition-all duration-300 min-h-[44px] flex items-center justify-center;
  background: linear-gradient(135deg, #3b82f6, #60a5fa) !important;
  color: white !important;
}

.compare-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #2563eb, #3b82f6) !important;
  transform: translateY(-1px);
}

.compare-btn:disabled {
  @apply opacity-50 cursor-not-allowed;
}

.comparison-results {
  @apply bg-blue-50 rounded-xl p-6;
}

.result-summary {
  @apply grid grid-cols-3 gap-6;
}

.summary-item {
  @apply text-center;
}

.summary-number {
  @apply text-2xl font-bold text-blue-600 mb-1;
}

.summary-label {
  @apply text-sm text-gray-600;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .holidays-grid {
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
  
  .insights-card {
    @apply p-6;
  }
  
  .insight-item {
    @apply p-4 mb-4;
  }
  
  .comparison-card {
    @apply p-6;
  }
  
  .comparison-controls {
    @apply flex-col space-y-4;
  }
  
  .state-selectors {
    @apply flex-col space-x-0 space-y-3;
  }
  
  .vs-text {
    @apply text-center;
  }
  
  .result-summary {
    @apply grid-cols-1 gap-4;
  }
  
  .filter-container {
    @apply flex-col space-x-0 space-y-3 p-6;
  }
}
</style>