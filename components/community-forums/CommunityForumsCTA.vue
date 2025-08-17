<template>
  <section 
    class="join-community py-20 relative overflow-hidden"
    style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%) !important;"
  >
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute inset-0" style="background-image: url('data:image/svg+xml,<svg width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" fill-rule=\"evenodd\"><g fill=\"%23334155\" fill-opacity=\"0.1\"><circle cx=\"20\" cy=\"20\" r=\"4\"/><circle cx=\"50\" cy=\"20\" r=\"4\"/><circle cx=\"80\" cy=\"20\" r=\"4\"/><circle cx=\"20\" cy=\"50\" r=\"4\"/><circle cx=\"50\" cy=\"50\" r=\"4\"/><circle cx=\"80\" cy=\"50\" r=\"4\"/><circle cx=\"20\" cy=\"80\" r=\"4\"/><circle cx=\"50\" cy=\"80\" r=\"4\"/><circle cx=\"80\" cy=\"80\" r=\"4\"/></g></g></svg>'); background-size: 100px 100px;"></div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Left Content -->
        <div>
          <!-- Badge -->
          <div class="inline-flex items-center px-6 py-3 rounded-full bg-white border border-gray-200 mb-6 shadow-sm">
            <font-awesome-icon 
              :icon="['fas', 'rocket']" 
              class="text-blue-600 mr-2"
            />
            <span class="text-gray-700 font-medium">Ready to Join?</span>
          </div>

          <!-- Main Content -->
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6 leading-tight">
            Become Part of the 
            <span 
              class="relative inline-block"
              style="background: linear-gradient(135deg, #3b82f6 0%, #9333ea 100%) !important; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;"
            >
              HR Revolution
            </span>
          </h2>

          <p class="text-xl text-gray-600 mb-8 leading-relaxed">
            Join thousands of HR professionals who are shaping the future of work. Get instant access to exclusive content, expert insights, and networking opportunities.
          </p>

          <!-- Benefits List -->
          <div class="space-y-4 mb-8">
            <div class="flex items-start space-x-4">
              <div 
                class="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-1"
                style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
              >
                <font-awesome-icon :icon="['fas', 'check']" class="text-white text-xs" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-800">Expert-Led Discussions</h4>
                <p class="text-gray-600">Learn from industry leaders and certified HR professionals</p>
              </div>
            </div>

            <div class="flex items-start space-x-4">
              <div 
                class="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-1"
                style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
              >
                <font-awesome-icon :icon="['fas', 'check']" class="text-white text-xs" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-800">Exclusive Resources</h4>
                <p class="text-gray-600">Access templates, guides, and tools shared by the community</p>
              </div>
            </div>

            <div class="flex items-start space-x-4">
              <div 
                class="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-1"
                style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
              >
                <font-awesome-icon :icon="['fas', 'check']" class="text-white text-xs" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-800">Career Networking</h4>
                <p class="text-gray-600">Connect with peers, mentors, and potential collaborators</p>
              </div>
            </div>

            <div class="flex items-start space-x-4">
              <div 
                class="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-1"
                style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
              >
                <font-awesome-icon :icon="['fas', 'check']" class="text-white text-xs" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-800">Early Access</h4>
                <p class="text-gray-600">Be first to know about new features and industry trends</p>
              </div>
            </div>
          </div>

          <!-- CTA Button -->
          <button 
            class="px-8 py-4 rounded-xl font-semibold text-lg text-white transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl"
            style="background: linear-gradient(135deg, #3b82f6 0%, #9333ea 100%) !important;"
          >
            Join Community - It's Free!
          </button>
        </div>

        <!-- Right Content - Sign Up Form -->
        <div class="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl border border-gray-100">
          <!-- Form Header -->
          <div class="text-center mb-8">
            <div 
              class="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4"
              style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;"
            >
              <font-awesome-icon :icon="['fas', 'user-plus']" class="text-white text-2xl" />
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2">Quick Sign Up</h3>
            <p class="text-gray-600">Join in under 30 seconds</p>
          </div>

          <!-- Sign Up Form -->
          <form class="space-y-6">
            <!-- Name Input -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
            </div>

            <!-- Email Input -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
            </div>

            <!-- Company Input -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Company</label>
              <input
                type="text"
                placeholder="Your company name"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              />
            </div>

            <!-- Role Selection -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Your Role</label>
              <select class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300">
                <option value="">Select your role</option>
                <option value="hr-director">HR Director</option>
                <option value="hr-manager">HR Manager</option>
                <option value="hr-specialist">HR Specialist</option>
                <option value="chro">CHRO</option>
                <option value="recruiter">Recruiter</option>
                <option value="consultant">HR Consultant</option>
                <option value="other">Other</option>
              </select>
            </div>

            <!-- Interests Checkboxes -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-3">Interests (Optional)</label>
              <div class="grid grid-cols-2 gap-3">
                <label class="flex items-center">
                  <input type="checkbox" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  <span class="ml-2 text-sm text-gray-700">Policy & Compliance</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  <span class="ml-2 text-sm text-gray-700">Technology</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  <span class="ml-2 text-sm text-gray-700">Engagement</span>
                </label>
                <label class="flex items-center">
                  <input type="checkbox" class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  <span class="ml-2 text-sm text-gray-700">Recruitment</span>
                </label>
              </div>
            </div>

            <!-- Submit Button -->
            <button 
              type="submit"
              class="w-full py-4 rounded-xl font-semibold text-lg text-white transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl"
              style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
            >
              Create My Account
            </button>

            <!-- Terms -->
            <p class="text-xs text-gray-500 text-center">
              By signing up, you agree to our 
              <a href="#" class="text-blue-600 hover:underline">Terms of Service</a> and 
              <a href="#" class="text-blue-600 hover:underline">Privacy Policy</a>
            </p>
          </form>

          <!-- Social Sign Up -->
          <div class="mt-8">
            <div class="relative">
              <div class="absolute inset-0 flex items-center">
                <div class="w-full border-t border-gray-300"></div>
              </div>
              <div class="relative flex justify-center text-sm">
                <span class="px-2 bg-white text-gray-500">Or sign up with</span>
              </div>
            </div>

            <div class="mt-6 grid grid-cols-2 gap-4">
              <button class="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-colors duration-300">
                <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span class="text-gray-700 font-medium">Google</span>
              </button>

              <button class="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-colors duration-300">
                <svg class="w-5 h-5 mr-2" fill="#0077B5" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <span class="text-gray-700 font-medium">LinkedIn</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Stats Bar -->
      <div class="mt-20">
        <div 
          class="rounded-2xl p-8 text-center"
          style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;"
        >
          <div class="grid md:grid-cols-4 gap-8 text-white">
            <div>
              <div class="text-3xl font-bold mb-2">15,420+</div>
              <div class="text-white/80">Active Members</div>
            </div>
            <div>
              <div class="text-3xl font-bold mb-2">50+</div>
              <div class="text-white/80">Countries</div>
            </div>
            <div>
              <div class="text-3xl font-bold mb-2">24/7</div>
              <div class="text-white/80">Community Support</div>
            </div>
            <div>
              <div class="text-3xl font-bold mb-2">95%</div>
              <div class="text-white/80">Satisfaction Rate</div>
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
  name: 'CommunityForumsCTA',
})
</script>

<style lang="postcss" scoped>
/* Form Focus States */
input:focus, select:focus {
  @apply outline-none ring-2 ring-blue-500 ring-opacity-50;
}

/* Checkbox Styling */
input[type="checkbox"]:checked {
  @apply bg-blue-600 border-blue-600;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .join-community {
    @apply py-16;
  }
}

@media (max-width: 768px) {
  .join-community {
    @apply py-12;
  }
  
  .join-community .container > div {
    @apply gap-12;
  }
  
  .join-community form {
    @apply p-6;
  }
}
</style>