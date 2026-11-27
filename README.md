---
file: README.md
title: YYC³-Blueprints — 行业蓝图模版仓（L-T 层）
description: 20 套行业样板脚手架 T01-T20（Next.js 15 + React 19 + @yyc3/ui），2026-11-27 全量真装真建验证 20/20 通过后自冻结卷收编；含共享脚手架 _shared、元文档 _blueprint 与全量验证脚本
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-11-27
updated: 2026-11-27
status: stable
tags: [templates, blueprints, industry, l-t, verified]
category: template
language: zh-CN
audience: developers
complexity: basic
---

# YYC³-Blueprints — 行业蓝图模版仓（L-T 层）

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

## 定位

YYC3-Make（言构）四层知识库 **L-T 模版层**的行业基座：每套 = 可 `npm install && npm run build` 的 Next.js 骨架（App Router + React 19 + Tailwind + @yyc3/ui），供规格卡「行业」选项实例化与 YYC3-Make ③骨架阶段消费。

## 收编依据（准入链完整）

1. 来源：`/Volumes/Development/YYC3-UI-MONO/blueprints/`（冻结只读矿区，见卷根 FROZEN-20261126.md）；
2. CSV 去重门禁：T01-T20 均不在 `external-volume-duplicates-20261116.csv` 同名清单（独有资产）✅；
3. **实测铁律（2026-11-27 用户定案）**：全量真装真建——首战 18/20，修复 T12（JSX 标签闭合）与 T09（LogEntry 类型收窄）后 **20/20 PASS**，证据：`~/YYC-Cube/deep-analysis/yyc3-foundation-verification-20261127.md` V7/V8。

## T01-T20 清单（统一行业分类法映射）

| 套 | 行业 | 套 | 行业 |
|---|---|---|---|
| T01-ai-intelligent-center | AI 智能中心 | T11-financial-quant | 金融量化 |
| T02-admin-dashboard | 管理后台 | T12-music-player | 音乐播放器 |
| T03-landing-page | 营销落地页 | T13-devops-monitor | DevOps 监控 |
| T04-ai-medical | AI 医疗 | T14-saas-platform | SaaS 平台 |
| T05-learning-platform | 学习平台 | T15-ai-call-center | AI 呼叫中心 |
| T06-smart-city | 智慧城市 | T16-knowledge-wiki | 知识库 Wiki |
| T07-3d-portal | 3D 沉浸门户 | T17-ecommerce-shop | 电商商店 |
| T08-crm-system | CRM 系统 | T18-portfolio | 作品集门户 |
| T09-data-dashboard | 数据看板 | T19-table-converter | 表格转换工具 |
| T10-ai-code-ide | AI 代码 IDE | T20-forum-community | 论坛社区 |

配套：`_shared/` 共享脚手架 ｜ `_blueprint/` 元文档（资产地图/施工蓝图 v2.0.0/检索训练数据）｜ `scripts-verify/verify-blueprints.sh` 全量验证。

## 用法

```bash
# 全量验证（生产前置铁律：任何改动后必跑）
bash scripts-verify/verify-blueprints.sh
# 实例化单套（后续由 YYC3-Make ③阶段自动化）
cp -R T02-admin-dashboard /path/to/my-app && cd /path/to/my-app && npm install && npm run dev
```

## 治理

- 本仓一切变更走分支 + PR（main 保护）；蓝图内容变更后必须重跑验证脚本且 20/20 方可合并；
- 版本依赖以 `~/YYC-Cube/VERSION_ANCHOR.yaml` 为唯一真值（当前锚 @yyc3/ui 2.1.2）；
- 定位为「骨架基座、内容薄」：行业深度由 L-C 组件层与 L-P 模式层填充，本仓不承载业务组件。

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.0.0 | 2026-11-27 | 自冻结卷收编 T01-T20（CSV 门禁 + 全量实测 20/20 PASS）；含 T09/T12 两处修复与验证脚本 | YYC³ Team |

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
