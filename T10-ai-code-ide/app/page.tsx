"use client"

import { useState } from "react"
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@yyc3/ui"

const menuItems = ["文件", "编辑", "查看", "终端", "帮助"]
const activityIcons = ["📁", "🔍", "🐛", "📦", "⚙️"]
const explorerFiles = ["src/", "components/", "lib/", "app/", "public/"]

const chatHistory = [
  { r: "user", t: "帮我写一个React Hook" },
  { r: "ai", t: "好的，这是一个自定义Hook的模板:\n\nuseLocalStorage 可以在组件刷新后保持状态..." },
]

export default function IDEPage() {
  const [aiEnabled, setAiEnabled] = useState(true)

  return (
    <div className="h-screen flex flex-col bg-[#1e1e1e] text-white">
      <div className="h-10 bg-[#252526] flex items-center px-4 text-xs text-white/60 border-b border-white/10 gap-2">
        <span className="font-medium text-white/80">YYC³ AI Code IDE</span>
        <div className="ml-4 flex gap-1">
          {menuItems.map((m) => (
            <Button key={m} variant="ghost" className="h-6 px-2 text-xs text-white/60 hover:bg-white/10 hover:text-white">
              {m}
            </Button>
          ))}
        </div>
        <Badge variant="secondary" className="ml-auto hidden md:inline-flex">@yyc3/ui 已接线</Badge>
      </div>

      <div className="flex-1 flex min-h-0">
        <div className="w-12 bg-[#333333] flex flex-col items-center py-2 gap-4">
          {activityIcons.map((i, idx) => (
            <button key={idx} className="w-10 h-10 flex items-center justify-center rounded hover:bg-white/10 text-lg">{i}</button>
          ))}
        </div>

        <div className="w-48 bg-[#252526] border-r border-white/10 py-2 text-xs">
          <div className="px-3 py-1 text-white/40 uppercase tracking-wider text-xs">资源管理器</div>
          {explorerFiles.map((f) => (
            <div key={f} className="px-3 py-1 hover:bg-white/5 cursor-pointer text-white/60">{f}</div>
          ))}
        </div>

        <div className="flex-1 flex flex-col min-w-0">
          <Tabs defaultValue="page.tsx">
            <TabsList className="bg-[#252526] rounded-none h-9 w-full justify-start gap-0 p-0">
              <TabsTrigger value="page.tsx" className="rounded-none data-[state=active]:bg-[#1e1e1e] data-[state=active]:border-t data-[state=active]:border-primary rounded-t-lg px-4 h-9 text-xs">
                page.tsx
              </TabsTrigger>
              <TabsTrigger value="layout.tsx" className="rounded-none data-[state=active]:bg-[#1e1e1e] data-[state=active]:border-t data-[state=active]:border-primary rounded-t-lg px-4 h-9 text-xs">
                layout.tsx
              </TabsTrigger>
            </TabsList>
            <TabsContent value="page.tsx" className="flex-1 p-4 font-mono text-sm text-white/70 overflow-auto m-0">
              <div><span className="text-purple-400">import</span> {"{ useState }"} <span className="text-purple-400">from</span> <span className="text-green-400">&quot;react&quot;</span></div>
              <div className="mt-2"><span className="text-purple-400">export default function</span> <span className="text-yellow-400">Page</span>() {"{"}</div>
              <div className="ml-4"><span className="text-purple-400">const</span> [code, setCode] = <span className="text-yellow-400">useState</span>(<span className="text-green-400">&quot;&quot;</span>)</div>
              <div className="ml-4 mt-2"><span className="text-gray-500">{"// TODO: 接入 Monaco Editor"}</span></div>
              <div className="ml-4"><span className="text-purple-400">return</span> &lt;<span className="text-blue-400">div</span>&gt;AI Code IDE&lt;/<span className="text-blue-400">div</span>&gt;</div>
              <div>{"}"}</div>
            </TabsContent>
            <TabsContent value="layout.tsx" className="flex-1 p-4 font-mono text-sm text-white/70 overflow-auto m-0">
              <div><span className="text-purple-400">import</span> type {"{ Metadata }"} <span className="text-purple-400">from</span> <span className="text-green-400">&quot;next&quot;</span></div>
              <div className="mt-2"><span className="text-purple-400">export const</span> <span className="text-yellow-400">metadata</span>: Metadata = {"{ title: \"YYC³ AI Code IDE\" }"}</div>
            </TabsContent>
          </Tabs>

          <div className="h-8 bg-[#252526] flex items-center px-4 text-xs text-white/40 border-t border-white/10 gap-3">
            <Badge variant="outline" className="border-transparent bg-transparent px-0 text-white/40">行 1, 列 1</Badge>
            <span className="text-white/20">|</span>
            <Badge variant="outline" className="border-transparent bg-transparent px-0 text-white/40">UTF-8</Badge>
            <span className="text-white/20">|</span>
            <Badge variant="outline" className="border-transparent bg-transparent px-0 text-white/40">TypeScript React</Badge>
          </div>
        </div>

        <Card className="w-80 bg-[#252526] border-0 border-l border-white/10 rounded-none flex flex-col">
          <CardHeader className="pb-2 border-b border-white/10 space-y-0">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xs font-medium text-white/60">AI助手</CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-white/40">启用</span>
                <Switch checked={aiEnabled} onCheckedChange={setAiEnabled} aria-label="启用 AI 助手" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col min-h-0 p-3 gap-3">
            <div className="flex-1 space-y-3 overflow-auto text-sm">
              {chatHistory.map((m, i) => (
                <div key={i} className={`rounded-lg p-2.5 text-xs whitespace-pre-wrap ${m.r === "user" ? "bg-primary/20 text-white/80" : "bg-white/5 text-white/60"}`}>{m.t}</div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input placeholder="输入问题..." className="flex-1 h-8 bg-white/5 border-white/10 text-white/60 placeholder:text-white/30" />
              <Button className="h-8 px-3 text-xs">发送</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
