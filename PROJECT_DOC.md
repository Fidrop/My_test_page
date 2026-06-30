# 🌿 纳西妲个人页面 - 项目文档

> 基于 `lab01-02` 课程作业，扩展为包含粒子动画、毛玻璃 UI、瀑布流布局、搜索、设置等功能的静态个人品牌页面。

---

## 📁 项目结构

```
lab01-02/
├── index.html                  # 主页 — 纳西妲个人信息
├── friends.html                # 好友页 — 原神角色瀑布流展示
├── search.html                 # 搜索页 — 实时角色搜索与筛选
├── settings.html               # 设置页 — 主题/语言/字体/通知
├── style.css                   # 全局样式 + 所有页面样式（~1500行）
├── particles.js                # 粒子动画引擎（Canvas 2D）
├── settings-engine.js          # 设置引擎（i18n + localStorage 持久化）
├── Nahida.jpg                  # 纳西妲头像图片
├── characters/                 # 角色头像图片（20 个 .webp 文件）
│   ├── tighnari.webp
│   ├── nilou.webp
│   ├── dehya.webp
│   ├── alhaitham.webp
│   ├── cyno.webp
│   ├── wanderer.webp
│   ├── venti.webp
│   ├── jean.webp
│   ├── diluc.webp
│   ├── kaeya.webp
│   ├── zhongli.webp
│   ├── xiangling.webp
│   ├── xingqiu.webp
│   ├── xiao.webp
│   ├── ningguang.webp
│   ├── baizhu.webp
│   ├── raiden.webp
│   ├── ayaka.webp
│   ├── yoimiya.webp
│   └── furina.webp
├── .github/
│   └── copilot-instructions.md # VS Code Copilot 工作区指令
└── PROJECT_DOC.md              # 本文件 — 项目文档
```

---

## ✨ 功能总览

| 页面 | 功能 |
|------|------|
| **index.html** | 个人简介、打字机标题、毛玻璃信息卡、帖子卡片 |
| **friends.html** | 元素过滤器、瀑布流角色卡片、3D 悬停效果、滚动交错动画 |
| **search.html** | 实时关键词搜索 + 关键字高亮、元素筛选、角色卡片展示 |
| **settings.html** | 个人资料编辑、深色/浅色主题切换、粒子密度调节、语言切换（4 种）、字体大小、通知开关、删除账户 |
| **共用** | 粒子背景动画、暗色/亮色双主题、导航栏、毛玻璃 UI、i18n 国际化 |

---

## 🎨 样式主题

### 配色方案 (`:root` CSS 变量 — 深色模式)

| 变量 | 值 | 用途 |
|------|-----|------|
| `--primary-dark` | `#0a1922` | 最深底色 |
| `--primary-mid` | `#0d2b35` | 中间过渡色 |
| `--primary-light` | `#1a4a5a` | 浅底色 |
| `--accent-green` | `#7dcea0` | 草元素主色（纳西妲主题） |
| `--accent-green-light` | `#a8e6cf` | 亮绿色点缀 |
| `--accent-gold` | `#f0d68a` | 金色文字/强调色 |
| `--accent-gold-light` | `#fae6b1` | 亮金色 |
| `--text-primary` | `#e8f0f0` | 主文字色 |
| `--text-secondary` | `#b8d0d0` | 次要文字色 |
| `--glass-bg` | `rgba(13,43,53,0.6)` | 毛玻璃背景 |
| `--glass-border` | `rgba(168,230,207,0.15)` | 毛玻璃边框 |
| `--shadow-glow` | `rgba(125,206,160,0.3)` | 发光阴影 |

### 浅色模式 (`html[data-theme="light"]`)
通过 CSS 属性选择器覆盖全部变量，转换为浅色配色的须弥主题。

### 背景
- **渐变**：`linear-gradient(135deg, #0a1922, #0d2b35, #0f3a3a, #0a1922)`
- **光晕**：固定定位的径向渐变，配合 `bgShift` 动画缓慢漂移（20s 周期）

### 字体缩放 (`html[data-font-size]`)
通过 `--fs-scale` CSS 自定义属性实现全局字体缩放：

| 尺寸 | `data-font-size` | 缩放比 |
|------|-----------------|--------|
| 小 | `small` | `0.875` |
| 中 | `medium` | `1`（默认） |
| 大 | `large` | `1.125` |

---

## 🌟 粒子动画 (`particles.js`)

### 实现方式
纯 Canvas 2D 渲染，不依赖任何第三方库。

### 粒子类型

| 类型 | 形状 | 颜色 | 占比 |
|------|------|------|------|
| 🌿 **叶子** | 贝塞尔曲线绘制的叶片 + 叶脉 | `#a8e6cf` | ~50% |
| ✨ **光点** | 径向渐变发光圆点 | 白色→透明 | ~50% |

### 核心逻辑

```javascript
class Particle {
    reset()      // 随机初始化位置、大小、速度、透明度
    draw()       // 绘制叶子或光点，带旋转和透明度脉动
    update()     // 更新位置、旋转、脉动，边界重置
}
```

### 特性
- **自适应数量**：`count = min(宽×高 / 8000, 80)`，按屏幕面积自动调整
- **粒子连线**：距离 < 150px 的粒子之间绘制半透明连线
- **密度控制**：支持 `window.__PARTICLE_DENSITY`（0–100）覆盖密度，由设置页滑块控制
- **响应式**：监听 `window.resize` 和 `ResizeObserver` 自动重绘
- **性能优化**：`requestAnimationFrame` 驱动，窗口变化 debounce 300ms
- **重绘接口**：暴露 `window.__particlesReinit()` 供设置引擎调用

---

## ⌨️ 打字机效果 (CSS)

### 实现方式
纯 CSS `@keyframes` 动画，无 JavaScript 干扰。

### 时间线

```
0s       0.5s                    3.5s    3.7s
│ 等待中  │ 打字 ▎▎▎▎▎▎▎▎▎▎▎▎▎▎  │ 光标隐 │
│        │ 光标闪烁 ▎▎▎▎▎▎▎     │ 藏     │
```

### 关键 CSS

```css
animation:
    typing 3s steps(29) 0.5s 1 normal forwards,
    cursorBlink 0.8s step-end 0.5s 4,
    cursorHide 0.01s 3.7s 1 normal forwards;
```

| 动画 | 说明 |
|------|------|
| `typing` | `max-width: 0 → 600px`，配合 `overflow:hidden` 逐字显示 |
| `cursorBlink` | `border-color: gold ↔ transparent` 闪烁 4 次 |
| `cursorHide` | 最终隐藏光标 |

> `steps(29)` 中的 29 对应标题 "Nahida (Lesser Lord Kusanali)" 的字符数。

---

## 🪟 毛玻璃效果 (Glassmorphism)

应用于导航栏、信息卡片、角色卡片、搜索栏、设置区块。

```css
.glass-element {
    background: var(--glass-bg);         /* 半透明背景 */
    backdrop-filter: blur(16px);         /* 背景模糊 */
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--glass-border); /* 半透明边框 */
    box-shadow: 0 8px 32px rgba(0,0,0,0.25);
}
```

---

## 🏗️ 瀑布流布局 (Friends 页面)

### 实现方式
纯 CSS `column-count`，无需 JavaScript 库。

```css
.masonry {
    column-count: 4;          /* 大屏 4 列 */
    column-gap: 24px;
}

.masonry-card {
    break-inside: avoid;       /* 防止卡片被截断 */
    margin-bottom: 24px;
}
```

### 响应式断点

| 屏幕宽度 | 列数 |
|----------|------|
| > 1100px | 4 列 |
| 800–1100px | 3 列 |
| 500–800px | 2 列 |
| < 500px | 1 列 |

---

## 🃏 角色卡片 (数据驱动渲染)

### 数据结构
每个角色用 JSON 描述（示例）：

```javascript
{
    name: 'Tighnari',
    id: 'tighnari',         // 对应 characters/{id}.webp
    title: 'Vigilant Forest Watcher',
    element: 'dendro',      // 对应元素过滤器
    region: 'Sumeru',
    elementIcon: '🌿',
    gradient: ['#1a5c3a', '#7dcea0'],  // 头像占位渐变色
    desc: '...'             // 简介
}
```

### 渲染函数

```javascript
function renderCards() {
    const grid = document.getElementById('friends-grid');
    grid.innerHTML = characters.map(c => `
        <div class="masonry-card" data-element="${c.element}">
            <div class="card-avatar">
                <img src="characters/${c.id}.webp" alt="${c.name}" />
                <span class="card-element-icon">${c.elementIcon}</span>
            </div>
            <!-- ... -->
        </div>
    `).join('');
}
```

### 角色列表（20 名）

| 角色 | 地区 | 元素 |
|------|------|------|
| Tighnari, Alhaitham, Baizhu | Sumeru / Liyue | 🌿 Dendro |
| Nilou, Xingqiu, Furina | Sumeru / Liyue / Fontaine | 💧 Hydro |
| Dehya, Diluc, Xiangling, Yoimiya | Sumeru / Mondstadt / Liyue / Inazuma | 🔥 Pyro |
| Jean, Kaeya, Ayaka | Mondstadt / Inazuma | ❄️ Cryo |
| Cyno, Raiden Shogun | Sumeru / Inazuma | ⚡ Electro |
| Wanderer, Venti, Xiao | Sumeru / Mondstadt / Liyue | 🍃 Anemo |
| Zhongli, Ningguang | Liyue | 🪨 Geo |

添加新角色只需：① 在 `characters` 数组中增加一条记录；② 将对应 `.webp` 图片放入 `characters/`。

---

## 🔍 Search 页面 (`search.html`)

### 功能
- **实时搜索**：键入关键词即时过滤，匹配名字、称号、地区、元素
- **关键字高亮**：匹配文本用 `<mark>` 标签包裹，金色背景高亮
- **元素筛选**：7 种元素 + All 按钮，与搜索关键词叠加过滤
- **结果计数**：实时显示匹配结果数量
- **空状态**：无结果时显示空状态提示
- **角色头像**：链接到 `characters/{id}.webp`

### 核心逻辑

```javascript
function render() {
    const q = currentQuery.toLowerCase().trim();
    const filtered = characters.filter(c => {
        if (currentFilter !== 'all' && c.element !== currentFilter) return false;
        if (!q) return true;
        return /* 匹配 name / title / region / element */;
    });
    // 渲染结果卡片，使用 highlight() 高亮关键词
}

function highlight(text, query) {
    // 正则替换匹配文本为 <mark>$1</mark>
}
```

### 角色数据
包含 20 名角色（与 friends 页面共享数据），覆盖 7 种元素、5 个地区。

---

## ⚙️ Settings 页面 (`settings.html`)

### 分区

| 区块 | 设置项 |
|------|--------|
| **Profile** | 显示名称、个人简介、头像预览与更换 |
| **Display** | 主题（深色/浅色）、粒子密度滑块、语言选择、字体大小 |
| **Notifications** | 每周摘要、好友动态、活动提醒（开关切换） |
| **Danger Zone** | 删除账户（确认弹窗，演示功能） |

### 保存按钮
一键保存所有设置到 localStorage，按钮显示 "✓ Saved!" 反馈 2 秒。

---

## 🌐 国际化引擎 (`settings-engine.js`)

### 架构
- 存储键：`nahida-settings`（localStorage）
- 支持语言：**English**、**中文**、**日本語**、**한국어**
- 翻译键：使用 `data-i18n` 属性标记，`data-i18n-placeholder` 标记 placeholder

### 翻译对象

```javascript
const TRANSLATIONS = {
    en: { /* 40+ 翻译键 */ },
    zh: { /* 40+ 翻译键 */ },
    ja: { /* 40+ 翻译键 */ },
    ko: { /* 40+ 翻译键 */ },
};
```

### Settings API

| 方法 | 说明 |
|------|------|
| `Settings.get(key, fallback)` | 读取设置值 |
| `Settings.set(key, value)` | 写入并持久化 |
| `Settings.save()` | 强制保存 |
| `Settings.applyAll()` | 应用全部已保存设置 |
| `Settings.applyTheme(theme)` | 切换 `data-theme` 属性 |
| `Settings.applyLang(lang)` | 切换 `data-lang` 属性，更新所有 `data-i18n` 元素 |
| `Settings.applyFontSize(size)` | 切换 `data-font-size` 属性 |

### 执行流程
1. 页面加载时 `applyAll()` 从 localStorage 读取并应用已保存设置
2. 用户在 Settings 页面修改 → `Settings.set()` → 即时 `save()` 到 localStorage
3. 所有页面共享同一 `localStorage` 键，设置跨页面生效

---

## 🎯 交互效果

### 元素过滤器（Friends + Search）
点击按钮 → 遍历卡片匹配 `data-element` → 不匹配的淡出隐藏 → 网格重新触发渐入动画。

### 滚动交错动画（Friends）
使用 `IntersectionObserver`，卡片进入视口时按索引延迟逐个出现（每张延迟 60ms）。

### 3D 悬停效果（Friends）
`mousemove` 事件计算鼠标相对于卡片中心的位置，动态调整 `rotateX` / `rotateY`：

```javascript
const rotateX = (mouseY - centerY) / 20;
const rotateY = (centerX - mouseX) / 20;
card.style.transform =
    `translateY(-8px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
```

---

## 📱 响应式设计

| 断点 | 导航栏 | 个人信息 | 帖子区域 |
|------|--------|----------|----------|
| > 768px | 水平排列 | 左右并排 | 网格 2 列（自适应） |
| 500–768px | 水平 | 上下堆叠 | 1 列 |
| < 500px | 垂直排列 | 上下堆叠 | 1 列 |

---

## 🧩 文件详解

### `index.html`
- `<canvas id="particle-canvas">` — 粒子画布
- `<nav class="topnav">` — 导航栏，链接到所有页面，含 `data-i18n` 国际化属性
- `<section class="personal-info">` — 头像（带发光边框） + 信息卡片（打字机标题）
- `<section class="post-container">` — 三篇介绍帖子的文章卡片
- 引入 `settings-engine.js` 以应用已保存的设置

### `friends.html`
- 与主页共享样式和粒子画布
- `<div class="filter-bar">` — 7 种元素过滤器按钮
- `<div class="masonry" id="friends-grid">` — 由 JS 动态渲染的瀑布流容器
- 角色头像使用 `characters/{id}.webp` 图片
- 内置脚本包含：数据定义、渲染函数、过滤器、滚动动画、3D 悬停
- 引入 `settings-engine.js` 以应用已保存的设置

### `search.html`
- 搜索栏 + 清除按钮 + 自动聚焦
- 7 种元素过滤器 + All 按钮
- 实时搜索和关键字高亮（`<mark>` 标签）
- 结果计数 + 空状态展示
- 角色数据 20 名，覆盖 5 个地区
- 搜索结果可点击跳转到 `friends.html`

### `settings.html`
- **Profile**: 显示名称、简介、头像预览
- **Display**: 主题切换（深色/浅色）、粒子密度滑块、语言选择（4 种）、字体大小（小/中/大）
- **Notifications**: 每周摘要、好友动态、活动提醒（开关切换）
- **Danger Zone**: 删除账户（带确认弹窗）
- 保存按钮带"✓ Saved!" 反馈动画

### `style.css`
- 全局变量、重置样式、渐变背景、滚动条美化
- 导航栏（毛玻璃、下滑线动画）
- 个人信息区（打字机、悬浮高亮）
- 帖子卡片（网格布局、顶部流光）
- Friends 页面（瀑布流、过滤器、角色卡片、标签系统）
- Search 页面（搜索栏、结果卡片、关键字高亮、空状态）
- Settings 页面（设置区块、输入框、滑块、开关、危险区域）
- **浅色主题**：`html[data-theme="light"]` 全部 CSS 变量覆盖
- **字体缩放**：`html[data-font-size]` 通过 `--fs-scale` 控制
- 响应式断点（768px、500px）

### `particles.js`
- 完整的 Canvas 粒子系统
- 叶子 + 光点两种粒子
- 自适应数量、粒子间连线
- 支持 `window.__PARTICLE_DENSITY` 密度控制
- 暴露 `window.__particlesReinit()` 重绘接口
- ResizeObserver + debounce 优化

### `settings-engine.js`
- **Settings API**: `get` / `set` / `save` / `applyAll` / `applyTheme` / `applyLang` / `applyFontSize`
- **i18n**: 支持 en / zh / ja / ko 四种语言，40+ 翻译键
- **持久化**: localStorage key `nahida-settings`
- **自动应用**: 页面加载时 `DOMContentLoaded` 自动应用已保存设置
- **跨页面**: 所有页面共享同一 localStorage 键

---

## 🚀 如何运行

不需要任何构建工具或服务器，直接双击 `index.html` 在浏览器中打开即可。所有页面通过导航栏互联。

---

## 💡 扩展建议

- **添加角色**：在 `friends.html` 和 `search.html` 的 `characters` 数组中追加数据，并将对应 `.webp` 放入 `characters/`
- **添加语言**：在 `settings-engine.js` 的 `TRANSLATIONS` 对象中新增语言键和翻译
- **添加设置项**：在 `settings.html` 新增区块，在 `settings-engine.js` 中扩展 API
- **后端集成**：将 localStorage 替换为 API 请求，实现用户登录和数据同步
- **PWA 支持**：添加 Service Worker 和 manifest.json 实现离线访问
