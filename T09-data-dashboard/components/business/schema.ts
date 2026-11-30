import { z } from "zod"

/**
 * T09 数据看盘 — S2 入库件数据契约（zod）
 * 素材源：KB-UI ui-management / ui-logistics / ui-finance 的图表与监控区块（AST 抽取 → 剥离硬编码数据）
 * 规则：页面数据一律过 schema 再进组件；组件只负责渲染。
 */

/** 通用图表数据点（柱状/条形） */
export const chartDatumSchema = z.object({
  label: z.string().min(1),
  value: z.number(),
})

/** 饼图切片（color 缺省走主题调色板） */
export const chartSliceSchema = z.object({
  label: z.string().min(1),
  value: z.number().nonnegative(),
  color: z.string().optional(),
})

/** 排行项（percent 缺省由组件按最大值折算） */
export const rankingItemSchema = z.object({
  name: z.string().min(1),
  value: z.number(),
  percent: z.number().min(0).max(100).optional(),
})

/** 实时日志级别 */
export const logLevelSchema = z.enum(["info", "warn", "error"])

/** 实时日志条目 */
export const logEntrySchema = z.object({
  time: z.string().min(1),
  level: logLevelSchema,
  msg: z.string().min(1),
})

/** 顶部指标块 */
export const statBlockItemSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
  change: z.string().optional(),
  icon: z.string().optional(),
})

/** 趋势折线点列（面积图） */
export const trendPointsSchema = z.array(z.number()).min(2)

export type ChartDatum = z.infer<typeof chartDatumSchema>
export type ChartSlice = z.infer<typeof chartSliceSchema>
export type RankingItem = z.infer<typeof rankingItemSchema>
export type LogLevel = z.infer<typeof logLevelSchema>
export type LogEntry = z.infer<typeof logEntrySchema>
export type StatBlockItem = z.infer<typeof statBlockItemSchema>
