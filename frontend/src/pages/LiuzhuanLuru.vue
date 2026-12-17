<template>
  <div class="page">
    <div class="page-title">流转录入</div>
    <div class="page-desc">完成商品建档、单证上传与流转上链，录入数据将打包写入区块链</div>

    <el-row :gutter="20">
      <el-col :xs="24" :sm="24" :md="8">
        <ShangpinJiandang @success="onSuccess" />
      </el-col>
      <el-col :xs="24" :sm="24" :md="8">
        <DanzhengShangchuan @success="onSuccess" />
      </el-col>
      <el-col :xs="24" :sm="24" :md="8">
        <LiuzhuanShanglian @success="onSuccess" />
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import ShangpinJiandang from '../components/luru/ShangpinJiandang.vue'
import DanzhengShangchuan from '../components/luru/DanzhengShangchuan.vue'
import LiuzhuanShanglian from '../components/luru/LiuzhuanShanglian.vue'

// 子组件上链成功后的统一回调（预留：刷新列表等）
function onSuccess() {}
</script>

<style scoped>
.page .el-col {
  margin-bottom: 20px;
}
</style>
