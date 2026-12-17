<template>
  <el-card>
    <template #header>
      <span class="card-header">单证上传</span>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
      <el-form-item label="商品编号" prop="code">
        <el-input v-model="form.code" placeholder="请输入已建档的商品编号" />
      </el-form-item>
      <el-form-item label="单证类型" prop="type">
        <el-select v-model="form.type" placeholder="请选择类型" style="width: 100%">
          <el-option v-for="item in CERT_TYPE_OPTIONS" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="单证标题" prop="title">
        <el-input v-model="form.title" placeholder="如 产品质量检测报告" />
      </el-form-item>
      <el-form-item label="上传方">
        <el-input v-model="form.uploader" placeholder="请输入上传方角色或名称" />
      </el-form-item>
      <el-form-item label="文件哈希">
        <el-input v-model="form.fileHash" placeholder="选填，文件指纹哈希" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :loading="loading" @click="onSubmit">单证上链</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { uploadCertificate } from '../../api/danzhengApi'
import { CERT_TYPE_OPTIONS } from '../../peizhi/jueseZidian'
import { chenggongTongzhi, cuowuTongzhi } from '../../gongju/syShuaxinTongzhi'

const emit = defineEmits(['success'])

const formRef = ref()
const loading = ref(false)

const form = reactive({
  code: '',
  type: '合格证',
  title: '',
  uploader: '',
  fileHash: ''
})

const rules = {
  code: [{ required: true, message: '请输入商品编号', trigger: 'blur' }],
  title: [{ required: true, message: '请输入单证标题', trigger: 'blur' }]
}

function resetForm() {
  formRef.value?.resetFields()
  form.type = '合格证'
}

async function onSubmit() {
  await formRef.value.validate()
  loading.value = true
  try {
    const { code, ...payload } = form
    await uploadCertificate(code, payload)
    chenggongTongzhi('单证已上传并上链')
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
