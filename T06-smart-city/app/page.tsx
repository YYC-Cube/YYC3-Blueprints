"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Separator,
} from "@yyc3/ui"
import { useState } from "react"

const cityStats = [
  { l: "城市人口", v: "1,284万", c: "+2.3%", i: "👥" },
  { l: "公共服务点", v: "3,847", c: "+12", i: "🏢" },
  { l: "交通指数", v: "良好", c: "拥堵率12%", i: "🚦" },
  { l: "空气质量", v: "优 AQI 35", c: "-5", i: "🌿" },
]

const services = [
  { n: "医疗健康", i: "🏥", c: 12 },
  { n: "教育培训", i: "🎓", c: 8 },
  { n: "交通出行", i: "🚌", c: 15 },
  { n: "生活缴费", i: "💡", c: 6 },
  { n: "户籍办理", i: "📋", c: 4 },
  { n: "就业创业", i: "💼", c: 9 },
  { n: "住房服务", i: "🏠", c: 7 },
  { n: "文化旅游", i: "🎭", c: 11 },
]

const assistantQA = [
  { q: "查询最近的三甲医院", a: "距您 2.4 公里（驾车约 8 分钟）有三甲医院一家：市第一人民医院，急诊 24 小时开放，今日号源充足。" },
  { q: "公积金提取办理流程", a: "线上：政务 App → 公积金 → 提取申请，实名认证后 3 个工作日到账；线下：携带身份证与银行卡至市民中心 B 区 12-15 号窗口。" },
  { q: "明日限行尾号查询", a: "明日（周五）限行尾号为 3 和 8，限行时段 7:00-20:00，新能源车辆不限行。" },
  { q: "子女入学报名入口", a: "义务教育入学报名将于每年 5 月开放，入口：政务服务平台 → 教育服务 → 入学报名，需提前准备户口簿与居住证明。" },
]

export default function SmartCityPage() {
  const [question, setQuestion] = useState("")

  return (
    <div className="p-6">
      {/* 城市指标 */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cityStats.map((s) => (
          <Card key={s.l} className="border-white/10 bg-white/5">
            <CardContent className="pt-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs text-white/50">{s.l}</span>
                <span className="text-lg">{s.i}</span>
              </div>
              <div className="text-xl font-bold text-white">{s.v}</div>
              <Badge variant="secondary" className="mt-2 bg-emerald-500/15 text-emerald-300">{s.c}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator className="my-6 bg-white/10" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* 城市服务分类 */}
        <Card className="border-white/10 bg-white/5 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-white/70">城市服务分类</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {services.map((s) => (
                <div
                  key={s.n}
                  className="cursor-pointer rounded-lg bg-white/5 p-3 text-center transition-colors hover:bg-white/10"
                >
                  <div className="mb-1 text-2xl">{s.i}</div>
                  <div className="text-xs text-white">{s.n}</div>
                  <div className="mt-0.5 text-xs text-white/40">{s.c}项服务</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI 城市助手 */}
        <Card className="flex flex-col border-white/10 bg-white/5">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-white/70">AI城市助手</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col">
            <Accordion type="single" collapsible className="flex-1">
              {assistantQA.map((item, i) => (
                <AccordionItem key={i} value={`q-${i}`} className="border-white/10">
                  <AccordionTrigger className="py-2.5 text-sm text-white/70 hover:text-white hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-xs leading-relaxed text-white/50">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="mt-4 flex gap-2">
              <Input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="向 AI 助手提问…"
                className="border-white/10 bg-white/5 text-white placeholder:text-white/30"
              />
              <Button className="bg-blue-500 text-white hover:bg-blue-400">提问</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
