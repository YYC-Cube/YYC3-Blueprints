import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { StatBlock } from "../stat-block"

describe("StatBlock", () => {
  it("渲染标签、数值、图标与涨跌", () => {
    render(<StatBlock label="总用户" value="128,473" change="+12.5%" icon="👥" />)
    expect(screen.getByText("总用户")).toBeTruthy()
    expect(screen.getByText("128,473")).toBeTruthy()
    expect(screen.getByText("👥")).toBeTruthy()
    expect(screen.getByText("+12.5%")).toBeTruthy()
  })

  it("负向 change 渲染下行类名", () => {
    render(<StatBlock label="响应时间" value="142ms" change="-15ms" />)
    expect(screen.getByText("-15ms").className).toContain("text-red-400")
  })

  it("change 缺省不渲染涨跌行且 icon 可省", () => {
    const { container } = render(<StatBlock label="可用率" value="99.97%" />)
    expect(screen.getByText("99.97%")).toBeTruthy()
    expect(container.querySelectorAll(".text-xs.mt-1").length).toBe(0)
  })
})
