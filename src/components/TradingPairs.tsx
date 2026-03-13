import { ChevronRight, ChevronLeft } from 'lucide-react'

interface TradingPair {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
}

const tradingPairs: TradingPair[] = [
  { symbol: 'BTC/USDT', name: '比特币', price: 97500.00, change: 2.35, changePercent: 2.35 },
  { symbol: 'XAU/USD', name: '黄金', price: 2034.56, change: 1.23, changePercent: 1.23 },
  { symbol: 'XAG/USD', name: '白银', price: 24.32, change: -0.45, changePercent: -0.45 },
  { symbol: 'WTI/USD', name: '原油', price: 78.45, change: 2.15, changePercent: 2.15 },
  { symbol: 'EUR/USD', name: '欧元/美元', price: 1.085, change: 0.12, changePercent: 0.12 },
  { symbol: 'GBP/USD', name: '英镑/美元', price: 1.265, change: -0.23, changePercent: -0.23 },
  { symbol: 'USD/JPY', name: '美元/日元', price: 149.23, change: 0.45, changePercent: 0.45 },
  { symbol: 'GBP/JPY', name: '英镑/日元', price: 188.76, change: -0.12, changePercent: -0.12 },
]

interface TradingPairsProps {
  selectedSymbol: string
  onSymbolChange: (symbol: string) => void
  isVisible: boolean
  onVisibilityChange: (visible: boolean) => void
}

const WIDTH_EXPANDED = 256  // w-64
const WIDTH_COLLAPSED = 40  // w-10

const TradingPairs = ({ selectedSymbol, onSymbolChange, isVisible, onVisibilityChange }: TradingPairsProps) => {
  return (
    <div
      className="shrink-0 flex flex-col bg-card border-r border-border overflow-hidden ease-out"
      style={{
        width: isVisible ? WIDTH_EXPANDED : WIDTH_COLLAPSED,
        transition: 'width 200ms',
      }}
    >
      {!isVisible ? (
        <button
          type="button"
          onClick={() => onVisibilityChange(true)}
          className="w-10 h-full min-h-0 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors duration-150"
          aria-label="展开交易对列表"
        >
          <ChevronRight size={18} />
        </button>
      ) : (
        <>
          {/* 标题栏：留白与对齐 */}
          <div className="h-12 px-4 flex items-center justify-between border-b border-border shrink-0">
            <h2 className="text-sm font-semibold text-foreground">交易对</h2>
            <button
              type="button"
              onClick={() => onVisibilityChange(false)}
              className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors duration-150 shrink-0"
              aria-label="收起交易对列表"
            >
              <ChevronLeft size={18} />
            </button>
          </div>

          {/* 交易对列表：语义色、选中态、间距统一 */}
          <div className="flex-1 overflow-y-auto min-h-0 min-w-0">
            {tradingPairs.map((pair) => (
              <button
                type="button"
                key={pair.symbol}
                onClick={() => onSymbolChange(pair.symbol)}
                className={`w-full text-left px-4 py-3 border-b border-border transition-colors duration-150 ease-out min-w-0 ${
                  selectedSymbol === pair.symbol
                    ? 'bg-primary/15 border-l-2 border-l-primary text-foreground'
                    : 'hover:bg-accent/50 text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="font-medium text-sm truncate">{pair.symbol}</span>
                  <span className={`text-xs font-medium shrink-0 ${pair.change >= 0 ? 'text-up' : 'text-down'}`}>
                    {pair.change >= 0 ? '+' : ''}{pair.changePercent}%
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">{pair.price.toFixed(2)}</div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default TradingPairs
