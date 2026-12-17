<template>
  <el-card>
    <template #header>
      <span class="card-header">单证核验</span>
    </template>
    <el-empty v-if="!certificates.length" description="暂无单证" />
    <el-table v-else :data="certificates" border stripe>
      <el-table-column prop="title" label="单证标题" min-width="160" />
      <el-table-column prop="type" label="类型" width="110" />
      <el-table-column prop="uploader" label="上传方" width="120" />
      <el-table-column label="上传时间" width="170">
        <template #default="{ row }">{{ formatTime(row.timestamp) }}</template>
      </el-table-column>
      <el-table-column label="文件哈希" min-width="180">
        <template #default="{ row }">{{ shortHash(row.fileHash) }}</template>
      </el-table-column>
      <el-table-column label="核验状态" width="110">
        <template #default="{ row }">
          <el-tag :type="row.fileHash ? 'success' : 'primary'">
            {{ row.fileHash ? '已存证' : '已上链' }}
          </el-tag>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { formatTime, shortHash } from '../../gongju/syGeshihua'

defineProps({
  certificates: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.card-header {
  font-weight: 600;
}
</style>
