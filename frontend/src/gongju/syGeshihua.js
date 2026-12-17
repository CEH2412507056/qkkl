// 格式化工具：时间戳、哈希等展示处理

// 时间戳格式化为 YYYY-MM-DD HH:mm:ss
export function formatTime(timestamp) {
  if (!timestamp) return '-'
  const date = new Date(Number(timestamp))
  if (Number.isNaN(date.getTime())) return '-'

  const pad = n => String(n).padStart(2, '0')
  const y = date.getFullYear()
  const m = pad(date.getMonth() + 1)
  const d = pad(date.getDate())
  const hh = pad(date.getHours())
  const mm = pad(date.getMinutes())
  const ss = pad(date.getSeconds())
  return `${y}-${m}-${d} ${hh}:${mm}:${ss}`
}

// 哈希截断显示：前 6 位 ... 后 6 位
export function shortHash(hash) {
  if (!hash) return '-'
  if (hash.length <= 16) return hash
  return `${hash.slice(0, 6)}...${hash.slice(-6)}`
}
