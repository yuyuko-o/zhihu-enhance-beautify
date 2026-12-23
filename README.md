# 知乎增强美化 (Zhihu Enhance Beautify)

[![Vibe Coding](https://img.shields.io/badge/Built%20with-Vibe%20Coding-7c3aed?style=flat-square)](https://github.com/yuyuko-o/zhihu-enhance-beautify)
[![Version](https://img.shields.io/badge/version-2.2.2-1772f6?style=flat-square)](https://raw.githubusercontent.com/yuyuko-o/zhihu-enhance-beautify/main/zhihu-enhance-beautify.user.js)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue?style=flat-square)](./LICENSE)
[![Author](https://img.shields.io/badge/Author-Yuyuko-ec4899?style=flat-square)](https://github.com/yuyuko-o)

> **Vibe Coding 声明**：本项目由 **Yuyuko** 通过 **Vibe Coding**（AI 辅助对话式开发）构建与持续迭代——从知乎新版网页实时 DOM 抓取、样式微调、模块化重构到冷启动性能基准测试，均在人机协作下完成。

一款面向知乎新版网页（`www.zhihu.com` / `zhuanlan.zhihu.com`）的单文件油猴（Tampermonkey / Violentmonkey）增强美化脚本，专注于 **干净的居中宽屏阅读体验**、**精细化内容过滤** 以及 **首屏无闪烁的高性能渲染**。

---

## 快速安装

1. 在浏览器中安装脚本管理器：[Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)。
2. 点击下方链接一键安装（支持后续自动检查更新）：
   - **[点击安装 zhihu-enhance-beautify.user.js](https://raw.githubusercontent.com/yuyuko-o/zhihu-enhance-beautify/main/zhihu-enhance-beautify.user.js)**
3. 打开任意知乎页面，在油猴插件菜单中点击 **「⚙️ 打开设置面板」** 即可按需开关各项功能（按 `Esc` 可快速关闭面板）。

---

## 核心功能

### 1. 布局与视觉美化
- **全站居中宽屏**：适配首页、问题页、搜索页、收藏夹、专栏文章与个人主页，支持自定义主栏宽度（默认 `1000px`），统一卡片间距与顶栏投影。
- **精简界面干扰**：隐藏新版左侧栏、信息流冗余分隔线与广告卡片，支持自动隐藏顶栏、隐藏文章头图、限制图片高度、自定义浅色/深色外观。

### 2. 内容过滤与净化
- **多维度屏蔽**：支持按低赞数、低评论数、用户黑名单（内置常见盐选营销号）、关键词正则、指定内容类别（视频/文章/想法/商业推广/盐选等）进行过滤。
- **页面净化**：移除搜索栏占位热词与高亮跳转词、净化标签页标题提醒、默认折叠回答邀请、解除盐选内容复制限制。

### 3. 阅读与交互增强
- **信息直出**：自动展开完整问题描述、在问题页顶部显示**问题作者**及**创建/最后编辑完整时间**、信息流标签区分问题/文章/视频、支持「直达问题」按钮。
- **媒体与外链**：图片默认加载高清无水印原图，站外跳转链接自动还原直链。
- **高效交互**：支持默认/快捷收起长回答与评论区、空白侧边栏双击或右键快捷操作、快捷回到顶部。

### 4. 轻量高性能架构（v2.2.2）
- **单文件模块化**：按功能拆分为 6 个自治模块（布局主题、宽屏排版、内容过滤、卡片增强、页面增强、交互净化），代码结构清晰易维护。
- **零运行时 CSS `:has()`**：通过 `document-start` 阶段的轻量 JS 壳层标记在首屏绘制（FCP）前完成布局接管，避免新版 React 水合与长列表滚动引起的重排卡顿。

---

## 开发说明与开源协议

- **作者**：[Yuyuko (@yuyuko-o)](https://github.com/yuyuko-o)
- **开发方式**：Vibe Coding（AI 辅助迭代开发与实机 DOM 验证）
- **开源协议**：本项目基于 [GPL-3.0](./LICENSE) 协议开源。
- **致谢**：部分早期功能创意与兼容配置键名参考自开源知乎增强脚本（X.I.U），在此致谢。

欢迎通过 [Issues](https://github.com/yuyuko-o/zhihu-enhance-beautify/issues) 反馈知乎改版导致的样式异常或提交功能建议！
