<template>
  <a-layout-header style="background: #fff; padding: 0 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.1)">
    <div style="display: flex; align-items: center; justify-content: space-between; height: 64px">
      <div style="display: flex; align-items: center; gap: 24px">
        <h2 style="margin: 0; color: #1890ff">Project Manager</h2>
        <a-menu
          mode="horizontal"
          :selected-keys="[currentRoute]"
          style="border-bottom: none"
        >
          <a-menu-item key="/home" @click="$router.push('/home')">
            <template #icon><HomeOutlined /></template>
            Home
          </a-menu-item>
          <a-menu-item key="/projects" @click="$router.push('/projects')">
            <template #icon><FolderOutlined /></template>
            Projects
          </a-menu-item>
        </a-menu>
      </div>
      <a-button 
        type="primary" 
        @click="handleExport"
        :icon="h(DownloadOutlined)"
      >
        Export Excel
      </a-button>
    </div>
  </a-layout-header>
</template>

<script setup>
import { computed, h } from 'vue'
import { useRoute } from 'vue-router'
import { HomeOutlined, FolderOutlined, DownloadOutlined } from '@ant-design/icons-vue'
import { useExcelExporter } from '../composables/useExcelExporter'

const route = useRoute()
const { exportToExcel } = useExcelExporter()

const currentRoute = computed(() => route.path)

function handleExport() {
  exportToExcel('projects-export.xlsx')
}
</script>

