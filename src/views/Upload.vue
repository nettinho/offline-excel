<template>
  <div class="upload-container">
    <a-card class="upload-card" :bordered="false">
      <template #title>
        <h2 style="margin: 0">Upload Excel File</h2>
      </template>
      
      <div class="upload-content">
        <a-upload-dragger
          :file-list="fileList"
          :before-upload="beforeUpload"
          accept=".xlsx,.xls"
          :max-count="1"
          @remove="handleRemove"
        >
          <p class="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p class="ant-upload-text">Click or drag file to this area to upload</p>
          <p class="ant-upload-hint">
            Support for .xlsx and .xls files. The file will be converted to SQLite database.
          </p>
        </a-upload-dragger>

        <a-divider />

        <div v-if="uploadStatus" class="status-section">
          <a-alert
            :message="uploadStatus.message"
            :type="uploadStatus.type"
            :description="uploadStatus.description"
            show-icon
            :closable="false"
          />
        </div>

        <div v-if="validationResults.length > 0" class="validation-section">
          <h3>Validation Results</h3>
          <a-list
            :data-source="validationResults"
            size="small"
          >
            <template #renderItem="{ item }">
              <a-list-item>
                <a-list-item-meta>
                  <template #title>
                    <a-tag :color="item.type === 'success' ? 'success' : 'error'">
                      {{ item.type === 'success' ? '✓' : '✗' }}
                    </a-tag>
                    {{ item.message }}
                  </template>
                </a-list-item-meta>
              </a-list-item>
            </template>
          </a-list>
        </div>
      </div>
    </a-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { InboxOutlined } from '@ant-design/icons-vue'
import { useExcelLoader } from '../composables/useExcelLoader'

const { loadExcelFile } = useExcelLoader()
const fileList = ref([])
const uploadStatus = ref(null)
const validationResults = ref([])

async function beforeUpload(file) {
  fileList.value = [file]
  uploadStatus.value = null
  validationResults.value = []

  const result = await loadExcelFile(file)
  
  if (result.success) {
    uploadStatus.value = {
      type: 'success',
      message: 'File loaded successfully!',
      description: `Loaded ${result.rowCount} rows. Redirecting to dashboard...`
    }
  } else {
    uploadStatus.value = {
      type: 'error',
      message: 'Upload failed',
      description: result.error || 'An error occurred while processing the file'
    }
  }

  // Prevent default upload behavior
  return false
}

function handleRemove() {
  fileList.value = []
  uploadStatus.value = null
  validationResults.value = []
}
</script>

<style scoped>
.upload-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 24px;
}

.upload-card {
  max-width: 600px;
  width: 100%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.upload-content {
  padding: 8px 0;
}

.status-section {
  margin-top: 16px;
}

.validation-section {
  margin-top: 24px;
}

.validation-section h3 {
  margin-bottom: 12px;
  font-size: 16px;
}
</style>

