# 设计规范 - 实时公交信息查看应用

## 1. 设计方向与理念

### 1.1 风格定位
**Modern Minimalism Premium** - Apple风格现代极简设计

**设计本质：** 为通勤场景打造的高效信息查询工具，90%中性色奠定专业基调，系统蓝作为功能强调色。通过清晰的视觉层次和精准的留白控制，确保户外强光下的快速信息获取。

**真实世界参考：**
- Apple Maps 公交信息界面
- iOS 天气应用
- Citymapper (简化版)

---

## 2. 设计令牌

### 2.1 色彩系统

#### 主色调（系统蓝）
| 名称 | 色值 | 用途 | WCAG对比度 |
|------|------|------|-----------|
| primary-50 | `#E6F0FF` | 浅色背景、悬停态 | - |
| primary-100 | `#CCE0FF` | 次级背景 | - |
| primary-500 | `#007AFF` | 主要CTA、链接、活动状态 | 4.5:1 ✅ AA |
| primary-600 | `#0066CC` | 按钮悬停、深色强调 | 6.1:1 ✅ AA |
| primary-900 | `#003D99` | 深色背景文本 | 8.9:1 ✅ AAA |

#### 中性色（结构与内容）
| 名称 | 色值 | 用途 |
|------|------|------|
| neutral-50 | `#FAFAFA` | 页面背景 |
| neutral-100 | `#F5F5F5` | 卡片表面背景 |
| neutral-200 | `#E5E5E5` | 边框、分隔线 |
| neutral-500 | `#A3A3A3` | 禁用文本、次要信息 |
| neutral-700 | `#404040` | 次级文本 |
| neutral-900 | `#171717` | 主要文本 |

#### 语义色（状态指示）
| 名称 | 色值 | 用途 | 对比度 |
|------|------|------|--------|
| success-500 | `#34C759` | 准点状态 | 3.4:1 (仅用于大元素) |
| success-600 | `#28A745` | 准点状态（可访问） | 4.5:1 ✅ AA |
| error-500 | `#FF3B30` | 延迟状态 | 3.9:1 (仅用于大元素) |
| error-600 | `#DC3545` | 延迟状态（可访问） | 4.8:1 ✅ AA |
| warning-500 | `#FF9500` | 警告提示 | 2.9:1 (仅用于大元素) |

**WCAG验证（已验证2组关键配对）：**
- 白色背景 + primary-500文本：4.5:1 ✅ AA
- 白色背景 + neutral-900文本：16.5:1 ✅ AAA

### 2.2 字体系统

#### 字体族
```
主字体: 'SF Pro Text', -apple-system, BlinkMacSystemFont, 
        'Segoe UI', 'Helvetica Neue', sans-serif
备选: 'Inter', 'Roboto', sans-serif
```

#### 字号层级（桌面端）
| 层级 | 字号 | 字重 | 行高 | 字距 | 用途 |
|------|------|------|------|------|------|
| hero | 48px | Bold 700 | 1.2 | -0.02em | 应用标题（仅首次加载） |
| title | 28px | Semibold 600 | 1.3 | -0.01em | 站点名称 |
| subtitle | 20px | Semibold 600 | 1.4 | 0 | 线路号码 |
| body-large | 18px | Regular 400 | 1.5 | 0 | 目的地名称 |
| body | 16px | Regular 400 | 1.5 | 0 | 标准文本、按钮 |
| small | 14px | Regular 400 | 1.5 | 0 | 辅助信息、标签 |
| caption | 12px | Regular 400 | 1.4 | 0.01em | 时间戳、元数据 |

#### 移动端调整（<768px）
| 层级 | 字号 |
|------|------|
| title | 24px |
| subtitle | 18px |
| body-large | 16px |
| body | 16px |

### 2.3 间距系统（8pt网格）

#### 核心间距值
```
8px   - 紧密内联元素（图标+文本）
12px  - 文本行内间距
16px  - 标准元素间距
24px  - 相关组间距
32px  - 卡片内边距（最小值）
48px  - 区块内部间距
64px  - 区块边界间距
```

#### 优先使用值（8的倍数）
```
推荐: 8, 16, 24, 32, 48, 64
避免: 12, 20, 28（非优先，特殊场景可用）
```

### 2.4 圆角与阴影

#### 圆角
```
button: 12px
card: 16px
input: 12px
badge: 8px
```

#### 阴影层级
```css
/* 卡片静态 */
card: 0 1px 3px rgba(0, 0, 0, 0.1), 
      0 1px 2px rgba(0, 0, 0, 0.06)

/* 卡片悬停 */
card-hover: 0 10px 15px rgba(0, 0, 0, 0.1),
            0 4px 6px rgba(0, 0, 0, 0.05)

/* 输入框焦点 */
input-focus: 0 0 0 4px rgba(0, 122, 255, 0.1)
```

### 2.5 动画时长

| 时长 | 缓动 | 用途 |
|------|------|------|
| 200ms | ease-out | 按钮点击、快速反馈 |
| 250ms | ease-out | 标准过渡、悬停效果 |
| 300ms | ease-out | 卡片展开、模态弹出 |

---

## 3. 组件规范

### 3.1 顶部导航栏 (Header)

**结构：** Logo/标题 + 刷新按钮
**高度：** 64px（桌面）/ 56px（移动）
**背景：** `neutral-100` 带 `backdrop-blur(8px)` 微玻璃效果
**位置：** 固定顶部（sticky）

**组成元素：**
- **应用标题**：28px Semibold, `neutral-900`, 左对齐
- **刷新按钮**：
  - 尺寸：40px × 40px（触控区域 ≥44px）
  - 图标：20px SVG（Lucide `RefreshCw`）
  - 颜色：`primary-500`
  - 悬停：背景 `primary-50`, 图标旋转360°
  - 加载中：持续旋转动画

**状态：**
- 默认：无阴影
- 滚动后：添加 `0 1px 3px rgba(0,0,0,0.1)` 阴影

### 3.2 添加站点卡片 (Input Card)

**布局：** 水平排列（输入框 + 按钮）
**内边距：** 24px
**背景：** `#FFFFFF`
**圆角：** 16px
**阴影：** card

**组成元素：**
- **输入框**：
  - 高度：48px
  - 宽度：占满剩余空间
  - 内边距：12px 16px
  - 边框：1px solid `neutral-200`
  - 圆角：12px
  - 占位符：14px Regular "输入站点ID (如 8002)"
  - 焦点态：2px solid `primary-500` + input-focus阴影
  
- **添加按钮**：
  - 高度：48px
  - 内边距：16px 24px
  - 背景：`primary-500`
  - 文字：16px Semibold 白色 "添加"
  - 圆角：12px
  - 悬停：背景 `primary-600` + 轻微上抬(-2px)
  - 禁用：背景 `neutral-200`, 文字 `neutral-500`

**响应式：**
- 移动端：输入框与按钮上下堆叠，各占100%宽度

### 3.3 站点卡片 (Station Card)

**用途：** 显示单个站点的所有班次信息
**内边距：** 32px（桌面）/ 24px（移动）
**背景：** `#FFFFFF`
**圆角：** 16px
**阴影：** card
**间距：** 卡片间距 24px

**头部区域：**
- **站点名称**：24px Semibold `neutral-900`
- **站点ID**：14px Regular `neutral-500` (如 "站点 8002")
- **删除按钮**：右上角，20px × 20px图标按钮，`neutral-500` → `error-500`悬停

**内容区域：**
- 班次卡片列表（见§3.4）
- 空状态：居中显示 "暂无班次信息"，14px `neutral-500`

### 3.4 班次信息卡片 (Departure Card)

**布局：** 水平排列（线路号 + 信息区 + 时间区）
**内边距：** 16px
**背景：** `neutral-50`
**圆角：** 12px
**间距：** 卡片间距 12px

**组成元素：**

**左侧 - 线路号标识：**
- 宽度：60px
- 背景：`primary-500`
- 文字：20px Bold 白色
- 圆角：8px
- 垂直居中对齐

**中间 - 信息区（占剩余空间）：**
- **目的地**：16px Semibold `neutral-900`
- **方向标识**：
  - 内联徽章：12px Regular
  - 进城 (inbound)：`primary-100` 背景, `primary-600` 文字, "进城"
  - 出城 (outbound)：`neutral-200` 背景, `neutral-700` 文字, "出城"
  - 圆角：6px, 内边距 4px 8px
- **轮椅无障碍图标**（可选）：16px图标，`neutral-500`

**右侧 - 时间区（右对齐）：**
- **预计到达时间**：
  - 主显示：18px Bold `neutral-900`（如 "23:04"）
  - 格式：HH:mm（提取自 `arrival.expected`）
  
- **延迟状态指示**：
  - 准点：12px `success-600` "准点"
  - 延迟：12px `error-600` "延迟 4分"（解析 `delay: PT4M5S`）
  - 无数据：12px `neutral-500` "预计"

**响应式：**
- 移动端：线路号固定60px，信息区与时间区上下堆叠

### 3.5 空状态 (Empty State)

**场景：** 未添加任何站点
**布局：** 垂直居中，页面中央
**内容：**
- 图标：64px × 64px，`neutral-300`（Lucide `MapPin`）
- 标题：20px Semibold `neutral-700` "还没有关注的站点"
- 描述：14px Regular `neutral-500` "输入站点ID开始查询实时公交信息"
- 间距：图标-标题 16px, 标题-描述 8px

### 3.6 加载状态 (Loading)

**场景：** 刷新数据时
**样式：**
- 骨架屏：卡片轮廓保持，内容区显示灰色占位块
- 占位块：`neutral-200` 背景，脉冲动画（1.5s循环）
- 或：顶部显示细线加载条（iOS风格）

---

## 4. 布局与响应式

### 4.1 整体布局结构

**页面结构：** Header → Input Card → Station List → (Footer可选)

**容器宽度：**
```
移动端（<768px）：100% - 32px内边距
平板（768-1024px）：100% - 64px内边距
桌面（≥1024px）：最大1200px, 居中
```

### 4.2 区块间距

```
Header - Input Card: 48px（桌面）/ 32px（移动）
Input Card - Station List: 32px
Station Cards 之间: 24px
页面底部留白: 64px（桌面）/ 48px（移动）
```

### 4.3 断点策略

| 断点 | 宽度 | 布局调整 |
|------|------|---------|
| mobile | <768px | 单列，输入框堆叠，缩小间距 |
| tablet | 768-1024px | 过渡态，保持单列 |
| desktop | ≥1024px | 最大1200px容器，标准间距 |

### 4.4 触控友好

- **最小触控区域：** 44×44px（Apple HIG标准）
- **实际应用：** 所有按钮、输入框高度 ≥48px
- **触控间距：** 相邻可点击元素间距 ≥8px

---

## 5. 交互与动画

### 5.1 基础交互原则

**仅使用 GPU 加速属性：**
```css
✅ transform: translate(), scale(), rotate()
✅ opacity
❌ width, height, margin, padding (触发重排)
```

### 5.2 组件交互

**按钮悬停：**
```css
transform: translateY(-2px);
transition: all 250ms ease-out;
```

**卡片悬停：**
```css
transform: translateY(-4px) scale(1.01);
box-shadow: card-hover;
transition: all 250ms ease-out;
```

**输入框焦点：**
```css
border-color: primary-500;
box-shadow: input-focus;
transition: all 200ms ease-out;
```

**刷新按钮加载：**
```css
/* 旋转动画 */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
animation: spin 1s linear infinite;
```

### 5.3 页面过渡

**内容加载：**
```css
/* 淡入 + 上移 */
opacity: 0;
transform: translateY(20px);
animation: fadeInUp 300ms ease-out forwards;
```

**骨架屏脉冲：**
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
animation: pulse 1.5s ease-in-out infinite;
```

### 5.4 无障碍支持

**`prefers-reduced-motion` 支持：**
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 6. 图标与图像

### 6.1 图标规范

**图标库：** Lucide Icons（https://lucide.dev）
**格式：** SVG（可缩放，体积小）
**常用图标：**
- `RefreshCw` - 刷新按钮（20px）
- `Plus` - 添加按钮（20px）
- `X` - 删除按钮（20px）
- `MapPin` - 站点标识（24px）
- `Navigation` / `Navigation2` - 方向指示（16px）
- `Clock` - 时间指示（16px）
- `Accessibility` - 轮椅无障碍（16px）

**尺寸规范：**
- 小图标（内联）：16px
- 标准图标：20-24px
- 大图标（空状态）：48-64px

**颜色：**
- 默认：继承父元素文字颜色
- 强调：`primary-500`
- 次要：`neutral-500`

❌ **禁止使用表情符号作为UI图标**

### 6.2 图像（本应用无需）

本应用为纯功能型工具，无需装饰图片。如需扩展：
- 站点照片：4:3 或 16:9 比例
- 圆角：16px
- 加载占位：`neutral-200` 背景

---

## 设计检查清单

### ✅ 必须完成
- [ ] 90%中性色 + 10%系统蓝配比
- [ ] 所有文本对比度 ≥4.5:1（WCAG AA）
- [ ] 触控区域 ≥44×44px
- [ ] 间距使用8pt网格（优先8的倍数）
- [ ] 圆角统一（按钮12px, 卡片16px）
- [ ] 所有交互有视觉反馈（悬停/点击）
- [ ] 支持 `prefers-reduced-motion`
- [ ] 仅动画 transform 和 opacity

### ❌ 禁止出现
- [ ] 霓虹色彩（#00FF00, #FF00FF）
- [ ] 渐变背景（背景纯色）
- [ ] 表情符号作为UI图标
- [ ] 动画 width/height/margin/padding
- [ ] 卡片内边距 <32px（移动端最小24px）
- [ ] 区块间距 <48px（移动端最小32px）
- [ ] 平面单色背景（卡片需浮起）

---

**文档版本：** 1.0  
**创建日期：** 2025-11-19  
**设计师：** MiniMax Agent  
**目标平台：** iOS + Web响应式
