"use client"

// T20-ForumCommunity · 社区论坛首页（行业样板页）
// 接线 @yyc3/ui 2.1.2 —— 消费 11 个导出：Card / CardTitle / CardContent /
// Avatar / Badge / Button / Separator / Tabs / TabsList / TabsTrigger / TabsContent
// 行业身份沿用原页：5 条帖子流（标题 / 作者 / 回复 / 浏览 / 标签）+ 版块筛选
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardTitle,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@yyc3/ui"

const posts = [
  { t: "YYC³ v3.0 正式发布 — 20套样板即拉即用", a: "YYC³官方", r: 42, l: 128, tags: ["公告", "发布"] },
  { t: "DPO训练数据清洗经验分享：从1806条到457条", a: "千行", r: 28, l: 89, tags: ["AI", "经验"] },
  { t: "Next.js 15 App Router 最佳实践总结", a: "引路", r: 35, l: 156, tags: ["技术", "Next.js"] },
  { t: "shadcn/ui 56+组件使用心得", a: "灵韵", r: 21, l: 67, tags: ["UI", "组件"] },
  { t: "DGX Spark QLoRA DPO训练踩坑记录", a: "先知", r: 56, l: 234, tags: ["AI", "训练"] },
]

const channels = [
  { key: "全部", match: () => true },
  { key: "公告", match: (tags: string[]) => tags.includes("公告") },
  {
    key: "技术",
    match: (tags: string[]) => tags.some((t) => ["技术", "Next.js", "UI", "组件"].includes(t)),
  },
  { key: "AI", match: (tags: string[]) => tags.includes("AI") },
]

function PostList({ items }: { items: typeof posts }) {
  return (
    <div className="space-y-4">
      {items.map((p, i) => (
        <Card key={i} className="border-zinc-800 bg-zinc-900 transition-colors hover:border-sky-500/30">
          <CardContent className="p-4">
            <div className="mb-2 flex items-center gap-2">
              {p.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="border-sky-500/30 bg-sky-500/10 text-xs text-sky-300">
                  {tag}
                </Badge>
              ))}
            </div>
            <CardTitle className="text-lg font-semibold">{p.t}</CardTitle>
            <Separator className="my-3 bg-zinc-800" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <Avatar className="h-6 w-6 border border-zinc-700 bg-zinc-800 text-[10px] text-zinc-300">
                  {p.a.slice(0, 2)}
                </Avatar>
                <span className="text-zinc-300">{p.a}</span>
                <span className="text-zinc-600">·</span>
                <span>💬 {p.r} 回复</span>
                <span className="text-zinc-600">·</span>
                <span>👀 {p.l} 浏览</span>
              </div>
              <Button
                variant="ghost"
                className="h-8 px-3 text-xs text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100"
              >
                回复
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default function ForumPage() {
  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* 页头 */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">YYC³ 社区</h1>
            <p className="mt-1 text-sm text-zinc-500">技术 · AI · 组件生态 —— 与 12,847 位成员一起成长</p>
          </div>
          <Button>+ 发帖</Button>
        </div>

        {/* 版块页签 */}
        <Tabs defaultValue="全部">
          <TabsList className="border border-zinc-800 bg-zinc-900">
            {channels.map((c) => (
              <TabsTrigger key={c.key} value={c.key}>{c.key}</TabsTrigger>
            ))}
          </TabsList>
          {channels.map((c) => (
            <TabsContent key={c.key} value={c.key} className="pt-4">
              <PostList items={posts.filter((p) => c.match(p.tags))} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}
