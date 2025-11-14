<template>
  <a-layout-content style="padding: 24px; background: #f0f2f5; min-height: calc(100vh - 64px)">
    <a-card>
      <template #title>
        <div style="display: flex; justify-content: space-between; align-items: center">
          <h2 style="margin: 0">Projects</h2>
          <a-space>
            <a-input-search
              v-model:value="searchText"
              placeholder="Search projects..."
              style="width: 250px"
              @search="handleSearch"
            />
            <a-button type="primary" @click="handleAddProject">
              <template #icon><PlusOutlined /></template>
              Add Project
            </a-button>
          </a-space>
        </div>
      </template>

      <a-table
        :columns="columns"
        :data-source="tableData"
        :loading="loading"
        :pagination="{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `Total ${total} projects` }"
        row-key="id"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="getStatusColor(record.status)">
              {{ record.status || 'N/A' }}
            </a-tag>
          </template>
          <template v-else-if="column.key === 'actions'">
            <a-space>
              <a-button type="link" size="small" @click="handleView(record)">
                View
              </a-button>
              <a-button type="link" size="small" @click="handleEdit(record)">
                Edit
              </a-button>
              <a-popconfirm
                title="Are you sure you want to delete this project?"
                @confirm="handleDelete(record)"
              >
                <a-button type="link" size="small" danger>Delete</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- Add/Edit Project Modal (Placeholder) -->
    <a-modal
      v-model:open="modalVisible"
      :title="modalTitle"
      @ok="handleModalOk"
      @cancel="handleModalCancel"
    >
      <p>Project form will be implemented here</p>
    </a-modal>
  </a-layout-content>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import { message } from 'ant-design-vue'
import { useAppState } from '../composables/useAppState'

const { sheetData, headers, db } = useAppState()
const searchText = ref('')
const loading = ref(false)
const modalVisible = ref(false)
const modalTitle = ref('Add Project')
const currentRecord = ref(null)

// Generate columns from headers (dynamic based on Excel structure)
const columns = computed(() => {
  const baseColumns = (headers.value || []).slice(0, 5).map((header, index) => ({
    title: header,
    dataIndex: header,
    key: header,
    ellipsis: true
  }))

  // Add action column
  return [
    ...baseColumns,
    {
      title: 'Status',
      key: 'status',
      width: 120
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 180,
      fixed: 'right'
    }
  ]
})

const tableData = computed(() => {
  if (!sheetData.value || sheetData.value.length === 0) {
    return []
  }
  
  // Add an id field for each row
  return sheetData.value.map((row, index) => ({
    ...row,
    id: index + 1,
    status: row.status || 'Active' // Placeholder status
  }))
})

function handleSearch() {
  // Search functionality will be implemented
  message.info('Search functionality coming soon')
}

function handleAddProject() {
  modalTitle.value = 'Add Project'
  currentRecord.value = null
  modalVisible.value = true
}

function handleView(record) {
  message.info(`View project: ${JSON.stringify(record)}`)
}

function handleEdit(record) {
  modalTitle.value = 'Edit Project'
  currentRecord.value = record
  modalVisible.value = true
}

function handleDelete(record) {
  message.success(`Project deleted: ${record.id}`)
  // Delete functionality will be implemented
}

function handleModalOk() {
  message.success('Project saved successfully')
  modalVisible.value = false
}

function handleModalCancel() {
  modalVisible.value = false
}

function getStatusColor(status) {
  const colors = {
    'Active': 'green',
    'Inactive': 'default',
    'Completed': 'blue',
    'On Hold': 'orange'
  }
  return colors[status] || 'default'
}

onMounted(() => {
  // Load data if needed
})
</script>

