"use client"

import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Separator,
  Skeleton,
  Switch,
} from "@yyc3/ui"
import { useState } from "react"

const symptoms = ["头痛", "发热", "咳嗽", "胸闷", "腹痛", "乏力", "失眠", "关节痛"]

const healthMetrics = [
  { label: "体温", value: "36.5°C", status: "正常" },
  { label: "血压", value: "120/80", status: "正常" },
  { label: "心率", value: "72bpm", status: "正常" },
  { label: "血氧", value: "98%", status: "正常" },
]

const visitRecords = [
  { date: "2026-05-01", dept: "内科", desc: "常规体检", doctor: "李医生" },
  { date: "2026-04-15", dept: "骨科", desc: "腰椎检查", doctor: "王医生" },
  { date: "2026-03-20", dept: "眼科", desc: "视力复查", doctor: "张医生" },
]

export default function MedicalPage() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])
  const [withHistory, setWithHistory] = useState(true)
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState<string | null>(null)

  const startAnalysis = () => {
    setAnalyzing(true)
    setResult(null)
    window.setTimeout(() => {
      setAnalyzing(false)
      setResult(
        `基于 ${selectedSymptoms.length} 个症状（${selectedSymptoms.join("、")}）` +
          (withHistory ? "并结合近 3 次就诊记录" : "") +
          "的初步分析：建议前往内科门诊进一步排查，注意休息与补水。置信度 78%。"
      )
    }, 1200)
  }

  return (
    <div className="min-h-full bg-zinc-950 p-6 text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="py-4 text-center">
          <h1 className="text-2xl font-bold">AI智能问诊</h1>
          <p className="mt-2 text-sm text-zinc-500">选择您的症状，AI将为您生成初步诊断建议</p>
        </div>

        <Card className="border-white/10 bg-white/[0.02]">
          <CardHeader>
            <CardTitle className="text-base">请选择您目前的症状</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {symptoms.map((s) => {
                const active = selectedSymptoms.includes(s)
                return (
                  <Badge
                    key={s}
                    variant={active ? "default" : "outline"}
                    onClick={() =>
                      setSelectedSymptoms((prev) =>
                        prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
                      )
                    }
                    className={`cursor-pointer select-none px-4 py-1.5 text-sm transition-colors ${
                      active ? "bg-red-500 text-white" : "border-white/20 bg-transparent text-zinc-300 hover:border-red-300/60"
                    }`}
                  >
                    {s}
                  </Badge>
                )
              })}
            </div>

            <Separator className="bg-white/10" />

            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">结合历史就诊记录分析</span>
              <Switch checked={withHistory} onCheckedChange={setWithHistory} />
            </div>

            {selectedSymptoms.length > 0 && (
              <div className="space-y-3">
                <p className="text-sm text-zinc-500">
                  已选择 {selectedSymptoms.length} 个症状：{selectedSymptoms.join("、")}
                </p>
                <Button
                  onClick={startAnalysis}
                  disabled={analyzing}
                  className="bg-red-500 text-white hover:bg-red-400"
                >
                  {analyzing ? "AI 分析中…" : "开始AI分析"}
                </Button>
              </div>
            )}

            {analyzing && (
              <div className="space-y-2 rounded-xl bg-white/5 p-4">
                <Skeleton className="h-3 w-2/3 bg-white/10" />
                <Skeleton className="h-3 w-1/2 bg-white/10" />
                <Skeleton className="h-3 w-1/3 bg-white/10" />
              </div>
            )}

            {result && (
              <Alert className="border-red-400/30 bg-red-500/10 text-red-100">
                <AlertTitle className="text-sm font-semibold">AI 初步诊断建议</AlertTitle>
                <AlertDescription className="text-xs leading-relaxed text-red-100/70">{result}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Card className="border-white/10 bg-white/[0.02]">
            <CardHeader>
              <CardTitle className="text-base">健康指标</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {healthMetrics.map((item) => (
                  <div key={item.label} className="flex items-center justify-between border-b border-white/5 py-2 last:border-0">
                    <span className="text-sm text-zinc-500">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{item.value}</span>
                      <Badge variant="secondary" className="bg-emerald-500/15 text-emerald-300">{item.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/[0.02]">
            <CardHeader>
              <CardTitle className="text-base">就诊记录</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {visitRecords.map((r) => (
                  <div key={r.date} className="border-b border-white/5 py-2 last:border-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{r.dept}</span>
                      <span className="text-xs text-zinc-500">{r.date}</span>
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-500">{r.desc} · {r.doctor}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Alert variant="destructive" className="border-red-400/20 bg-red-500/5">
          <AlertTitle className="text-xs font-semibold">医疗免责声明</AlertTitle>
          <AlertDescription className="text-xs text-zinc-500">
            AI问诊结果仅供参考，不能替代专业医生的诊断与治疗建议。如有急症请立即就医。
          </AlertDescription>
        </Alert>
      </div>
    </div>
  )
}
