"use client"

import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@yyc3/ui"

const pairs = ["BTC/USDT", "ETH/USDT", "SOL/USDT"]

const marketStats = [
  { l: "24h高", v: "$68,120" },
  { l: "24h低", v: "$65,800" },
  { l: "24h量", v: "1.2B" },
  { l: "市值", v: "$1.32T" },
]

const positions = [
  { pair: "BTC/USDT", side: "做多", size: "0.5 BTC", price: "$66,800", pnl: "+$2,172.25", positive: true },
  { pair: "ETH/USDT", side: "做多", size: "8 ETH", price: "$3,420", pnl: "+$640.00", positive: true },
  { pair: "SOL/USDT", side: "做空", size: "30 SOL", price: "$172.4", pnl: "-$128.60", positive: false },
]

export default function QuantPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0c] text-white">
      <header className="h-12 border-b border-white/10 flex items-center px-4 justify-between">
        <div className="flex items-center gap-3">
          <span className="font-bold">YYC³ Quant</span>
          <span className="text-xs text-white/40">量化交易平台</span>
          <Badge variant="secondary" className="hidden sm:inline-flex">@yyc3/ui 已接线</Badge>
        </div>
        <div className="flex gap-2 text-xs">
          {pairs.map((p) => (
            <Badge key={p} variant={p === "BTC/USDT" ? "default" : "outline"} className="cursor-pointer">
              {p}
            </Badge>
          ))}
        </div>
      </header>

      <Alert className="mx-4 mt-4 border-amber-500/30 bg-amber-500/10 text-amber-200">
        <AlertTitle>风险提示</AlertTitle>
        <AlertDescription className="text-amber-200/70">
          量化交易存在市场风险，行情剧烈波动可能触发强平——请合理控制杠杆与仓位。
        </AlertDescription>
      </Alert>

      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        <div className="flex-1 p-4 space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold">$67,234.50</span>
            <Badge className="bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/15">+2.34%</Badge>
            <span className="text-xs text-white/30">BTC/USDT · 实时行情</span>
          </div>
          <div className="h-64 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/20 text-sm">
            K线图区域 — 实际项目接入 lightweight-charts
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {marketStats.map((s) => (
              <div key={s.l} className="rounded bg-white/5 border border-white/10 p-2 text-xs">
                <span className="text-white/40">{s.l}</span>
                <div className="font-medium mt-0.5">{s.v}</div>
              </div>
            ))}
          </div>

          <Card className="bg-white/[0.03] border-white/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-white/70">当前持仓</CardTitle>
              <CardDescription className="text-white/40">3 个持仓 · 净盈亏 +$2,683.65</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {positions.map((p) => (
                <div key={p.pair} className="flex items-center gap-4 rounded-lg bg-white/5 px-3 py-2 text-xs">
                  <span className="font-medium text-white w-24">{p.pair}</span>
                  <Badge variant="outline" className={p.positive ? "border-emerald-500/30 text-emerald-400" : "border-red-500/30 text-red-400"}>
                    {p.side}
                  </Badge>
                  <span className="text-white/50">{p.size} @ {p.price}</span>
                  <span className={`ml-auto font-mono ${p.positive ? "text-emerald-400" : "text-red-400"}`}>{p.pnl}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="lg:w-80 bg-white/[0.03] border-0 border-t lg:border-t-0 lg:border-l border-white/10 rounded-none flex flex-col">
          <CardHeader className="pb-2 border-b border-white/10">
            <CardTitle className="text-xs font-medium text-white/60">交易面板</CardTitle>
          </CardHeader>
          <CardContent className="p-3 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <Button className="bg-emerald-600 hover:bg-emerald-600/90 text-white">买入</Button>
              <Button className="bg-red-600 hover:bg-red-600/90 text-white">卖出</Button>
            </div>
            <div className="space-y-1">
              <Label htmlFor="quant-price" className="text-white/50">价格 (USDT)</Label>
              <Input id="quant-price" placeholder="67,234.50" className="bg-white/5 border-white/10 text-white placeholder:text-white/30" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="quant-amount" className="text-white/50">数量 (BTC)</Label>
              <Input id="quant-amount" placeholder="0.00" className="bg-white/5 border-white/10 text-white placeholder:text-white/30" />
            </div>
            <div className="text-xs text-white/40 flex justify-between pt-1">
              <span>可用</span>
              <span className="font-mono text-white/60">25,000.00 USDT</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
