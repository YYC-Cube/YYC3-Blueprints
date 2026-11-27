"use client"

// T19-TableConverter · 表格格式转换器首页（行业样板页）
// 接线 @yyc3/ui 2.1.2 —— 消费 12 个导出：Card / CardHeader / CardTitle /
// CardDescription / CardContent / Button / Badge / Input / Label / Separator / Skeleton / Switch
// 行业身份沿用原页：拖拽上传区、CSV→JSON 格式互转、转换选项与预览
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Separator,
  Skeleton,
  Switch,
} from "@yyc3/ui"

const formats = ["CSV", "Excel", "JSON", "YAML", "XML"]

const selectClass =
  "block rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2 text-sm text-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50"

export default function ConverterPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-3xl space-y-6 p-8">
        {/* 页头 */}
        <div className="text-center">
          <h1 className="text-2xl font-bold">表格格式转换</h1>
          <p className="mt-1 text-sm text-zinc-400">支持 CSV · Excel · JSON · YAML · XML 互转</p>
          <div className="mt-3 flex items-center justify-center gap-2">
            {formats.map((f) => (
              <Badge key={f} variant="outline" className="border-zinc-700 bg-zinc-900 font-mono text-xs text-zinc-300">
                {f}
              </Badge>
            ))}
          </div>
        </div>

        {/* 拖拽上传区 */}
        <div className="cursor-pointer rounded-xl border-2 border-dashed border-zinc-800 bg-zinc-900/40 p-12 text-center transition-colors hover:border-sky-500/50">
          <div className="mb-3 text-4xl">📁</div>
          <p className="text-sm text-zinc-300">拖拽文件到此处 或 点击上传</p>
          <p className="mt-1 text-xs text-zinc-500">支持 .csv .xlsx .json .yaml .xml</p>
        </div>

        {/* 转换设置 */}
        <Card className="border-zinc-800 bg-zinc-900">
          <CardHeader>
            <CardTitle className="text-base">转换设置</CardTitle>
            <CardDescription className="text-zinc-400">源格式自动识别，选择目标格式与解析选项</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-end gap-3">
              <div className="space-y-1.5">
                <Label className="text-zinc-400">源格式</Label>
                <select className={selectClass} defaultValue="CSV">
                  {formats.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </div>
              <span className="pb-2.5 text-zinc-500">→</span>
              <div className="space-y-1.5">
                <Label className="text-zinc-400">目标格式</Label>
                <select className={selectClass} defaultValue="JSON">
                  {["JSON", "YAML", "XML", "Excel", "CSV"].map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </div>
              <Button className="ml-auto">转换</Button>
            </div>

            <Separator className="bg-zinc-800" />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="sep" className="text-zinc-400">自定义分隔符（CSV）</Label>
                <Input
                  id="sep"
                  defaultValue=","
                  className="border-zinc-700 bg-zinc-950 font-mono text-zinc-100"
                />
              </div>
              <div className="flex items-end justify-between gap-4 rounded-lg border border-zinc-800 bg-zinc-950/60 px-4 py-3">
                <Label htmlFor="header" className="text-zinc-300">首行作为表头</Label>
                <Switch id="header" defaultChecked aria-label="首行作为表头" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 预览 */}
        <Card className="border-zinc-800 bg-zinc-900">
          <CardHeader>
            <CardTitle className="text-base">预览</CardTitle>
            <CardDescription className="font-mono text-xs text-zinc-500">customers.csv → JSON · 解析中</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Skeleton className="h-3 w-[70%] bg-zinc-800" />
              <Skeleton className="h-3 w-[45%] bg-zinc-800" />
            </div>
            <pre className="max-h-48 overflow-auto rounded-lg border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs text-zinc-400">
{`[
  { "name": "张三", "role": "管理员", "status": "活跃" },
  { "name": "李四", "role": "编辑", "status": "活跃" }
]`}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
