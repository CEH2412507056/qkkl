// 供应链角色字典
export const ROLE_LIST = ['生产商', '加工商', '仓储方', '物流商', '销售商', '监管方']

export const ROLE_OPTIONS = ROLE_LIST.map(role => ({ label: role, value: role }))

// 单证类型字典
export const CERT_TYPE_LIST = ['合格证', '检测报告', '原产地证明', '质检证书', '其他']

export const CERT_TYPE_OPTIONS = CERT_TYPE_LIST.map(type => ({ label: type, value: type }))
