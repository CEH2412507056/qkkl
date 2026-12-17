<template>
  <el-card>
    <template #header>
      <span class="card-header">溯源时间轴</span>
    </template>
    <el-empty v-if="!timeline.length" description="暂无溯源记录" />
    <el-timeline v-else>
      <el-timeline-item
        v-for="(item, index) in timeline"
        :key="index"
        :timestamp="formatTime(item.time)"
        :type="item.kind === 'certificate' ? 'primary' : 'success'"
      >
        <div class="timeline-title">{{ item.title }}</div>
        <div class="timeline-desc">{{ item.desc }}</div>
      </el-timeline-item>
    </el-timeline>
  </el-card>
</template>

<script setup>
import { formatTime } from '../../gongju/syGeshihua'

defineProps({
  timeline: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.card-header {
  font-weight: 600;
}

.timeline-title {
  font-weight: 600;
  margin-bottom: 4px;
}

.timeline-desc {
  color: #909399;
  font-size: 13px;
}
</style>
