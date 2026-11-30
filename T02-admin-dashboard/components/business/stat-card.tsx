import type { LucideIcon } from "lucide-react"
import { Minus, TrendingDown, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@yyc3/ui"
import { cn } from "../../lib/utils"
import type { StatTrend } from "./schema"

/**
 * StatCard — 运营指标卡（S2 竖切入库件）
 * 素材源：KB-UI ui-management/common-kpi-card（AST 抽取 → 剥离业务 props → 契约见 ./schema）
 * 基座：@yyc3/ui Card 族；趋势色为状态色（可用 trendClassName 覆盖）。
 */
export interface StatCardProps {
  title: string
  value: string
  change?: string
  changeLabel?: string
  trend?: StatTrend
  icon?: LucideIcon
  description?: string
  loading?: boolean
  className?: string
  trendClassName?: string
}

const TREND_META: Record<StatTrend, { Icon: LucideIcon; className: string }> = {
  up: { Icon: TrendingUp, className: "text-emerald-500" },
  down: { Icon: TrendingDown, className: "text-red-500" },
  neutral: { Icon: Minus, className: "text-muted-foreground" },
}

export function StatCard({
  title,
  value,
  change,
  changeLabel = "vs 上期",
  trend = "neutral",
  icon: Icon,
  description,
  loading = false,
  className,
  trendClassName,
}: StatCardProps) {
  if (loading) {
    return (
      <Card className={cn("animate-pulse", className)} data-testid="stat-card-loading">
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
          <div className="h-4 w-24 rounded bg-muted" />
          <div className="h-8 w-8 rounded bg-muted" />
        </CardHeader>
        <CardContent>
          <div className="mb-2 h-8 w-28 rounded bg-muted" />
          <div className="h-3 w-20 rounded bg-muted" />
        </CardContent>
      </Card>
    )
  }

  const { Icon: TrendIcon, className: trendColor } = TREND_META[trend]

  return (
    <Card className={cn("transition-shadow hover:shadow-md", className)}>
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {Icon ? <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" /> : null}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description ? <p className="mt-1 text-xs text-muted-foreground">{description}</p> : null}
        {change ? (
          <div className={cn("mt-2 flex items-center gap-1 text-xs", trendClassName ?? trendColor)}>
            <TrendIcon className="h-3 w-3" aria-hidden="true" />
            <span>{change}</span>
            <span className="ml-1 text-muted-foreground">{changeLabel}</span>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
