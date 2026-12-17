import request from './syQingqiu'

// 查询区块链节点列表
export function getNodeList() {
  return request.get('/nodes')
}
