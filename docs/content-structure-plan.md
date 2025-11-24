# 内容结构计划 - 实时公交信息查看应用

## 1. 素材清单
**API数据文件:**
- `user_input_files/response_1763458014546.json` (公交实时数据示例)
  - 包含字段：stop_id, service_id, direction, destination.name, delay, arrival.expected 等

**视觉资源:**
- 无预存图片资源（纯功能型应用）

**数据文件:**
- JSON API响应格式作为数据结构参考

## 2. 网站结构
**类型:** 单页应用 (SPA)
**理由:** 
- 单一核心功能（查看实时公交信息）
- 内容简洁（<5个主要区块）
- 实时交互需求（频繁刷新，无需页面跳转）
- 移动端优先使用场景（通勤查询）

## 3. 页面/区块细分

### 主页 (`/`)
**用途**: 实时公交信息查看与管理

**内容映射：**

| 区块名称 | 组件模式 | 数据来源 | 提取内容 | 视觉资源 |
|---------|----------|---------|---------|---------|
| 应用顶栏 | Header Pattern | - | 应用标题"实时公交" + 刷新按钮 | - |
| 添加站点区 | Input Card Pattern | 用户输入 | 站点ID输入框 + 添加按钮 | - |
| 站点列表区 | Station Card Grid | `response_*.json` | stop_id, name (站点名称) | - |
| 班次信息卡片 | Departure Card List | `response_*.json` departures数组 | service_id, destination.name, delay, arrival.expected, direction, status | - |

**数据字段提取规则：**
- **站点信息**: `departures[0].name` (站点名称), `stop_id` (站点ID)
- **班次信息**: 
  - 线路号: `service_id` (如 "83", "150")
  - 目的地: `destination.name` (如 "Courtenay Pl", "Petone")
  - 延迟状态: `delay` (格式 "PT4M5S" 表示延迟4分5秒)
  - 预计到达: `arrival.expected` (ISO时间格式)
  - 方向标识: `direction` ("inbound"/"outbound")
  - 实时状态: `status` ("delayed", null表示准点)
  - 轮椅无障碍: `wheelchair_accessible` (布尔值)

**CRITICAL: 视觉资源分类**
- ✅ **内容图片** (无) - 纯功能型应用，无需内容图片
- ❌ **装饰图片** (不在此文件指定) - 背景、图标等由设计规范定义

**禁止在此文件出现：**
- ❌ 设计决策（颜色、对齐方式、间距）
- ❌ 样式指令（"居中"、"左对齐"、"粗体"、"覆盖层"）
- ❌ 视觉处理（"阴影"、"圆角"、"渐变"）
- ❌ 装饰性背景图片

**仅允许指定：**
- ✅ 组件模式名称 (Header Pattern, Card Grid, Input Pattern)
- ✅ 数据文件路径和提取规则
- ✅ 内容图片（如有产品、人物、图表等信息性图片）

## 4. 内容分析
**信息密度:** 中等
- 单个站点可能包含10-30条班次记录
- 用户通常关注3-5个常用站点
- 每条班次信息包含6-8个关键字段

**内容平衡:**
- 文本: 95% (站点名、线路号、目的地、时间等)
- 数据可视化: 5% (延迟状态指示器、方向图标)
- 图片: 0%
- 内容类型: 数据驱动型 (实时数据展示)

**功能特性:**
- 实时数据刷新（手动/自动）
- 多站点管理（添加/删除）
- 状态可视化（准点/延迟）
- 时间倒计时显示
