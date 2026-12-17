<template>
  <div class="page">
    <div class="page-title">溯源查询</div>
    <div class="page-desc">输入商品编号，查询商品在上链后的完整流转与单证记录</div>

    <el-card class="search-card">
      <el-input
        v-model="code"
        placeholder="请输入商品编号，如 SP001"
        clearable
        @keyup.enter="onSearch"
      >
        <template #append>
          <el-button :loading="loading" @click="onSearch">
            <el-icon><Search /></el-icon>
            查询
          </el-button>
        </template>
      </el-input>
    </el-card>

    <template v-if="product">
      <el-card class="product-card">
        <template #header><span class="card-header">商品信息</span></template>
        <el-descriptions :column="3" border>
          <el-descriptions-item label="商品编号">{{ product.code }}</el-descriptions-item>
          <el-descriptions-item label="商品名称">{{ product.name }}</el-descriptions-item>
          <el-descriptions-item label="产地">{{ product.origin || '-' }}</el-descriptions-item>
          <el-descriptions-item label="批次">{{ product.batch || '-' }}</el-descriptions-item>
          <el-descriptions-item label="生产商">{{ product.producer || '-' }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag type="success">{{ product.status }}</el-tag>
          </el-descriptions-item>
        </el-descriptions>
      </el-card>

      <div class="content-grid">
        <SuyuanShijianzhou :timeline="timeline" />
        <DanzhengHeyan :certificates="certificates" />
      </div>
    </template>

    <el-empty v-else-if="searched" description="未查询到该商品的溯源信息" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getTrace } from '../api/suyuanApi'
import { getProductDetail } from '../api/shangpinApi'
import SuyuanShijianzhou from '../components/chaxun/SuyuanShijianzhou.vue'
import DanzhengHeyan from '../components/chaxun/DanzhengHeyan.vue'
import { cuowuTongzhi } from '../gongju/syShuaxinTongzhi'

const code = ref('')
const loading = ref(false)
const searched = ref(false)
const product = ref(null)
const timeline = ref([])
const certificates = ref([])

async function onSearch() {
  if (!code.value) {
    cuowuTongzhi('请输入商品编号')
    return
  }
  loading.value = true
  searched.value = true
  try {
    const trace = await getTrace(code.value)
    product.value = trace.product
    timeline.value = trace.timeline
    const detail = await getProductDetail(code.value)
    certificates.value = detail.certificates
  } catch (error) {
    product.value = null
    timeline.value = []
    certificates.value = []
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.search-card {
  max-width: 520px;
  margin-bottom: 20px;
}

.product-card {
  margin-bottom: 20px;
}

.card-header {
  font-weight: 600;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

@media (max-width: 900px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
}
</style>
