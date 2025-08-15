<template>
  <section class="compliance-laws py-20 bg-white relative overflow-hidden">
    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'balance-scale']"
              class="mr-2 text-white"
            />
            <span class="text-white font-semibold">UAE Labor Laws</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Key
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
            >UAE Labor Laws</span
          >
          & Regulations
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Stay compliant with essential UAE labor laws and regulations that
          govern employment, compensation, and workplace policies in the United
          Arab Emirates.
        </p>
      </div>

      <!-- Laws Grid -->
      <div
        class="laws-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
      >
        <!-- Employment Contracts -->
        <div class="law-card">
          <div class="law-icon contract-icon">
            <font-awesome-icon :icon="['fas', 'file-contract']" />
          </div>
          <h3 class="law-title">Employment Contracts</h3>
          <p class="law-description">
            UAE Labor Law mandates written employment contracts for all
            employees, specifying terms of employment, salary, working hours,
            and benefits.
          </p>
          <div class="law-requirements">
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>Written contract mandatory</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>Clear terms & conditions</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>MOHRE registration required</span>
            </div>
          </div>
        </div>

        <!-- Working Hours -->
        <div class="law-card">
          <div class="law-icon hours-icon">
            <font-awesome-icon :icon="['fas', 'clock']" />
          </div>
          <h3 class="law-title">Working Hours</h3>
          <p class="law-description">
            Standard working hours are limited to 8 hours per day and 48 hours
            per week, with provisions for overtime compensation and rest
            periods.
          </p>
          <div class="law-requirements">
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>8 hours per day maximum</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>48 hours per week limit</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>Overtime compensation</span>
            </div>
          </div>
        </div>

        <!-- Leave Entitlements -->
        <div class="law-card">
          <div class="law-icon leave-icon">
            <font-awesome-icon :icon="['fas', 'calendar-alt']" />
          </div>
          <h3 class="law-title">Leave Entitlements</h3>
          <p class="law-description">
            Employees are entitled to annual leave, sick leave, maternity leave,
            and public holidays as per UAE Labor Law provisions.
          </p>
          <div class="law-requirements">
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>30 days annual leave</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>90 days sick leave</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>45 days maternity leave</span>
            </div>
          </div>
        </div>

        <!-- End of Service Benefits -->
        <div class="law-card">
          <div class="law-icon benefits-icon">
            <font-awesome-icon :icon="['fas', 'money-bills']" />
          </div>
          <h3 class="law-title">End of Service Benefits</h3>
          <p class="law-description">
            Employees completing one year of service are entitled to end of
            service gratuity calculated based on length of service and final
            salary.
          </p>
          <div class="law-requirements">
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>21 days salary per year</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>30 days after 5 years</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>Automatic calculation</span>
            </div>
          </div>
        </div>

        <!-- Visa & Work Permits -->
        <div class="law-card">
          <div class="law-icon visa-icon">
            <font-awesome-icon :icon="['fas', 'passport']" />
          </div>
          <h3 class="law-title">Visa & Work Permits</h3>
          <p class="law-description">
            All employees must have valid work permits and labor cards issued by
            MOHRE, with regular renewals and compliance monitoring.
          </p>
          <div class="law-requirements">
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>Valid work permit</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>Labor card registration</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>Regular renewals</span>
            </div>
          </div>
        </div>

        <!-- Salary Protection -->
        <div class="law-card">
          <div class="law-icon salary-icon">
            <font-awesome-icon :icon="['fas', 'shield-alt']" />
          </div>
          <h3 class="law-title">Salary Protection</h3>
          <p class="law-description">
            UAE's Wage Protection System ensures timely salary payments through
            approved banks with mandatory electronic transfers and reporting.
          </p>
          <div class="law-requirements">
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>Electronic salary transfers</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>WPS compliance</span>
            </div>
            <div class="requirement-item">
              <font-awesome-icon
                :icon="['fas', 'check-circle']"
                class="requirement-icon"
              />
              <span>Timely payment mandate</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Compliance Timeline -->
      <div class="compliance-timeline">
        <h3 class="text-3xl font-bold text-gray-800 text-center mb-12">
          Compliance Timeline & Deadlines
        </h3>
        <div class="timeline-container">
          <div class="timeline-item">
            <div class="timeline-marker monthly"></div>
            <div class="timeline-content">
              <h4 class="timeline-title">Monthly</h4>
              <p class="timeline-description">
                WPS salary reporting, visa status updates, labor card renewals
              </p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker quarterly"></div>
            <div class="timeline-content">
              <h4 class="timeline-title">Quarterly</h4>
              <p class="timeline-description">
                MOHRE compliance reports, employment statistics submission
              </p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker annual"></div>
            <div class="timeline-content">
              <h4 class="timeline-title">Annual</h4>
              <p class="timeline-description">
                Labor law compliance audit, policy updates, training records
              </p>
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
  name: 'ComplianceLaws',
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

/* Law Cards */
.law-card {
  @apply p-8 bg-gradient-to-br from-gray-50 to-white rounded-3xl border transition-all duration-300 hover:shadow-lg;
  border-color: rgba(139, 92, 246, 0.1);
}

.law-card:hover {
  transform: translateY(-4px);
  border-color: rgba(139, 92, 246, 0.2);
  box-shadow: 0 20px 40px rgba(139, 92, 246, 0.1);
}

.law-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl mb-6 mx-auto;
}

.contract-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.hours-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.leave-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.benefits-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.visa-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.salary-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.law-title {
  @apply text-2xl font-bold text-gray-800 mb-4 text-center;
  font-family: 'Rubik', sans-serif;
}

.law-description {
  @apply text-gray-600 leading-relaxed mb-6 text-center;
  font-family: 'Asap', sans-serif;
}

.law-requirements {
  @apply space-y-3;
}

.requirement-item {
  @apply flex items-center text-gray-700 text-sm;
}

.requirement-icon {
  @apply text-green-500 mr-3 flex-shrink-0;
}

/* Timeline */
.compliance-timeline {
  @apply mt-20;
}

.timeline-container {
  @apply flex justify-center items-center space-x-12;
}

.timeline-item {
  @apply flex flex-col items-center text-center;
}

.timeline-marker {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-xl mb-4;
  position: relative;
}

.timeline-marker::after {
  content: '';
  @apply absolute -right-6 top-1/2 w-12 h-0.5 bg-gray-300 transform -translate-y-1/2;
}

.timeline-item:last-child .timeline-marker::after {
  display: none;
}

.monthly {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.quarterly {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.annual {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.timeline-title {
  @apply text-xl font-bold text-gray-800 mb-2;
  font-family: 'Rubik', sans-serif;
}

.timeline-description {
  @apply text-gray-600 leading-relaxed max-w-xs;
  font-family: 'Asap', sans-serif;
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .laws-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }

  .timeline-container {
    @apply flex-col space-x-0 space-y-8;
  }

  .timeline-marker::after {
    display: none;
  }
}

@media (max-width: 768px) {
  .laws-grid {
    @apply grid-cols-1;
  }

  .law-card {
    @apply p-6;
  }

  .timeline-item {
    @apply mb-6;
  }
}
</style>
