"use client"

import { cn } from "../../lib/utils"
import type { RankingItem } from "./schema"

/**
 * RankingList — 模块访问排行（S2 入库件）
 * 素材源：KB-UI ui-management 数据分析区块（名次徽标 + 进度条意图保留，percent 缺省按最大值折算）
 * 数值格式化经 formatValue 注入（默认 toLocaleString）。
 */
export interface RankingListProps {
  data: RankingItem[]
  formatValue?: (value: number) => string
  /** 只渲染前 N 名（缺省全量） */
  maxItems?: number
  className?: string
}

export function RankingList({ data, formatValue = (v) => v.toLocaleString(), maxItems, className }: RankingListProps) {
  const items = (maxItems ? data.slice(0, maxItems) : data).map((item) => ({
    ...item,
    percent: item.percent ?? (data.length > 0 ? Math.round((item.value / Math.max(...data.map((d) => d.value))) * 100) : 0),
  }))

  if (items.length === 0) {
    return <div className={cn("space-y-3", className)} aria-label="暂无排行数据" />
  }

  return (
    <div className={cn("space-y-3", className)} role="list" aria-label="模块访问排行">
      {items.map((item, i) => (
        <div key={item.name} role="listitem">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="flex items-center gap-2">
              <span
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded text-xs font-bold",
                  i < 3 ? "bg-primary text-primary-foreground" : "bg-white/10 text-white/50",
                )}
              >
                {i + 1}
              </span>
              {item.name}
            </span>
            <span className="font-mono text-white/60">{formatValue(item.value)}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
              style={{ width: `${item.percent}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
