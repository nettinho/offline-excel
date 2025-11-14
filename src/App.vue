<template>
  <a-layout style="min-height: 100vh">
    <Navbar v-if="showNavbar" />
    <a-layout>
      <router-view />
    </a-layout>
  </a-layout>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppState } from './composables/useAppState'
import Navbar from './components/Navbar.vue'

const route = useRoute()
const { isDataLoaded } = useAppState()

// Show navbar only when data is loaded
const showNavbar = computed(() => {
  return isDataLoaded.value
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
    'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',
    'Noto Color Emoji';
}
</style>
