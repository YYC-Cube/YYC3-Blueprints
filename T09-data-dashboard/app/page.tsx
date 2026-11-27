"use client"

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@yyc3/ui"
import { RealtimeLog, type LogEntry } from "@/components/business/realtime-log"

const topStats = [
  { label: "总用户", value: "128,473", change: "+12.5%", icon: "👥" },
  { label: "今日活跃", value: "34,219", change: "+8.2%", icon: "🔥" },
  { label: "API调用", value: "2.84M", change: "+23.1%", icon: "⚡" },
  { label: "系统负载", value: "67.3%", change: "-2.1%", icon: "📊" },
  { label: "响应时间", value: "142ms", change: "-15ms", icon: "⏱" },
  { label: "可用率", value: "99.97%", change: "+0.02%", icon: "✅" },
]

const rankingData = [
  { name: "AI智能中心", value: 45230, percent: 95 },
  { name: "管理后台", value: 38120, percent: 80 },
  { name: "数据看盘", value: 29840, percent: 63 },
  { name: "知识库Wiki", value: 24100, percent: 51 },
  { name: "学习平台", value: 18700, percent: 39 },
  { name: "CRM系统", value: 15340, percent: 32 },
]

const logData: LogEntry[] = [
  { time: "14:32:08", level: "info", msg: "用户 zhangsan 登录成功" },
  { time: "14:32:05", level: "warn", msg: "API /v2/models 响应 > 200ms (312ms)" },
  { time: "14:31:58", level: "info", msg: "DPO训练 step 36/109 完成 loss=0.423" },
  { time: "14:31:45", level: "info", msg: "批量导入 245 条 CRM 数据完成" },
  { time: "14:31:30", level: "error", msg: "节点 N2 GPU温度告警 82°C" },
  { time: "14:31:12", level: "info", msg: "部署 v2.1.4 → 生产环境完成" },
  { time: "14:30:55", level: "info", msg: "AI助手对话 #8473 完成 tokens=1.2k" },
  { time: "14:30:40", level: "warn", msg: "缓存命中率降至 78%，建议扩容" },
]

export default function DataDashboard() {
  return (
    <div className="min-h-screen p-4 flex flex-col gap-4">
      <header className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-xs font-bold">Y³</span>
          </div>
          <div>
            <h1 className="text-lg font-bold">YYC³ 数据看盘</h1>
            <p className="text-xs text-white/50">实时数据 · 全景监控 · 智能分析</p>
          </div>
          <Badge variant="secondary" className="hidden sm:inline-flex">@yyc3/ui 已接线</Badge>
        </div>
        <div className="flex items-center gap-4 text-xs text-white/50">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            系统正常
          </span>
          <span className="hidden md:inline">{new Date().toLocaleString("zh-CN")}</span>
          <Button variant="outline" className="h-7 border-white/10 bg-transparent text-white/70 hover:bg-white/10">
            全屏
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {topStats.map((s) => (
          <Card key={s.label} className="bg-white/5 border-white/10">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-1.5 text-white/50">
                <span>{s.icon}</span>
                {s.label}
              </CardDescription>
              <CardTitle className="text-2xl text-white">{s.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge
                variant="outline"
                className={s.change.startsWith("-") ? "border-white/10 text-blue-300" : "border-white/10 text-emerald-400"}
              >
                {s.change}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 flex-1">
        <Card className="xl:col-span-5 bg-white/5 border-white/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-white/70">趋势分析</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="growth">
              <TabsList className="bg-white/5">
                <TabsTrigger value="growth">用户增长趋势</TabsTrigger>
                <TabsTrigger value="api">API调用量 (近7天)</TabsTrigger>
              </TabsList>
              <TabsContent value="growth" className="pt-3">
                <Skeleton className="h-48 w-full bg-white/10" />
                <p className="text-xs text-white/30 mt-2">recharts 面积图接入位 · AreaChartPanel</p>
              </TabsContent>
              <TabsContent value="api" className="pt-3">
                <Skeleton className="h-48 w-full bg-white/10" />
                <p className="text-xs text-white/30 mt-2">recharts 柱状图接入位 · BarChartPanel</p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="xl:col-span-4 bg-white/5 border-white/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-white/70">模块调用量分布</CardTitle>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-56 w-full bg-white/10" />
            <p className="text-xs text-white/30 mt-2">recharts 饼图接入位 · PieChartPanel</p>
          </CardContent>
        </Card>

        <Card className="xl:col-span-3 bg-white/5 border-white/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-white/70">模块访问排行</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {rankingData.map((r) => (
              <div key={r.name}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-white/60">{r.name}</span>
                  <span className="text-white/40 font-mono">{r.value.toLocaleString()}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                    style={{ width: `${r.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/5 border-white/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-white/70">实时日志</CardTitle>
        </CardHeader>
        <CardContent>
          <RealtimeLog logs={logData} />
        </CardContent>
      </Card>
    </div>
  )
}
