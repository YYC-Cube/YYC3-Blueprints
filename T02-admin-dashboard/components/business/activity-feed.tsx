"use client"

import { cn } from "../../lib/utils"
import { activityItemSchema, type ActivityItemInput } from "./schema"

const LEVEL_DOT: Record<NonNullable<ActivityItemInput["level"]>, string> = {
  info: "bg-sky-400",
  success: "bg-emerald-400",
  warn: "bg-amber-400",
  error: "bg-red-400",
}

/**
 * ActivityFeed — 系统活动流（S2 入库件）
 * 素材源：KB-UI ui-management data-analysis-real-time-monitoring（时间线圆点意图保留，数据契约化）
 * 数据经 activityItemSchema 契约（页面 parse）后传入；level 缺省按 info 渲染。
 */
export interface ActivityFeedProps {
  items: readonly ActivityItemInput[]
  emptyMessage?: string
  className?: string
}

export function ActivityFeed({ items, emptyMessage = "暂无活动", className }: ActivityFeedProps) {
  if (items.length === 0) {
    return (
      <div className={cn("text-sm text-muted-foreground", className)} aria-label="暂无活动">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className={cn("space-y-1", className)} aria-label="系统活动流">
      {items.map((item, i) => (
        <div key={`${item.time}-${i}`} className="flex items-start gap-3 rounded-lg px-2 py-2 hover:bg-muted/40">
          <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", LEVEL_DOT[item.level ?? "info"])} aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium">{item.action}</div>
            <div className="text-xs text-muted-foreground">{item.detail}</div>
          </div>
          <span className="shrink-0 text-xs text-muted-foreground">{item.time}</span>
        </div>
      ))}
    </div>
  )
}
