"use client"

import {
  Button,
  Badge,
  Input,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@yyc3/ui"

const playlists = ["YYC³ 工作BGM", "深夜编码", "AI灵感集", "古典代码", "电子脉冲"]

const tracks = [
  { t: "代码之魂", a: "AI Composer", d: "3:42" },
  { t: "深夜调试", a: "Binary Dreams", d: "4:15" },
  { t: "架构蓝图", a: "System Design", d: "5:03" },
  { t: "部署进行曲", a: "DevOps Symphony", d: "3:28" },
  { t: "Bug猎手", a: "Debug Warriors", d: "4:51" },
]

const albums = [
  { name: "赛博协奏曲", artist: "AI Composer", year: "2026", tracks: 10 },
  { name: "架构交响诗", artist: "System Design", year: "2025", tracks: 8 },
  { name: "电子脉冲 vol.3", artist: "Pulse Unit", year: "2026", tracks: 12 },
]

const equalizer = [12, 22, 16, 26]

export default function MusicPage() {
  return (
    <div className="h-full flex flex-col bg-[#121212] text-white">
      <div className="flex-1 flex min-h-0">
        {/* 左侧歌单栏 */}
        <aside className="w-56 bg-black/40 border-r border-white/10 p-3">
          <div className="text-xs font-medium text-white/40 mb-3">歌单</div>
          {playlists.map((p, i) => (
            <div
              key={p}
              className={`px-3 py-2 rounded text-sm cursor-pointer ${
                i === 0 ? "bg-white/10 text-white" : "text-white/50 hover:text-white/70"
              }`}
            >
              {p}
            </div>
          ))}
        </aside>

        {/* 主区域：歌单详情 + Tabs */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="flex items-start gap-4 mb-5">
            <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">YYC³ 工作BGM</h1>
                <Badge variant="secondary">歌单 · {tracks.length} 首</Badge>
              </div>
              <p className="text-xs text-white/40 mt-1">编程专注向 · AI 生成 · 每日自动更新</p>
              <div className="flex items-center gap-2 mt-3">
                <Button size="sm">播放全部</Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  随机播放
                </Button>
              </div>
            </div>
          </div>

          <Tabs defaultValue="tracks">
            <TabsList>
              <TabsTrigger value="tracks">曲目</TabsTrigger>
              <TabsTrigger value="albums">专辑</TabsTrigger>
              <TabsTrigger value="about">歌单简介</TabsTrigger>
            </TabsList>

            <TabsContent value="tracks" className="mt-3 space-y-1">
              {tracks.map((s, i) => (
                <div
                  key={s.t}
                  className={`flex items-center gap-4 px-3 py-2.5 rounded-lg cursor-pointer ${
                    i === 0 ? "bg-white/10" : "hover:bg-white/5"
                  }`}
                >
                  <span className="text-xs text-white/30 w-4">{i + 1}</span>
                  <div className="flex-1">
                    <div className="text-sm">{s.t}</div>
                    <div className="text-xs text-white/40">{s.a}</div>
                  </div>
                  <span className="text-xs text-white/30">{s.d}</span>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="albums" className="mt-3 grid grid-cols-3 gap-4">
              {albums.map((ab) => (
                <Card key={ab.name} className="bg-white/5 border-white/10 text-white">
                  <CardHeader>
                    <CardTitle className="text-sm">{ab.name}</CardTitle>
                    <CardDescription className="text-white/40">
                      {ab.artist} · {ab.year}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-white/10 to-white/5 mb-2" />
                    <div className="text-xs text-white/40">{ab.tracks} 首曲目</div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="about" className="mt-3">
              <Card className="bg-white/5 border-white/10 text-white">
                <CardHeader>
                  <CardTitle className="text-sm">关于这个歌单</CardTitle>
                  <CardDescription className="text-white/40">为深夜编码与架构设计打造</CardDescription>
                </CardHeader>
                <CardContent className="text-xs text-white/50 space-y-1">
                  <p>· 曲目由 AI Composer 根据工作节奏自动生成</p>
                  <p>· 覆盖调试、部署、评审等典型开发场景</p>
                  <p>· 支持离线缓存与跨设备同步</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* 底部播放条 */}
      <div className="h-20 border-t border-white/10 bg-black/60 flex items-center px-6 gap-4">
        <div className="w-12 h-12 rounded bg-gradient-to-br from-purple-500 to-blue-500 shrink-0" />
        <div className="w-44">
          <div className="text-sm font-medium truncate">代码之魂</div>
          <div className="text-xs text-white/40 truncate">AI Composer</div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-white/70 hover:bg-white/10 hover:text-white">
            ⏮
          </Button>
          <Button size="sm" className="rounded-full w-9 h-9 p-0">
            ▶
          </Button>
          <Button variant="ghost" size="sm" className="text-white/70 hover:bg-white/10 hover:text-white">
            ⏭
          </Button>
        </div>
        <div className="flex-1 flex items-center gap-2">
          <span className="text-xs text-white/30">1:24</span>
          <div className="flex-1 h-1 rounded-full bg-white/10">
            <div className="h-full w-[38%] rounded-full bg-white/60" />
          </div>
          <span className="text-xs text-white/30">3:42</span>
        </div>
        <Input placeholder="搜索歌曲..." className="w-40 bg-white/5 border-white/10" />
        <div className="flex items-center gap-1">
          {equalizer.map((h, i) => (
            <div
              key={i}
              className="w-1 bg-green-400 rounded-full animate-pulse"
              style={{ height: `${h}px`, animationDelay: `${i * 100}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
