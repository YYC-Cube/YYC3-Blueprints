"use client"

// T18-Portfolio · 个人作品集首页（行业样板页）
// 接线 @yyc3/ui 2.1.2 —— 消费 12 个导出：Avatar / Badge / Button / Card /
// CardHeader / CardTitle / CardDescription / CardContent / Accordion / AccordionItem / AccordionTrigger / AccordionContent
// 行业身份沿用原页：YYC³ Studio 品牌区、projects 项目展示、skills 技能清单
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@yyc3/ui"

const projects = [
  { t: "AI智能中心", d: "ChatGPT风格对话平台", stack: "Next.js + React" },
  { t: "管理后台", d: "企业级数据管理面板", stack: "shadcn/ui + Recharts" },
  { t: "数据看盘", d: "全屏可视化大屏", stack: "Tailwind + SVG" },
  { t: "知识库Wiki", d: "文档管理与搜索系统", stack: "Next.js App Router" },
]

const skills = ["TypeScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui", "Node.js", "Python", "PyTorch", "CUDA", "Docker"]

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-16 px-6 py-16">
        {/* 品牌区 */}
        <section className="space-y-4 text-center">
          <Avatar className="mx-auto h-24 w-24 border border-zinc-700 bg-zinc-900 text-2xl">Y³</Avatar>
          <h1 className="text-4xl font-bold">YYC³ Studio</h1>
          <p className="text-lg text-zinc-400">言启象限 · 语枢未来 · AI智能应用开发者</p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Button>联系我</Button>
            <Button
              variant="outline"
              className="border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-zinc-800 hover:text-zinc-100"
            >
              下载简历
            </Button>
          </div>
        </section>

        {/* 项目展示 */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">项目展示</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <Card key={p.t} className="border-zinc-800 bg-zinc-900 transition-colors hover:border-sky-500/40">
                <CardHeader>
                  <CardTitle className="text-lg">{p.t}</CardTitle>
                  <CardDescription className="text-zinc-400">{p.d}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline" className="border-sky-500/30 bg-sky-500/10 text-sky-300">{p.stack}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 技能 */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">技能</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <Badge
                key={s}
                variant="outline"
                className="border-zinc-700 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-300"
              >
                {s}
              </Badge>
            ))}
          </div>
        </section>

        {/* 合作方式 */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">合作方式</h2>
          <Accordion type="single" collapsible className="rounded-xl border border-zinc-800 bg-zinc-900 px-4">
            <AccordionItem value="s1" className="border-zinc-800">
              <AccordionTrigger>定制开发</AccordionTrigger>
              <AccordionContent className="text-zinc-400">
                AI 应用 / 全栈 Web，从需求梳理到部署上线一站式交付。
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="s2" className="border-zinc-800">
              <AccordionTrigger>技术咨询</AccordionTrigger>
              <AccordionContent className="text-zinc-400">
                LLM 微调（DPO / QLoRA）、组件库建设与前端架构评审。
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="s3" className="border-zinc-800">
              <AccordionTrigger>长期合作</AccordionTrigger>
              <AccordionContent className="text-zinc-400">
                按季度订阅技术支持，含 7×12 响应与版本迭代规划。
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </div>
    </div>
  )
}
