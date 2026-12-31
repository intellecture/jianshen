# muscle-guide 项目规范

## 项目定位与核心功能

基于 Vite + React + TypeScript + Tailwind CSS 构建的「按细分肌群精准查动作」健身导航 Web 应用。

- 全身 7 大部位与细分肌群结构导航，首期聚焦背部 5 个核心细分肌群（斜方肌上束、中背厚度与菱形肌、大圆肌、背阔肌、下背竖脊肌）。
- 交互式背部肌群解剖 SVG 图，点击部位直接给出 3 个黄金动作，配备内嵌教学视频与结构化文字细节卡片，支持器械筛选与今日训练单。

## 核心目录结构

```text
jianshen/
├── src/
│   ├── data/          # 全身部位目录与细分肌群动作库数据（含已核验视频源）
│   └── components/    # 解剖交互图、导航树、动作卡片、视频详情与训练单组件
├── docs/              # 现行产品与设计文档
├── AGENTS.md          # 项目工程规范
├── README.md          # 项目说明与使用手册
└── ROADMAP.md         # 当前进度与验证快照
```

## 文档入口

- 项目说明与使用手册：`README.md`
- 当前进度与验证快照：`ROADMAP.md`
- 文档索引：`docs/README.md`

## 约定与注意事项

- 工具与风格：Windows PowerShell 环境下使用 `npm.cmd` 执行脚本，避免 `npm.ps1` 执行策略拦截；样式采用 Tailwind CSS v4。
- 视频来源规范：动作库中所有 B站 BV 号与 YouTube 视频 ID 必须经实际检索核验，严禁编造链接；同时提供原视频跳转入口兜底防外链限制。
- 解剖分类规范：背部严格采用 5 细分结构（斜方肌上束、中背厚度/菱形肌、大圆肌、背阔肌、下背竖脊肌），避免「上背」与「菱形肌」重叠。

## 项目红线

- 禁止将博主视频文件直接下载打包进仓库，统一采用合法外链播放器嵌入与跳转。
- 禁止编造未经核验的视频 ID 或虚假博主出处。

## 常用命令与验证

安装与开发启动：

```powershell
npm.cmd install
npm.cmd run dev
```

日常局部改动（类型检查与构建）：

```powershell
npm.cmd run build
```

发布前全量校验：

```powershell
npm.cmd run build
git diff --check
```
