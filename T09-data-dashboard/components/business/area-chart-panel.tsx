"use client"

import { useId } from "react"
import { cn } from "../../lib/utils"

/**
 * AreaChartPanel — 趋势面积图（S2 入库件）
 * 素材源：KB-UI ui-management 数据可视化区块（SVG 折线 + 渐变面积意图保留，硬编码数据剥离为 props）
 * 渐变 id 经 useId 生成，同页多实例互不冲突。
 */
export interface AreaChartPanelProps {
  /** 趋势点列（≥2 个数值） */
  points: number[]
  /** 底部坐标标签（均布） */
  labels?: string[]
  /** 折线/渐变主色 */
  stroke?: string
  className?: string
}

export function AreaChartPanel({ points, labels, stroke = "oklch(0.6 0.2 264)", className }: AreaChartPanelProps) {
  const gradientId = useId()
  const width = 100
  const height = 40

  if (points.length < 2) {
    return <div className={cn("h-40", className)} aria-label="数据点不足，无法绘制趋势图" />
  }

  const maxVal = Math.max(...points)
  const coords = points.map((v, i) => `${(i / (points.length - 1)) * width},${height - (v / maxVal) * height}`)
  const linePoints = coords.join(" ")
  const areaPoints = `0,${height} ${linePoints} ${width},${height}`

  return (
    <div className={cn("h-40", className)}>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full" preserveAspectRatio="none" role="img" aria-label="趋势面积图">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity="0.4" />
            <stop offset="100%" stopColor={stroke} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={areaPoints} fill={`url(#${gradientId})`} />
        <polyline points={linePoints} fill="none" stroke={stroke} strokeWidth="0.5" />
      </svg>
      {labels && labels.length > 0 ? (
        <div className="mt-1 flex justify-between text-xs text-white/30">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      ) : null}
    </div>
  )
}
