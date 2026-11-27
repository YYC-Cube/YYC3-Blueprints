"use client"

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@yyc3/ui"
import { useState } from "react"

const conversations = [
  { id: "1", title: "企业管理制度优化方案", time: "10:30", preview: "关于三级响应机制的设计..." },
  { id: "2", title: "DPO训练数据分析", time: "09:15", preview: "1806条数据的清洗报告..." },
  { id: "3", title: "Qwen3.6-27B部署方案", time: "昨天", preview: "QLoRA NF4量化配置..." },
  { id: "4", title: "智慧城市平台架构", time: "昨天", preview: "基于Next.js 15的微服务..." },
  { id: "5", title: "经管运维系统需求", time: "3天前", preview: "四维价值矩阵设计..." },
]

const models = ["Qwen3.6-27B", "YYC³ DPO"]

export default function AIIntelligentCenter() {
  const [activeConv, setActiveConv] = useState("1")
  const [question, setQuestion] = useState("")
  const [thinking, setThinking] = useState(false)

  const current = conversations.find((c) => c.id === activeConv)

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-white/10 bg-white/[0.02]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/20 text-sm font-bold text-indigo-300">
              智
            </div>
            <div>
              <h1 className="text-sm font-semibold">YYC³ AI 智能中心</h1>
              <p className="text-xs text-zinc-500">对话 · 分析 · 决策 · 协作</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {models.map((m) => (
              <Badge key={m} variant="secondary" className="bg-white/5 text-zinc-400">
                {m}
              </Badge>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-6">
        <Tabs defaultValue="chat">
          <TabsList className="bg-white/5">
            <TabsTrigger value="chat">对话</TabsTrigger>
            <TabsTrigger value="history">历史会话</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="mt-4 grid gap-4 lg:grid-cols-[320px_1fr]">
            <Card className="border-white/10 bg-white/[0.02]">
              <CardHeader>
                <CardTitle className="text-sm">会话列表</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {conversations.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setActiveConv(c.id)}
                    className={`w-full rounded-lg px-3 py-2.5 text-left transition-colors ${
                      c.id === activeConv ? "bg-indigo-500/15 ring-1 ring-indigo-400/30" : "hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium">{c.title}</span>
                      <span className="shrink-0 text-xs text-zinc-500">{c.time}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-zinc-500">{c.preview}</p>
                  </button>
                ))}
                <Button variant="outline" className="mt-2 w-full border-white/15 bg-transparent text-zinc-300 hover:bg-white/5">
                  ＋ 新的对话
                </Button>
              </CardContent>
            </Card>

            <Card className="flex min-h-[480px] flex-col border-white/10 bg-white/[0.02]">
              <CardHeader className="border-b border-white/10">
                <CardTitle className="text-sm">{current?.title ?? "新的对话"}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4 pt-4">
                <div className="max-w-[80%] self-end rounded-xl rounded-br-sm bg-indigo-500/20 px-4 py-2.5 text-sm text-indigo-100">
                  {current?.preview ?? "开始你的提问"}
                </div>
                <div className="max-w-[80%] rounded-xl rounded-bl-sm bg-white/5 px-4 py-2.5 text-sm text-zinc-300">
                  收到。我将结合三级响应机制与四维价值矩阵，为你拆解方案要点：
                  建议先明确响应分级阈值，再对齐各层级的责任人矩阵……
                </div>
                {thinking && (
                  <div className="max-w-[60%] space-y-2 rounded-xl bg-white/5 p-4">
                    <Skeleton className="h-3 w-3/4 bg-white/10" />
                    <Skeleton className="h-3 w-1/2 bg-white/10" />
                  </div>
                )}
                <div className="mt-auto flex gap-2 pt-4">
                  <Input
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="输入问题，回车发送…"
                    className="border-white/10 bg-white/5 text-zinc-200 placeholder:text-zinc-600"
                  />
                  <Button
                    className="bg-indigo-500 text-white hover:bg-indigo-400"
                    onClick={() => setThinking((v) => !v)}
                  >
                    发送
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2">
              {conversations.map((c) => (
                <Card key={c.id} className="border-white/10 bg-white/[0.02] transition-colors hover:border-indigo-400/40">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm">{c.title}</CardTitle>
                      <Badge variant="outline" className="border-white/15 text-zinc-400">
                        {c.time}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-zinc-500">{c.preview}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
