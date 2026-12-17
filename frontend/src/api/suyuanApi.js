import request from './syQingqiu'

// 按商品编号查询溯源时间轴
export function getTrace(code) {
  return request.get(`/trace/${code}`)
}

// 区块浏览器：全部区块
export function getBlockList() {
  return request.get('/blocks')
}

// 按索引查询单个区块
export function getBlockByIndex(index) {
  return request.get(`/blocks/${index}`)
}

// 校验链完整性
export function verifyChain() {
  return request.get('/chain/verify')
}
