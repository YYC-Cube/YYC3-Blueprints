#!/bin/bash
# ============================================================
# YYC³（YanYuCloudCube™ · 注册商标）
# 言启象限 | 语枢未来 · Words Initiate Quadrants, Language Serves as Core for Future
# 万象归元于云枢 | 深栈智启新纪元
# ============================================================
# Copyright (c) 2026 YanYuCloudCube™（YYC³）| admin@0379.email
# ============================================================
# verify-blueprints.sh — 蓝图 T01-T20 全量真装真建验证（收编版）
# 用法: verify-blueprints.sh [蓝图根目录=本仓根] [报告输出路径]
# 依据: 用户铁律 2026-11-27（入库必过生产前置+严格测试）+ deep-analysis/yyc3-foundation-verification-20261127.md
# 基线: 2026-11-27 全量 20/20 PASS（T09/T12 修复后）
set -u
BASE="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
OUT="${2:-$BASE/verify-report.txt}"
PASS=0; FAIL=0; SKIP=0
: > "$OUT"
echo "== YYC³ 蓝图全量验证 $(date '+%F %T') | 目录: $BASE ==" | tee -a "$OUT"
for D in "$BASE"/T*/; do
  NAME=$(basename "$D")
  [ -f "$D/package.json" ] || { echo "SKIP $NAME（无 package.json）" | tee -a "$OUT"; SKIP=$((SKIP+1)); continue; }
  T0=$(date +%s)
  if ( cd "$D" && npm install --no-audit --no-fund --loglevel=error >/dev/null 2>&1 && npm run build > "$D/.verify-build.log" 2>&1 ); then
    T1=$(( $(date +%s) - T0 )); ROUTES=$(grep -cE "^[┌├└]" "$D/.verify-build.log" 2>/dev/null || echo 0)
    echo "PASS $NAME（${T1}s，路由线 $ROUTES）" | tee -a "$OUT"; PASS=$((PASS+1))
  else
    T1=$(( $(date +%s) - T0 ))
    echo "FAIL $NAME（${T1}s）—— 错误尾部：" | tee -a "$OUT"
    tail -5 "$D/.verify-build.log" 2>/dev/null | sed 's/^/    /' | tee -a "$OUT"
    FAIL=$((FAIL+1))
  fi
done
echo "== 汇总: PASS=$PASS FAIL=$FAIL SKIP=$SKIP ==" | tee -a "$OUT"
