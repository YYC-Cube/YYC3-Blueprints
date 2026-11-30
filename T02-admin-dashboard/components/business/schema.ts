import { z } from "zod"

/**
 * S2 竖切素材的数据契约（zod）——
 * 素材源：KB-UI ui-management common-kpi-card / common-data-table（AST 抽取后剥离业务 props）
 * 规则：契约先行，页面数据一律过 schema 再进组件。
 */

/** KPI 趋势三态（up=上行 / down=下行 / neutral=持平） */
export const statTrendSchema = z.enum(["up", "down", "neutral"])

/** 运营指标项（T02 首页 stats 行数据契约） */
export const statItemSchema = z.object({
  title: z.string().min(1),
  value: z.string().min(1),
  change: z.string().optional(),
  changeLabel: z.string().optional(),
  trend: statTrendSchema.default("neutral"),
})

/** 管理后台用户行（T02 最近用户表数据契约） */
export const adminUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  role: z.string().min(1),
  status: z.string().min(1),
  lastLogin: z.string().min(1),
})

export type StatTrend = z.infer<typeof statTrendSchema>
export type StatItem = z.infer<typeof statItemSchema>
export type AdminUser = z.infer<typeof adminUserSchema>

/** 活动流级别 */
export const activityLevelSchema = z.enum(["info", "success", "warn", "error"])

/** 活动流条目（dashboard 主区"系统活动"数据契约；level 缺省补 info） */
export const activityItemSchema = z.object({
  action: z.string().min(1),
  detail: z.string().min(1),
  time: z.string().min(1),
  level: activityLevelSchema.default("info"),
})

export type ActivityItem = z.infer<typeof activityItemSchema>
/** 组件 props 接受契约输入型（level 可缺省） */
export type ActivityItemInput = z.input<typeof activityItemSchema>
