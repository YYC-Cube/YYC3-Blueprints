"use client"

// ============================================================
// YYC³（YanYuCloudCube™ · 注册商标）
// 言启象限 | 语枢未来 · Words Initiate Quadrants, Language Serves as Core for Future
// 万象归元于云枢 | 深栈智启新纪元
// ============================================================
// Copyright (c) 2026 YanYuCloudCube™（YYC³）| admin@0379.email
// ============================================================
// T00-Gallery 组件展示场（「一纵」）：
// 1) 目录总册 = 运行时 Object.keys(@yyc3/ui)——随包版本自动同步，零手工清单；
// 2) 精选实演 = 仅使用已实证导出的组件（2026-11-27 消费侧冒烟命中集）；
// 3) 主题契约 = @yyc3/theme（唯一）；预设切换器待 theme 包预设集上线后接入，
//    本页不自建第二套令牌（铁律）。
import * as UI from "@yyc3/ui"
import { useState } from "react"

const {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
  Alert, AlertDescription, AlertTitle,
  Avatar, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle,
  Input, Label, Separator, Skeleton, Switch,
  Tabs, TabsContent, TabsList, TabsTrigger,
} = UI

function Section({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-xs opacity-50">{desc}</p>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">{children}</div>
    </section>
  )
}

export default function GalleryPage() {
  const [on, setOn] = useState(true)
  const allNames = Object.keys(UI).sort()

  return (
    <main className="mx-auto max-w-5xl space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">YYC³ 组件展示场 · T00-Gallery</h1>
        <p className="text-sm opacity-60">
          @yyc3/ui 2.1.2 · 运行时实测导出 <Badge>{allNames.length}</Badge> 个 ——
          单一真值组件库，本页零组件副本
        </p>
        <p className="text-xs opacity-40">
          主题契约唯一 = @yyc3/theme；行业表现 = 令牌预设（规划中，见清单报告 §五）
        </p>
      </header>

      <Section title="基础" desc="Button / Badge / Avatar / Input / Label / Switch / Separator / Skeleton">
        <div className="flex flex-wrap items-center gap-4">
          <Button>主按钮</Button>
          <Button variant="outline">次按钮</Button>
          <Button variant="ghost">幽灵</Button>
          <Badge>默认</Badge>
          <Badge variant="secondary">次要</Badge>
          <Avatar>Y3</Avatar>
          <div className="space-y-1">
            <Label htmlFor="g-input">输入</Label>
            <Input id="g-input" placeholder="placeholder…" className="w-48" />
          </div>
          <Switch checked={on} onCheckedChange={setOn} aria-label="开关" />
          <Badge variant={on ? "default" : "outline"}>{on ? "开" : "关"}</Badge>
          <Separator orientation="vertical" className="h-8" />
          <Skeleton className="h-8 w-24" />
        </div>
      </Section>

      <Section title="卡片与反馈" desc="Card 族 / Alert 族">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>基座卡</CardTitle>
              <CardDescription>shadcn 语义三段式</CardDescription>
            </CardHeader>
            <CardContent className="text-sm opacity-70">内容区——来自 @yyc3/ui 单一真值。</CardContent>
          </Card>
          <Alert>
            <AlertTitle>实测铁律</AlertTitle>
            <AlertDescription>本页每个组件均为真实 import；构建通过即包可用性证明。</AlertDescription>
          </Alert>
        </div>
      </Section>

      <Section title="导航与折叠" desc="Tabs 族 / Accordion 族">
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">页签一</TabsTrigger>
            <TabsTrigger value="b">页签二</TabsTrigger>
          </TabsList>
          <TabsContent value="a" className="pt-3 text-sm opacity-70">Tabs 内容 A</TabsContent>
          <TabsContent value="b" className="pt-3 text-sm opacity-70">Tabs 内容 B</TabsContent>
        </Tabs>
        <Accordion type="single" collapsible className="pt-4">
          <AccordionItem value="i1">
            <AccordionTrigger>为什么单一真值？</AccordionTrigger>
            <AccordionContent className="text-sm opacity-70">
              button 曾散布 120 个项目各自漂移——组件目录只此一份，升级走 npm。
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="i2">
            <AccordionTrigger>RSC 注意</AccordionTrigger>
            <AccordionContent className="text-sm opacity-70">
              ui barrel 顶层引 Form；页面级消费须 &quot;use client&quot;（本页即示范）。
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>

      <Section title={`目录总册（${allNames.length} 导出 · 运行时自动同步）`} desc="Object.keys(@yyc3/ui)——包升级后此网格自动更新">
        <div className="flex max-h-72 flex-wrap gap-1.5 overflow-y-auto">
          {allNames.map((n) => (
            <Badge key={n} variant="outline" className="font-mono text-[10px]">{n}</Badge>
          ))}
        </div>
      </Section>
    </main>
  )
}
