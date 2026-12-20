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


## 8. 全部 15 个 CSS 文件清点（第二轮）

本轮逐一复核仓库当前分支中的 15 个 CSS 文件。下表中的规则块为静态正则统计，CSS 压缩文件的“行数”不等于规则复杂度；不应将规则块数量直接当作实际生效规则数。

| 文件 | 字符数 | 行数 | 规则块 | !important | 自定义属性 | 主要归属 |
|---|---:|---:|---:|---:|---:|---|
| css/style.css | 53,692 | 3,254 | 447 | 11 | 0 | 历史基础、站点框架及多个旧页面布局 |
| css/theme.css | 82,386 | 2,903 | 480 | 550 | 146 | 主题变量与大量组件/页面主题覆盖 |
| css/site-polish.css | 17,608 | 515 | 144 | 4 | 20 | 后期全站视觉修正与组件覆盖 |
| css/ui-system.css | 44,861 | 1,020 | 353 | 25 | 71 | UI 变量、通用组件及部分页面规则 |
| css/brand-ip.css | 20,477 | 310 | 147 | 16 | 4 | 五福品牌、吉祥物、加载器和页面动效控制 |
| css/landing.css | 10,612 | 78 | 110 | 0 | 10 | welcome 独立落地页 |
| css/admin-exam-collections.css | 5,016 | 28 | 45 | 1 | 0 | 词书后台、创建/编辑模式选择、词汇分页 |
| css/admin-reading.css | 3,138 | 1 | 35 | 0 | 0 | 后台通用表单与阅读管理编辑器样式 |
| css/ai-assistant.css | 5,350 | 61 | 59 | 0 | 0 | AI 悬浮入口、侧栏、消息和输入区域 |
| css/changelog.css | 3,044 | 34 | 33 | 0 | 0 | 更新日志卡片与发布审核表单 |
| css/daily-content.css | 8,388 | 215 | 61 | 41 | 8 | 首页每日词汇、推荐理由、个人词库操作及明暗主题对比 |
| css/exam-collections.css | 9,923 | 84 | 99 | 0 | 0 | 考试词书目录、词书详情、词汇列表与分页 |
| css/home-goals.css | 2,742 | 71 | 22 | 0 | 0 | 首页每日目标与进度条 |
| css/study-enhancements.css | 3,636 | 133 | 27 | 0 | 0 | 学习设置、选择题、主动回忆和结果反馈 |
| css/study-immersive.css | 15,708 | 522 | 117 | 24 | 0 | 沉浸式学习会话及各训练模式专属界面 |

### 8.1 功能 CSS 规则归属

| 文件 | 应保留的规则范围 | 需要迁移/复核的规则 |
|---|---|---|
| admin-exam-collections.css | 词书管理页标题、词书操作、工作区模式卡片、词汇搜索与分页 | `[hidden]` 属于状态语义，迁移时需确认不会被组件 display 规则覆盖；分页规则不应迁入全局层 |
| admin-reading.css | 后台表单字段、阅读编辑器、后台行操作 | 实际被 admin-reading 与 admin-exam-collections 两页共同加载，职责应改名/拆分为 admin-shared 与 reading-admin，而非误认为只服务阅读页 |
| ai-assistant.css | `#lx-ai-launcher`、`#lx-ai-panel`、`.lx-ai-*` 组件族 | 字号可复用 tokens；组件自身颜色应优先引用语义变量，品牌深绿/米黄作为组件品牌皮肤保留 |
| changelog.css | release note 卡片、版本标签、审核表单和编辑指引 | 更新日志展示与后台审核可拆为 changelog-public / changelog-admin，避免公共页面载入后台编辑样式 |
| daily-content.css | 每日精选词汇、法语例句、推荐理由、添加词库与分类控件 | 41 处 !important 中有部分是为压制全站 word-card 浅色文字而追加的高特异性修正；迁移前需检查 theme.css / ui-system.css 的源头规则，优先解决语义冲突，而非删掉对比度保护 |
| exam-collections.css | 词书目录、详情、词汇行、主题标签、列表分页 | 同一选择器如 `.exam-word-row`、`.exam-word-main h3` 在文件内多次定义，后段属于演进式覆盖；合并前需保留最终级联结果 |
| home-goals.css | 首页目标卡片、进度轨道、暗色主题变体 | 明确为首页专属，不应提升为通用 card；固定色值应在 tokens 提取时确认其在亮/暗主题下的语义 |
| study-enhancements.css | 学习设置、选择/听力/输入题型基础组件、反馈和结果网格 | 与 study-immersive.css 存在同一训练模式的层叠关系，需以 study-session 的加载顺序和 DOM 状态为准 |
| study-immersive.css | 沉浸式训练会话、四种模式界面、无障碍隐藏文本及焦点状态 | 其中 `[hidden]` 保护规则和针对 session body 的高特异性规则属于行为正确性关键项；不得简单合并进普通 study 样式 |

## 9. 17 个 HTML 页面样式依赖与加载顺序

已逐页检查当前分支中的 17 个 HTML 页面。以下按 HTML 中实际出现的顺序记录样式依赖（页面通常先加载 style/theme，再加载页面功能样式，随后加载品牌、polish、UI；但存在例外）。

| 页面 | 样式加载顺序（省略版本参数） | Inline style |
|---|---|---|
| index.html | style → theme → daily-content → brand-ip → site-polish → ui-system → home-goals → ai-assistant | 无 |
| library.html | style → theme → brand-ip → site-polish → ui-system → ai-assistant | 无 |
| import.html | style → theme → brand-ip → site-polish → ui-system → ai-assistant | 无 |
| study.html | style → theme → study-enhancements → brand-ip → site-polish → ui-system → ai-assistant | 无 |
| study-session.html | style → theme → study-enhancements → study-immersive → brand-ip → site-polish → ui-system → ai-assistant | 无 |
| statistics.html | style → theme → brand-ip → site-polish → ui-system → ai-assistant | 无 |
| settings.html | style → theme → brand-ip → site-polish → ui-system → changelog → ai-assistant | 无 |
| exam-collections.html | style → theme → exam-collections → brand-ip → site-polish → ui-system → ai-assistant | 无 |
| reading.html | style → theme → brand-ip → site-polish → ui-system → ai-assistant | 有，reading 页面专属规则 |
| auth.html | style → theme → brand-ip → site-polish → ui-system | 有，认证页专属规则 |
| auth-callback.html | style → theme → brand-ip → site-polish → ui-system | 有，回调状态页专属规则 |
| welcome.html | landing | 无 |
| admin.html | style → theme → brand-ip → site-polish → ui-system | 有，管理员工作台专属规则 |
| admin-exam-collections.html | style → theme → admin-reading → admin-exam-collections → brand-ip → site-polish → ui-system | 无 |
| admin-reading.html | style → theme → admin-reading → brand-ip → site-polish → ui-system | 无 |
| admin-changelog.html | style → theme → brand-ip → site-polish → ui-system → changelog | 无 |
| admin-ai-access.html | style → theme → brand-ip → site-polish → ui-system | 有，AI 访问管理页专属规则 |

### 9.1 已发现的加载顺序与版本管理问题

1. **页面专属 CSS 的位置不统一。** 大多数页面先加载功能 CSS，再加载 brand-ip / site-polish / ui-system，导致后加载的全局覆盖层可能反向覆盖页面组件；settings 与 admin-changelog 的 changelog.css 却在 ui-system 之后加载。不能假设“页面 CSS 一定最终生效”。
2. **theme.css 版本不一致。** study-session.html 使用较旧的 `20261126-3`，其他多数页面使用 `20261128-fontfix1`，而 auth / auth-callback / admin / admin-ai-access 没有版本参数。
3. **style.css 版本参数不一致。** 只有 library.html 使用 `20261220-library-list1`，其他页面不带版本参数；同一资源在不同页面可能缓存版本不同。
4. **品牌 CSS 版本参数不一致。** welcome 不加载 brand-ip；auth-callback、reading、admin-reading 的 brand-ip 使用历史版本标记，其他页面使用 `20261218-no-transition1` 或相近版本。需确认这些历史版本是否只是缓存标识差异，还是页面意图加载不同代码版本。
5. **AI assistant 并非全站加载。** 认证、回调、欢迎页和部分管理员页未加载 ai-assistant.css；这是页面功能差异，需与 AI 浮窗注入逻辑保持一致，不应强制全站统一加载。
6. **admin-reading.css 被词书后台复用。** 文件名与实际职责不匹配，应在未来拆成 admin-shared.css 与 reading-admin.css。
7. **study-session 的主题版本落后，且同时加载 study-enhancements 与 study-immersive。** 这两层样式需要按层叠顺序联合迁移，不能单独重排。
8. **changelog.css 的加载顺序不同。** settings 页面在 ai-assistant 之前加载，admin-changelog 页面则在 ui-system 之后加载，需在组件拆分时统一依赖关系。

### 9.2 Inline style 清单

| 页面 | Inline style 规则族 | 建议归属 |
|---|---|---|
| reading.html | `.reading-page`、`.reading-body`、`.reading-vocab*`、`.reading-add-button` | css/pages/reading.css |
| auth.html | `.auth-page`、`.auth-panel`、`.auth-tabs`、`.auth-form*`、`.auth-submit` | css/pages/auth.css |
| auth-callback.html | `.callback-panel`、`.callback-link` | css/pages/auth-callback.css |
| admin.html | `.admin-hub`、`.hub-grid`、`.hub-card`、`.hub-gate` | css/pages/admin-hub.css |
| admin-ai-access.html | `.ai-access-page`、`.ai-access-card`、`.ai-access-field`、`.ai-access-status` | css/pages/admin-ai-access.css |

这 5 个页面存在 inline style；其余 12 个 HTML 页面未发现 `<style>` 块。下一轮应将这些内联规则原样迁出，并从 HTML 删除 style block，避免 CSS 无法统一追踪。

## 10. 跨文件覆盖风险与真实冲突优先级

静态同名选择器只能说明潜在重叠，不能自动判定冲突。应按“选择器相同 + 属性相同 + 同一页面共同加载 + 特异性/加载顺序”判断。

### P0：应优先处理
- 全局基础：`*`、`html`、`:root`、`body`、`button`、表单元素。style.css、theme.css、ui-system.css、site-polish.css 共同影响多页基础呈现。
- 站点框架：`.site-header`、`.main-navigation`、`.main-content`、`.site-header h1`。基础布局与后续视觉覆盖层可能重复设置背景、间距、字体和颜色。
- 通用卡片与按钮：`.word-card`、`.import-card`、`.primary-button`、`.secondary-button`。尤其 daily-content 对 featured word 的高特异性修正依赖全局卡片规则当前状态。
- Study 模式：`.study-choice-options`、`.study-choice-option`、`.study-audio-button`、`.study-mode-prompt` 在 study-enhancements 与 study-immersive 中有功能交叠；session 页面必须保留当前后加载覆盖关系。
- 隐藏状态：`[hidden]` 与 display 规则可能冲突。admin-exam-collections 和 study-immersive 均有明确保护规则，不可移除。

### P1：有意覆盖但应收敛
- 明暗主题：body[data-theme="dark"] 规则及主题语义变量属于预期覆盖，应保留主题层职责，不应视为重复定义错误。
- Daily featured word：亮色/暗色分别定义颜色变量，并使用更高特异性修正全站文字颜色；这是已知可读性修复。未来应从主题组件变量层解决，而不是削弱对比度。
- 品牌动效：brand-ip.css 同时定义吉祥物、加载器和页面进入动画，文件尾部再用 !important 关闭页面过场。当前用户明确要求无页面切换动画，迁移必须保留“静态品牌图像可见、页面过场关闭”的实际行为。

### P2：清理与结构优化
- admin-reading.css 重命名/拆分为后台共享组件与阅读页专属规则。
- changelog.css 拆分公共更新日志展示与管理员审核编辑器。
- exam-collections.css 内重复定义的词汇列表选择器可在行为验证后合并。
- style.css 内仍保留多个旧页面（library/import/statistics 等）样式，迁移时需先对照页面 DOM 和当前其他 CSS，避免删除仍在使用的样式。

## 11. 本轮结论与下一步

- 已覆盖当前分支的全部 15 个 CSS 文件和 17 个 HTML 页面。
- 找到 5 个带 inline style 的页面；其余 12 个没有 style block。
- 已识别 CSS 文件命名与职责不一致、页面样式加载顺序不统一、缓存版本标记不一致，以及 Study / Daily / 全站主题的高风险覆盖区域。
- **本轮仍是静态源码审计，不代表完成浏览器运行时 computed styles 或视觉回归测试。**
- 下一步不直接全量拆 CSS。先提取 Design Tokens 的真实值，建立“当前最终生效值 → 目标 token → 组件归属 → 页面验证项”映射；再选低风险组件族试迁移，验证通过后逐步扩大。
