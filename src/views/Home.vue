<template>
  <a-layout-content style="padding: 24px; background: #f0f2f5; min-height: calc(100vh - 64px)">
    <a-row :gutter="[16, 16]">
      <a-col :span="24">
        <a-card>
          <template #title>
            <h2 style="margin: 0">Dashboard</h2>
          </template>
          <p>Welcome to the Project Management Dashboard</p>
          <p>This is a placeholder for the summary dashboard that will show:</p>
          <ul>
            <li>Project statistics</li>
            <li>Billable milestones overview</li>
            <li>Project execution status</li>
            <li>Key metrics and KPIs</li>
          </ul>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :md="8">
        <a-card>
          <a-statistic
            title="Total Projects"
            :value="0"
            :value-style="{ color: '#3f8600' }"
          />
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :md="8">
        <a-card>
          <a-statistic
            title="Active Milestones"
            :value="0"
            :value-style="{ color: '#1890ff' }"
          />
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :md="8">
        <a-card>
          <a-statistic
            title="Total Records"
            :value="rowCount"
            :value-style="{ color: '#cf1322' }"
          />
        </a-card>
      </a-col>
    </a-row>
  </a-layout-content>
</template>

<script setup>
import { computed } from 'vue'
import { useAppState } from '../composables/useAppState'

const { sheetData } = useAppState()

const rowCount = computed(() => sheetData.value?.length || 0)
</script>

