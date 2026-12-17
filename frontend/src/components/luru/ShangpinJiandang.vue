<template>
  <el-card>
    <template #header>
      <span class="card-header">商品建档</span>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
      <el-form-item label="商品编号" prop="code">
        <el-input v-model="form.code" placeholder="如 SP001" />
      </el-form-item>
      <el-form-item label="商品名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入商品名称" />
      </el-form-item>
      <el-form-item label="产地">
        <el-input v-model="form.origin" placeholder="如 海南三亚" />
      </el-form-item>
      <el-form-item label="批次">
        <el-input v-model="form.batch" placeholder="如 2026-12-A" />
      </el-form-item>
      <el-form-item label="生产商">
        <el-input v-model="form.producer" placeholder="请输入生产商" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :loading="loading" @click="onSubmit">建档上链</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { createProduct } from '../../api/shangpinApi'
import { chenggongTongzhi, cuowuTongzhi } from '../../gongju/syShuaxinTongzhi'

const emit = defineEmits(['success'])

const formRef = ref()
const loading = ref(false)

const form = reactive({
  code: '',
  name: '',
  origin: '',
  batch: '',
  producer: ''
})

const rules = {
  code: [{ required: true, message: '请输入商品编号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }]
}

function resetForm() {
  formRef.value?.resetFields()
}

async function onSubmit() {
  await formRef.value.validate()
  loading.value = true
  try {
    await createProduct({ ...form })
    chenggongTongzhi('商品已建档并上链')
    resetForm()
    emit('success')
  } catch (error) {
    cuowuTongzhi()
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.card-header {
  font-weight: 600;
}
</style>
