import request from './syQingqiu'

// 查询某商品的单证列表
export function getCertificateList(code) {
  return request.get(`/products/${code}/certificates`)
}

// 上传单证并上链
export function uploadCertificate(code, data) {
  return request.post(`/products/${code}/certificates`, data)
}
