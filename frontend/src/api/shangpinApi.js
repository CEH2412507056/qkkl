import request from './syQingqiu'

// 商品列表
export function getProductList() {
  return request.get('/products')
}

// 商品建档
export function createProduct(data) {
  return request.post('/products', data)
}

// 商品详情（含单证、流转记录）
export function getProductDetail(code) {
  return request.get(`/products/${code}`)
}

// 商品流转上链
export function transferProduct(code, data) {
  return request.post(`/products/${code}/transfer`, data)
}
