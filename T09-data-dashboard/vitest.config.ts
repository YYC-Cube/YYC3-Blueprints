import react from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

// T09 数据看盘蓝图 —— S2 入库件测试配置
// 门禁：入库件（components/business/**）行/分支/函数三项 >85%
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    include: ["components/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      include: ["components/business/**/*.tsx", "components/business/**/*.ts"],
      exclude: ["components/business/__tests__/**"],
      thresholds: { lines: 85, branches: 85, functions: 85, statements: 85 },
    },
  },
})
