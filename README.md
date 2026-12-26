# neo-blog

一个极简、零冗余、完全属于自己的双栏全栈个人博客，基于 **Cloudflare Workers + D1** 构建，内置 **Google Material Design 3 (MD3)** 管理后台。

## 特性
- **双栏 Stack 风格 UI**：左侧固定个人侧栏（头像、昵称、简介、社交图标、导航、暗色模式开关），右侧圆角文章卡片、居中标题与元信息栏、绿色分类徽章，完整自适应移动端抽屉导航。
- **100% D1 实时服务端渲染（SSR）**：零静态构建残留、零默认头像/名字闪现，在后台设为草稿或删除文章后，前台首页 / 归档 / 搜索 / RSS 立即同步更新。
- **零外链依赖**：前台与后台图标均采用内联 SVG，无 Google Fonts CDN 卡顿。
- **Google MD3 管理后台（`/admin`）**：
  - 独立直链访问（不在前台博客侧边栏暴露入口）
  - Material You 四色主题切换 + 浅色/深色模式
  - 文章管理（全选 / **一键草稿 / 一键发布 / 一键删除** / 搜索 / 筛选 / 置顶）
  - 双栏实时 Markdown 编辑器
  - 站点信息实时配置（标题、作者、头像 URL、可选角标 Emoji、简介、社交链接增删改）
  - 自定义背景壁纸（URL + 不透明度 + 模糊度）与粒子连线背景开关
  - 友情链接增删改 & 「关于」页面 Markdown 自定义

## 常用命令
```bash
npm install
npm run check      # TypeScript 类型检查
npm run dev        # 本地开发预览
npm run deploy     # 部署到 Cloudflare Workers
```

## 修改后台密码
默认密码：`admin123`，强烈建议部署后执行：
```bash
npx wrangler secret put ADMIN_PASSWORD
```
