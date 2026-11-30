import { describe, expect, it } from "vitest"
import { adminUserSchema, statItemSchema, statTrendSchema } from "../schema"

describe("statTrendSchema", () => {
  it("接受三态", () => {
    for (const v of ["up", "down", "neutral"]) expect(statTrendSchema.safeParse(v).success).toBe(true)
  })
  it("拒绝非法值", () => {
    expect(statTrendSchema.safeParse("sideways").success).toBe(false)
  })
})

describe("statItemSchema", () => {
  it("合法数据通过且 trend 缺省补 neutral", () => {
    const r = statItemSchema.parse({ title: "总用户数", value: "12,847" })
    expect(r.trend).toBe("neutral")
  })
  it("空标题拒绝", () => {
    expect(statItemSchema.safeParse({ title: "", value: "1" }).success).toBe(false)
  })
})

describe("adminUserSchema", () => {
  it("合法用户通过并推导类型字段", () => {
    const r = adminUserSchema.parse({
      name: "张三", email: "zhangsan@example.com", role: "管理员", status: "活跃", lastLogin: "2分钟前",
    })
    expect(r.email).toBe("zhangsan@example.com")
  })
  it("非法邮箱拒绝", () => {
    expect(adminUserSchema.safeParse({
      name: "张三", email: "not-an-email", role: "管理员", status: "活跃", lastLogin: "2分钟前",
    }).success).toBe(false)
  })
})
