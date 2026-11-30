"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"
import { cn } from "../../lib/utils"
import { navItemSchema, sidebarBrandSchema, sidebarUserSchema, type NavItemDefInput } from "./schema"

/**
 * AdminSidebar — 管理后台侧边导航（S2 入库件）
 * 素材源：KB-UI ui-management design-system-navigation-enhanced（activeMenu 激活态意图保留，硬编码导航项剥离为 props）
 * 激活态默认经 usePathname 自动判定，可用 activeHref 覆盖；layout 无参调用保持向后兼容。
 */
export interface SidebarNavItem extends NavItemDefInput {
  icon: ReactNode
}

export interface AdminSidebarProps {
  items?: SidebarNavItem[]
  brand?: { name: string; subtitle?: string; initial?: string }
  user?: { name: string; email: string; initial?: string }
  /** 激活路径（缺省取 usePathname()） */
  activeHref?: string
  className?: string
}

const DEFAULT_ITEMS: SidebarNavItem[] = [
  { label: "仪表盘", href: "/dashboard", icon: <NavGlyph kind="dashboard" /> },
  { label: "用户管理", href: "/users", icon: <NavGlyph kind="users" /> },
  { label: "数据分析", href: "/analytics", icon: <NavGlyph kind="analytics" /> },
  { label: "系统设置", href: "/settings", icon: <NavGlyph kind="settings" /> },
]

const DEFAULT_BRAND = { name: "YYC³ Admin", subtitle: "管理后台", initial: "Y³" }
const DEFAULT_USER = { name: "管理员", email: "admin@yyc3.top", initial: "管" }

function NavGlyph({ kind }: { kind: "dashboard" | "users" | "analytics" | "settings" }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2 } as const
  if (kind === "dashboard")
    return (
      <svg {...common}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    )
  if (kind === "users")
    return (
      <svg {...common}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  if (kind === "analytics")
    return (
      <svg {...common}>
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    )
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    </svg>
  )
}

export function AdminSidebar({ items = DEFAULT_ITEMS, brand = DEFAULT_BRAND, user = DEFAULT_USER, activeHref, className }: AdminSidebarProps) {
  const pathname = usePathname()
  const active = activeHref ?? pathname ?? ""

  const parsedBrand = sidebarBrandSchema.safeParse(brand)
  const parsedUser = sidebarUserSchema.safeParse(user)
  const brandView = parsedBrand.success ? parsedBrand.data : DEFAULT_BRAND
  const userView = parsedUser.success ? parsedUser.data : DEFAULT_USER

  return (
    <aside className={cn("flex w-64 shrink-0 flex-col border-r border-border bg-sidebar-background", className)}>
      <div className="flex h-16 items-center border-b border-border px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-xs font-bold text-primary-foreground">{brandView.initial ?? "Y³"}</span>
          </div>
          <div>
            <div className="text-sm font-semibold">{brandView.name}</div>
            {brandView.subtitle ? <div className="text-xs text-muted-foreground">{brandView.subtitle}</div> : null}
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3" aria-label="管理导航">
        {items.map((raw) => {
          const item = navItemSchema.safeParse(raw).success ? (raw as NavItemDefInput) : null
          if (!item) return null
          const isActive = active === item.href
          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              {raw.icon}
              {item.label}
              {item.badge !== undefined ? (
                <span className="ml-auto rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">{item.badge}</span>
              ) : null}
            </a>
          )
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <span className="text-xs font-medium text-primary">{userView.initial ?? "管"}</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium">{userView.name}</div>
            <div className="truncate text-xs text-muted-foreground">{userView.email}</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
