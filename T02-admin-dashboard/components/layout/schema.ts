import { z } from "zod"

/**
 * T02 AdminSidebar — S2 入库件数据契约（zod）
 * 素材源：KB-UI ui-management design-system-navigation-enhanced / -scrollable-navigation
 * （activeMenu 激活态意图保留，硬编码导航项剥离为 props）
 */

/** 导航项（icon 为 ReactNode，契约层面只约束文本与路径） */
export const navItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  badge: z.union([z.string(), z.number()]).optional(),
})

/** 品牌区 */
export const sidebarBrandSchema = z.object({
  name: z.string().min(1),
  subtitle: z.string().optional(),
  initial: z.string().min(1).max(2).optional(),
})

/** 底部用户区 */
export const sidebarUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  initial: z.string().min(1).max(2).optional(),
})

export type NavItemDefInput = z.infer<typeof navItemSchema>
export type SidebarBrand = z.infer<typeof sidebarBrandSchema>
export type SidebarUser = z.infer<typeof sidebarUserSchema>
