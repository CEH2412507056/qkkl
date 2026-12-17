<template>
  <div class="page">
    <div class="page-title">节点监控</div>
    <div class="page-desc">查看区块链节点在线状态、区块高度与链完整性校验结果</div>

    <el-card class="status-card">
      <div class="status-row">
        <div class="status-item">
          <span class="status-label">链校验：</span>
          <el-tag v-if="verifyResult" :type="verifyResult.valid ? 'success' : 'danger'">
            {{ verifyResult.valid ? '链完整有效' : '链存在异常' }}
          </el-tag>
          <span v-if="verifyResult && verifyResult.length" class="status-extra">
            （共 {{ verifyResult.length }} 个区块）
          </span>
        </div>
        <el-button :loading="loading" @click="loadAll">
          <el-icon><Refresh /></el-icon>
          刷新
        </el-button>
      </div>
    </el-card>

    <JiedianKapianZu :nodes="nodes" />

    <QukuaiLiulanqi :blocks="blocks" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getNodeList } from '../api/jiedianApi'
import { getBlockList, verifyChain } from '../api/suyuanApi'
import JiedianKapianZu from '../components/jiankong/JiedianKapianZu.vue'
import QukuaiLiulanqi from '../components/jiankong/QukuaiLiulanqi.vue'

const loading = ref(false)
const nodes = ref([])
const blocks = ref([])
const verifyResult = ref(null)

async function loadAll() {
  loading.value = true
  try {
    const [nodeList, blockList, verify] = await Promise.all([
      getNodeList(),
      getBlockList(),
      verifyChain()
    ])
    nodes.value = nodeList
    blocks.value = blockList
    verifyResult.value = verify
  } catch (error) {
    // 错误提示已在请求拦截器中统一处理
  } finally {
    loading.value = false
  }
}

onMounted(loadAll)
</script>

<style scoped>
.status-card {
  margin-bottom: 20px;
}

.status-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.status-label {
  font-weight: 600;
}

.status-extra {
  color: #909399;
  font-size: 13px;
  margin-left: 8px;
}
</style>
