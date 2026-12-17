import { ElMessage } from 'element-plus'

// 通用消息提示
export function faTongzhi(type, message) {
  ElMessage({ type, message })
}

// 刷新成功提示
export function shuaxinTongzhi() {
  ElMessage.success('数据已刷新')
}

// 操作成功提示
export function chenggongTongzhi(message = '操作成功，数据已上链') {
  ElMessage.success(message)
}

// 错误提示
export function cuowuTongzhi(message = '操作失败，请稍后重试') {
  ElMessage.error(message)
}
