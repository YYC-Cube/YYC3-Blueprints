import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { RankingList } from "../ranking-list"

const DATA = [
  { name: "AI智能中心", value: 45230, percent: 95 },
  { name: "管理后台", value: 38120, percent: 80 },
  { name: "数据看盘", value: 29840 },
]

describe("RankingList", () => {
  it("渲染名次徽标、名称与格式化数值", () => {
    render(<RankingList data={DATA} />)
    expect(screen.getByText("AI智能中心")).toBeTruthy()
    expect(screen.getByText("45,230")).toBeTruthy()
    expect(screen.getByRole("list", { name: "模块访问排行" })).toBeTruthy()
  })

  it("percent 缺省按最大值折算（29840/45230 ≈ 66%）", () => {
    const { container } = render(<RankingList data={DATA} />)
    const bars = container.querySelectorAll(".h-full.rounded-full")
    expect(bars.length).toBe(3)
    expect((bars[2] as HTMLElement).style.width).toBe("66%")
  })

  it("formatValue 注入（K 格式）", () => {
    render(<RankingList data={DATA} formatValue={(v) => `${(v / 1000).toFixed(1)}K`} />)
    expect(screen.getByText("45.2K")).toBeTruthy()
    expect(screen.queryByText("45,230")).toBeNull()
  })

  it("maxItems 只渲染前 N 名", () => {
    render(<RankingList data={DATA} maxItems={2} />)
    expect(screen.getByText("AI智能中心")).toBeTruthy()
    expect(screen.queryByText("数据看盘")).toBeNull()
  })

  it("空数据渲染占位", () => {
    render(<RankingList data={[]} />)
    expect(screen.getByLabelText("暂无排行数据")).toBeTruthy()
  })

  it("前三名徽标高亮，其余普通", () => {
    const { container } = render(<RankingList data={DATA} />)
    expect(container.querySelectorAll(".bg-primary.text-primary-foreground").length).toBe(3)
  })
})
