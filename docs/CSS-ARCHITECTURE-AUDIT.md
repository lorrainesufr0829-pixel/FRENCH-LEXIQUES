# LEXIQUE CSS 架构审计与重构计划

> 基准分支：main  
> 审计日期：2026-12-20  
> 工作分支：refactor/css-architecture-audit  
> 范围：静态源码审计；尚未进行浏览器 computed styles / visual regression 验证。

## 1. 审计结论

当前公共样式职责存在明显重叠。多个全站样式文件同时定义全局元素、导航、按钮、卡片、学习进度、表单和页面容器。页面又按不同顺序加载这些文件，因此最终呈现依赖文件加载顺序、选择器特异性、!important 和媒体查询的共同作用。

本次不直接删除或覆盖旧 CSS。先建立归属规则，再迁移和逐页验证。

### 1.1 核心文件静态指标

| 文件 | 字节数 | 行数 | 规则块 | !important | 自定义属性 |
|---|---:|---:|---:|---:|---:|
| css/style.css | 53,664 | 3,254 | 447 | 11 | 0 |
| css/theme.css | 82,356 | 2,903 | 480 | 550 | 146 |
| css/site-polish.css | 17,604 | 515 | 144 | 4 | 20 |
| css/ui-system.css | 44,849 | 1,020 | 353 | 25 | 71 |
| css/brand-ip.css | 20,467 | 310 | 147 | 16 | 4 |
| css/landing.css | 10,612 | 78 | 110 | 0 | 10 |

说明：
- 以上是源码静态统计，不代表浏览器最终生效规则数量。
- 选择器跨文件重复的原始扫描数为 265；其中包含通用元素、伪状态、动画关键帧等，不应直接理解为 265 个实际视觉冲突。
- theme.css 中 !important 数量较高，应逐条判断用途，不能机械删除。
- 其余页面专属 CSS（例如 study、exam collections、admin、daily content 等）应在第二轮纳入规则归属表。

## 2. CSS 职责归属表（目标架构）

| 目标层 | 目标文件 | 应负责 | 不应负责 |
|---|---|---|---|
| Design Tokens | css/tokens.css | 品牌色、语义色、字体、字号、间距、圆角、阴影、层级变量 | 具体页面布局、组件结构 |
| Base | css/base.css | Reset、全局 box-sizing、基础字体、正文默认排版、可访问性基础 | 导航、卡片、页面专属布局 |
| Layout | css/layout.css | Header、Navigation、主容器、通用网格/弹性布局、页面宽度 | 主题色值定义、单页业务组件 |
| Components | css/components.css | Button、Card、Input、Select、Badge、Modal 等公共组件 | 页面独有结构和业务状态 |
| Themes | css/themes.css | Light/Dark 主题语义变量、主题切换覆盖 | 组件尺寸和页面布局 |
| Brand | css/brand-ip.css | 五福 IP、品牌插画、品牌装饰元素 | 通用按钮、通用导航和表单样式 |
| Page styles | css/pages/*.css | 单页面独有结构和组件 | 重新定义全站基础规范 |
| Feature styles | 保留现有功能 CSS，逐步归入 pages 或 components | Study、Exam Collections、AI Assistant、Daily Content、Admin 等明确功能域 | 重复定义全局基础组件 |

## 3. 现有文件迁移建议

| 现有文件 | 当前判断 | 处理策略 |
|---|---|---|
| style.css | 混合基础、布局、组件及页面规则 | 逐块拆分；迁移完成前保留 |
| theme.css | 主题变量与大量组件/页面覆盖混合 | 保留主题语义变量；将组件规则迁出；逐条复核 !important |
| site-polish.css | 后期视觉覆盖层 | 将有效规则归属到正式组件/页面文件；不再作为永久补丁层 |
| ui-system.css | 设计系统与页面规则混合 | 拆分 tokens、base、layout、components；保留必要的组件规范 |
| brand-ip.css | 品牌元素与部分通用组件规则混合 | 只保留五福 IP 和品牌专属装饰 |
| landing.css | 欢迎/落地页专属样式 | 保留为独立页面样式，不纳入全站公共层 |

## 4. 高优先级重复选择器

以下选择器在多个核心文件重复出现，应先比较声明差异、加载顺序和页面 DOM，再确定唯一归属：

- 全局：`*`、`html`、`body`、`:root`、`button`、`input`、`select`、`textarea`
- 站点框架：`.site-header`、`.site-header h1`、`.main-navigation`、`.main-navigation a`、`.main-content`
- 通用组件：`.primary-button`、`.secondary-button`、`.word-card`、`.import-card`
- 学习与进度：`.learning-progress`、`.progress-item`、`.study-container`、`.study-setup`、`.study-flashcard`
- 页面模块：`.library-container`、`.word-row`、`.settings-layout`、`.statistics-module`、`.daily-content-entry`

## 5. Design Tokens 设计原则

建立 tokens.css 时，使用语义变量，而不是让组件直接引用零散色值。第一轮建议覆盖：

- 品牌：`--color-brand-primary`、`--color-brand-accent`
- 语义：`--color-text`、`--color-text-muted`、`--color-surface`、`--color-surface-raised`、`--color-border`、`--color-success`、`--color-warning`、`--color-danger`
- 排版：`--font-family-base`、`--font-size-xs` 至 `--font-size-2xl`、`--line-height-base`
- 尺寸：`--space-1` 至 `--space-8`、`--radius-sm`、`--radius-md`、`--radius-lg`
- 阴影与层级：`--shadow-card`、`--shadow-floating`、`--z-header`、`--z-modal`

具体色值和尺寸必须从当前有效设计中提取并统一确认；本文件不擅自设定新的品牌色值。

## 6. 实施顺序与验收

1. 完成所有 15 个 CSS 文件的规则归属清单，并检查 HTML inline style。
2. 对每个页面记录 stylesheet 加载顺序、版本参数和页面专属 CSS。
3. 从现有有效样式提取 tokens，不改变视觉结果。
4. 在独立分支创建新 CSS 层，按 tokens → base → layout → components → themes 的顺序迁移。
5. 一次只迁移一个组件族，移除旧规则前先确认无引用。
6. 对 17 个 HTML 页面逐一验证桌面和移动端；重点检查登录、导航、词库、学习卡片、表单、管理员后台。
7. 对比迁移前后截图与 computed styles；记录差异并修复。
8. 通过验收后再合并 main；未通过时保留旧样式并回滚对应迁移。

### 验收标准

- 页面没有因 CSS 迁移而丢失布局、颜色、交互状态或响应式行为。
- Header、Navigation、Button、Card、Form 等公共组件在各页面一致。
- 明暗主题均可读，文字与背景对比清晰。
- 不以新增 !important 作为常规修复方式。
- 每个公共组件只有一个正式定义来源；主题差异通过语义变量处理。
- 更新全站蓝图中的 CSS 依赖关系图和页面加载关系。

## 7. 本次工作边界

本分支当前只记录审计与迁移计划，不修改线上页面使用的 CSS/HTML/JS。下一步应完成剩余页面专属 CSS 与内联样式的规则归属审计，再开始无视觉变化的结构迁移。
