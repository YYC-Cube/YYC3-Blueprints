"use client"

// T17-EcommerceShop · 电商首页（行业样板页）
// 接线 @yyc3/ui 2.1.2 —— 消费 12 个导出：Card / CardHeader / CardTitle /
// CardDescription / CardContent / Button / Badge / Input / Tabs / TabsList / TabsTrigger / TabsContent
// 行业身份沿用原商品列表：8 件商品（名称 / 价格 / 描述 / 图标）+ 分类筛选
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

const products = [
  { n: "YYC³ Pro", p: "¥199", d: "专业版·年度订阅", i: "💎", c: "订阅与服务" },
  { n: "AI组件库", p: "¥99", d: "56+组件·永久使用", i: "📦", c: "数字资产" },
  { n: "CLI工具", p: "免费", d: "命令行·项目脚手架", i: "🔧", c: "效率工具" },
  { n: "DPO训练数据", p: "¥49", d: "457条精选·深度清洗", i: "🧠", c: "数字资产" },
  { n: "20套样板", p: "¥299", d: "即拉即用·全业务覆盖", i: "🏗️", c: "数字资产" },
  { n: "技术支持", p: "¥599/m", d: "专属工程师·7×12", i: "🛡️", c: "订阅与服务" },
  { n: "AI家人年卡", p: "¥1,299", d: "八位家人·全年服务", i: "👨‍👩‍👧‍👦", c: "订阅与服务" },
  { n: "企业定制", p: "面议", d: "私有部署·DPO定制", i: "🏢", c: "订阅与服务" },
]

const cats = ["全部", "数字资产", "订阅与服务", "效率工具"]

function ProductGrid({ items }: { items: typeof products }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((p) => (
        <Card
          key={p.n}
          className="border-zinc-800 bg-zinc-900 transition-all hover:-translate-y-0.5 hover:border-sky-500/40"
        >
          <CardContent className="p-4">
            <div className="mb-3 flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-2xl">
                {p.i}
              </div>
              <Badge variant="outline" className="border-zinc-700 text-zinc-400">{p.c}</Badge>
            </div>
            <h3 className="font-semibold">{p.n}</h3>
            <p className="mt-1 text-xs text-zinc-500">{p.d}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-lg font-bold text-sky-300">{p.p}</span>
              <Button className="h-8 px-3 text-xs">加入购物车</Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* 页头 */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">全部商品</h1>
              <Badge variant="outline" className="border-sky-500/30 bg-sky-500/10 text-sky-300">共 8 件</Badge>
            </div>
            <p className="mt-1 text-sm text-zinc-500">数字资产 · 订阅服务 · 效率工具，一次购齐 YYC³ 生态</p>
          </div>
          <Input
            placeholder="搜索商品…"
            className="w-64 border-zinc-800 bg-zinc-900 text-zinc-100 placeholder:text-zinc-500"
          />
        </div>

        {/* 促销横幅 */}
        <Card className="border-sky-500/20 bg-gradient-to-br from-sky-500/10 via-zinc-900 to-zinc-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">🎁 新客专享：满 ¥299 减 ¥50</CardTitle>
            <CardDescription className="text-zinc-400">结账时自动扣减，可与年卡订阅叠加使用</CardDescription>
          </CardHeader>
        </Card>

        {/* 分类页签 */}
        <Tabs defaultValue="全部">
          <TabsList className="border border-zinc-800 bg-zinc-900">
            {cats.map((c) => (
              <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
            ))}
          </TabsList>
          {cats.map((c) => (
            <TabsContent key={c} value={c} className="pt-4">
              <ProductGrid items={c === "全部" ? products : products.filter((p) => p.c === c)} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}
