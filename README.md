# Long Yujie · AI Products & Workflows

龙裕杰的中英双语个人作品集。React + Vite + Three.js。

公开入口：<https://tenltrist.github.io/personal-homepage/>

## 2026.09.21 投递版

- 首屏保留小熊与四个光球的交互。作品入口和简历下载不受动画加载或播放限制。
- 三个案例说明自己的工作、当前状态、交付物与产品判断。真实界面、流程示意和历史材料分开标注。
- 补齐已确认的展会口译、神户大学 TA、内容与语言数据、亚马逊日本站推广经历；不增加未核实的转化率或业务指标。
- 中文 / English、暂停动态、系统减弱动态、移动端与加载失败兜底。
- PDF 沿用 **2026.09.01** 已确认快照，未伪装成此次更新的简历。

## 技术与内容边界

实时 Three.js 球体、光照、遮挡与交接信号；小熊是已选素材的透明平面，不是骨骼动画，也没有真实 Agent 后端。角色图不代表项目成果证据。真人肖像位仍不展示。

`src/PulseApp.jsx` / `src/PulseScene.jsx` / `src/pulse.css` 是默认入口；`src/content.js` 管理双语事实，`CONTENT.md` 记录证据日期。

旧版源码保留；仅开发模式可用 `?version=observatory` 与 `?version=legacy` 对照。公开版本不提供实验切换、时间轴和本地参考板。

## 本地预览

```bash
npm ci
npm run dev -- --host 127.0.0.1 --port 5177 --strictPort
```

打开 <http://127.0.0.1:5177/>。本地地址只能在这台电脑使用，投递请使用上方公开链接。

## 验证与发布

```bash
npm run build
npm run verify
npm run verify:release
git diff --check
```

- `verify`：默认页双语 SSR、锚点、图片 / PDF、角色原图哈希、动画数值连续性与事实边界。
- `verify:release`：构建包使用显式资源清单，仅公开首页所需素材；不带参考板、研究截图、私人归档或肖像候选。
- `verify:legacy`：旧轨道版检查，其中原图对比依赖完整本地项目，不在 CI 执行。
- `base: './'` 保持 GitHub Pages 子目录资源路径有效。
- GitHub Actions 对 `main` 构建、检查，再部署到 Pages。部署结果需要 Actions 和公网复核，不能以本地构建代替。
- Three.js 懒加载包仍有大于 500 kB 的体积提示；页面内容和简历不等待它。移除了阻塞式 Google Fonts 请求，采用系统字体回退。

发布须获得用户明确要求；这不授权未来修改自动上线。第三方参考图仅用于本地研究，不纳入本次公开包或新提交。
