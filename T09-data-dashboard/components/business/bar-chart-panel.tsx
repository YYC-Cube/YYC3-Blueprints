"use client"

import { cn } from "../../lib/utils"
import type { ChartDatum } from "./schema"

/**
 * BarChartPanel — 柱状图面板（S2 入库件）
 * 素材源：KB-UI ui-management 数据可视化区块（CSS 柱状意图保留，硬编码数据剥离为 props）
 * 数值格式化经 formatValue 注入（默认 String）。
 */
export interface BarChartPanelProps {
  data: ChartDatum[]
  formatValue?: (value: number) => string
  className?: string
}

export function BarChartPanel({ data, formatValue = (v) => String(v), className }: BarChartPanelProps) {
  if (data.length === 0) {
    return <div className={cn("h-32", className)} aria-label="暂无柱状图数据" />
  }

  const maxVal = Math.max(...data.map((d) => d.value))

  return (
    <div className={cn("flex h-32 items-end gap-3", className)} role="img" aria-label="柱状图">
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-1">
          <span className="text-xs text-white/50">{formatValue(d.value)}</span>
          <div
            className="w-full rounded-t-md bg-gradient-to-t from-primary/60 to-primary/30"
            style={{ height: `${maxVal === 0 ? 0 : (d.value / maxVal) * 100}%` }}
          />
          <span className="text-xs text-white/40">{d.label}</span>
        </div>
      ))}
    </div>
  )
}
