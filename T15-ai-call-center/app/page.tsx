"use client"

import {
  Button,
  Badge,
  Avatar,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@yyc3/ui"

const stats = [
  { l: "当前通话", v: "3", c: "进行中" },
  { l: "排队等待", v: "7", c: "最长3分钟" },
  { l: "今日总量", v: "142", c: "+18%" },
]

const calls = [
  { n: "张先生", t: "3:42", r: "咨询", s: "已完成" },
  { n: "李女士", t: "5:18", r: "售后", s: "转接中" },
  { n: "王总", t: "1:56", r: "投诉", s: "待回访" },
]

const transcript = [
  { who: "客户", text: "我想咨询一下你们的产品方案" },
  { who: "AI建议", text: "推荐专业版方案，月付¥199起" },
  { who: "客户", text: "可以详细介绍一下吗？" },
]

export default function CallCenterPage() {
  return (
    <div className="dark min-h-full bg-background text-foreground p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">通话面板</h1>
          <p className="text-xs text-muted-foreground mt-1">AI 语音坐席 · 实时质检已开启</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" className="bg-green-600 hover:bg-green-700">
            接听
          </Button>
          <Button size="sm" variant="destructive">
            挂断
          </Button>
        </div>
      </div>

      {/* 坐席指标 */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card key={s.l}>
            <CardHeader className="pb-2">
              <CardDescription>{s.l}</CardDescription>
              <CardTitle className="text-2xl">{s.v}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary">{s.c}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* 最近通话 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">最近通话</CardTitle>
            <CardDescription>坐席状态：在线 · 平均时长 3:42</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            {calls.map((c) => (
              <div key={c.n} className="flex items-center gap-3 py-2 border-b border-border/50 last:border-0 text-sm">
                <Avatar className="bg-secondary text-secondary-foreground text-xs">
                  {c.n.charAt(0)}
                </Avatar>
                <span className="font-medium w-14">{c.n}</span>
                <span className="text-muted-foreground flex-1">{c.r}</span>
                <span className="text-muted-foreground font-mono text-xs">{c.t}</span>
                <Badge variant={c.s === "已完成" ? "default" : "outline"}>{c.s}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* AI 转写与建议 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">AI转写</CardTitle>
            <CardDescription>当前通话 · 李女士（售后）</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="transcript">
              <TabsList>
                <TabsTrigger value="transcript">实时转写</TabsTrigger>
                <TabsTrigger value="suggest">AI建议</TabsTrigger>
              </TabsList>
              <TabsContent value="transcript" className="mt-3 space-y-2">
                {transcript.map((line, i) => (
                  <div
                    key={i}
                    className={`p-2 rounded text-xs ${
                      line.who === "AI建议" ? "bg-primary/10" : "bg-muted"
                    }`}
                  >
                    <span className="text-primary font-medium">{line.who}: </span>
                    {line.text}
                  </div>
                ))}
              </TabsContent>
              <TabsContent value="suggest" className="mt-3 space-y-2 text-xs text-muted-foreground">
                <p>· 客户意向：中高（提及价格与对比）</p>
                <p>· 推荐话术：专业版月付¥199，含优先工单通道</p>
                <p>· 情绪检测：平稳，无需转人工</p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
