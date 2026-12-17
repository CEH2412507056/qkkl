<template>
  <el-row :gutter="16">
    <el-col v-for="node in nodes" :key="node.id" :xs="24" :sm="12" :md="8" :lg="8">
      <el-card class="node-card" shadow="hover">
        <div class="node-head">
          <span class="node-name">{{ node.name }}</span>
          <el-tag :type="node.online ? 'success' : 'info'" size="small">
            {{ node.online ? '在线' : '离线' }}
          </el-tag>
        </div>
        <div class="node-meta">
          <el-tag size="small" effect="plain">{{ node.role }}</el-tag>
        </div>
        <div class="node-address">
          <el-icon><MapLocation /></el-icon>
          <span>{{ node.address }}</span>
        </div>
        <div class="node-peer">Peer 连接数：{{ node.peerCount }}</div>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup>
defineProps({
  nodes: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.node-card {
  margin-bottom: 16px;
}

.node-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.node-name {
  font-weight: 600;
  font-size: 15px;
}

.node-meta {
  margin-bottom: 10px;
}

.node-address {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #606266;
  font-size: 13px;
  margin-bottom: 6px;
}

.node-peer {
  color: #909399;
  font-size: 13px;
}
</style>
