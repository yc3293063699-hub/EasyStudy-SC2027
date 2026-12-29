# 川升工科 · 2027年四川省专升本工科类移动端学习与复习 APP

面向 **2027年四川省专升本工科类（理工农医类）** 考生的移动端液态玻璃风格学习与复习应用，覆盖 **《高等数学》（约80%高数 + 约20%线代）**、**《大学英语》** 与 **《计算机基础》** 三大统考科目，采用 React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + Dexie.js（IndexedDB）+ KaTeX 构建。

> **数据真实性与合规声明**
> - 本应用为独立备考复习工具，**非四川省教育考试院或任何高校官方出品**。
> - 预置考纲（25 章、51 个核心知识点）参照 2024–2026 年四川统考公开大纲框架整理，均醒目标注 **「待核验·框架参照」**；预置 48 道练习题均标注 **「待更新·示例数据」**（`isRealExam: false`，非官方真题原文）。
> - 获得 2027 年官方红头文件或 2017–2026 年真题原文后，可在应用内 **「统计 → 版本与导入中心」** 通过标准 JSON/CSV 模板批量导入替换，并自动记录版本与来源追溯。
> - 全部学习记录、错题本、笔记与导入题库 **100% 存储在浏览器本地 IndexedDB**，不收集或上传任何个人信息，无需配置 API Key。

---

## 核心功能

- **首页驾驶舱**：2027 预计考期倒计时（可自定义）、待核验提醒条、今日进度环、三科总览与今日计划打卡
- **考纲精讲**：三科章节权重、五星高频/未掌握/待核验筛选、离线 KaTeX 公式、**快捷高效秒杀法**、易错警示、在线核验替换原文
- **刷题与模考**：章节练习、2017–2026 十年真题槽位墙、限时模拟考试（倒计时/标疑/主观题自评实时计分/章节得分率报告）、随机刷题、多维题库筛选（年份/科目/题型/章节/知识点/核验状态/关键词）
- **复习中心**：智能错题本（艾宾浩斯周期 + 连续答对 2 次自动消错）、收藏夹与公式笔记（支持导出 Markdown）、四阶段复习计划
- **统计与版本中心**：科目 → 章节 → 知识点三级掌握度钻取、近 7 日趋势图、薄弱点一键补弱、JSON/CSV 双向导入导出（含 CSV 公式注入防护）与全量备份恢复

---

## 本地开发、测试与构建

```bash
npm install          # 安装依赖
npm run dev          # 启动本地开发服务（默认 http://localhost:5173）
npm test             # 运行单元测试与内置数据完整性校验
npm run typecheck    # TypeScript 类型检查
npm run build        # 构建生产静态产物至 dist/
npm start            # 启动生产服务 server.mjs（监听环境变量 PORT，默认 8080）
```

---

## 容器与 Cloud Run / Antigravity Apps 部署

仓库已内置零依赖生产服务 [server.mjs](server.mjs) 与多阶段 [Dockerfile](Dockerfile)：
- 严格监听 `process.env.PORT || 8080` 与 `0.0.0.0`
- 提供 `GET /healthz` 健康检查与 SPA 前端路由回退
- 在 Antigravity Remote 环境中选择本仓库后，可直接使用免费 Starter Tier 部署至 `.cloud.run`（无需额外数据库、登录或密钥配置）

---

## Android APP 打包（Capacitor 6）

本仓库保留 `capacitor.config.ts`（已通过 `.gitignore` 排除本机生成的 `android/` 与 `.apk` 产物）。在配置好 JDK 17 与 Android SDK 的环境中执行：

```bash
npm run build
npx cap add android
npx cap sync android
```

随后在 `android/` 目录运行 `./gradlew assembleDebug` 即可生成可安装的 APK 安装包。
