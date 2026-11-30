import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { CHART_PALETTE, PieChartPanel } from "../pie-chart-panel"

const DATA = [
  { label: "AI智能中心", value: 35 },
  { label: "管理后台", value: 25 },
  { label: "知识库", value: 40 },
]

describe("PieChartPanel", () => {
  it("渲染扇形、环心与逐项百分比图例", () => {
    render(<PieChartPanel data={DATA} />)
    expect(document.querySelectorAll("path").length).toBe(3)
    expect(screen.getByText("AI智能中心")).toBeTruthy()
    expect(screen.getByText("35%")).toBeTruthy() // 35/100
    expect(screen.getByText("40%")).toBeTruthy()
    expect(screen.getByRole("img", { name: "占比环形图" })).toBeTruthy()
  })

  it("未提供 color 时按调色板取色", () => {
    render(<PieChartPanel data={DATA} />)
    expect(document.querySelectorAll("path")[0].getAttribute("fill")).toBe(CHART_PALETTE[0])
    expect(document.querySelectorAll("path")[2].getAttribute("fill")).toBe(CHART_PALETTE[2])
  })

  it("holeFill 覆盖环心填充", () => {
    render(<PieChartPanel data={DATA} holeFill="#0a0e1a" />)
    expect(document.querySelector("circle")?.getAttribute("fill")).toBe("#0a0e1a")
  })

  it("空数据渲染占位", () => {
    render(<PieChartPanel data={[]} />)
    expect(screen.getByLabelText("暂无占比数据")).toBeTruthy()
  })
})
