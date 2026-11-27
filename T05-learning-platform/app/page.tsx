"use client"

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@yyc3/ui"
import { useState } from "react"

const courses = [
  { id: "1", title: "Next.js 15 全栈开发", desc: "从零构建AI驱动的全栈应用", lessons: 24, hours: 18, level: "中级", progress: 75, tags: ["Next.js", "React", "AI"] },
  { id: "2", title: "shadcn/ui 组件实战", desc: "56+组件的最佳实践与深度定制", lessons: 32, hours: 24, level: "初级", progress: 45, tags: ["UI", "Tailwind", "Radix"] },
  { id: "3", title: "DPO模型训练入门", desc: "从数据清洗到LoRA微调完整流程", lessons: 16, hours: 12, level: "高级", progress: 20, tags: ["AI", "PyTorch", "DPO"] },
  { id: "4", title: "企业级架构设计", desc: "五高架构·五标体系·五化转型方法论", lessons: 20, hours: 15, level: "高级", progress: 0, tags: ["架构", "DevOps"] },
  { id: "5", title: "TypeScript高级类型", desc: "泛型·条件类型·模板字面量类型精讲", lessons: 18, hours: 14, level: "中级", progress: 90, tags: ["TypeScript"] },
  { id: "6", title: "pnpm Monorepo管理", desc: "workspace依赖管理与发布流程", lessons: 12, hours: 8, level: "初级", progress: 60, tags: ["pnpm", "Monorepo"] },
]

const levels = ["全部", "初级", "中级", "高级"] as const

export default function HomePage() {
  const [keyword, setKeyword] = useState("")

  const match = (course: (typeof courses)[number], level: string) =>
    level === "全部" &&
    (course.title.includes(keyword.trim()) ||
      course.desc.includes(keyword.trim()) ||
      course.tags.some((t) => t.toLowerCase().includes(keyword.trim().toLowerCase())))

  return (
    <div className="min-h-full bg-zinc-950 p-6 text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* 继续学习 */}
        <Card className="border-white/10 bg-gradient-to-br from-sky-500/10 via-white/[0.02] to-indigo-500/10">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-sky-500/15 text-sky-300">继续学习</Badge>
              <Badge variant="outline" className="border-white/15 text-zinc-400">{courses[0].level}</Badge>
            </div>
            <CardTitle className="text-xl">{courses[0].title}</CardTitle>
            <CardDescription className="text-zinc-400">{courses[0].desc}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-48 flex-1 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>
                  {courses[0].lessons} 节 · {courses[0].hours} 小时 · 已学 {courses[0].progress}%
                </span>
                <span className="font-medium text-sky-300">{courses[0].progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-400" style={{ width: `${courses[0].progress}%` }} />
              </div>
            </div>
            <Button className="bg-sky-500 text-white hover:bg-sky-400">继续学习</Button>
          </CardContent>
        </Card>

        {/* 课程中心 */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">课程中心</h2>
            <p className="mt-0.5 text-sm text-zinc-500">共 {courses.length} 门课程</p>
          </div>
          <Input
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜索课程..."
            className="w-56 border-white/10 bg-white/5 text-zinc-200 placeholder:text-zinc-600"
          />
        </div>

        <Tabs defaultValue="全部">
          <TabsList className="bg-white/5">
            {levels.map((l) => (
              <TabsTrigger key={l} value={l}>
                {l}
                <Badge variant="secondary" className="ml-1.5 bg-white/10 text-zinc-400">
                  {l === "全部" ? courses.length : courses.filter((c) => c.level === l).length}
                </Badge>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="全部" className="mt-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {courses.filter((c) => match(c, "全部")).map((course) => (
                <CourseTile key={course.id} {...course} />
              ))}
            </div>
          </TabsContent>

          {levels.slice(1).map((level) => (
            <TabsContent key={level} value={level} className="mt-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {courses
                  .filter((c) => c.level === level)
                  .map((course) => (
                    <CourseTile key={course.id} {...course} />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}

function CourseTile(props: (typeof courses)[number]) {
  const { title, desc, lessons, hours, level, progress, tags } = props
  return (
    <Card className="border-white/10 bg-white/[0.02] transition-all hover:border-sky-400/40">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-sky-500/15 text-sky-300">{level}</Badge>
          <span className="text-xs text-zinc-500">
            {lessons}节 · {hours}小时
          </span>
        </div>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription className="line-clamp-2 text-zinc-500">{desc}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} variant="outline" className="border-white/15 text-zinc-400">{tag}</Badge>
          ))}
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500">学习进度</span>
            <span className="font-medium text-zinc-300">{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-sky-400" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <Button variant="outline" className="w-full border-white/15 bg-transparent text-zinc-200 hover:bg-white/5">
          {progress > 0 ? "继续学习" : "开始学习"}
        </Button>
      </CardContent>
    </Card>
  )
}
