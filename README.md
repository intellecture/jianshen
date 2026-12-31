# 精准练肌指南（muscle-guide）

一款面向日常训练者的「全身细分肌群导航 + 黄金动作精讲」Web 应用，支持 iOS / Android 手机浏览器直接使用及添加到桌面（PWA 全屏模式）。

## 核心功能

- 全身 7 大部位、25 个互不重叠的细分肌群与 75 个黄金动作精讲
- 三视图交互式人体解剖 SVG 图（全身正面 / 全身背面 / 背部 5 细分）
- 全部配备已核验的 B站 1--5 分钟单动作中文精讲视频，支持自定义粘贴替换链接
- 结构化文字精讲卡片：目标发力感、3 步动作轨迹、呼吸节奏、常见代偿避坑、推荐组数次数
- 按器械筛选、全局搜索与可一键复制的「今日训练单」

## 本地开发与打包

运行前提：Node.js 20+。

```powershell
npm.cmd install
npm.cmd run dev
```

生产构建（输出到 `dist/`）：

```powershell
npm.cmd run build
npm.cmd run preview
```

## 免费部署上线（GitHub + Cloudflare Pages）

1. 将本项目推送到你的 GitHub 仓库。
2. 登录 Cloudflare 控制台，进入 **Workers 和 Pages (Workers & Pages)** → **创建 (Create)** → **Pages** → **连接到 Git (Connect to Git)**，选择该仓库。
3. 构建配置填写：
   - 构建命令：`npm run build`
   - 构建输出目录：`dist`
4. 点击保存并部署，完成后会获得免费 HTTPS 网址；之后每次 `git push` 都会自动重新构建上线。
5. iPhone 使用 Safari 打开该网址，点底部 **分享 (Share)** → **添加到主屏幕 (Add to Home Screen)**，即可像独立 App 一样全屏使用。

## 相关文档

- [项目进度与验证](ROADMAP.md)
- [文档索引](docs/README.md)
