"use client"

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Alert,
  AlertTitle,
  AlertDescription,
  Badge,
  Separator,
  Switch,
  Button,
} from "@yyc3/ui"

const environments = [
  { n: "生产环境", s: "运行中", tone: "bg-green-500", badge: "default" as const },
  { n: "预发布", s: "运行中", tone: "bg-green-500", badge: "default" as const },
  { n: "测试环境", s: "维护中", tone: "bg-yellow-500", badge: "secondary" as const },
  { n: "N1推理", s: "运行中", tone: "bg-green-500", badge: "default" as const },
  { n: "N2训练", s: "GPU 45%", tone: "bg-blue-500", badge: "secondary" as const },
]

const alerts = [
  { t: "API响应超时", l: "warn", time: "5分钟前", desc: "网关 upstream p95 超过 2s，已自动扩容 2 个实例" },
  { t: "GPU温度>80°C", l: "error", time: "30分钟前", desc: "N2 训练节点 gpu-03 温度 82°C，建议降低 batch size" },
  { t: "磁盘使用率>85%", l: "warn", time: "1小时前", desc: "yyc3-45 NAS 数据卷剩余 15%，请清理过期快照" },
]

const deployments = [
  { v: "v2.1.4", s: "成功", time: "2小时前" },
  { v: "v2.1.3", s: "成功", time: "昨天" },
  { v: "v2.1.2", s: "回滚", time: "3天前" },
]

export default function DevOpsPage() {
  return (
    <div className="dark min-h-full bg-background text-foreground p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">状态总览</h1>
          <p className="text-xs text-muted-foreground mt-1">5 个环境 · 3 条活跃告警 · 数据 30s 自动刷新</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Switch defaultChecked id="auto-refresh" />
            <label htmlFor="auto-refresh">自动刷新</label>
          </div>
          <Button size="sm" variant="outline">
            立即刷新
          </Button>
        </div>
      </div>

      {/* 环境状态卡片 */}
      <div className="grid grid-cols-5 gap-3">
        {environments.map((env) => (
          <Card key={env.n}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <span className={`w-2 h-2 rounded-full ${env.tone}`} />
                {env.n}
              </CardTitle>
              <CardDescription>{env.s}</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant={env.badge}>{env.s === "运行中" ? "healthy" : "attention"}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator />

      <div className="grid grid-cols-2 gap-4">
        {/* 最近告警 */}
        <div className="space-y-3">
          <h3 className="font-medium">最近告警</h3>
          {alerts.map((a) => (
            <Alert key={a.t} variant={a.l === "error" ? "destructive" : "default"}>
              <AlertTitle className="flex items-center justify-between text-sm">
                <span>{a.t}</span>
                <span className="text-xs text-muted-foreground font-normal">{a.time}</span>
              </AlertTitle>
              <AlertDescription className="text-xs">{a.desc}</AlertDescription>
            </Alert>
          ))}
        </div>

        {/* 部署记录 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">部署记录</CardTitle>
            <CardDescription>最近 3 次发布 · 主干分支 main</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            {deployments.map((d) => (
              <div key={d.v} className="flex items-center gap-2 text-sm py-2 border-b border-border/50 last:border-0">
                <Badge variant={d.s === "成功" ? "default" : "destructive"}>{d.s}</Badge>
                <span className="font-mono text-xs">{d.v}</span>
                <span className="flex-1 text-right text-xs text-muted-foreground">{d.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
