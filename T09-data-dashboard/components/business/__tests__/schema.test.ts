import { describe, expect, it } from "vitest"
import {
  chartDatumSchema,
  chartSliceSchema,
  logEntrySchema,
  rankingItemSchema,
  statBlockItemSchema,
  trendPointsSchema,
} from "../schema"

describe("T09 数据契约", () => {
  it("chartDatumSchema：合法通过 / 负数也合法 / 非数值拒绝", () => {
    expect(chartDatumSchema.safeParse({ label: "周一", value: 420 }).success).toBe(true)
    expect(chartDatumSchema.safeParse({ label: "周一", value: -1 }).success).toBe(true)
    expect(chartDatumSchema.safeParse({ label: "周一", value: "420" }).success).toBe(false)
    expect(chartDatumSchema.safeParse({ label: "", value: 420 }).success).toBe(false)
  })

  it("chartSliceSchema：color 可选 / 负值拒绝", () => {
    expect(chartSliceSchema.safeParse({ label: "AI中心", value: 35 }).success).toBe(true)
    expect(chartSliceSchema.safeParse({ label: "AI中心", value: 35, color: "oklch(0.6 0.2 264)" }).success).toBe(true)
    expect(chartSliceSchema.safeParse({ label: "AI中心", value: -5 }).success).toBe(false)
  })

  it("rankingItemSchema：percent 缺省可选 / 越界拒绝", () => {
    expect(rankingItemSchema.safeParse({ name: "管理后台", value: 38120 }).success).toBe(true)
    expect(rankingItemSchema.safeParse({ name: "管理后台", value: 38120, percent: 101 }).success).toBe(false)
  })

  it("logEntrySchema：级别枚举校验", () => {
    expect(logEntrySchema.safeParse({ time: "14:32", level: "info", msg: "ok" }).success).toBe(true)
    expect(logEntrySchema.safeParse({ time: "14:32", level: "fatal", msg: "ok" }).success).toBe(false)
  })

  it("statBlockItemSchema：icon 可选 / 空值拒绝", () => {
    expect(statBlockItemSchema.safeParse({ label: "总用户", value: "128,473" }).success).toBe(true)
    expect(statBlockItemSchema.safeParse({ label: "", value: "128,473" }).success).toBe(false)
  })

  it("trendPointsSchema：少于 2 点拒绝", () => {
    expect(trendPointsSchema.safeParse([10, 20, 30]).success).toBe(true)
    expect(trendPointsSchema.safeParse([10]).success).toBe(false)
  })
})
