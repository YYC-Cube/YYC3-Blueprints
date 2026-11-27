"use client"

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@yyc3/ui"

const navItems = ["首页", "产品", "技术", "关于"]

const productCards = [
  {
    title: "3D 交互门户",
    desc: "沉浸式体验 · 视觉震撼—— WebGL 驱动的全景门户入口，访客第一眼即记住品牌。",
    badge: "核心",
  },
  {
    title: "沉浸式展厅",
    desc: "实际项目中可接入 @splinetool/react-spline，在浏览器中直接呈现可交互 3D 场景。",
    badge: "Spline",
  },
  {
    title: "空间渲染管线",
    desc: "基于 Three.js 的渲染管线，支持光影、粒子与后处理特效，性能与画质兼得。",
    badge: "Three.js",
  },
]

export default function Portal3DPage() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <nav className="fixed top-0 w-full z-50 h-16 flex items-center justify-between px-8 bg-black/50 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">Y³</span>
          </div>
          <span className="font-bold text-lg">YYC³ Portal</span>
          <Badge variant="secondary" className="hidden sm:inline-flex">@yyc3/ui 已接线</Badge>
        </div>
        <div className="flex gap-6 text-sm text-white/60">
          {navItems.map((i) => (
            <a key={i} href="#" className="hover:text-white transition-colors">{i}</a>
          ))}
        </div>
      </nav>

      <section className="flex-1 flex items-center justify-center relative pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div className="w-96 h-96 border border-white/20 rounded-full animate-pulse" />
          <div className="absolute w-64 h-64 border border-white/10 rounded-full animate-ping" style={{ animationDuration: "3s" }} />
          <div className="absolute w-48 h-48 border border-white/5 rounded-full" />
        </div>
        <div className="relative text-center space-y-6 px-4">
          <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            YYC³ Portal
          </div>
          <p className="text-lg text-white/50 max-w-md mx-auto">3D交互门户 · 沉浸式体验 · 视觉震撼</p>
          <div className="max-w-md mx-auto rounded-xl border border-white/10 bg-white/[0.02] p-4 text-left space-y-3">
            <div className="flex items-center justify-between text-xs text-white/40">
              <span>3D 场景装载中 · Spline / Three.js</span>
              <span className="animate-pulse">loading…</span>
            </div>
            <Skeleton className="h-28 w-full bg-white/10" />
          </div>
          <div className="flex gap-3 justify-center pt-2">
            <Button className="px-8 py-6 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium">进入门户</Button>
            <Button variant="outline" className="px-8 py-6 rounded-xl border-white/20 text-white/70 hover:bg-white/5">了解更多</Button>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-8 pb-16 space-y-8 bg-black/60">
        <div className="grid gap-4 md:grid-cols-3">
          {productCards.map((p) => (
            <Card key={p.title} className="bg-white/[0.03] border-white/10 text-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white">{p.title}</CardTitle>
                  <Badge variant="outline" className="border-white/20 text-white/60">{p.badge}</Badge>
                </div>
                <CardDescription className="text-white/50">{p.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-24 w-full bg-white/5" />
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="spline" className="w-full">
          <TabsList className="bg-white/5">
            <TabsTrigger value="spline">Spline 路线</TabsTrigger>
            <TabsTrigger value="three">Three.js 路线</TabsTrigger>
            <TabsTrigger value="r3f">R3F 路线</TabsTrigger>
          </TabsList>
          <TabsContent value="spline" className="pt-4 text-sm text-white/60">
            接入 @splinetool/react-spline：设计稿导出 .spline 场景，前端一行 &lt;Spline scene=&quot;…&quot; /&gt; 即可呈现可交互 3D 门户首屏。
          </TabsContent>
          <TabsContent value="three" className="pt-4 text-sm text-white/60">
            Three.js 原生管线：自控相机 / 光照 / 后处理，适合需要定制化视觉与性能调优的沉浸式展厅。
          </TabsContent>
          <TabsContent value="r3f" className="pt-4 text-sm text-white/60">
            React Three Fiber：以 React 组件方式声明 3D 场景，与 @yyc3/ui 组件体系天然融合、状态同源。
          </TabsContent>
        </Tabs>
      </section>
    </div>
  )
}
