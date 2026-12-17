<template>
  <el-card>
    <template #header>
      <span class="card-header">区块浏览器</span>
    </template>
    <el-empty v-if="!blocks.length" description="暂无区块" />
    <el-table v-else :data="blocks" border stripe row-key="index">
      <el-table-column type="expand">
        <template #default="{ row }">
          <div class="block-detail">
            <p>前区块哈希：{{ row.previousHash }}</p>
            <p>完整哈希：{{ row.hash }}</p>
            <p>Nonce：{{ row.nonce }}</p>
            <p>区块数据：{{ JSON.stringify(row.data) }}</p>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="index" label="高度" width="80" />
      <el-table-column label="出块时间" width="170">
        <template #default="{ row }">{{ formatTime(row.timestamp) }}</template>
      </el-table-column>
      <el-table-column label="数据类型" width="110">
        <template #default="{ row }">{{ row.data?.type || '创世区块' }}</template>
      </el-table-column>
      <el-table-column label="区块哈希" min-width="200">
        <template #default="{ row }">{{ shortHash(row.hash) }}</template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { formatTime, shortHash } from '../../gongju/syGeshihua'

defineProps({
  blocks: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.card-header {
  font-weight: 600;
}

.block-detail {
  padding: 8px 16px;
  color: #606266;
  font-size: 13px;
  line-height: 1.8;
  word-break: break-all;
}
</style>
