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
import { DISPLAY_TOKEN } from '@/constants/token'

/** 充值/提现固定使用 ETH 链（仅展示，不可选） */
const CHAIN_LABEL = 'ETH链'

export type AccountTab = 'deposit' | 'withdraw'

interface AccountModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** 初始 Tab：充值 或 提现 */
  initialTab?: AccountTab
  /** 当前代币余额（来自链上），未加载时为 null */
  tokenBalance: string | null
}

export function AccountModal({
  open,
  onOpenChange,
  initialTab = 'deposit',
  tokenBalance,
}: AccountModalProps) {
  const [tab, setTab] = useState<AccountTab>(initialTab)
  const [amount, setAmount] = useState('')

  useEffect(() => {
    if (open) setTab(initialTab)
  }, [open, initialTab])

  const balanceDisplay = tokenBalance ?? '--'
  const tokenSymbol = DISPLAY_TOKEN.symbol

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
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
            {/* 合约账户（仅展示） */}
            <div>
              <div className="text-xs text-muted-foreground mb-1">合约账户</div>
              <div className="flex items-center justify-between rounded-md border border-input bg-muted/30 px-3 py-2 text-sm text-foreground">
                合约账户
              </div>
            </div>

            {/* 链：固定 ETH 链，不可选 */}
            <div>
              <div className="text-xs text-muted-foreground mb-1">链</div>
              <div className="flex items-center justify-between rounded-md border border-input bg-muted/30 px-3 py-2 text-sm text-foreground">
                {CHAIN_LABEL}
              </div>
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
                  {CHAIN_LABEL}的预计存款时间为 1~3 分钟
                </p>
                <Button className="w-full">
                  授权 {tokenSymbol}
                </Button>
              </>
            )}
            {tab === 'withdraw' && (
              <>
                <p className="text-xs text-muted-foreground">
                  {CHAIN_LABEL}的预计提现时间以到账为准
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
