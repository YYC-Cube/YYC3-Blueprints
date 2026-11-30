"use client"

import { cn } from "../../lib/utils"
import type { LogEntry } from "./schema"

/**
 * RealtimeLog — 实时日志流（S2 入库件）
 * 素材源：KB-UI ui-management 实时监控区块（等宽字体流 + 级别着色意图保留，数据契约化）
 * 数据经 logEntrySchema 契约后传入。
 */
export interface RealtimeLogProps {
  logs: LogEntry[]
  /** 只渲染最近 N 条（缺省全量；传入即渲染最新在后的截断） */
  maxEntries?: number
  emptyMessage?: string
  className?: string
}

const LEVEL_CLASS: Record<LogEntry["level"], string> = {
  info: "text-blue-400",
  warn: "text-yellow-400",
  error: "text-red-400",
}

export function RealtimeLog({ logs, maxEntries, emptyMessage = "暂无日志", className }: RealtimeLogProps) {
  const shown = maxEntries ? logs.slice(-maxEntries) : logs

  if (shown.length === 0) {
    return (
      <div className={cn("font-mono text-xs text-white/40", className)} aria-label="暂无日志">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className={cn("h-40 space-y-1.5 overflow-y-auto font-mono text-xs", className)} aria-label="实时日志" role="log">
      {shown.map((log, i) => (
        <div key={`${log.time}-${i}`} className="flex gap-2">
          <span className="shrink-0 text-white/30">{log.time}</span>
          <span className={cn("w-12 shrink-0 uppercase", LEVEL_CLASS[log.level])}>[{log.level}]</span>
          <span className="truncate text-white/60">{log.msg}</span>
        </div>
      ))}
    </div>
  )
}
