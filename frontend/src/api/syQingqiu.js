import axios from 'axios'
import { ElMessage } from 'element-plus'

// 统一请求实例
const request = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 响应拦截：直接返回业务数据，统一提示错误
request.interceptors.response.use(
  response => response.data,
  error => {
    const message = error.response?.data?.message || '请求失败，请确认后端服务已启动'
    ElMessage.error(message)
    return Promise.reject(error)
  }
)

export default request
