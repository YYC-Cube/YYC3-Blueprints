"use client"

import {
  Button,
  Badge,
  Input,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@yyc3/ui"

const categories = [
  {
    title: "快速开始",
    slug: "getting-started",
    desc: "从零搭建一个 YYC³ 项目",
    docs: [
      { title: "安装指南", slug: "installation", v: "v3.0", time: "3分钟" },
      { title: "项目结构", slug: "project-structure", v: "v2.6", time: "5分钟" },
      { title: "配置说明", slug: "configuration", v: "v2.4", time: "4分钟" },
    ],
  },
  {
    title: "核心概念",
    slug: "core-concepts",
    desc: "YYC³ 方法论的四组关键词",
    docs: [
      { title: "五维驱动", slug: "five-dimensions", v: "v1.9", time: "8分钟" },
      { title: "五高架构", slug: "five-highs", v: "v1.7", time: "10分钟" },
      { title: "五标体系", slug: "five-standards", v: "v1.5", time: "6分钟" },
      { title: "五化转型", slug: "five-transformations", v: "v1.3", time: "7分钟" },
    ],
  },
  {
    title: "组件库",
    slug: "components",
    desc: "npm 上的 @yyc3 全家桶",
    docs: [
      { title: "@yyc3/ui", slug: "ui-package", v: "v2.1", time: "6分钟" },
      { title: "@yyc3/core", slug: "core-package", v: "v1.8", time: "5分钟" },
      { title: "@yyc3/ai-hub", slug: "ai-hub-package", v: "v0.9", time: "4分钟" },
      { title: "@yyc3/cli", slug: "cli-package", v: "v1.0", time: "3分钟" },
    ],
  },
  {
    title: "部署运维",
    slug: "deployment",
    desc: "从本机到舰队的发布路径",
    docs: [
      { title: "Docker部署", slug: "docker", v: "v2.0", time: "9分钟" },
      { title: "CI/CD流水线", slug: "cicd", v: "v1.6", time: "7分钟" },
      { title: "监控告警", slug: "monitoring", v: "v1.4", time: "5分钟" },
    ],
  },
]

const recent = [
  { title: "安装指南", time: "2026-05-08", v: "v3.0", read: "3分钟" },
  { title: "五高架构", time: "2026-05-06", v: "v1.7", read: "10分钟" },
  { title: "@yyc3/ui 组件总览", time: "2026-05-02", v: "v2.1", read: "6分钟" },
]

export default function HomePage() {
  return (
    <div className="dark min-h-full bg-background text-foreground">
      <div className="max-w-5xl mx-auto px-8 py-10 space-y-8">
        {/* 搜索与新建 */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">YYC³ 知识库</h1>
            <Badge variant="secondary">{categories.reduce((n, c) => n + c.docs.length, 0)} 篇文档</Badge>
          </div>
          <div className="flex gap-2">
            <Input placeholder="搜索文档... (Ctrl+K)" className="flex-1" />
            <Button>新建文档</Button>
          </div>
        </div>

        {/* 最近更新 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">最近更新</CardTitle>
            <CardDescription>本周编辑热度最高的三篇</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            {recent.map((d) => (
              <div key={d.title} className="flex items-center gap-3 py-2 border-b border-border/50 last:border-0 text-sm">
                <span className="font-medium flex-1">{d.title}</span>
                <Badge variant="outline">{d.v}</Badge>
                <span className="text-xs text-muted-foreground">{d.read}</span>
                <span className="text-xs text-muted-foreground w-24 text-right">{d.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 文档分类 */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">文档分类</h2>
          <Accordion type="single" collapsible defaultValue="getting-started">
            {categories.map((c) => (
              <AccordionItem key={c.slug} value={c.slug}>
                <AccordionTrigger>
                  <span className="text-sm font-medium">{c.title}</span>
                  <span className="text-xs text-muted-foreground font-normal ml-2">{c.desc}</span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-1">
                    {c.docs.map((d) => (
                      <a
                        key={d.slug}
                        href={`/docs/${d.slug}`}
                        className="flex items-center gap-3 px-2 py-1.5 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                      >
                        <span className="flex-1">{d.title}</span>
                        <Badge variant="secondary">{d.v}</Badge>
                        <span className="text-xs">{d.time}</span>
                      </a>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  )
}
