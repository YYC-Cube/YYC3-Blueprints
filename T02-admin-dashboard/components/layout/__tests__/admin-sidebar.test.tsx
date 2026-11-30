import { beforeEach, describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { AdminSidebar } from "../admin-sidebar"

// usePathname 由测试用例按需设定
const pathnameMock = { current: "/dashboard" }
vi.mock("next/navigation", () => ({
  usePathname: () => pathnameMock.current,
}))

beforeEach(() => {
  pathnameMock.current = "/dashboard"
})

describe("AdminSidebar", () => {
  it("默认渲染四项导航与品牌区、用户区", () => {
    render(<AdminSidebar />)
    expect(screen.getByLabelText("管理导航")).toBeTruthy()
    expect(screen.getByText("仪表盘")).toBeTruthy()
    expect(screen.getByText("系统设置")).toBeTruthy()
    expect(screen.getByText("YYC³ Admin")).toBeTruthy()
    expect(screen.getByText("admin@yyc3.top")).toBeTruthy()
  })

  it("激活项带 aria-current 与激活类名", () => {
    render(<AdminSidebar />)
    const active = screen.getByText("仪表盘").closest("a")
    expect(active?.getAttribute("aria-current")).toBe("page")
    expect(active?.className).toContain("bg-sidebar-accent")
    const inactive = screen.getByText("系统设置").closest("a")
    expect(inactive?.getAttribute("aria-current")).toBeNull()
  })

  it("路径变化时激活项跟随 usePathname", () => {
    pathnameMock.current = "/settings"
    render(<AdminSidebar />)
    expect(screen.getByText("系统设置").closest("a")?.getAttribute("aria-current")).toBe("page")
    expect(screen.getByText("仪表盘").closest("a")?.getAttribute("aria-current")).toBeNull()
  })

  it("activeHref 覆盖 usePathname", () => {
    pathnameMock.current = "/dashboard"
    render(<AdminSidebar activeHref="/analytics" />)
    expect(screen.getByText("数据分析").closest("a")?.getAttribute("aria-current")).toBe("page")
  })

  it("自定义导航项渲染 badge", () => {
    render(
      <AdminSidebar
        items={[
          { label: "消息中心", href: "/messages", badge: 3, icon: <span>✉</span> },
          { label: "报表", href: "/reports", icon: <span>📄</span> },
        ]}
      />,
    )
    expect(screen.getByText("消息中心")).toBeTruthy()
    expect(screen.getByText("3")).toBeTruthy()
    expect(screen.queryByText("仪表盘")).toBeNull()
  })

  it("自定义品牌与用户区", () => {
    render(<AdminSidebar brand={{ name: "金兰后台", subtitle: "运营位", initial: "金" }} user={{ name: "运营A", email: "ops@yyc3.top", initial: "运" }} />)
    expect(screen.getByText("金兰后台")).toBeTruthy()
    expect(screen.getByText("运营A")).toBeTruthy()
    expect(screen.getByText("ops@yyc3.top")).toBeTruthy()
  })

  it("非法品牌/用户对象回退默认值（契约 safeParse 失败分支）", () => {
    render(<AdminSidebar brand={{ name: "" }} user={{ name: "x", email: "not-an-email" }} />)
    expect(screen.getByText("YYC³ Admin")).toBeTruthy()
    expect(screen.getByText("管理后台")).toBeTruthy()
    expect(screen.getByText("管理员")).toBeTruthy()
    expect(screen.getByText("admin@yyc3.top")).toBeTruthy()
  })

  it("快照：默认态", () => {
    const { asFragment } = render(<AdminSidebar />)
    expect(asFragment()).toMatchSnapshot()
  })
})
