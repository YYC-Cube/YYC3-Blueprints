"use client"

import { cn } from "../../lib/utils"
import type { ChartSlice } from "./schema"

/**
 * PieChartPanel — 环形占比图（S2 入库件）
 * 素材源：KB-UI ui-management 数据可视化区块（SVG 扇形 + 图例意图保留，硬编码数据剥离为 props）
 * 百分比由组件计算；color 缺省走主题调色板；环心填充可按宿主背景覆盖。
 */
export const CHART_PALETTE = [
  "oklch(0.6 0.2 264)",
  "oklch(0.6 0.118 184.704)",
  "oklch(0.769 0.188 70.08)",
  "oklch(0.645 0.246 16.439)",
  "oklch(0.556 0.017 285.823)",
] as const

export interface PieChartPanelProps {
  data: ChartSlice[]
  /** 环心填充色（默认透明；深色宿主可传页面底色） */
  holeFill?: string
  className?: string
}

export function PieChartPanel({ data, holeFill = "transparent", className }: PieChartPanelProps) {
  const total = data.reduce((s, d) => s + d.value, 0)

  if (data.length === 0 || total <= 0) {
    return <div className={cn("h-40", className)} aria-label="暂无占比数据" />
  }

  let cumulative = 0

  return (
    <div className={cn("flex h-40 items-center gap-4", className)} role="img" aria-label="占比环形图">
      <svg viewBox="-1.2 -1.2 2.4 2.4" className="h-40 w-40 shrink-0">
        {data.map((d, i) => {
          const startAngle = (cumulative / total) * 2 * Math.PI - Math.PI / 2
          cumulative += d.value
          const endAngle = (cumulative / total) * 2 * Math.PI - Math.PI / 2
          const largeArc = d.value / total > 0.5 ? 1 : 0
          const x1 = Math.cos(startAngle)
          const y1 = Math.sin(startAngle)
          const x2 = Math.cos(endAngle)
          const y2 = Math.sin(endAngle)
          return (
            <path
              key={d.label}
              d={`M 0 0 L ${x1} ${y1} A 1 1 0 ${largeArc} 1 ${x2} ${y2} Z`}
              fill={d.color ?? CHART_PALETTE[i % CHART_PALETTE.length]}
              opacity={0.8}
            />
          )
        })}
        <circle cx="0" cy="0" r="0.5" fill={holeFill} />
      </svg>
      <div className="flex-1 space-y-2">
        {data.map((d, i) => (
          <div key={d.label} className="flex items-center gap-2 text-xs">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: d.color ?? CHART_PALETTE[i % CHART_PALETTE.length] }}
            />
            <span className="flex-1 text-white/60">{d.label}</span>
            <span className="font-medium text-white/80">{Math.round((d.value / total) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
