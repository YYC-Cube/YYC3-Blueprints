import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { ChartLine } from "lucide-react"
import { StatCard } from "../stat-card"

describe("StatCard", () => {
  it("渲染标题与数值", () => {
    render(<StatCard title="总用户数" value="12,847" />)
    expect(screen.getByText("总用户数")).toBeTruthy()
    expect(screen.getByText("12,847")).toBeTruthy()
  })

  it("默认中性趋势：change 缺省时不渲染趋势行", () => {
    const { container } = render(<StatCard title="A" value="1" />)
    expect(screen.queryByText("vs 上期")).toBeNull()
    expect(container.textContent).not.toContain("+")
  })

  it("up 趋势渲染 change 与默认 changeLabel", () => {
    render(<StatCard title="A" value="1" change="+12.5%" trend="up" />)
    expect(screen.getByText("+12.5%")).toBeTruthy()
    expect(screen.getByText("vs 上期")).toBeTruthy()
  })

  it("自定义 changeLabel 与 neutral 趋势类名", () => {
    render(<StatCard title="A" value="1" change="0%" changeLabel="vs 上周" trend="neutral" />)
    expect(screen.getByText("vs 上周")).toBeTruthy()
    expect(screen.getByText("0%").parentElement?.className).toContain("text-muted-foreground")
  })

  it("down 趋势应用下行类名", () => {
    render(<StatCard title="A" value="1" change="-3%" trend="down" />)
    expect(screen.getByText("-3%").parentElement?.className).toContain("text-red-500")
  })

  it("trendClassName 覆盖默认趋势色", () => {
    render(<StatCard title="A" value="1" change="+1%" trend="up" trendClassName="text-cyan-400" />)
    expect(screen.getByText("+1%").parentElement?.className).toContain("text-cyan-400")
  })

  it("icon 槽渲染图标", () => {
    render(<StatCard title="A" value="1" icon={ChartLine} />)
    expect(document.querySelector("[aria-hidden='true']")).not.toBeNull()
  })

  it("loading 渲染骨架（不渲染数值）", () => {
    render(<StatCard title="A" value="9,999" loading />)
    expect(screen.getByTestId("stat-card-loading")).toBeTruthy()
    expect(screen.queryByText("9,999")).toBeNull()
  })

  it("description 渲染描述行", () => {
    render(<StatCard title="A" value="1" description="近 30 天口径" />)
    expect(screen.getByText("近 30 天口径")).toBeTruthy()
  })

  it("className 透传到卡片根", () => {
    render(<StatCard title="A" value="1" className="border-zinc-800 bg-zinc-900" />)
    expect(document.querySelector(".border-zinc-800")).not.toBeNull()
  })

  it("快照：完整 props", () => {
    const { asFragment } = render(
      <StatCard title="总用户数" value="12,847" change="+12.5%" trend="up" icon={ChartLine} description="累计注册" />,
    )
    expect(asFragment()).toMatchSnapshot()
  })
})
