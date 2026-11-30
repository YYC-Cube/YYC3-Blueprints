import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { RealtimeLog } from "../realtime-log"

const LOGS = [
  { time: "14:32:08", level: "info" as const, msg: "用户 zhangsan 登录成功" },
  { time: "14:32:05", level: "warn" as const, msg: "API 响应 > 200ms" },
  { time: "14:31:45", level: "error" as const, msg: "GPU 温度告警" },
]

describe("RealtimeLog", () => {
  it("渲染时间、级别与消息，级别着类名", () => {
    render(<RealtimeLog logs={LOGS} />)
    expect(screen.getByText("14:32:08")).toBeTruthy()
    expect(screen.getByText("[info]")).toBeTruthy()
    expect(screen.getByText("[warn]").className).toContain("text-yellow-400")
    expect(screen.getByText("[error]").className).toContain("text-red-400")
    expect(screen.getByText("用户 zhangsan 登录成功")).toBeTruthy()
    expect(screen.getByRole("log", { name: "实时日志" })).toBeTruthy()
  })

  it("maxEntries 只渲染最近 N 条", () => {
    render(<RealtimeLog logs={LOGS} maxEntries={1} />)
    expect(screen.getByText("GPU 温度告警")).toBeTruthy()
    expect(screen.queryByText("用户 zhangsan 登录成功")).toBeNull()
  })

  it("空日志渲染 emptyMessage", () => {
    render(<RealtimeLog logs={[]} emptyMessage="日志通道空闲" />)
    expect(screen.getByText("日志通道空闲")).toBeTruthy()
  })
})
