"use client"

import { useState } from "react"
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

const contacts = [
  { name: "张三", company: "言宇科技", email: "zhangsan@yyc3.top", phone: "138****1234", status: "活跃", amount: "¥128,000" },
  { name: "李四", company: "智云数据", email: "lisi@zydata.cn", phone: "139****5678", status: "跟进中", amount: "¥85,000" },
  { name: "王五", company: "未来智能", email: "wangwu@future.ai", phone: "137****9012", status: "活跃", amount: "¥256,000" },
  { name: "赵六", company: "云端方案", email: "zhaoliu@cloud.dev", phone: "136****3456", status: "待跟进", amount: "¥42,000" },
  { name: "孙七", company: "数智创新", email: "sunqi@digi.tech", phone: "135****7890", status: "活跃", amount: "¥198,000" },
]

const topStats = [
  { l: "总客户", v: "5", c: "+2" },
  { l: "本月新增", v: "3", c: "+150%" },
  { l: "成交金额", v: "¥709K", c: "+45%" },
  { l: "转化率", v: "68%", c: "+5%" },
]

const statusVariant = (status: string) =>
  status === "活跃" ? "default" : status === "跟进中" ? "secondary" : "outline"

export default function CRMPage() {
  const [keyword, setKeyword] = useState("")
  const filtered = contacts.filter(
    (c) =>
      c.name.includes(keyword) ||
      c.company.includes(keyword) ||
      c.email.includes(keyword)
  )

  return (
    <div className="min-h-screen p-6 space-y-6 bg-[#0b1020] text-white">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">客户列表</h1>
          <p className="text-sm text-white/50 mt-1">共 5 位客户 · 总金额 ¥709,000</p>
        </div>
        <div className="flex items-center gap-3">
          <Input
            aria-label="搜索客户"
            placeholder="姓名 / 公司 / 邮箱"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-56 bg-white/5 border-white/10 text-white placeholder:text-white/30"
          />
          <Button>添加客户</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {topStats.map((s) => (
          <Card key={s.l} className="bg-white/[0.03] border-white/10">
            <CardHeader className="pb-2">
              <CardDescription className="text-white/50">{s.l}</CardDescription>
              <CardTitle className="text-2xl text-white">{s.v}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className="bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/15">{s.c}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="全部">
        <TabsList className="bg-white/5">
          {["全部", "活跃", "跟进中", "待跟进"].map((t) => (
            <TabsTrigger key={t} value={t}>{t}</TabsTrigger>
          ))}
        </TabsList>
        {["全部", "活跃", "跟进中", "待跟进"].map((tab) => (
          <TabsContent key={tab} value={tab} className="pt-4">
            <div className="grid gap-3">
              {filtered
                .filter((c) => tab === "全部" || c.status === tab)
                .map((c) => (
                  <Card key={c.name} className="bg-white/[0.03] border-white/10">
                    <CardContent className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
                      <div className="min-w-16">
                        <div className="font-medium text-white">{c.name}</div>
                        <div className="text-xs text-white/40">{c.phone}</div>
                      </div>
                      <div className="text-sm text-white/60">{c.company}</div>
                      <div className="text-sm text-white/40 flex-1">{c.email}</div>
                      <Badge variant={statusVariant(c.status)}>{c.status}</Badge>
                      <div className="text-sm font-medium text-white w-24 text-right">{c.amount}</div>
                    </CardContent>
                  </Card>
                ))}
              {filtered.filter((c) => tab === "全部" || c.status === tab).length === 0 && (
                <p className="text-sm text-white/30 py-6 text-center">没有匹配「{tab}」的客户</p>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
