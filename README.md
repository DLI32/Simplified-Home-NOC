# 🏠 Home Service Hub - 简化版

简洁的家庭网络服务导航面板,纯前端实现,无后端依赖。

## ✨ 特性

- ✅ **纯静态页面** - 无需后端,无需 Worker
- ✅ **直接访问** - 点击卡片直接打开服务
- ✅ **精致 UI** - Glassmorphism 毛玻璃设计
- ✅ **完全响应式** - 支持桌面/平板/手机
- ✅ **零配置** - 开箱即用

## 🚀 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 自定义服务列表
编辑 `App.tsx` 第 17-62 行:
```typescript
const SERVICES: Service[] = [
  { 
    id: 'my-service',
    name: '我的服务',
    url: 'http://192.168.1.100:8080',
    category: 'Network',
    description: '服务描述'
  },
  // 添加更多服务...
];
```

### 3. 启动开发服务器
```bash
npm run dev
```

访问: http://localhost:5173

### 4. 构建生产版本
```bash
npm run build
```

生成的文件在 `dist/` 目录,可直接部署到任意静态托管服务。

## 📦 部署方式

### 方式 1: Cloudflare Pages
```bash
npm run build
wrangler pages deploy dist
```

### 方式 2: Nginx
```bash
npm run build
cp -r dist/* /var/www/html/
```

### 方式 3: Docker
```dockerfile
FROM nginx:alpine
COPY dist /usr/share/nginx/html
```

## 🎨 自定义

### 修改服务分类
支持的分类:
- `Storage` - 存储服务 (绿色主题)
- `Media` - 媒体服务 (紫色主题)
- `Network` - 网络服务 (青色主题)
- `Development` - 开发服务 (蓝色主题)

### 修改配色
在 `App.tsx` 的 `getCategoryColor()` 函数中修改:
```typescript
case 'Storage': return 'from-emerald-500/20 to-green-500/20';
```

### 添加新图标
在 `getCategoryIcon()` 函数中添加映射规则,图标库: [Lucide Icons](https://lucide.dev/)

## 📱 移动端优化

已完全适配移动端,建议在移动设备上"添加到主屏幕"获得 App 体验。

## 🔒 安全建议

由于是纯静态页面,建议配合以下方案保护:

1. **Cloudflare Access** - 添加身份验证
2. **VPN** - 仅在 VPN 内访问
3. **Nginx Auth** - Basic Authentication

## 📄 文件结构

```
HNOC-Simplified/
├── App.tsx              # 主应用 (唯一需要修改的文件)
├── index.tsx            # React 入口
├── index.html           # HTML 模板
├── index.css            # Tailwind CSS
├── package.json         # 依赖配置
├── vite.config.ts       # Vite 配置
├── tsconfig.json        # TypeScript 配置
├── tailwind.config.js   # Tailwind 配置
└── postcss.config.js    # PostCSS 配置
```

## ❓ 常见问题

### Q: 如何修改页面标题?
**A**: 编辑 `index.html` 中的 `<title>` 标签

### Q: 如何添加新服务?
**A**: 在 `App.tsx` 的 `SERVICES` 数组中添加新对象

### Q: 如何修改颜色主题?
**A**: 修改 `getCategoryColor()` 函数中的渐变色

### Q: 可以部署到 GitHub Pages 吗?
**A**: 可以! `npm run build` 后将 `dist/` 内容推送到 `gh-pages` 分支

## 🎯 与完整版的区别

| 功能 | 简化版 | 完整版 |
|------|--------|--------|
| 在线检测 | ❌ | ✅ |
| 延迟监控 | ❌ | ✅ |
| AI 分析 | ❌ | ✅ |
| 日志系统 | ❌ | ✅ |
| Worker 后端 | ❌ | ✅ |
| 纯静态部署 | ✅ | ❌ |
| 配置复杂度 | 极简 | 中等 |

## 📝 许可证

MIT License - 自由使用和修改

---

**版本**: 1.0.0 (Simplified)  
**更新**: 2026-02-08
