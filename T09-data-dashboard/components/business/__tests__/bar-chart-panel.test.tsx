import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { BarChartPanel } from "../bar-chart-panel"

const DATA = [
  { label: "周一", value: 420 },
  { label: "周二", value: 590 },
]

describe("BarChartPanel", () => {
  it("渲染每根柱子的数值与标签", () => {
    render(<BarChartPanel data={DATA} />)
    expect(screen.getByText("420")).toBeTruthy()
    expect(screen.getByText("590")).toBeTruthy()
    expect(screen.getByText("周一")).toBeTruthy()
    expect(screen.getByRole("img", { name: "柱状图" })).toBeTruthy()
  })

  it("formatValue 注入格式化（K）", () => {
    render(<BarChartPanel data={DATA} formatValue={(v) => `${v}K`} />)
    expect(screen.getByText("420K")).toBeTruthy()
    expect(screen.queryByText("420")).toBeNull()
  })

  it("空数据渲染占位", () => {
    render(<BarChartPanel data={[]} />)
    expect(screen.getByLabelText("暂无柱状图数据")).toBeTruthy()
  })

  it("全零数据除零保护：柱高 0%", () => {
    render(<BarChartPanel data={[{ label: "一", value: 0 }, { label: "二", value: 0 }]} />)
    const bars = document.querySelectorAll(".rounded-t-md")
    expect(bars.length).toBe(2)
    expect(bars[0].getAttribute("style")).toContain("height: 0%")
  })
})
