<script setup>
import LayoutNav from './components/LayoutNav.vue'
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutFooter from './components/LayoutFooter.vue'
import LayoutFixed from './components/LayoutFixed.vue'

import {useCategoryStore} from '@/stores/category'
import {onMounted} from 'vue'
import OnlineIndex from './components/OnlineIndex.vue'
const getCategory=useCategoryStore()
onMounted(()=>getCategory.GetCategory())
</script>

<template>
  <LayoutFixed />
  <LayoutNav />
  <OnlineIndex />
  <LayoutHeader />
  <RouterView />
  <LayoutFooter />
</template>

<style >
</style>