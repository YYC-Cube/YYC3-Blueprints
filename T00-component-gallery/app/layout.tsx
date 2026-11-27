import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "YYC³ 组件展示场 · T00-Gallery",
  description: "@yyc3/ui 全量目录与精选实演——一纵正解载体，单一真值零副本",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
