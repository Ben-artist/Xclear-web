import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DISPLAY_TOKEN } from '@/constants/token'
import { useAccountModalStore, type AccountTab } from '@/stores/accountModalStore'
import { useXGLBalance } from '@/hooks/useXGLBalance'

/** 账户类型：现货 / 合约，可下拉切换 */
const ACCOUNT_TYPE_OPTIONS = [
  { id: 'spot' as const, label: '现货账户', icon: '现', color: 'bg-emerald-500/20 text-emerald-400' },
  { id: 'contract' as const, label: '合约账户', icon: '合', color: 'bg-blue-500/20 text-blue-400' },
] as const
type AccountTypeOption = (typeof ACCOUNT_TYPE_OPTIONS)[number]

/** 链选项，下拉选择（图标 + 名称） */
const CHAIN_OPTIONS = [
  { id: 'eth', label: 'ETH链', icon: 'E', color: 'bg-blue-500/20 text-blue-400', disabled: false },
  { id: 'bnb', label: 'BNB Chain', icon: 'B', color: 'bg-amber-500/20 text-amber-400', disabled: true },
  { id: 'arb', label: 'Arbitrum', icon: 'A', color: 'bg-sky-500/20 text-sky-400', disabled: true },
] as const
type ChainOption = (typeof CHAIN_OPTIONS)[number]
const DEFAULT_CHAIN: ChainOption = CHAIN_OPTIONS[0]

export function AccountModal() {
  const open = useAccountModalStore((s) => s.open)
  const tabFromStore = useAccountModalStore((s) => s.tab)
  const setOpen = useAccountModalStore((s) => s.setOpen)
  const { balanceLabel } = useXGLBalance()

  const [tab, setTab] = useState(tabFromStore)
  const [amount, setAmount] = useState('')
  const [accountType, setAccountType] = useState<AccountTypeOption>(ACCOUNT_TYPE_OPTIONS[1])
  const [selectedChain, setSelectedChain] = useState<ChainOption>(DEFAULT_CHAIN)
  const [chainDropdownOpen, setChainDropdownOpen] = useState(false)
  const [accountTypeDropdownOpen, setAccountTypeDropdownOpen] = useState(false)

  useEffect(() => {
    if (open) setTab(tabFromStore)
  }, [open, tabFromStore])

  const balanceDisplay = balanceLabel
  const tokenSymbol = DISPLAY_TOKEN.symbol

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-left">账户</DialogTitle>
        </DialogHeader>

        <Tabs
          value={tab}
          onValueChange={(v) => setTab(v as AccountTab)}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="deposit">充值</TabsTrigger>
            <TabsTrigger value="withdraw">提现</TabsTrigger>
          </TabsList>

          <div className="mt-4 space-y-4">
            {/* 账户类型：现货账户 / 合约账户，可下拉切换 */}
            <div>
              <div className="text-xs text-muted-foreground mb-1">账户</div>
              <DropdownMenu open={accountTypeDropdownOpen} onOpenChange={setAccountTypeDropdownOpen}>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-2 rounded-md border border-input bg-muted/30 px-3 py-2 text-sm text-foreground hover:bg-muted/50 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className={cn(
                          'w-6 h-6 rounded flex items-center justify-center text-xs font-semibold shrink-0',
                          accountType.color
                        )}
                      >
                        {accountType.icon}
                      </div>
                      <span className="truncate">{accountType.label}</span>
                    </div>
                    <ChevronDown className="h-4 w-4 opacity-50 shrink-0" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-[var(--radix-dropdown-menu-trigger-width)]" sideOffset={4}>
                  {ACCOUNT_TYPE_OPTIONS.map((option) => (
                    <DropdownMenuItem
                      key={option.id}
                      className="flex items-center gap-2"
                      onSelect={() => {
                        setAccountType(option)
                        setAccountTypeDropdownOpen(false)
                      }}
                    >
                      <div
                        className={cn(
                          'w-6 h-6 rounded flex items-center justify-center text-xs font-semibold shrink-0',
                          option.color
                        )}
                      >
                        {option.icon}
                      </div>
                      <span>{option.label}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* 链：下拉选择（图标 + 名称），受控 + modal=false 避免在 Dialog 内切换失败 */}
            <div>
              <div className="text-xs text-muted-foreground mb-1">链</div>
              <DropdownMenu open={chainDropdownOpen} onOpenChange={setChainDropdownOpen}>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-2 rounded-md border border-input bg-muted/30 px-3 py-2 text-sm text-foreground hover:bg-muted/50 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className={cn(
                          'w-6 h-6 rounded flex items-center justify-center text-xs font-semibold shrink-0',
                          selectedChain.color
                        )}
                      >
                        {selectedChain.icon}
                      </div>
                      <span className="truncate">{selectedChain.label}</span>
                    </div>
                    <ChevronDown className="h-4 w-4 opacity-50 shrink-0" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-[var(--radix-dropdown-menu-trigger-width)]" sideOffset={4} modal={false}>
                  {CHAIN_OPTIONS.map((chain) => (
                    <DropdownMenuItem
                      key={chain.id}
                      disabled={chain.disabled}
                      className="flex items-center gap-2"
                      onSelect={() => {
                        if (chain.disabled) return
                        setSelectedChain(chain)
                        setChainDropdownOpen(false)
                      }}
                    >
                      <div
                        className={cn(
                          'w-6 h-6 rounded flex items-center justify-center text-xs font-semibold shrink-0',
                          chain.color
                        )}
                      >
                        {chain.icon}
                      </div>
                      <span>{chain.label}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* 数量 + 代币（代币固定为 DISPLAY_TOKEN，动态可配置） */}
            <div>
              <div className="text-xs text-muted-foreground mb-1">数量</div>
              <div className="flex items-center gap-2 rounded-md border border-input bg-muted/30 px-3 py-2">
                <Input
                  type="text"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="border-0 bg-transparent p-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                <span className="text-sm text-muted-foreground shrink-0">{tokenSymbol}</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                <span>余额 {balanceDisplay} {tokenSymbol}</span>
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => setAmount(balanceDisplay === '--' ? '' : balanceDisplay)}
                >
                  最大
                </button>
              </div>
            </div>

            {/* 说明与主按钮 */}
            {tab === 'deposit' && (
              <>
                <p className="text-xs text-muted-foreground">
                  {selectedChain.label}的预计存款时间为 1~3 分钟
                </p>
                <Button className="w-full">
                  授权 {tokenSymbol}
                </Button>
              </>
            )}
            {tab === 'withdraw' && (
              <>
                <p className="text-xs text-muted-foreground">
                  {selectedChain.label}的预计提现时间以到账为准
                </p>
                <Button className="w-full" variant="secondary">
                  提现 {tokenSymbol}
                </Button>
              </>
            )}
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
