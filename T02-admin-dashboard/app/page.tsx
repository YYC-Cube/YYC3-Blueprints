"use client"

// T02-AdminDashboard · 管理后台首页（行业样板页）
// 接线 @yyc3/ui 2.1.2 —— 消费 12 个导出：Button / Badge / Avatar / Input /
// Card / CardHeader / CardTitle / CardContent / Tabs / TabsList / TabsTrigger / TabsContent
// 行业身份沿用原 dashboard 页数据：stats 运营指标、recentUsers 用户表、系统活动流
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@yyc3/ui"

const stats = [
  { title: "总用户数", value: "12,847", change: "+12.5%", trend: "up" as const },
  { title: "活跃用户", value: "3,421", change: "+8.2%", trend: "up" as const },
  { title: "API调用量", value: "284.5K", change: "+23.1%", trend: "up" as const },
  { title: "系统健康", value: "99.97%", change: "+0.02%", trend: "up" as const },
]

const recentUsers = [
  { name: "张三", email: "zhangsan@example.com", role: "管理员", status: "活跃", lastLogin: "2分钟前" },
  { name: "李四", email: "lisi@example.com", role: "编辑", status: "活跃", lastLogin: "15分钟前" },
  { name: "王五", email: "wangwu@example.com", role: "查看者", status: "离线", lastLogin: "2小时前" },
  { name: "赵六", email: "zhaoliu@example.com", role: "编辑", status: "活跃", lastLogin: "30分钟前" },
  { name: "孙七", email: "sunqi@example.com", role: "管理员", status: "活跃", lastLogin: "1小时前" },
]

const activities = [
  { action: "用户登录", detail: "张三 从北京登录", time: "2分钟前" },
  { action: "数据更新", detail: "CRM模块批量导入完成", time: "15分钟前" },
  { action: "系统告警", detail: "API响应时间 > 200ms", time: "30分钟前" },
  { action: "部署完成", detail: "v2.1.4 已上线生产环境", time: "1小时前" },
  { action: "安全审计", detail: "权限变更审核通过", time: "2小时前" },
]

const health = [
  { name: "API 网关", value: "99.99%", ok: true },
  { name: "数据库集群", value: "99.97%", ok: true },
  { name: "消息队列", value: "99.92%", ok: true },
  { name: "CDN 边缘节点", value: "99.85%", ok: false },
]

export default function HomePage() {
  return (
    <div className="min-h-full space-y-6 bg-zinc-950 p-6 text-zinc-100">
      {/* 顶栏 */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">运营总览</h1>
            <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
              生产环境 · v2.1.4
            </Badge>
          </div>
          <p className="mt-1 text-sm text-zinc-400">数据 · 用户 · 运营 · 分析 —— @yyc3/ui 驱动的管理后台样板</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Input
            placeholder="搜索用户 / 订单 / 日志"
            className="w-56 border-zinc-800 bg-zinc-900 text-zinc-100 placeholder:text-zinc-500"
          />
          <Button variant="outline" className="border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 hover:text-zinc-100">
            导出报表
          </Button>
          <Button>新建用户</Button>
          <Avatar className="h-9 w-9 border border-zinc-700 bg-zinc-800 text-xs text-zinc-200">YY</Avatar>
        </div>
      </div>

      {/* 运营指标 */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.title} className="border-zinc-800 bg-zinc-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-zinc-400">{s.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className={`mt-2 text-xs ${s.trend === "up" ? "text-emerald-400" : "text-red-400"}`}>
                {s.change}
                <span className="ml-1 text-zinc-500">vs 上周</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 主区：用户 / 活动 / 健康 */}
      <Tabs defaultValue="users">
        <TabsList className="border border-zinc-800 bg-zinc-900">
          <TabsTrigger value="users">最近用户</TabsTrigger>
          <TabsTrigger value="activity">系统活动</TabsTrigger>
          <TabsTrigger value="health">健康状态</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="pt-4">
          <Card className="border-zinc-800 bg-zinc-900">
            <CardHeader>
              <CardTitle className="text-base">最近用户</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-zinc-800 text-left text-zinc-500">
                      <th className="px-2 py-3 font-medium">用户</th>
                      <th className="px-2 py-3 font-medium">角色</th>
                      <th className="px-2 py-3 font-medium">状态</th>
                      <th className="px-2 py-3 font-medium">最后登录</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map((u) => (
                      <tr key={u.email} className="border-b border-zinc-800/60 last:border-0 hover:bg-zinc-800/40">
                        <td className="px-2 py-3">
                          <div className="flex items-center gap-2.5">
                            <Avatar className="h-7 w-7 border border-zinc-700 bg-zinc-800 text-[10px] text-zinc-300">
                              {u.name.slice(0, 1)}
                            </Avatar>
                            <div>
                              <div className="font-medium">{u.name}</div>
                              <div className="text-xs text-zinc-500">{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-2 py-3">
                          <Badge variant="outline" className="border-zinc-700 text-zinc-300">{u.role}</Badge>
                        </td>
                        <td className="px-2 py-3">
                          <span className={`inline-flex items-center gap-1.5 text-xs ${u.status === "活跃" ? "text-emerald-400" : "text-zinc-500"}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${u.status === "活跃" ? "bg-emerald-400" : "bg-zinc-600"}`} />
                            {u.status}
                          </span>
                        </td>
                        <td className="px-2 py-3 text-zinc-500">{u.lastLogin}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="pt-4">
          <Card className="border-zinc-800 bg-zinc-900">
            <CardHeader>
              <CardTitle className="text-base">系统活动</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {activities.map((e, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-lg px-2 py-2 hover:bg-zinc-800/40">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sky-400" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium">{e.action}</div>
                      <div className="text-xs text-zinc-500">{e.detail}</div>
                    </div>
                    <span className="shrink-0 text-xs text-zinc-500">{e.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="health" className="pt-4">
          <Card className="border-zinc-800 bg-zinc-900">
            <CardHeader>
              <CardTitle className="text-base">健康状态</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {health.map((h) => (
                  <div key={h.name} className="flex items-center justify-between rounded-lg border border-zinc-800/60 bg-zinc-950/60 px-4 py-3">
                    <span className="text-sm">{h.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-zinc-300">{h.value}</span>
                      <Badge
                        variant="outline"
                        className={
                          h.ok
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border-amber-500/30 bg-amber-500/10 text-amber-300"
                        }
                      >
                        {h.ok ? "正常" : "降级"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
