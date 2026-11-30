"use client"

import { cn } from "../../lib/utils"
import type { StatBlockItem } from "./schema"

/**
 * StatBlock — 顶部指标块（S2 入库件）
 * 素材源：KB-UI ui-finance / ui-logistics 仪表盘区块（图标 + 涨跌徽标意图保留，数据契约化）
 * change 以 +/- 前缀判定涨跌方向（与源件一致）。
 */
export interface StatBlockProps extends StatBlockItem {
  className?: string
}

export function StatBlock({ label, value, change, icon, className }: StatBlockProps) {
  const isPositive = change ? !change.startsWith("-") : true

  return (
    <div className={cn("rounded-xl border border-white/10 bg-white/5 p-4", className)}>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs text-white/50">{label}</span>
        {icon ? <span className="text-lg" aria-hidden="true">{icon}</span> : null}
      </div>
      <div className="text-2xl font-bold">{value}</div>
      {change ? (
        <div className={cn("mt-1 text-xs", isPositive ? "text-green-400" : "text-red-400")}>{change}</div>
      ) : null}
    </div>
  )
}
