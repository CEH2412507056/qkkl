<template>
  <el-container class="app-container">
    <Cebianlan />
    <el-container>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import Cebianlan from './components/luru/Cebianlan.vue'
</script>

<style scoped>
.app-container {
  height: 100%;
}
</style>
