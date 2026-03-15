/**
 * 平台展示代币配置
 * 合约地址: 0x52701fc69917dDE821E1fDE41aEC8190c5004675
 */
export const DISPLAY_TOKEN = {
  /** 合约地址 */
  contractAddress: '0x52701fc69917dDE821E1fDE41aEC8190c5004675',
  /** 代币符号（可后续从链上或配置拉取） */
  symbol: 'XGL',
  /** 代币名称 */
  name: 'XGL',
  /** 代币小数位（可后续从链上拉取） */
  decimals: 0,
  /** 网络名称（可后续从链上拉取） */
  network: 'Sepolia',
} as const

/** 多语言选项（仅 UI，后续可接 i18n） */
export const LANG_OPTIONS = [
  { value: 'zh', label: '简体中文' },
  { value: 'en', label: 'English' },
] as const