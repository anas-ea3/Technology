<template>
  <div class="template-modal-overlay" v-if="isVisible" @click="closeModal">
    <div class="template-modal" @click.stop>
      <div class="modal-header">
        <h3 class="modal-title">{{ template?.name }}</h3>
        <button class="modal-close" @click="closeModal">
          <font-awesome-icon :icon="['fas', 'times']" />
        </button>
      </div>

      <div class="modal-content">
        <div class="template-preview">
          <div class="preview-document">
            <div class="document-header">
              <div class="doc-icon">
                <font-awesome-icon :icon="template?.icon || ['fas', 'file-alt']" />
              </div>
              <div class="doc-info">
                <h4>{{ template?.name }}</h4>
                <p>{{ template?.description }}</p>
              </div>
            </div>
            
            <div class="document-preview-area">
              <div class="preview-placeholder">
                <font-awesome-icon :icon="['fas', 'file-alt']" class="placeholder-icon" />
                <p>Template Preview</p>
                <span>{{ template?.name }}</span>
              </div>
            </div>
          </div>

          <div class="template-details">
            <div class="detail-section">
              <h5>Template Information</h5>
              <div class="detail-item">
                <span class="detail-label">Category:</span>
                <span class="detail-value">{{ template?.category }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Downloads:</span>
                <span class="detail-value">{{ template?.downloads }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Last Updated:</span>
                <span class="detail-value">{{ template?.lastUpdated }}</span>
              </div>
            </div>

            <div class="detail-section">
              <h5>Available Formats</h5>
              <div class="format-list">
                <div
                  class="format-item"
                  v-for="format in template?.formats"
                  :key="format"
                >
                  <span class="format-badge" :class="format.toLowerCase()">{{ format }}</span>
                  <span class="format-size">{{ getFormatSize(format) }}</span>
                </div>
              </div>
            </div>

            <div class="detail-section">
              <h5>Features</h5>
              <div class="feature-list">
                <div
                  class="feature-item"
                  v-for="feature in template?.features"
                  :key="feature"
                >
                  <font-awesome-icon :icon="['fas', 'check']" class="feature-check" />
                  <span>{{ feature }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="modal-actions">
        <button class="modal-btn secondary" @click="closeModal">
          Close Preview
        </button>
        <button class="modal-btn primary" @click="downloadTemplate">
          <font-awesome-icon :icon="['fas', 'download']" />
          Download Template
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface Template {
  id: number
  name: string
  description: string
  category: string
  downloads: string
  rating: number
  ratingCount: number
  formats: string[]
  icon: string[]
  iconClass: string
  lastUpdated: string
  features: string[]
}

export default Vue.extend({
  name: 'TemplatesPreviewModal',
  props: {
    isVisible: {
      type: Boolean,
      default: false
    },
    template: {
      type: Object as () => Template | null,
      default: null
    }
  },
  watch: {
    isVisible(newValue: boolean) {
      if (newValue) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = 'auto'
      }
    }
  },
  beforeDestroy() {
    document.body.style.overflow = 'auto'
  },
  methods: {
    closeModal() {
      this.$emit('close')
    },
    
    downloadTemplate() {
      this.$emit('download', this.template)
      this.closeModal()
    },
    
    getFormatSize(format: string): string {
      const sizes: Record<string, string> = {
        'PDF': '245 KB',
        'DOC': '189 KB',
        'XLS': '156 KB'
      }
      return sizes[format] || '200 KB'
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Template Preview Modal */
.template-modal-overlay {
  @apply fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4;
  backdrop-filter: blur(10px);
}

.template-modal {
  @apply bg-white rounded-2xl max-w-4xl w-full max-h-screen overflow-hidden;
  @apply flex flex-col;
}

.modal-header {
  @apply flex items-center justify-between p-6 border-b border-gray-200;
}

.modal-title {
  @apply text-2xl font-bold text-gray-800;
}

.modal-close {
  @apply w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200;
  @apply flex items-center justify-center transition-colors;
}

.modal-content {
  @apply flex-1 overflow-auto p-6;
}

.template-preview {
  @apply grid grid-cols-1 lg:grid-cols-2 gap-8;
}

.preview-document {
  @apply bg-gray-50 rounded-xl p-6;
}

.document-header {
  @apply flex items-center space-x-4 mb-6;
}

.doc-icon {
  @apply w-12 h-12 rounded-xl bg-purple-600 text-white;
  @apply flex items-center justify-center;
}

.doc-info h4 {
  @apply text-lg font-bold text-gray-800;
}

.doc-info p {
  @apply text-gray-600;
}

.document-preview-area {
  @apply bg-white rounded-lg h-64 flex items-center justify-center;
  @apply border-2 border-dashed border-gray-300;
}

.preview-placeholder {
  @apply text-center text-gray-500;
}

.placeholder-icon {
  @apply text-4xl mb-2;
}

.template-details {
  @apply space-y-6;
}

.detail-section h5 {
  @apply text-lg font-bold text-gray-800 mb-4;
}

.detail-item {
  @apply flex justify-between items-center py-2;
}

.detail-label {
  @apply text-gray-600;
}

.detail-value {
  @apply font-medium text-gray-800;
}

.format-list {
  @apply space-y-3;
}

.format-item {
  @apply flex items-center justify-between p-3 bg-gray-50 rounded-lg;
}

.format-badge {
  @apply px-2 py-1 rounded text-xs font-medium;
}

.format-badge.pdf {
  @apply bg-red-500/20 text-red-600;
}

.format-badge.doc {
  @apply bg-blue-500/20 text-blue-600;
}

.format-badge.xls {
  @apply bg-green-500/20 text-green-600;
}

.format-size {
  @apply text-sm text-gray-500;
}

.feature-list {
  @apply space-y-2;
}

.feature-item {
  @apply flex items-center space-x-3;
}

.feature-check {
  @apply text-green-500;
}

.modal-actions {
  @apply flex space-x-4 p-6 border-t border-gray-200;
}

.modal-btn {
  @apply flex-1 px-6 py-3 rounded-lg font-semibold transition-all duration-300;
  @apply flex items-center justify-center space-x-2;
}

.modal-btn.secondary {
  @apply bg-gray-100 text-gray-700 hover:bg-gray-200;
}

.modal-btn.primary {
  @apply bg-gradient-to-r from-purple-600 to-pink-600 text-white;
  @apply hover:from-purple-700 hover:to-pink-700 transform hover:scale-105;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .template-preview {
    @apply grid-cols-1;
  }
  
  .modal-actions {
    @apply flex-col space-x-0 space-y-3;
  }
}

@media screen and (max-width: 480px) {
  .template-modal {
    @apply m-2 max-h-[90vh];
  }
}
</style>