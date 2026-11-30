"use client"

import { useMemo, useState } from "react"
import { Input, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@yyc3/ui"
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Search } from "lucide-react"
import { cn } from "../../lib/utils"

/**
 * DataTable — 通用数据表（S2 竖切入库件）
 * 素材源：KB-UI ui-management/common-data-table（AST 抽取 → 剥离业务 props 与 any → 列配置契约化）
 * 基座：@yyc3/ui Table 族。数据契约由调用方以 zod schema（见 ./schema）先验，组件只关心渲染。
 */
export interface DataTableColumn<T> {
  /** 取值键（排序与搜索按此键读取字段） */
  key: string
  label: string
  sortable?: boolean
  align?: "left" | "center" | "right"
  width?: string
  /** 自定义单元格渲染；缺省渲染 String(row[key]) */
  render?: (row: T) => React.ReactNode
}

export interface DataTableProps<T> {
  data: readonly T[]
  columns: readonly DataTableColumn<T>[]
  /** 行键（React key） */
  rowKey: (row: T) => string
  searchable?: boolean
  searchPlaceholder?: string
  paginated?: boolean
  pageSize?: number
  emptyMessage?: string
  onRowClick?: (row: T) => void
  className?: string
}

function fieldValue<T extends object>(row: T, key: string): string | number {
  const record = row as Record<string, unknown>
  const v = record[key]
  return typeof v === "number" ? v : String(v ?? "")
}

export function DataTable<T extends object>({
  data,
  columns,
  rowKey,
  searchable = true,
  searchPlaceholder = "搜索…",
  paginated = true,
  pageSize = 10,
  emptyMessage = "暂无数据",
  onRowClick,
  className,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(null)
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const kw = search.trim().toLowerCase()
    if (!kw) return data
    return data.filter((row) => columns.some((c) => fieldValue(row, c.key).toString().toLowerCase().includes(kw)))
  }, [data, columns, search])

  const sorted = useMemo(() => {
    if (!sort) return filtered
    const rows = [...filtered]
    rows.sort((a, b) => {
      const va = fieldValue(a, sort.key)
      const vb = fieldValue(b, sort.key)
      const cmp = typeof va === "number" && typeof vb === "number" ? va - vb : String(va).localeCompare(String(vb))
      return sort.dir === "asc" ? cmp : -cmp
    })
    return rows
  }, [filtered, sort])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pageRows = paginated ? sorted.slice((safePage - 1) * pageSize, safePage * pageSize) : sorted

  const toggleSort = (key: string) => {
    setSort((prev) => (prev && prev.key === key ? (prev.dir === "asc" ? { key, dir: "desc" } : null) : { key, dir: "asc" }))
    setPage(1)
  }

  return (
    <div className={cn("space-y-3", className)}>
      {searchable ? (
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <Input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder={searchPlaceholder}
            className="pl-8"
            aria-label="搜索表格内容"
          />
        </div>
      ) : null}

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  style={col.width ? { width: col.width } : undefined}
                  className={cn(col.align === "right" && "text-right", col.align === "center" && "text-center")}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="inline-flex items-center gap-1 font-medium"
                      aria-label={`按 ${col.label} 排序`}
                    >
                      {col.label}
                      {sort?.key === col.key ? (
                        sort.dir === "asc" ? <ArrowUp className="h-3 w-3" aria-hidden="true" /> : <ArrowDown className="h-3 w-3" aria-hidden="true" />
                      ) : null}
                    </button>
                  ) : (
                    col.label
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="py-8 text-center text-muted-foreground">
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              pageRows.map((row) => (
                <TableRow
                  key={rowKey(row)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(onRowClick && "cursor-pointer")}
                >
                  {columns.map((col) => (
                    <TableCell
                      key={col.key}
                      className={cn(col.align === "right" && "text-right", col.align === "center" && "text-center")}
                    >
                      {col.render ? col.render(row) : String(fieldValue(row, col.key))}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {paginated && sorted.length > 0 ? (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            第 {safePage} / {totalPages} 页 · 共 {sorted.length} 条
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              className="inline-flex items-center gap-1 disabled:opacity-50"
              aria-label="上一页"
            >
              <ChevronLeft className="h-3 w-3" aria-hidden="true" /> 上一页
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
              className="inline-flex items-center gap-1 disabled:opacity-50"
              aria-label="下一页"
            >
              下一页 <ChevronRight className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
