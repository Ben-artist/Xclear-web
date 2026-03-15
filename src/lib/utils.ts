import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * 生成 TradingView WebSocket 连接用的随机 id（与后端 hub 约定一致）
 * 返回约 22 位字母数字字符串，用于 ws url 的 query id
 */
export function generateTradingViewWsId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let id = ''
  for (let i = 0; i < 22; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return id
}

// 格式化地址显示（前6位...后4位，类似 0x1234...5678）
export const formatAddress = (address: string) => {
  if (!address) return ''
  if (address.length <= 10) return address
  // 如果是 0x 开头，保留 0x
  if (address.startsWith('0x')) {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export const copyAddress = async (text: string) => {
  if (!text) return false
  await navigator.clipboard.writeText(text)
  return true
}

// 在浏览器中查看（使用 Etherscan 等区块浏览器）
export const viewInBrowser = (walletAddress: string) => {
  if (!walletAddress) return false
  window.open(`https://sepolia.etherscan.io/address/${walletAddress}`, '_blank')
  return true
}