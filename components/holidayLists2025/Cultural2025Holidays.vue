<template>
  <section class="cultural-holidays py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Cultural & Religious Observances
            <span class="text-gradient-cultural">2025</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Important cultural and religious observances celebrated by the diverse workforce in the UAE. 
            These dates help create an inclusive workplace that respects all backgrounds and traditions.
          </p>
        </div>

        <!-- Cultural Categories -->
        <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          <div class="cultural-category">
            <div class="category-header islamic">
              <font-awesome-icon :icon="['fas', 'star-and-crescent']" class="text-2xl mb-2" />
              <h3 class="text-xl font-bold">Islamic Observances</h3>
            </div>
            <div class="cultural-events">
              <div 
                v-for="(event, index) in islamicEvents" 
                :key="index"
                class="cultural-event"
              >
                <div class="event-date">
                  <span class="date-text">{{ event.date }}</span>
                </div>
                <div class="event-info">
                  <h4 class="event-name">{{ event.name }}</h4>
                  <p class="event-note">{{ event.note }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="cultural-category">
            <div class="category-header christian">
              <font-awesome-icon :icon="['fas', 'cross']" class="text-2xl mb-2" />
              <h3 class="text-xl font-bold">Christian Observances</h3>
            </div>
            <div class="cultural-events">
              <div 
                v-for="(event, index) in christianEvents" 
                :key="index"
                class="cultural-event"
              >
                <div class="event-date">
                  <span class="date-text">{{ event.date }}</span>
                </div>
                <div class="event-info">
                  <h4 class="event-name">{{ event.name }}</h4>
                  <p class="event-note">{{ event.note }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="cultural-category">
            <div class="category-header hindu">
              <font-awesome-icon :icon="['fas', 'om']" class="text-2xl mb-2" />
              <h3 class="text-xl font-bold">Hindu Festivals</h3>
            </div>
            <div class="cultural-events">
              <div 
                v-for="(event, index) in hinduEvents" 
                :key="index"
                class="cultural-event"
              >
                <div class="event-date">
                  <span class="date-text">{{ event.date }}</span>
                </div>
                <div class="event-info">
                  <h4 class="event-name">{{ event.name }}</h4>
                  <p class="event-note">{{ event.note }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Inclusive Workplace Guidelines -->
        <div class="inclusive-guidelines p-8 rounded-2xl"
             style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;">
          <h3 class="text-2xl font-bold text-gray-900 mb-6 text-center">
            Creating an Inclusive Workplace in the UAE
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="guideline-card">
              <div class="guideline-icon respect">
                <font-awesome-icon :icon="['fas', 'hands-helping']" />
              </div>
              <h4 class="font-semibold text-gray-900 mb-2">Cultural Respect</h4>
              <p class="text-gray-600 text-sm">
                Acknowledge and respect diverse religious and cultural practices of your international workforce.
              </p>
            </div>
            <div class="guideline-card">
              <div class="guideline-icon flexible">
                <font-awesome-icon :icon="['fas', 'clock']" />
              </div>
              <h4 class="font-semibold text-gray-900 mb-2">Flexible Scheduling</h4>
              <p class="text-gray-600 text-sm">
                Offer flexible work arrangements during important religious observances and cultural celebrations.
              </p>
            </div>
            <div class="guideline-card">
              <div class="guideline-icon communication">
                <font-awesome-icon :icon="['fas', 'comments']" />
              </div>
              <h4 class="font-semibold text-gray-900 mb-2">Open Communication</h4>
              <p class="text-gray-600 text-sm">
                Encourage employees to share their cultural needs and important dates with management.
              </p>
            </div>
            <div class="guideline-card">
              <div class="guideline-icon policy">
                <font-awesome-icon :icon="['fas', 'file-contract']" />
              </div>
              <h4 class="font-semibold text-gray-900 mb-2">Clear Policies</h4>
              <p class="text-gray-600 text-sm">
                Establish clear, fair policies for religious accommodation and cultural leave requests.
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

interface CulturalEvent {
  name: string
  date: string
  note: string
}

export default Vue.extend({
  name: 'Cultural2025Holidays',
  data() {
    return {
      islamicEvents: [
        {
          name: 'Laylat al-Qadr',
          date: 'Mar 27',
          note: 'Night of Power during Ramadan'
        },
        {
          name: 'Ramadan Begins',
          date: 'Mar 1',
          note: 'Holy month of fasting'
        },
        {
          name: 'Eid Al Fitr',
          date: 'Mar 30-31',
          note: 'Festival of breaking the fast'
        },
        {
          name: 'Hajj Season',
          date: 'Jun 1-10',
          note: 'Pilgrimage season'
        },
        {
          name: 'Eid Al Adha',
          date: 'Jun 6-7',
          note: 'Festival of Sacrifice'
        },
        {
          name: 'Muharram',
          date: 'Jun 26',
          note: 'Islamic New Year'
        }
      ] as CulturalEvent[],
      christianEvents: [
        {
          name: 'Orthodox New Year',
          date: 'Jan 14',
          note: 'Julian calendar New Year'
        },
        {
          name: 'Orthodox Epiphany',
          date: 'Jan 19',
          note: 'Celebration of Christ\'s baptism'
        },
        {
          name: 'Orthodox Easter',
          date: 'Apr 20',
          note: 'Resurrection celebration'
        },
        {
          name: 'Catholic Easter',
          date: 'Apr 13',
          note: 'Western Easter Sunday'
        },
        {
          name: 'Good Friday',
          date: 'Apr 11',
          note: 'Crucifixion commemoration'
        },
        {
          name: 'Christmas Day',
          date: 'Dec 25',
          note: 'Birth of Jesus Christ'
        }
      ] as CulturalEvent[],
      hinduEvents: [
        {
          name: 'Makar Sankranti',
          date: 'Jan 14',
          note: 'Harvest festival'
        },
        {
          name: 'Maha Shivratri',
          date: 'Feb 26',
          note: 'Great night of Shiva'
        },
        {
          name: 'Holi',
          date: 'Mar 14',
          note: 'Festival of colors'
        },
        {
          name: 'Ram Navami',
          date: 'Apr 6',
          note: 'Birth of Lord Rama'
        },
        {
          name: 'Diwali',
          date: 'Oct 20',
          note: 'Festival of lights'
        },
        {
          name: 'Karva Chauth',
          date: 'Oct 17',
          note: 'Fasting for spouse\'s wellbeing'
        }
      ] as CulturalEvent[]
    }
  }
})
</script>

<style lang="postcss" scoped>
.cultural-holidays {
  position: relative;
}

.text-gradient-cultural {
  background: linear-gradient(135deg, #dc2626, #ef4444) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #dc2626 !important;
}

@supports not (background-clip: text) {
  .text-gradient-cultural {
    color: #dc2626 !important;
    background: none !important;
  }
}

.cultural-category {
  @apply bg-white rounded-2xl p-6 border border-gray-200 shadow-lg;
}

.category-header {
  @apply text-center p-4 rounded-xl mb-6 text-white;
}

.category-header.islamic {
  background: linear-gradient(135deg, #059669, #10b981) !important;
}

.category-header.christian {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.category-header.hindu {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.cultural-events {
  @apply space-y-4;
}

.cultural-event {
  @apply flex items-center gap-4 p-3 rounded-lg border border-gray-100 hover:border-gray-200 transition-all duration-300 hover:shadow-md;
}

.event-date {
  @apply flex-shrink-0 w-16 text-center;
}

.date-text {
  @apply text-sm font-bold;
  color: #703a95;
}

.event-info {
  @apply flex-1;
}

.event-name {
  @apply font-semibold text-gray-900 mb-1;
}

.event-note {
  @apply text-sm text-gray-600;
}

/* Inclusive Guidelines */
.inclusive-guidelines {
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
}

.guideline-card {
  @apply text-center p-4;
}

.guideline-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-xl mx-auto mb-3;
}

.guideline-icon.respect {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.guideline-icon.flexible {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.guideline-icon.communication {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.guideline-icon.policy {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .cultural-category {
    margin-bottom: 2rem;
  }

  .cultural-event {
    flex-direction: column;
    text-align: center;
    gap: 0.5rem;
  }

  .event-date {
    width: auto;
  }

  .inclusive-guidelines {
    padding: 1.5rem;
  }

  .guideline-card {
    margin-bottom: 1.5rem;
  }
}
</style>