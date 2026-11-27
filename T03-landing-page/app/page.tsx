"use client"

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@yyc3/ui"

const heroStats = ["357+ 项目经验", "56+ UI组件", "10 npm包"]

const features = [
  { icon: "🧭", title: "五维驱动", desc: "时间·空间·属性·事件·关联五维评估框架，全方位项目质量度量" },
  { icon: "🛡️", title: "五高架构", desc: "高可用·高性能·高安全·高扩展·高智能，企业级架构标准" },
  { icon: "📐", title: "五标体系", desc: "标准化·规范化·自动化·可视化·智能化，全流程质量保障" },
  { icon: "📦", title: "即拉即用", desc: "20套样板骨架，pnpm install 即可运行，组件完整不写死业务" },
  { icon: "👨‍👩‍👧‍👦", title: "八位AI家人", desc: "千行/引路/万物/伯乐/先知/守护/灵韵/天枢，全天候轮值协作" },
  { icon: "🔗", title: "全栈生态", desc: "9个npm包 + CLI + MCP Server，覆盖核心引擎到UI组件全链路" },
]

const stats = [
  { value: "357+", label: "项目积累" },
  { value: "2.9M+", label: "代码行数" },
  { value: "56+", label: "UI组件" },
  { value: "10", label: "NPM包" },
  { value: "1,906", label: "测试用例" },
  { value: "20", label: "样板模板" },
]

const plans = [
  {
    id: "community",
    name: "社区版",
    price: "免费",
    desc: "个人开发者和小型项目",
    features: ["20套样板模板", "56+ UI组件", "社区支持", "MIT开源协议"],
    cta: "立即使用",
  },
  {
    id: "pro",
    name: "专业版",
    price: "¥199",
    period: "/月",
    desc: "团队协作和企业项目",
    features: ["社区版全部功能", "八位AI家人", "MCP协议集成", "优先技术支持", "自定义主题系统"],
    cta: "开始试用",
  },
  {
    id: "enterprise",
    name: "企业版",
    price: "定制",
    desc: "大型组织和定制需求",
    features: ["专业版全部功能", "私有部署", "DPO模型定制", "SLA保障", "专属客户经理"],
    cta: "联系我们",
  },
]

export default function LandingPage() {
  return (
    <div className="bg-zinc-950 text-zinc-100">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-sky-500/10" />
        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-24">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-6 bg-indigo-500/15 text-indigo-300">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-400" />
              YYC³ v3.0 正式发布
            </Badge>
            <h1 className="text-4xl font-bold leading-tight tracking-tight lg:text-6xl">
              言启千行代码
              <br />
              <span className="bg-gradient-to-r from-indigo-400 to-sky-400 bg-clip-text text-transparent">语枢万物智能</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
              五维驱动·五高架构·五标体系·五化转型。
              从357个项目提炼的智能应用框架，即拉即用的20套样板，
              让AI应用开发从0到1不再从零开始。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="bg-indigo-500 text-white hover:bg-indigo-400">
                免费开始使用 →
              </Button>
              <Button size="lg" variant="outline" className="border-white/15 bg-transparent text-zinc-200 hover:bg-white/5">
                查看文档
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-4 text-sm text-zinc-500">
              {heroStats.map((s, i) => (
                <span key={s} className="flex items-center gap-4">
                  {i > 0 && <Separator orientation="vertical" className="h-4 bg-white/15" />}
                  ✓ {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold">核心特性</h2>
            <p className="mt-3 text-zinc-500">从300万行代码中提炼的最佳实践</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Card key={f.title} className="border-white/10 bg-white/[0.02] transition-all hover:border-indigo-400/40">
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-xl">
                    {f.icon}
                  </div>
                  <CardTitle className="text-base">{f.title}</CardTitle>
                  <CardDescription className="leading-relaxed text-zinc-500">{f.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="border-t border-white/10 bg-white/[0.015] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold">用数据说话</h2>
            <p className="mt-3 text-zinc-500">每一个数字都是真实项目沉淀</p>
          </div>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
            {stats.map((s) => (
              <Card key={s.label} className="border-white/10 bg-white/[0.02] text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-indigo-300">{s.value}</div>
                  <div className="mt-1 text-sm text-zinc-500">{s.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold">定价方案</h2>
            <p className="mt-3 text-zinc-500">灵活的方案，适合不同规模</p>
          </div>
          <Tabs defaultValue="pro">
            <TabsList className="bg-white/5">
              {plans.map((p) => (
                <TabsTrigger key={p.id} value={p.id}>
                  {p.name}
                  {p.id === "pro" && <Badge variant="secondary" className="ml-2 bg-indigo-500/20 text-indigo-300">推荐</Badge>}
                </TabsTrigger>
              ))}
            </TabsList>
            {plans.map((p) => (
              <TabsContent key={p.id} value={p.id} className="mt-6">
                <Card className={`mx-auto max-w-xl border-white/10 bg-white/[0.02] ${p.id === "pro" ? "border-indigo-400/40 shadow-lg shadow-indigo-500/10" : ""}`}>
                  <CardHeader>
                    <CardTitle className="text-lg">{p.name}</CardTitle>
                    <CardDescription>{p.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold">{p.price}</span>
                      {p.period && <span className="text-sm text-zinc-500">{p.period}</span>}
                    </div>
                    <Separator className="my-4 bg-white/10" />
                    <ul className="space-y-2.5">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                          <span className="text-indigo-400">✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`mt-6 w-full ${p.id === "pro" ? "bg-indigo-500 text-white hover:bg-indigo-400" : "bg-transparent text-zinc-200 border border-white/15 hover:bg-white/5"}`}
                      variant={p.id === "pro" ? "default" : "outline"}
                    >
                      {p.cta}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="bg-gradient-to-r from-indigo-600 to-sky-600 py-20 text-center">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold text-white">准备好了吗？</h2>
          <p className="mt-3 text-lg text-white/80">从今天开始，用YYC³构建你的智能应用</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" variant="secondary" className="bg-white text-indigo-600 hover:bg-white/90">
              npx @yyc3/cli init
            </Button>
            <Button size="lg" variant="ghost" className="border border-white/30 text-white hover:bg-white/10">
              查看GitHub
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
