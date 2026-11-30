import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { ActivityFeed } from "../activity-feed"
import type { ActivityItemInput } from "../schema"

const ITEMS: ActivityItemInput[] = [
  { action: "用户登录", detail: "张三 从北京登录", time: "2分钟前" },
  { action: "数据更新", detail: "CRM模块批量导入完成", time: "15分钟前", level: "success" as const },
  { action: "系统告警", detail: "API响应时间 > 200ms", time: "30分钟前", level: "warn" as const },
]

describe("ActivityFeed", () => {
  it("渲染活动条目与时间", () => {
    render(<ActivityFeed items={ITEMS} />)
    expect(screen.getByText("用户登录")).toBeTruthy()
    expect(screen.getByText("张三 从北京登录")).toBeTruthy()
    expect(screen.getByText("15分钟前")).toBeTruthy()
    expect(screen.getByLabelText("系统活动流")).toBeTruthy()
  })

  it("level 圆点着类名（缺省 info）", () => {
    const { container } = render(<ActivityFeed items={ITEMS} />)
    const dots = container.querySelectorAll(".h-2.w-2.rounded-full")
    expect(dots.length).toBe(3)
    expect(dots[0].className).toContain("bg-sky-400")
    expect(dots[1].className).toContain("bg-emerald-400")
    expect(dots[2].className).toContain("bg-amber-400")
  })

  it("空活动渲染 emptyMessage", () => {
    render(<ActivityFeed items={[]} emptyMessage="今日无活动" />)
    expect(screen.getByText("今日无活动")).toBeTruthy()
  })

  it("className 透传", () => {
    render(<ActivityFeed items={ITEMS} className="space-y-2" />)
    expect(document.querySelector(".space-y-2")).not.toBeNull()
  })
})
