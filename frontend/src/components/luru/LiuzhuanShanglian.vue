<template>
  <el-card>
    <template #header>
      <span class="card-header">流转上链</span>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
      <el-form-item label="商品编号" prop="code">
        <el-input v-model="form.code" placeholder="请输入已建档的商品编号" />
      </el-form-item>
      <el-form-item label="当前环节" prop="fromRole">
        <el-select v-model="form.fromRole" style="width: 100%">
          <el-option v-for="item in ROLE_OPTIONS" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="下一环节" prop="toRole">
        <el-select v-model="form.toRole" placeholder="请选择下一环节" style="width: 100%">
          <el-option v-for="item in ROLE_OPTIONS" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="流转地点">
        <el-input v-model="form.location" placeholder="如 三亚仓储中心" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.note" type="textarea" :rows="2" placeholder="选填，流转说明" />
      </el-form-item>
      <el-form-item label="经办人">
        <el-input v-model="form.operator" placeholder="请输入经办人" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :loading="loading" @click="onSubmit">流转上链</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { transferProduct } from '../../api/shangpinApi'
import { ROLE_OPTIONS } from '../../peizhi/jueseZidian'
import { chenggongTongzhi, cuowuTongzhi } from '../../gongju/syShuaxinTongzhi'

const emit = defineEmits(['success'])

const formRef = ref()
const loading = ref(false)

const form = reactive({
  code: '',
  fromRole: '生产商',
  toRole: '',
  location: '',
  note: '',
  operator: ''
})

const rules = {
  code: [{ required: true, message: '请输入商品编号', trigger: 'blur' }],
  toRole: [{ required: true, message: '请选择下一环节', trigger: 'change' }]
}

function resetForm() {
  formRef.value?.resetFields()
  form.fromRole = '生产商'
}

async function onSubmit() {
  await formRef.value.validate()
  loading.value = true
  try {
    const { code, ...payload } = form
    await transferProduct(code, payload)
    chenggongTongzhi('流转记录已上链')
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
