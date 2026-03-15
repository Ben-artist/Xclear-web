import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAccountModalStore } from '@/stores/accountModalStore'

const AccountInfo = () => {
  const openAccountModal = useAccountModalStore((s) => s.openAccountModal)

  return (
    <Card className="rounded-none border-t border-border bg-transparent shadow-none">
      <CardHeader className="py-4 px-4 pb-2">
        <CardTitle className="text-sm font-semibold text-foreground">账户余额</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 px-4 pb-4 pt-0">
        {/* 总余额：主次层级 */}
        <div>
          <div className="text-2xl font-bold tracking-tight text-foreground">$10,000</div>
          <div className="text-xs text-muted-foreground mt-0.5">≈ ¥72,000</div>
        </div>

        {/* 操作按钮：主 CTA 用 primary，点击打开账户弹窗 */}
        <div className="flex gap-2">
          <Button className="flex-1 h-9 transition-colors duration-150" onClick={() => openAccountModal('deposit')}>
            充值
          </Button>
          <Button variant="outline" className="flex-1 h-9 transition-colors duration-150" onClick={() => openAccountModal('withdraw')}>
            提现
          </Button>
        </div>

        {/* 盈亏信息：语义色 */}
        <div className="space-y-2 pt-3 border-t border-border">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">未实现盈亏</span>
            <span className="text-up font-medium">+$0.00</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">已实现盈亏</span>
            <span className="text-foreground font-medium">$0.00</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default AccountInfo
