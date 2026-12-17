<template>
  <el-aside width="220px" class="sidebar">
    <div class="logo">
      <el-icon :size="22"><Coin /></el-icon>
      <span>区块链溯源系统</span>
    </div>
    <el-menu
      :default-active="activePath"
      router
      class="sidebar-menu"
      background-color="#1f2d3d"
      text-color="#c0ccda"
      active-text-color="#409eff"
    >
      <el-menu-item index="/suyuan-chaxun">
        <el-icon><Search /></el-icon>
        <span>溯源查询</span>
      </el-menu-item>
      <el-menu-item index="/liuzhuan-luru">
        <el-icon><EditPen /></el-icon>
        <span>流转录入</span>
      </el-menu-item>
      <el-menu-item index="/jiedian-jiankong">
        <el-icon><Monitor /></el-icon>
        <span>节点监控</span>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activePath = computed(() => route.path)
</script>

<style scoped>
.sidebar {
  background-color: #1f2d3d;
  height: 100%;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  padding: 20px 16px;
  border-bottom: 1px solid #2b3a4d;
}

.sidebar-menu {
  border-right: none;
}

.sidebar-menu .el-menu-item {
  height: 48px;
}
</style>
