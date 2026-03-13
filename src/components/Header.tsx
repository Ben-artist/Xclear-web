import { useState } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import { useReadContract } from 'wagmi'
import { Wallet, Settings, Copy, ExternalLink, Power, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { erc20BalanceOfAbi } from '@/abis/erc20'
import { DISPLAY_TOKEN } from '@/constants/token'
import { useTheme } from '@/contexts/ThemeContext'
import { sepolia } from 'wagmi/chains'
import { AccountModal, type AccountTab } from '@/components/AccountModal'

/** 多语言选项（仅 UI，后续可接 i18n） */
const LANG_OPTIONS = [
  { value: 'zh', label: '简体中文' },
  { value: 'en', label: 'English' },
] as const

const Header = () => {
  const { ready, authenticated, login, logout, user } = usePrivy()
  const { theme, setTheme } = useTheme()
  const [locale, setLocale] = useState<string>(LANG_OPTIONS[0].value)
  const [accountModalOpen, setAccountModalOpen] = useState(false)
  const [accountModalTab, setAccountModalTab] = useState<AccountTab>('deposit')

  // 获取钱包地址 - Privy 可能使用不同的路径
  // 尝试多种方式获取地址
  const getWalletAddress = () => {
    if (!user) return ''

    // 方式1: 直接从 wallet 对象获取
    if (user.wallet?.address) return user.wallet.address

    // 方式2: 从 linkedAccounts 获取钱包账户
    const walletAccount = user.linkedAccounts?.find(
      (account: any) => account.type === 'wallet'
    ) as any
    if (walletAccount?.address) return walletAccount.address

    return ''
  }

  const walletAddress = getWalletAddress()

  // 用 wagmi 读 Sepolia 上 ERC20 余额（仅当已连接钱包时请求）
  const { data: balanceOfResult } = useReadContract({
    address: DISPLAY_TOKEN.contractAddress as `0x${string}`,
    abi: erc20BalanceOfAbi,
    functionName: 'balanceOf',
    args: walletAddress ? [walletAddress as `0x${string}`] : undefined,
    chainId: sepolia.id,
    query: { enabled: !!walletAddress },
  })

  // 代币 decimals 为 0，raw 即数量；格式化为千分位
  const tokenBalance =
    balanceOfResult !== undefined
      ? (Number(balanceOfResult) / 10 ** DISPLAY_TOKEN.decimals).toLocaleString('en-US', {
          maximumFractionDigits: DISPLAY_TOKEN.decimals,
        })
      : null

  // 格式化地址显示（前6位...后4位，类似 0x1234...5678）
  const formatAddress = (address: string) => {
    if (!address) return ''
    if (address.length <= 10) return address
    // 如果是 0x 开头，保留 0x
    if (address.startsWith('0x')) {
      return `${address.slice(0, 6)}...${address.slice(-4)}`
    }
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  // 复制钱包地址到剪贴板
  const copyAddress = async () => {
    if (walletAddress) {
      await navigator.clipboard.writeText(walletAddress)
    }
  }

  // 在浏览器中查看（使用 Etherscan 等区块浏览器）
  const viewInBrowser = () => {
    if (walletAddress) {
      window.open(`https://etherscan.io/address/${walletAddress}`, '_blank')
    }
  }

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 shrink-0">
      {/* Logo 和导航菜单：对齐与间距统一 */}
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-primary">XC</span>
          <span className="text-xl font-bold tracking-tight text-foreground">XClear</span>
        </div>

        <nav className="flex items-center gap-1">
          {['交易', 'LP池', '推荐', '统计', '排行榜'].map((label) => (
            <a
              key={label}
              href="#"
              className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors duration-[150ms] ease-out"
            >
              {label}
            </a>
          ))}
          <div className="flex items-center gap-1 px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors duration-150 cursor-pointer">
            <a href="#">生态系统</a>
            <span className="text-[10px] opacity-70">▼</span>
          </div>
        </nav>
      </div>

      {/* 右侧操作区：间距一致 */}
      <div className="flex items-center gap-3">
        {authenticated && walletAddress ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="flex items-center gap-2 h-9 font-mono  hover:text-foreground transition-colors duration-150">
                <Wallet size={16} className="shrink-0" />
                <span>{formatAddress(walletAddress)}</span>
                <span className="text-[10px] opacity-70">▼</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel className="flex items-center justify-between p-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <Wallet size={14} className="text-primary" />
                  </div>
                  <span className="font-medium">{formatAddress(walletAddress)}</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={(e) => {
                    e.stopPropagation()
                    copyAddress()
                  }}
                >
                  <Copy size={14} />
                </Button>
              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              {/* 您的余额：展示 DISPLAY_TOKEN 合约对应余额，需接入链上 balanceOf 才显示真实值 */}
              <div className="px-3 py-2">
                <div className="text-xs text-muted-foreground mb-2">您的余额</div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0 text-xs font-semibold text-muted-foreground">
                      {DISPLAY_TOKEN.symbol.slice(0, 2)}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{DISPLAY_TOKEN.symbol}</div>
                      <div className="text-xs text-muted-foreground">{DISPLAY_TOKEN.name}</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-foreground tabular-nums truncate">
                    {tokenBalance ?? '--'}
                  </div>
                </div>
              </div>

              <DropdownMenuSeparator />

              <div className="px-3 py-2 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-primary border-primary/50 hover:bg-primary/10"
                  onClick={() => {
                    setAccountModalTab('deposit')
                    setAccountModalOpen(true)
                  }}
                >
                  充值
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-primary border-primary/50 hover:bg-primary/10"
                  onClick={() => {
                    setAccountModalTab('withdraw')
                    setAccountModalOpen(true)
                  }}
                >
                  提现
                </Button>
              </div>

              <DropdownMenuSeparator />

              <DropdownMenuItem onClick={viewInBrowser} className="cursor-pointer">
                <ExternalLink size={16} className="mr-2" />
                在浏览器中查看
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem onClick={logout} className="cursor-pointer text-destructive focus:text-destructive">
                <Power size={16} className="mr-2" />
                断开连接
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button
            onClick={login}
            size="sm"
            className="flex items-center gap-2 h-9"
            disabled={!ready}
          >
            <Wallet size={16} className="shrink-0" />
            <span>连接钱包</span>
          </Button>
        )}
        {/* 多语言下拉（仅 UI，功能后续接入） */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" aria-label="选择语言">
              <Globe size={18} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[10rem]">
            <DropdownMenuLabel className="text-xs text-muted-foreground">语言</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {LANG_OPTIONS.map((opt) => (
              <DropdownMenuItem
                key={opt.value}
                onClick={() => setLocale(opt.value)}
                className="cursor-pointer"
              >
                {opt.label}
                {locale === opt.value && (
                  <span className="ml-auto text-xs text-muted-foreground">当前</span>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* 设置下拉：主题切换、交易面板重置、通知 */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" aria-label="设置">
              <Settings size={18} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72">
            <DropdownMenuLabel className="text-base font-semibold">设置</DropdownMenuLabel>
            <DropdownMenuSeparator />

            <div className="px-2 py-2" onClick={(e) => e.stopPropagation()}>
              <div className="text-xs font-medium text-muted-foreground mb-2">界面</div>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm">主题</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">亮色</span>
                    <Switch
                      checked={theme === 'dark'}
                      onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                    />
                    <span className="text-xs text-muted-foreground">深色</span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm">交易面板</span>
                  <Button variant="outline" size="sm" className="shrink-0 h-7 px-2.5 text-xs">
                    重置
                  </Button>
                </div>
              </div>
            </div>

            <DropdownMenuSeparator />
            <div className="px-2 py-2">
              <div className="text-xs font-medium text-muted-foreground mb-2">通知</div>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span>Telegram</span>
                  <div className="w-4 h-4 rounded border border-input bg-background shrink-0" />
                </div>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span>Discord</span>
                  <div className="w-4 h-4 rounded border border-input bg-background shrink-0" />
                </div>
              </div>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AccountModal
        open={accountModalOpen}
        onOpenChange={setAccountModalOpen}
        initialTab={accountModalTab}
        tokenBalance={tokenBalance}
      />
    </header>
  )
}

export default Header
