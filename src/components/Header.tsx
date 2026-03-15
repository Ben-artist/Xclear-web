import { useState } from 'react'
import { useConnection } from 'wagmi'
import { usePrivy } from '@privy-io/react-auth'
import { Wallet, Settings, Copy, ExternalLink, Power, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { copyAddress, formatAddress, viewInBrowser } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DISPLAY_TOKEN, LANG_OPTIONS } from '@/constants/token'
import { useTheme } from '@/contexts/ThemeContext'
import { useAccountModalStore } from '@/stores/accountModalStore'
import { useXGLBalance } from '@/hooks/useXGLBalance'

const Header = () => {
  const { ready, authenticated, login, logout, user } = usePrivy()
  const { theme, setTheme } = useTheme()
  const openAccountModal = useAccountModalStore((s) => s.openAccountModal)
  const { balanceLabel, refetchBalance } = useXGLBalance()
  const [locale, setLocale] = useState<string>(LANG_OPTIONS[0].value)
  const [copied, setCopied] = useState(false)
  const connection = useConnection()
  const privyAddress =
    user?.wallet?.address ??
    (user?.linkedAccounts?.find((a: { type?: string }) => a.type === 'wallet') as { address?: string } | undefined)?.address ??
    ''
  const walletAddress = connection.address ?? privyAddress


  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 shrink-0">
      {/* Logo 和导航菜单：对齐与间距统一 */}
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-primary">XC</span>
          <span className="text-xl font-bold tracking-tight text-foreground">XClear</span>
        </div>

        <nav className="flex items-center gap-1">
          {['交易', 'LP池', '推荐', '统计'].map((label) => (
            <a
              key={label}
              href="#"
              className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors duration-[150ms] ease-out"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>

      {/* 右侧操作区：间距一致 */}
      <div className="flex items-center gap-3">
        {authenticated && walletAddress ? (
          <DropdownMenu
            onOpenChange={(open) => {
              if (open) refetchBalance()
            }}
          >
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
                  onClick={async (e) => {
                    e.stopPropagation()
                    const copied = await copyAddress(walletAddress)
                    setCopied(copied)
                  }}
                >
                  <Copy size={14} className={copied ? 'text-green-500' : 'text-muted-foreground'} />
                </Button>
              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              <div className="flex items-center justify-between gap-2 px-3 py-2">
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
                  {balanceLabel}
                </div>
              </div>

              <DropdownMenuSeparator />

              <div className="px-3 py-2 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-primary border-primary/50 hover:bg-primary/10"
                  onClick={() => openAccountModal('deposit')}
                >
                  充值
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-primary border-primary/50 hover:bg-primary/10"
                  onClick={() => openAccountModal('withdraw')}
                >
                  提现
                </Button>
              </div>

              <DropdownMenuSeparator />

              <DropdownMenuItem onClick={() => viewInBrowser(walletAddress)} className="cursor-pointer">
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
    </header>
  )
}

export default Header
