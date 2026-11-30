import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { AreaChartPanel } from "../area-chart-panel"

describe("AreaChartPanel", () => {
  it("渲染 SVG 趋势图与渐变多边形", () => {
    render(<AreaChartPanel points={[10, 30, 20, 50]} />)
    expect(document.querySelector("polygon")).not.toBeNull()
    expect(document.querySelector("polyline")).not.toBeNull()
    expect(screen.getByLabelText("趋势面积图")).toBeTruthy()
  })

  it("渐变 id 经 useId 生成：同页两实例互不冲突", () => {
    const { container: c1 } = render(<AreaChartPanel points={[1, 2]} />)
    const { container: c2 } = render(<AreaChartPanel points={[3, 4]} />)
    const id1 = c1.querySelector("linearGradient")?.id
    const id2 = c2.querySelector("linearGradient")?.id
    expect(id1).toBeTruthy()
    expect(id2).toBeTruthy()
    expect(id1).not.toBe(id2)
  })

  it("数据点不足渲染占位", () => {
    render(<AreaChartPanel points={[1]} />)
    expect(screen.getByLabelText("数据点不足，无法绘制趋势图")).toBeTruthy()
    expect(document.querySelector("polygon")).toBeNull()
  })

  it("labels 均布渲染坐标标签", () => {
    render(<AreaChartPanel points={[1, 2, 3, 4, 5]} labels={["1月", "6月", "12月"]} />)
    expect(screen.getByText("1月")).toBeTruthy()
    expect(screen.getByText("12月")).toBeTruthy()
  })

  it("stroke 可覆盖主色", () => {
    render(<AreaChartPanel points={[1, 5]} stroke="oklch(0.7 0.1 200)" />)
    expect(document.querySelector("polyline")?.getAttribute("stroke")).toBe("oklch(0.7 0.1 200)")
  })
})
