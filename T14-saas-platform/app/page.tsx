"use client"

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
  Button,
  Input,
  Label,
  Switch,
  Separator,
  Avatar,
} from "@yyc3/ui"

const stats = [
  { l: "团队成员", v: "12", c: "+3 本月" },
  { l: "API调用量", v: "284K", c: "+23%" },
  { l: "本月费用", v: "¥1,280", c: "预算内" },
]

const apiKeys = [
  { n: "生产密钥", k: "yyc3_prod_****7x2a", s: "活跃", on: true },
  { n: "测试密钥", k: "yyc3_test_****9k1b", s: "活跃", on: true },
  { n: "废弃密钥", k: "yyc3_old__****2c8f", s: "已停用", on: false },
]

export default function SaaSPage() {
  return (
    <div className="dark min-h-full bg-background text-foreground p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">工作台</h1>
          <p className="text-xs text-muted-foreground mt-1">YYC³ 团队 · 专业版 · 续费日期 2026-12-01</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary">YYC³ 团队</Badge>
          <Avatar className="bg-primary text-primary-foreground text-xs">YY</Avatar>
          <Button size="sm">新建项目</Button>
        </div>
      </div>

      {/* 用量统计 */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card key={s.l}>
            <CardHeader className="pb-2">
              <CardDescription>{s.l}</CardDescription>
              <CardTitle className="text-2xl">{s.v}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant={s.c === "预算内" ? "secondary" : "default"}>{s.c}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator />

      <div className="grid grid-cols-5 gap-4 items-start">
        {/* API密钥管理 */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle className="text-base">API密钥</CardTitle>
            <CardDescription>用于服务端调用 · 每个环境独立配置</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            {apiKeys.map((a) => (
              <div key={a.k} className="flex items-center justify-between py-2.5 border-b border-border/50 last:border-0">
                <div>
                  <div className="text-sm font-medium">{a.n}</div>
                  <div className="text-xs text-muted-foreground font-mono">{a.k}</div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={a.s === "活跃" ? "default" : "outline"}>{a.s}</Badge>
                  <Switch defaultChecked={a.on} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 新建密钥表单 */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle className="text-base">新建密钥</CardTitle>
            <CardDescription>生成后仅展示一次，请妥善保存</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="key-name">密钥名称</Label>
              <Input id="key-name" placeholder="例如：CI 流水线专用" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="key-scope">权限范围</Label>
              <Input id="key-scope" defaultValue="read:metrics write:deploy" />
            </div>
            <Button size="sm" className="w-full">
              生成密钥
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
