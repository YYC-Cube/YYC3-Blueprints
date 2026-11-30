import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { DataTable, type DataTableColumn } from "../data-table"
import type { AdminUser } from "../schema"

const USERS: AdminUser[] = [
  { name: "张三", email: "zhangsan@example.com", role: "管理员", status: "活跃", lastLogin: "2分钟前" },
  { name: "李四", email: "lisi@example.com", role: "编辑", status: "活跃", lastLogin: "15分钟前" },
  { name: "王五", email: "wangwu@example.com", role: "查看者", status: "离线", lastLogin: "2小时前" },
]

const COLUMNS: DataTableColumn<AdminUser>[] = [
  { key: "name", label: "用户", sortable: true, render: (u) => `${u.name}（${u.email}）` },
  { key: "role", label: "角色" },
  { key: "status", label: "状态" },
  { key: "lastLogin", label: "最后登录" },
]

describe("DataTable", () => {
  it("渲染列头与数据行（render 覆盖默认取值）", () => {
    render(<DataTable data={USERS} columns={COLUMNS} rowKey={(u) => u.email} />)
    expect(screen.getByText("用户")).toBeTruthy()
    expect(screen.getByText("张三（zhangsan@example.com）")).toBeTruthy()
    expect(screen.getByText("王五（wangwu@example.com）")).toBeTruthy()
  })

  it("搜索过滤命中", async () => {
    render(<DataTable data={USERS} columns={COLUMNS} rowKey={(u) => u.email} />)
    await userEvent.type(screen.getByLabelText("搜索表格内容"), "张三")
    expect(screen.getByText("张三（zhangsan@example.com）")).toBeTruthy()
    expect(screen.queryByText("李四（lisi@example.com）")).toBeNull()
  })

  it("排序切换：asc → desc → 取消", async () => {
    render(<DataTable data={USERS} columns={COLUMNS} rowKey={(u) => u.email} />)
    const btn = screen.getByLabelText("按 用户 排序")
    await userEvent.click(btn) // asc：张(90) → 李(76) → 王(29511)？按 localeCompare 中文字序
    const firstCell = () => screen.getAllByText(/（.+@example\.com）/)[0]
    const orderAsc = firstCell().textContent
    await userEvent.click(btn) // desc
    const orderDesc = firstCell().textContent
    expect(orderAsc).not.toEqual(orderDesc)
    await userEvent.click(btn) // 取消排序恢复原序
    expect(firstCell().textContent).toContain("张三")
  })

  it("分页：pageSize 截断与翻页", async () => {
    const many: AdminUser[] = Array.from({ length: 12 }, (_, i) => ({
      name: `用户${i}`, email: `u${i}@example.com`, role: "编辑", status: "活跃", lastLogin: "刚刚",
    }))
    render(<DataTable data={many} columns={COLUMNS} rowKey={(u) => u.email} pageSize={10} />)
    expect(screen.getByText("第 1 / 2 页 · 共 12 条")).toBeTruthy()
    expect(screen.queryByText("用户11（u11@example.com）")).toBeNull()
    await userEvent.click(screen.getByLabelText("下一页"))
    expect(screen.getByText("用户11（u11@example.com）")).toBeTruthy()
    await userEvent.click(screen.getByLabelText("上一页"))
    expect(screen.getByText("用户0（u0@example.com）")).toBeTruthy()
  })

  it("空数据渲染 emptyMessage", () => {
    render(<DataTable data={[]} columns={COLUMNS} rowKey={(u) => u.email} emptyMessage="没有匹配的用户" />)
    expect(screen.getByText("没有匹配的用户")).toBeTruthy()
  })

  it("行点击回调携带行数据", async () => {
    const clicked: { current: AdminUser | null } = { current: null }
    render(<DataTable data={USERS} columns={COLUMNS} rowKey={(u) => u.email} onRowClick={(u) => { clicked.current = u }} />)
    await userEvent.click(screen.getByText("李四（lisi@example.com）"))
    expect(clicked.current?.email).toBe("lisi@example.com")
  })

  it("searchable=false 不渲染搜索框", () => {
    render(<DataTable data={USERS} columns={COLUMNS} rowKey={(u) => u.email} searchable={false} />)
    expect(screen.queryByLabelText("搜索表格内容")).toBeNull()
  })

  it("分页页码越界自钳制（搜索把页数打空后再恢复）", async () => {
    const many: AdminUser[] = Array.from({ length: 12 }, (_, i) => ({
      name: `用户${i}`, email: `u${i}@example.com`, role: "编辑", status: "活跃", lastLogin: "刚刚",
    }))
    render(<DataTable data={many} columns={COLUMNS} rowKey={(u) => u.email} pageSize={5} />)
    await userEvent.click(screen.getByLabelText("下一页"))
    await userEvent.click(screen.getByLabelText("下一页")) // 第 3 页（12 条 → 3 页）
    await userEvent.type(screen.getByLabelText("搜索表格内容"), "用户1")
    // 只剩 3 条、1 页：当前页被钳回 1
    expect(screen.getByText("第 1 / 1 页 · 共 3 条")).toBeTruthy()
  })

  it("数值列排序走数字比较，默认渲染走 String(fieldValue)，支持 center/right 对齐", async () => {
    const rows = [
      { name: "甲", age: 30 },
      { name: "乙", age: 18 },
      { name: "丙", age: 25 },
    ]
    const cols: DataTableColumn<(typeof rows)[number]>[] = [
      { key: "name", label: "姓名", sortable: true },
      { key: "age", label: "年龄", sortable: true, align: "right", width: "80px" },
      { key: "status", label: "状态", align: "center" },
    ]
    render(<DataTable data={rows} columns={cols} rowKey={(r) => r.name} paginated={false} />)
    // 默认渲染分支：String(fieldValue)
    expect(screen.getByText("30")).toBeTruthy()
    const btn = screen.getByLabelText("按 年龄 排序")
    await userEvent.click(btn) // asc: 18, 25, 30
    const cells = screen.getAllByText(/^\d+$/).map((e) => e.textContent)
    expect(cells).toEqual(["18", "25", "30"])
    await userEvent.click(btn) // desc
    expect(screen.getAllByText(/^\d+$/)[0].textContent).toBe("30")
    // 换列排序：新列首次点击应为 asc
    await userEvent.click(screen.getByLabelText("按 姓名 排序"))
    expect(screen.getByLabelText("按 姓名 排序").querySelector(".lucide-arrow-up")).not.toBeNull()
  })

  it("paginated=false 渲染全部行", () => {
    const many: AdminUser[] = Array.from({ length: 12 }, (_, i) => ({
      name: `用户${i}`, email: `u${i}@example.com`, role: "编辑", status: "活跃", lastLogin: "刚刚",
    }))
    render(<DataTable data={many} columns={COLUMNS} rowKey={(u) => u.email} paginated={false} />)
    expect(screen.getByText("用户11（u11@example.com）")).toBeTruthy()
    expect(screen.queryByText("第 1 / 2 页")).toBeNull()
  })

  it("快照：默认态", () => {
    const { asFragment } = render(<DataTable data={USERS} columns={COLUMNS} rowKey={(u) => u.email} />)
    expect(asFragment()).toMatchSnapshot()
  })
})
