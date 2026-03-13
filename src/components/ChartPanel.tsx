import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import TradingViewChart from './TradingViewChart'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface ChartPanelProps {
  symbol: string
}

/** 单列统计：上方标签、下方数值，用于横向信息条 */
const StatCol = ({
  label,
  value,
  valueClassName = 'text-foreground',
}: {
  label: string
  value: React.ReactNode
  valueClassName?: string
}) => (
  <div className="flex flex-col gap-0.5 shrink-0">
    <span className="text-xs text-muted-foreground">{label}</span>
    <span className={`text-sm font-medium tabular-nums ${valueClassName}`}>{value}</span>
  </div>
)

const ChartPanel = ({ symbol }: ChartPanelProps) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1M')

  const timeframes = ['1D', '1W', '1M']

  return (
    <div className="flex-1 flex flex-col bg-background min-h-0">
      {/* 横向信息条：左侧价格+涨跌，中间多列数据，右侧永续合约链接 */}
      <div className="px-6 py-3 border-b border-border shrink-0 flex items-center gap-8 flex-wrap">
        {/* 左侧：当前价 + 涨跌幅 */}
        <div className="flex flex-col gap-0.5 shrink-0">
          <span className="text-2xl font-bold tracking-tight text-foreground">2,025.75</span>
          <span className="text-sm font-semibold text-up">+1.23%</span>
        </div>

        {/* 中间：24h 最高/最低、资金费率、成交量、多空持仓 */}
        <div className="flex items-center gap-6 min-w-0 flex-1 flex-wrap">
          <StatCol label="24小时最高" value="2066.26" />
          <StatCol label="24小时最低" value="1985.23" valueClassName="text-down" />
          <StatCol
            label="资金费率/倒计时"
            value={
              <>
                <span className="text-foreground/80">0.0056%</span>
                <span className="text-muted-foreground mx-1">/</span>
                <span className="text-foreground">00:50:31</span>
              </>
            }
          />
          <StatCol label="24小时成交量(USDT)" value="49,282,801.25" />
          <StatCol label="多头持仓量(USDT)" value="56.4K / 8M" />
          <StatCol label="空头持仓量(USDT)" value="21K / 8M" />
        </div>

        {/* 右侧：永续合约链接 */}
        <a
          href="#"
          className="flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/90 shrink-0 transition-colors duration-150"
        >
          永续合约
          <ExternalLink size={14} className="shrink-0" />
        </a>
      </div>

      {/* 图表区域 */}
      <div className="flex-1 min-h-0">
        <TradingViewChart symbol={symbol} interval={selectedTimeframe} />
      </div>

      {/* 时间周期：间距与选中态 */}
      <div className="px-6 py-2.5 border-t border-border flex gap-1.5 shrink-0">
        {timeframes.map((tf) => (
          <Button
            key={tf}
            onClick={() => setSelectedTimeframe(tf)}
            variant={selectedTimeframe === tf ? 'default' : 'ghost'}
            size="sm"
            className="h-8 min-w-[2.5rem] transition-colors duration-150"
          >
            {tf}
          </Button>
        ))}
      </div>

      {/* 持仓/历史 Tab：过渡 200ms */}
      <div className="border-t border-border shrink-0">
        <Tabs defaultValue="持仓" className="w-full">
          <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent h-auto p-0 gap-0">
            <TabsTrigger
              value="持仓"
              className="px-5 py-3 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none transition-colors duration-150"
            >
              持仓
            </TabsTrigger>
            <TabsTrigger
              value="仓位历史"
              className="px-5 py-3 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none transition-colors duration-150"
            >
              仓位历史
            </TabsTrigger>
            <TabsTrigger
              value="交易历史"
              className="px-5 py-3 text-sm font-medium text-muted-foreground data-[state=active]:text-foreground data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none transition-colors duration-150"
            >
              交易历史
            </TabsTrigger>
          </TabsList>
          <TabsContent value="持仓" className="p-6 text-center text-muted-foreground m-0 data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:duration-200">
            <p className="mb-1.5 font-medium text-foreground/80">暂无持仓</p>
            <p className="text-sm">开仓后持仓将显示在这里</p>
          </TabsContent>
          <TabsContent value="仓位历史" className="p-6 text-center text-muted-foreground m-0 data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:duration-200">
            <p>暂无仓位历史</p>
          </TabsContent>
          <TabsContent value="交易历史" className="p-6 text-center text-muted-foreground m-0 data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:duration-200">
            <p>暂无交易历史</p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default ChartPanel
