import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface TradingPanelProps {
  symbol: string
}

const LEVERAGE_MARKS = [5, 200, 400, 600, 1001]
const AMOUNT_QUICK = [50, 100, 500, 1000]

const TradingPanel = ({ symbol: _symbol }: TradingPanelProps) => {
  const [side, setSide] = useState<'long' | 'short'>('long')
  const [amount, setAmount] = useState('50.00')
  const [leverage, setLeverage] = useState(5)
  const [activeAmountQuick, setActiveAmountQuick] = useState<number | null>(50)

  const handleLeverageDelta = (delta: number) => {
    setLeverage((prev) => Math.max(1, Math.min(1001, prev + delta)))
  }

  return (
    <div className="flex-1 flex flex-col bg-transparent border-b border-border overflow-y-auto min-h-0">
      {/* 做多 / 做空 Tab */}
      <Tabs value={side} onValueChange={(v) => setSide(v as 'long' | 'short')} className="w-full shrink-0">
        <TabsList className="w-full h-11 p-1 rounded-lg bg-muted/90 border border-border grid grid-cols-2 gap-1">
          <TabsTrigger
            value="long"
            className="rounded-md text-sm font-medium data-[state=inactive]:bg-transparent data-[state=inactive]:text-muted-foreground data-[state=active]:bg-long data-[state=active]:text-long-foreground data-[state=active]:shadow-sm data-[state=active]:border data-[state=active]:border-long"
          >
            做多
          </TabsTrigger>
          <TabsTrigger
            value="short"
            className="rounded-md text-sm font-medium data-[state=inactive]:bg-transparent data-[state=inactive]:text-muted-foreground data-[state=active]:bg-short-bg data-[state=active]:text-short-foreground data-[state=active]:shadow-sm data-[state=active]:border data-[state=active]:border-short"
          >
            做空
          </TabsTrigger>
        </TabsList>

        <div className="p-4 space-y-4">
          {/* 可用余额 + 充值 */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">可用 0.00 USDT</span>
            <button
              type="button"
              className="w-6 h-6 rounded-full border border-border bg-muted/50 flex items-center justify-center text-foreground hover:bg-muted transition-colors"
              aria-label="充值"
            >
              <Plus size={14} />
            </button>
          </div>

          {/* 数量：大输入框 + 快捷 50/100/500/1000 */}
          <div>
            <div className="flex items-center justify-between rounded-md border border-input bg-muted/30 px-3 py-2 h-12">
              <Input
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  setActiveAmountQuick(null)
                }}
                className="border-0 bg-transparent p-0 h-auto text-base font-medium focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <span className="text-sm text-muted-foreground shrink-0">USDT</span>
            </div>
            <div className="flex gap-2 mt-2">
              {AMOUNT_QUICK.map((v) => (
                <Button
                  key={v}
                  variant={activeAmountQuick === v ? 'secondary' : 'outline'}
                  size="sm"
                  className="flex-1 h-8 text-sm"
                  onClick={() => {
                    setAmount(String(v))
                    setActiveAmountQuick(v)
                  }}
                >
                  {v}
                </Button>
              ))}
            </div>
          </div>

          {/* 杠杆：步进 - 5x + 与刻度滑块 */}
          <div>
            <div className="text-xs text-muted-foreground mb-2">杠杆</div>
            <div className="flex items-center gap-2 rounded-md border border-input bg-muted/30 px-2 py-1.5 mb-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 shrink-0"
                onClick={() => handleLeverageDelta(-1)}
              >
                -
              </Button>
              <span className="flex-1 text-center font-semibold text-primary tabular-nums">{leverage}x</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 shrink-0"
                onClick={() => handleLeverageDelta(1)}
              >
                +
              </Button>
            </div>
            <Slider
              min={1}
              max={1001}
              step={1}
              value={[leverage]}
              onValueChange={(v) => setLeverage(v[0])}
              className="w-full"
            />
            <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
              {LEVERAGE_MARKS.map((m) => (
                <span key={m}>{m}x</span>
              ))}
            </div>
          </div>

          {/* 主操作按钮：做多=开多(青绿)，做空=开空(深红褐+橙红) */}
          <Button
            className={
              side === 'long'
                ? 'w-full h-11 bg-long hover:bg-long/90 text-long-foreground font-medium transition-colors duration-150 border border-long'
                : 'w-full h-11 bg-short-bg hover:bg-short-bg/90 text-short-foreground font-medium transition-colors duration-150 border border-short'
            }
          >
            {side === 'long' ? '开多' : '开空'}
          </Button>

          {/* 交易参数：强平价格、最大利润、盈利分成、交易费 */}
          <div className="space-y-2 pt-2 border-t border-border">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">强平价格(-80% 保证金)</span>
              <span className="text-primary font-medium tabular-nums">61,864.0</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">交易费</span>
              <span className="text-foreground">0.0000 USDT 0%</span>
            </div>
          </div>
        </div>
      </Tabs>
    </div>
  )
}

export default TradingPanel
