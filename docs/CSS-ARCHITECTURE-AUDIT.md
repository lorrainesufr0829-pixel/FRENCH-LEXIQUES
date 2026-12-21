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


## 12. Design Tokens 初步提取（尚未迁移）

本轮对 theme.css、ui-system.css、site-polish.css、brand-ip.css、daily-content.css、home-goals.css 等共享/功能样式进行了变量定义扫描，识别出 72 个不同的自定义属性名称，其中 37 个变量名在不同规则或文件中出现了不同取值。这个结果说明当前并非“缺少变量”，而是同一设计语义存在多套并行命名与多轮覆盖。

### 12.1 已确认的主要变量体系

| 变量体系 | 当前来源 | 语义范围 | 初步处理 |
|---|---|---|---|
| `--lexique-*` | theme.css，ui-system.css 也重新定义部分名称 | 页面/表面/文字/弱化文字/边框/强调色/阴影/圆角/字体/字号 | 作为优先统一的语义变量体系；需先确定各页面最终值 |
| `--lx-*` | ui-system.css、site-polish.css、brand-ip.css | 森林绿、湖绿、纸白、奶油色、柑橘黄、墨色、线条、卡片圆角和阴影 | 作为品牌视觉语汇的来源，映射到统一语义变量或品牌装饰变量 |
| `--comic-*` | theme.css | 漫画风纸张、墨色、黄/珊瑚/蓝/薄荷色、粗边框和硬阴影 | 保留为插画/漫画组件的专属视觉变量，不直接作为所有页面基础色 |
| `--daily-*` | daily-content.css | 首页每日精选词汇的文字、弱化文字、面板、边框 | 作为 Daily Featured Word 局部组件变量，后续可引用全站语义变量 |
| `--landing-*` | landing.css | 欢迎页独立色彩、字体、边线和阴影 | 保持独立页面作用域，不与主站全局 token 混用 |

### 12.2 发现的变量冲突（真实定义差异，不等于所有页面同时冲突）

- theme.css 内存在多轮 `:root` / 暗色主题定义。例如 `--lexique-accent` 从早期 `#1d8f5a` 演进到后期 `#247a52`；同文件中部分变量在多个历史段落重复定义。
- ui-system.css 重新定义 `--lexique-accent: #286b5b`，并有多轮 `--lx-forest`、`--lx-lake`、`--lx-paper`、`--lx-cream`、`--lx-ink`、圆角和阴影变量定义。
- site-polish.css 也定义部分 `--lx-*` 和 `--lexique-*` 语义变量；但大多数页面的加载顺序是 brand-ip → site-polish → ui-system，因此相同特异性下后加载文件可能覆盖前者。
- theme.css 中 body[data-accent] 的选择器特异性高于 :root，用户选择的 green/blue/purple/orange 强调色不能被简单的根变量替换破坏。
- 暗色模式变量有多轮覆盖；迁移时必须保留 body[data-theme="dark"] 与 body[data-accent] 的状态组合。
- ui-system.css 的“Global color lift”段落会进一步覆盖基础页面/表面/文字变量；site-polish.css 也有亮色模式覆盖。仅看 :root 无法推断页面最终颜色。

### 12.3 目标 token 映射（候选语义，不先指定新色值）

| 目标 token | 当前候选来源 | 约束 |
|---|---|---|
| `--color-brand-primary` | `--lx-forest` / `--lexique-accent` | 森林绿与交互强调绿要区分：品牌主色不一定等于按钮强调色 |
| `--color-brand-secondary` | `--lx-lake` | 湖绿用于品牌辅助和交互悬停，需按当前最终页面值确定 |
| `--color-brand-accent` | `--lx-citrus` / `--comic-yellow` | 柑橘黄/漫画黄应区分品牌装饰与漫画插画色 |
| `--color-page` | `--lexique-page` / `--lx-paper` | 页面底色，必须区分主站与 welcome 落地页 |
| `--color-surface` | `--lexique-surface` / `--lx-cream` | 卡片和输入控件表面，亮暗主题分别定义 |
| `--color-text` | `--lexique-text` / `--lx-ink` | 正文主文字色，需保持大字号与高对比 |
| `--color-text-muted` | `--lexique-muted` / `--lx-muted-ink` | 辅助文字不能因全局弱化而降低可读性 |
| `--color-border` | `--lexique-border` / `--lx-line` | 分隔线与卡片边框语义需区分 |
| `--radius-card` | `--lexique-radius` / `--lx-radius-card` | 保留卡片圆角和漫画硬边框两种组件语言 |
| `--shadow-card` | `--lexique-shadow` / `--lx-shadow-soft` | 常规悬浮卡片阴影与漫画硬阴影分开 |
| `--font-family-base` | `--lexique-font` / `--lexique-font-current` | 保留英文/法语/中文字体切换能力 |
| `--font-size-body` | `--lexique-font-size-base` / `--lx-type-body` | 当前目标是桌面正文约 16px、移动端易读，不降低既有字号 |

### 12.4 进入 tokens.css 前必须完成的核验

1. 检查 settings.js / theme 相关 JS 如何设置 body 的 data-theme、data-accent，以及用户字体偏好；不能只根据 CSS 推断状态。
2. 对 17 个页面分别确定默认亮色、默认暗色、不同强调色下的最终 computed values。
3. 识别 ui-system.css、site-polish.css 对 theme.css 的实际覆盖项，确认哪些是最终视觉设计、哪些是历史遗留。
4. 将组件语义色与品牌装饰色分离，保留 LEXIQUE 森林绿/湖绿/黄的识别度，不把漫画黄色、珊瑚色强制应用到所有页面。
5. 建立旧变量到新 token 的逐项映射，再迁移变量引用；不能一次性全局替换变量名。
6. 在完成运行时核验前，不创建会改变页面外观的 tokens.css，也不删除旧变量定义。

**当前状态：完成静态变量盘点和候选语义映射；尚未完成运行时 computed-style 验证，因此没有创建或替换任何 CSS 文件。**


---

## 13. 全部 CSS 文件清点（第二轮补充，2026-12-20）

本轮在审计分支上重新读取仓库文件。当前 CSS 目录共 15 个文件。以下规则块数量为静态正则扫描结果，受嵌套媒体查询、压缩格式和 keyframes 影响，只用于规模比较，不代表浏览器最终生效规则数。

| 文件 | 字符数 | 行数 | 规则块（静态估算） | !important | 自定义属性 |
|---|---:|---:|---:|---:|---:|
| style.css | 53,692 | 3,254 | 447 | 11 | 0 |
| theme.css | 82,386 | 2,903 | 480 | 550 | 146 |
| site-polish.css | 17,608 | 515 | 144 | 4 | 20 |
| ui-system.css | 44,861 | 1,020 | 353 | 25 | 71 |
| brand-ip.css | 20,477 | 310 | 147 | 16 | 4 |
| landing.css | 10,612 | 78 | 110 | 0 | 10 |
| admin-exam-collections.css | 5,016 | 28 | 45 | 1 | 0 |
| admin-reading.css | 3,138 | 1（压缩/单行） | 35 | 0 | 0 |
| ai-assistant.css | 5,350 | 61 | 59 | 0 | 0 |
| changelog.css | 3,044 | 34 | 33 | 0 | 0 |
| daily-content.css | 8,388 | 215 | 61 | 41 | 8 |
| exam-collections.css | 9,923 | 84 | 99 | 0 | 0 |
| home-goals.css | 2,742 | 71 | 22 | 0 | 0 |
| study-enhancements.css | 3,636 | 133 | 27 | 0 | 0 |
| study-immersive.css | 15,708 | 522 | 117 | 24 | 0 |

注：theme.css 的 550 处 !important 是当前最显著的级联复杂度来源；daily-content.css 有 41 处，study-immersive.css 有 24 处。不能直接批量删除 !important，必须逐条验证它是否在覆盖主题状态、组件状态或历史样式。

### 13.1 功能型 CSS 初步归属

| 文件 | 当前职责（按文件名、选择器和页面引用初步判断） | 建议目标归属 | 处理 |
|---|---|---|---|
| admin-exam-collections.css | 管理端词书审核/分页/列表专属 | pages/admin-exam-collections.css | 保留页面作用域，逐步移出共享层 |
| admin-reading.css | 管理端阅读内容编辑 | pages/admin-reading.css | 保留页面作用域；目前被两个管理页面加载，需核对是否共享 |
| ai-assistant.css | AI 助手浮窗、面板、消息交互 | components/ai-assistant.css | 作为跨页面共享组件保留，不并入通用卡片样式 |
| changelog.css | 更新日志展示/审核相关样式 | pages/changelog.css | 页面专属 |
| daily-content.css | 首页每日精选词汇/每日内容 | pages/home-daily-content.css | 保留功能隔离；41 处 !important 需单独审计 |
| exam-collections.css | 用户端词书集合浏览/训练入口 | pages/exam-collections.css | 页面专属，与 admin 词书样式分离 |
| home-goals.css | 首页学习目标/进度条 | pages/home-goals.css 或 components/progress.css | 先核对其他页面是否复用 |
| study-enhancements.css | 学习流程增强 | pages/study.css | 核对与 study-immersive.css 重叠的卡片、按钮和状态样式 |
| study-immersive.css | 沉浸式学习会话界面 | pages/study-session.css | 页面专属；避免反向污染通用学习组件 |

## 14. HTML 页面样式加载审计

本轮检查了仓库中 17 个 HTML 页面。除 welcome.html 外，其余页面大多加载主站公共样式；5 个页面含 inline <style>。实际加载顺序很重要：同特异性选择器通常由后加载的样式表覆盖。

| 页面 | 额外/专属 CSS | 发现 |
|---|---|---|
| index.html | daily-content、brand-ip、site-polish、ui-system、home-goals、ai-assistant | 主站公共层 + 首页功能层 |
| library.html | ai-assistant | style.css 带 library-list1 版本参数 |
| import.html | ai-assistant | 与 library 等主站页面基本一致 |
| study.html | study-enhancements、ai-assistant | 普通学习页 |
| study-session.html | study-enhancements、study-immersive、ai-assistant | theme.css 使用旧参数 v=20261126-3，其他多数主站页为 v=20261128-fontfix1 |
| statistics.html | ai-assistant | 公共样式 |
| settings.html | changelog、ai-assistant | 公共样式 |
| exam-collections.html | exam-collections、ai-assistant | 词书用户端专属 |
| reading.html | ai-assistant + inline style | inline style 约 1,410 字符，主要为阅读正文、词汇和摘要组件 |
| auth.html | inline style | inline style 约 1,967 字符，主要为认证面板和标签 |
| auth-callback.html | inline style | inline style 约 425 字符，主要为回调状态面板 |
| welcome.html | landing.css | 独立落地页；另加载 Google Fonts |
| admin.html | inline style | inline style 约 1,362 字符，主要为管理员工作台卡片布局 |
| admin-exam-collections.html | admin-reading、admin-exam-collections | 管理端词书页同时加载 admin-reading.css，需确认是否确实依赖阅读管理样式 |
| admin-reading.html | admin-reading | 阅读管理专属 |
| admin-changelog.html | changelog | 更新日志专属 |
| admin-ai-access.html | inline style | inline style 约 1,033 字符，主要为 AI 访问管理面板 |

### 14.1 样式版本参数不一致（需处理但不应直接判定为 bug）

- style.css 在 library.html 使用 ?v=20261220-library-list1，而其他多数页面没有版本参数。
- theme.css 在 study-session.html 使用 ?v=20261126-3；大多数主站页面使用 ?v=20261128-fontfix1；auth.html、auth-callback.html、admin.html、admin-exam-collections.html、admin-ai-access.html 使用无版本参数。
- brand-ip.css 在 auth-callback.html、admin-reading.html 使用 ?v=20261204-loader2；其他多数页面使用 ?v=20261218-no-transition1。
- site-polish.css、ui-system.css 的部分页面也存在带版本与不带版本混用；ui-system.css 的版本标记还出现 color-lift1 与 readable-type1 两种。
- 这些差异会使浏览器缓存行为不一致，增加“某页面没有同步获得最新样式”的排查成本。下一阶段应建立统一资源版本策略：同一发布批次的共享 CSS 使用统一版本标记，页面专属 CSS 单独版本化；修改 CSS 后同步更新引用。版本统一前先确认文件内容与预期一致，避免只改 query string 掩盖真实差异。

### 14.2 Inline style 的迁移候选

- reading.html：迁移至 pages/reading.css。
- auth.html、auth-callback.html：分别迁移至 pages/auth.css、pages/auth-callback.css；若确认共享组件，再抽取认证组件样式。
- admin.html：迁移至 pages/admin-hub.css。
- admin-ai-access.html：迁移至 pages/admin-ai-access.css。

迁移时先逐条确认是否依赖当前公共 CSS 的变量和级联顺序；在迁移完成前不得删除 inline style。welcome.html 的 landing.css 继续保持独立，不纳入主站 token 的强制覆盖范围。

### 14.3 本轮明确问题清单

1. theme.css 550 处 !important，是第一优先级逐条分类对象。
2. daily-content.css 41 处 !important，应核实是否因公共层覆盖而被迫提高优先级。
3. study-session.html 的 theme.css 版本参数落后于多数主站页面。
4. 多个后台页面的公共 CSS 未统一版本参数，存在缓存版本不可预测性。
5. admin-exam-collections.html 加载 admin-reading.css，存在跨管理页面样式耦合风险。
6. 5 个 HTML 页面保留 inline style，尚未纳入可维护的 CSS 文件职责体系。
7. study-enhancements.css 与 study-immersive.css 需要做选择器交叉检查，防止同一学习组件被两套文件重复控制。

**本轮状态：15 个 CSS 文件和 17 个 HTML 页面均已清点；5 处 inline style 已定位并初步分类。尚未执行浏览器 computed-style、亮暗主题组合、响应式断点或视觉回归测试；没有修改任何 CSS/HTML，因此线上页面行为保持不变。**


## 15. 高优先级规则核查：theme.css 的重复全局覆盖段

对 theme.css 进一步逐段检查后，确认一个比“!important 数量偏高”更具体的问题：

- 注释标题 `LEXIQUE — Global colour system override` 在同一文件中出现 **2 次**。
- 两段都包含相同职责的全局变量定义、四种 accent 状态（green/blue/purple/orange）、全局 body 背景/文字、导航、卡片、表单、按钮和学习进度组件覆盖。
- 两段的结构与声明内容高度重复；对应位置约在文件字符偏移 10,445 和 17,500。
- theme.css 全文件共统计到 550 个 !important 声明；其中重复全局覆盖段贡献了大量强制声明。文件中还存在两处 prefers-reduced-motion 规则，需在后续合并时确认是否重复。
- 这不是单纯“同一选择器在亮暗主题中有意覆盖”的情况，而是同一套全局覆盖逻辑被重复写入。第二段位于后面，可能再次覆盖前段；即使视觉结果相同，也增加维护和调试成本。

### 15.1 处理建议

1. 在分支中先对两段进行完整 diff，确认声明是否逐项一致，尤其检查第二段是否包含第一段没有的修正。
2. 若完全一致，后续仅保留一段；若有差异，则合并成单一、带明确分区的全局覆盖段。
3. 保留 body[data-theme="dark"]、body[data-accent] 及 reduced-motion 的状态语义；不能为减少 !important 而破坏用户主题偏好或无动画要求。
4. 对通用组件规则逐步提高选择器作用域和职责边界，避免把所有页面组件长期集中写在 theme.css。
5. 删除重复段前，必须在分支验证亮色、暗色、四种 accent、移动端和学习会话页面；不能仅凭文本重复直接改线上文件。

### 15.2 daily-content.css 与 study-immersive.css 的初步分类

- daily-content.css 的 !important 主要集中在每日精选词汇的显示可见性、文字颜色/字号/行高，以及亮暗主题下的文字和面板配色；其中 display/visibility/opacity 强制声明可能用于抵消其他样式隐藏，需要回溯对应选择器来源。
- study-immersive.css 的 !important 多数用于沉浸式学习会话布局尺寸、提示文字字号、隐藏状态以及无障碍 visually-hidden 辅助类；其中一部分属于明确的功能约束，不宜直接删除。
- study-enhancements.css 未发现 !important。它与 study-immersive.css 是否存在同选择器重复，仍需下一步交叉扫描确认。

**结论：theme.css 中至少存在一组重复的全局覆盖段，已从“疑似级联复杂”升级为“已确认的重复维护负担”。但本轮仍只记录证据，没有删除或重排任何生产 CSS。**


## 16. theme.css 重复规则的精确比较（修正第 15 节的概括）

逐条解析 theme.css 中的规则块后，得到以下静态结果（CSS 嵌套媒体查询/注释会影响简单解析器，故用于定位而非替代浏览器解析）：

- 约 481 个规则块、277 个不同选择器文本。
- 101 组选择器文本在文件中重复出现；其中大量是基础样式、响应式、暗色模式和后续组件增强的分层定义，不能全部视为错误。
- **52 组 selector + declaration 完全相同的规则重复出现**。其中主要一批集中在第 379–633 行与第 656–910 行，两段基础/全局覆盖内容重复；另外也有早期通用规则和暗色状态规则重复。
- 在第二段全局覆盖区（约第 716–1082 行）内，至少有 5 组暗色文字/输入/激活状态规则重复出现且声明完全一致；应与其独有的暗色规则一并合并，而不是删掉整段。
- `body[data-theme="dark"] .word-row` 与 `:hover` 规则也在文件较早位置重复出现，需确认它们与后续全局状态规则是否有保留必要。

### 16.1 两段全局覆盖区的差异

- 第 439–715 行与第 716–1082 行之间有 33 组完全相同的 selector + declaration。
- 第二段的暗色根状态定义与第一段有差异：第一段额外写入背景和边框颜色；第二段将这两个属性留给后续更细的暗色覆盖。
- 第二段额外包含针对暗色模式的卡片、标题、辅助文字、输入控件、上传区、次级按钮和 hover 状态规则。
- 因此推荐重构为一个全局基础覆盖区 + 一个独立的 dark-theme 状态区；共享的基础声明只保留一份，暗色专属声明保留一份，响应式与 reduced-motion 规则也应各有明确归属。

## 17. daily-content.css 的 !important 来源追踪

检查 daily-content.css、index.html 与 js/daily-content.js 后，确认首页精选词汇 DOM 是由 JS 动态生成，而不是 HTML 静态写死：

- 容器为 `#daily-featured-word.word-card`。
- 法语例句与释义使用 `.daily-highlight-text`。
- 翻译使用 `.daily-example-translation`。
- 来源标签使用 `.daily-content-source`。
- 词头使用容器内的 `h3`。

daily-content.css 中的强制声明分为三类：

1. **内容可见性保护**：第 40–43、58–60 行，对例句和翻译设置 display/visibility/opacity。该规则明确意图保证原文可见，但需要查明究竟是哪条上游规则曾隐藏它们；如果没有隐藏来源，可去掉不必要的强制可见声明。
2. **版式和阅读层级**：第 6、9、16、49、52、62、108、127、130、133–136 行，主要固定 IPA、例句、翻译字号/行高和精选词卡尺寸。需评估是否可用更高层级的组件作用域替代 !important。
3. **主题颜色覆盖**：第 169、174、196–213 行，主要覆盖暗色模式文字、来源标签和词头背景/边框。由于 theme.css 的 comic 组件规则和暗色模式规则也会影响这些元素，这部分有明确的主题覆盖背景，不能不经验证直接删除。

另外，daily-content.css 的第 190–214 行专门使用 `html body` 和 `#daily-featured-word` 提高选择器特异性，以覆盖共享 word-card/comic 样式。此处是一个可维护性信号：每日精选组件应拥有明确作用域的组件样式层，而不是继续叠加更高特异性。

**处理建议：**先核对 theme.css、site-polish.css、ui-system.css 对首页精选词卡的规则，再考虑把 #daily-featured-word 的 light/dark 变量、来源标签、词头样式收敛到 daily-content.css 的单一组件定义中。必须保留亮色与暗色可读性，不能为了减少 !important 造成再次出现白字/低对比度问题。

## 18. Study 两份样式表的职责边界

- study-enhancements.css 主要提供通用学习控件基础样式：选择题选项、输入框、音频按钮、反馈状态、结果网格和移动端排列。
- study-immersive.css 主要提供 study-session 专属的沉浸式工作区、模式面板、闪卡、主动回忆、听力模式和无障碍隐藏类。
- 两者存在有意的组件嵌套关系：例如通用 `.study-choice-option` 与模式专属 `.mode-choice ... .study-choice-option`，以及通用 `.study-answer-input` 与 `.mode-recall .study-answer-input`。这不是简单的重复定义。
- study-immersive.css 对原生 [hidden] 状态有专门保护规则，属于功能正确性约束，不能随意删除。
- 后续迁移时建议将 study-enhancements 归为共享学习控件基础层，将 study-immersive 归为 study-session 页面层；仅当两个文件对同一 selector + 同一 property 做重复赋值时才列为候选冲突。

**本轮状态：已完成 theme.css 两段全局覆盖区的精确差异定位，追踪 daily-content.css 的动态 DOM 和 !important 分类，并初步划分 Study 样式职责。尚未进行真实浏览器 computed-style 验证，也未改动 CSS。**


## 19. 首页每日精选卡片：确认存在跨文件视觉职责冲突

检查首页真实加载顺序与四份相关 CSS（style.css → theme.css → daily-content.css → brand-ip.css → site-polish.css → ui-system.css）后，发现每日精选卡片同时被多个层级定义：

- style.css：第 2929 行起有首页精选词卡的基础样式；第 3054 行起又有一组“Unified featured content blocks”规则。
- theme.css：约第 1510 行起将精选词卡纳入 comic 组件风格；第 1537 行起对标题进行漫画风装饰。
- ui-system.css：约第 462 行起重新定义 `.featured-word .word-card`，包括深森林绿渐变背景、浅色文字和阴影；约第 476 行起重新定义标题及段落颜色。
- daily-content.css：第 80 行起用 `#daily-featured-word` 设置深色文字变量和浅色内容面板；第 190 行起再以 `html body #daily-featured-word` 提高特异性，覆盖来源文字、标题颜色和标题背景。
- index.html 的加载顺序是 daily-content.css 在前、ui-system.css 在后；但 daily-content.css 使用 ID 选择器，部分声明特异性高于 ui-system 的通用精选卡片规则，因此后加载不代表 ui-system 一定能覆盖它。

### 19.1 实际风险

daily-content.css 将精选卡片正文主色设为深色（例如 #20372b），而 ui-system.css 又将卡片背景设为深森林绿渐变。两套样式的视觉意图不同：前者偏浅色卡片，后者偏深色品牌卡片。由于正文颜色与卡片背景分别由不同文件控制，可能形成深色文字落在深色背景上的低对比组合；目前静态 CSS 已足以确认职责冲突，但最终是否在当前页面状态出现仍需 computed-style 和截图验证。

### 19.2 推荐的唯一归属

- daily-content.css 应负责 `#daily-featured-word` 整个组件：卡片背景、边框、文字、标题、例句、翻译、按钮，以及 light/dark 状态。
- ui-system.css 只保留真正通用的首页卡片/组件 token，不再单独为每日精选卡片设置互相冲突的硬编码背景与文字色。
- theme.css 保留 comic IP 变量与品牌组件，不再直接把每日精选词卡作为普通 comic word-card 处理。
- style.css 中历史首页精选卡片重复定义，迁移后逐步删除旧规则。
- 在确认视觉设计方向前，不擅自将卡片改成浅色或深色；以当前首页设计基准和用户确认的高对比度要求为准。

**这项冲突应列为下一阶段 UI 样式重构的 P0 项；不应通过继续追加 html body #id !important 来解决。**


## 20. 五份公共 CSS 的跨文件选择器与属性重叠

对 style.css、theme.css、site-polish.css、ui-system.css、brand-ip.css 进行同选择器文本的跨文件静态比较：

- 发现 **166 组**选择器文本至少出现在两份公共 CSS 中。
- 高重叠对象集中在 .site-header、.main-navigation、body、.learning-progress、.progress-item、.library-sidebar、.word-card、.study-*、.lx-mascot-companion 等。
- 多个选择器不只重复定义，而且在不同文件中重复设置同一属性。例如 .site-header 的 padding/background/position；.main-navigation a 的 color/font-size/padding/transition；.learning-progress 的 display/gap/padding/background/grid-template-columns；.progress-item 的 width/padding/border-right；.lx-mascot-companion 的 gap/padding/background/border 等。
- 这些结果是“候选级联冲突”，并不意味着所有声明都在同一页面、同一状态同时竞争；还需结合媒体查询、主题状态、选择器特异性和加载顺序判断。

### 20.1 公共 CSS 职责重新划分建议

| 文件 | 当前混合职责 | 目标职责 |
|---|---|---|
| style.css | 基础布局、页面组件、旧版首页样式、学习页样式 | 迁移完成后只保留 base + legacy 过渡，逐步拆出页面样式 |
| theme.css | 主题变量、漫画品牌、全站组件覆盖、暗色状态、学习页面规则 | 只负责 theme tokens、主题状态和真正的品牌组件规则 |
| site-polish.css | 多轮全站细节补丁、品牌布局和部分组件覆盖 | 逐步清空补丁式规则，迁移到明确组件/页面归属 |
| ui-system.css | 新 UI 系统、首页卡片、全站排版、品牌角色、主题覆盖 | 拆分为 tokens、base、layout、components、pages；保留清晰语义层 |
| brand-ip.css | 五福品牌图形、陪伴组件、按钮动效和若干通用覆盖 | 仅保留五福 IP 的图形、布局、状态与动效 |

### 20.2 下一轮逐项审计优先级

1. .site-header / .main-navigation / .learning-progress：五份公共 CSS 多重定义，先确定全站布局唯一来源。
2. .word-card / .featured-word：theme.css、style.css、ui-system.css、daily-content.css 之间有明显的样式意图冲突。
3. .lx-mascot-companion / .lx-companion-bubble / .site-header .lx-brand-dog：site-polish、ui-system、brand-ip 三份文件同时定义五福 IP 相关属性；应由 brand-ip.css 单独拥有。
4. .study-*：style.css 与 theme.css 重复定义基础学习界面，study-enhancements / study-immersive 负责功能细节；需建立基础学习组件与沉浸式会话页面的边界。
5. .library-sidebar / .library-header：公共层与页面样式均有布局定义，后续应归入 library 页面层。

## 21. 管理端样式共享关系澄清

admin-exam-collections.html 虽然同时加载 admin-reading.css 和 admin-exam-collections.css，但这不应简单判定为误加载：

- admin-reading.css 中的 .admin-page、.admin-panel、.admin-form-grid、.admin-field、.admin-actions、.vocab-editor 等通用管理表单/词汇编辑器样式，在 admin-exam-collections.html 中也有对应结构。
- admin-exam-collections.css 主要负责词书模式选择、导入、词书列表、分页和搜索等专属样式。
- 两个 CSS 文件的选择器文本没有完全相同项，职责目前是“共享管理表单样式 + 词书页面专属样式”，不是直接重复定义。
- admin-reading.css 的文件名容易造成误解；后续可将其通用部分抽为 admin-shared.css，再将阅读页面专属的 .admin-reading-row 等规则留在 admin-reading.css。

**本轮状态：已完成五份公共 CSS 的跨文件选择器/属性候选冲突扫描，并澄清管理端共享样式不是简单误加载。所有结果已纳入审计报告；仍未修改生产 CSS。**


## 22. CSS 主题变量与 settings.js 的运行时契约

在创建 tokens.css 前，已检查 js/settings.js，确认主题和字体并非只由 CSS 控制：

- 主题偏好存储在 localStorage：`lexique_theme`（light/dark）。
- 强调色偏好存储在 localStorage：`lexique_accent`（green/blue/purple/orange）。
- settings.js 将状态写入 `body.dataset.theme` 与 `body.dataset.accent`。
- JS 会在 `document.documentElement` 上设置 --lexique-accent、--lexique-accent-strong、--lexique-accent-soft、--lexique-accent-wash、--lexique-page、--lexique-surface、--lexique-text、--lexique-muted、--lexique-border、--lexique-shadow 等变量。
- 英文、法文、中文字体分别使用 --lexique-font-en、--lexique-font-fr、--lexique-font-zh，并根据当前语言写入 --lexique-font-current。
- 当前 applyFonts() 还会通过 `document.body.style.setProperty("font-family", ..., "important")` 将界面字体直接写入 body inline style，以压过旧 CSS 字体规则。这是一个明确的技术债务信号：未来统一 base typography 后，应评估能否移除 JS 对 font-family 的 !important 强制写入。

### 22.1 页面脚本加载差异

- index.html 按 Supabase → auth-nav → storage → app → i18n → settings → daily-content → brand-loader → AI assistant 顺序加载。
- study-session.html 也在 i18n 后加载 settings.js，但该引用没有版本参数；index.html 则使用 `?v=20261128-fontfix1`。
- auth.html 当前不加载 settings.js，因此认证页面不会按同一运行时逻辑应用用户保存的主题、强调色和字体偏好。
- admin.html 当前也不加载 settings.js；管理员工作台主题表现可能与主站已登录页面不同。
- welcome.html 只加载独立 landing.css，不纳入主站主题偏好体系。

### 22.2 迁移约束

1. tokens.css 负责声明语义变量的默认值，但 JS 仍负责用户偏好状态；不能在 CSS 中重复硬编码一套不同的用户偏好值。
2. body[data-theme] 和 body[data-accent] 必须保留为主题状态入口，不能擅自改成只依赖 :root。
3. dark + accent 的组合要逐项验证，特别是暗色模式下强调色 soft/wash 与用户 accent 的优先级。
4. 字体变量应作为 typography token 的唯一来源；在确认所有页面不再以高优先级覆盖字体前，不移除 settings.js 的 inline important。
5. 若未来希望 auth/admin 页面也跟随用户偏好，需要单独决定是否在这些页面加载 settings.js；这属于行为变更，不是 CSS 迁移的默认附带动作。

**本轮状态：已确认 CSS 主题状态与 JS 用户偏好之间的运行时契约，并记录页面加载差异。tokens.css 迁移前必须遵守上述约束。**


## 23. 核心公共规则归属表（第三轮：明确唯一责任文件）

本节把跨文件候选冲突转化为迁移目标。这里的“唯一责任文件”指最终维护入口；响应式和主题状态可以在同一组件文件内分区，不再散落在多个全局文件中。

| 规则/组件 | 当前涉及文件 | 最终唯一责任文件 | 处理决策 |
|---|---|---|---|
| 全局 reset、基础元素、默认排版 | style.css、theme.css、ui-system.css | base.css | 合并基础规则；主题状态不放入 reset |
| Design Tokens / 颜色、字体、间距、圆角、阴影 | theme.css、site-polish.css、ui-system.css、brand-ip.css、settings.js | tokens.css + themes.css | CSS 定义默认语义 token；JS 继续注入用户偏好状态 |
| .site-header | style.css、theme.css、site-polish.css、ui-system.css、brand-ip.css | layout.css | Header 布局唯一归属；五福狗图像只由 brand-ip.css 控制 |
| .main-navigation / .main-navigation a | style.css、theme.css、site-polish.css、ui-system.css、brand-ip.css | layout.css | 导航布局、链接状态、hover 下划线统一；品牌文件不得重写导航几何布局 |
| .learning-progress / .progress-item | style.css、theme.css、site-polish.css、ui-system.css | components.css（或 progress.css） | 统一桌面/移动端布局；首页目标卡片仍归 home-goals.css |
| .word-card | style.css、theme.css、site-polish.css、ui-system.css、brand-ip.css | components.css | 通用卡片只定义结构与语义 token；具体页面变体归 pages |
| #daily-featured-word / .featured-word | style.css、theme.css、daily-content.css、ui-system.css | daily-content.css | 每日精选组件拥有完整的背景、文字、标题、主题状态和响应式规则 |
| .lx-mascot-companion / .lx-companion-bubble / .site-header .lx-brand-dog | site-polish.css、ui-system.css、brand-ip.css | brand-ip.css | 五福 IP 的外观、尺寸、气泡、姿态统一归品牌文件 |
| Study 基础交互控件 | style.css、theme.css、study-enhancements.css | components.css 或 study-components.css | 通用选择题、输入、音频按钮、反馈状态集中管理 |
| 沉浸式学习工作区 | study-immersive.css、theme.css、style.css | pages/study-session.css | 保留 body[data-study-page="session"] 页面作用域 |
| Exam Collections 用户端 | exam-collections.css + 公共 CSS | pages/exam-collections.css | 页面专属 |
| Admin 通用表单与词汇编辑器 | admin-reading.css、admin-exam-collections.css | admin-shared.css | 从 admin-reading.css 抽取共用表单/编辑器规则 |
| Admin 词书管理 | admin-exam-collections.css | pages/admin-exam-collections.css | 页面专属 |
| Admin 阅读管理 | admin-reading.css | pages/admin-reading.css | 仅保留阅读页面专属规则 |
| 更新日志 | changelog.css | pages/changelog.css | 页面/组件专属 |
| AI 助手 | ai-assistant.css | components/ai-assistant.css | 独立浮窗组件，不并入普通卡片 |
| 欢迎落地页 | landing.css | landing.css | 保持独立设计体系，不强行接入主站主题 |

### 23.1 迁移和废弃决策

**保留并明确职责：**
- brand-ip.css：保留五福品牌 IP 的唯一样式来源。
- ai-assistant.css：保留独立 AI 助手组件。
- landing.css：保持独立。
- daily-content.css、home-goals.css、exam-collections.css、study-immersive.css、changelog.css：迁移为明确页面专属样式，不删除功能规则。

**迁移：**
- style.css：按 base/layout/components/pages 分批拆出，不允许整文件一次性搬迁。
- theme.css：拆为 tokens/themes；移除重复全局覆盖，但保留必要的暗色状态和品牌主题规则。
- site-polish.css：逐条迁移到唯一责任文件，完成后废弃该补丁层。
- ui-system.css：按 layout/components/pages/brand 拆分，不能保留第二套并行设计系统。
- admin-reading.css：先抽 admin-shared.css，再留阅读页面专属样式。

**废弃条件：**
只有在某规则已迁移、所有引用页面完成回归、旧选择器不再被使用且无内联依赖后，才删除旧规则或文件。不能因“目标架构已有同名文件”就提前删除。

## 24. CSS 迁移实施方案与验收门槛

### 阶段 0：基线冻结（不改变视觉）
- 记录当前主分支页面截图和关键组件尺寸，覆盖首页、词库、导入、学习、学习会话、统计、设置、词书、阅读、后台。
- 记录亮色/暗色与四种 accent 的组合。
- 记录桌面与窄屏断点。
- 确认 GitHub Pages 当前线上版本与 main 分支一致。

### 阶段 1：建立基础层（只新增文件，不改变视觉）
- 新增 tokens.css、base.css、layout.css、components.css、themes.css。
- 初期只迁移无争议且无重复的 token/基础规则；对有冲突的组件先保留旧规则。
- 通过 CSS 变量映射保证旧 token 仍可用，禁止一次性重命名所有变量。
- 暂不移除 style.css、theme.css、site-polish.css、ui-system.css。

### 阶段 2：迁移低风险组件
- 先处理按钮、输入框、通用卡片、进度条等明确组件。
- 每个组件迁移后更新 HTML 引用和报告映射。
- 对每个页面逐一检查旧规则是否仍被引用，再决定是否删除旧定义。

### 阶段 3：高风险组件单独处理
- 首页每日精选卡片（先解决深浅背景与文字颜色冲突）。
- Header / Navigation / Learning Progress（四个以上文件共同定义）。
- 五福品牌组件（统一迁入 brand-ip.css）。
- Study / Admin 样式分离。

### 阶段 4：主题与响应式回归
验收组合：
- Light + green/blue/purple/orange。
- Dark + green/blue/purple/orange。
- Desktop、tablet、mobile。
- 首页精选卡片、导航、学习进度、学习会话、表单、五福 IP、AI 助手。
- 键盘 focus-visible、原生 [hidden]、prefers-reduced-motion。

### 阶段 5：清理旧样式层
- 所有迁移完成后，才逐步移除 site-polish.css 和旧的 style/theme/ui-system 规则。
- 每次只做一类组件的迁移，单独提交，避免无法定位回归来源。
- 不在本阶段改变颜色方向、字体尺寸、页面布局和交互设计；这是一轮架构整理，不是重新设计。

**验收标准：**页面结构和功能不退化；主题状态可组合；文字对比度可读；用户字体偏好有效；没有未解释的高优先级覆盖；关键页面的截图与基线无非预期差异。

**本轮结论：**规则归属已从“候选冲突清单”推进到“目标责任文件 + 迁移/废弃条件 + 分阶段验收方案”。仍未修改任何生产 CSS/HTML/JS。下一步应进入基线截图与浏览器实际 computed-style 检查；如果当前环境无法执行浏览器回归，不应伪称已验证。


## 25. 强调色主题应用范围审计（第四轮：Dark + accent）

本轮结合用户提供的桌面/移动端截图，重新检查 main 分支的 `js/settings.js`、`css/theme.css`、`css/ui-system.css`、`css/home-goals.css`、`css/site-polish.css`、`css/brand-ip.css` 与 `index.html`。本节是静态代码审计，未进行浏览器 computed-style 采集，也未修改生产代码。

### 25.1 运行时状态：四种 accent 确实写入，但暗色模式抹平了两项语义 token

`js/settings.js` 定义 green / blue / purple / orange 四组 palette，并在 `applyPreferences()` 中写入：
- `body.dataset.theme` 与 `body.dataset.accent`；
- 根元素 inline custom properties：`--lexique-accent`、`--lexique-accent-strong`、`--lexique-accent-soft`、`--lexique-accent-wash`、`--lexique-accent-hover`、`--lexique-focus-ring`；
- 页面基础色 `--lexique-page`、`--lexique-surface`、`--lexique-text`、`--lexique-muted`、`--lexique-border`、`--lexique-shadow`。

因此设置状态与 accent 主色变量本身不是完全失效。关键例外在 `applyPreferences()` 的 dark 分支：它通过 `Object.assign` 将 `--lexique-accent-soft` 固定覆盖为 `#293d31`，将 `--lexique-accent-wash` 固定覆盖为 `#26362c`。这两个值不再区分 green / blue / purple / orange。由于变量最终写在 documentElement inline style 上，普通 CSS data-attribute 规则无法覆盖它们。暗色主题下按钮主色变量仍保留 accent，但柔和底色、wash、部分状态面和依赖这两个变量的组件会失去颜色差异。

### 25.2 主题 CSS 中存在重复 palette 定义与重复 dark override

`theme.css` 至少有两段重复的全局颜色覆盖区：
- 第一段约第 452–648 行；
- 第二段约第 729–925 行。

两段都定义四种 `body[data-accent]` palette，也都在 dark 状态下把 `--lexique-accent-soft` / `--lexique-accent-wash` 固定为绿色值。重复区域增加了维护和回归风险。由于 JS 在 documentElement 写入 inline custom properties，审计时必须区分“CSS 变量规则存在”与“运行时最终 computed value”：不能仅凭 data-attribute CSS 规则就认定最终值生效。

### 25.3 首页目标卡片几乎不消费 accent token

`home-goals.css` 当前对 `.learning-goal-card` 使用固定边框 `#e3dfc9` 和固定阴影；进度轨道固定为白色背景、深色边框；`.daily-goal-count` 固定深绿 `#173f35`。dark 状态仅改卡片 surface/border/shadow、轨道背景/边框、计数文字和 caption，仍没有将轨道填充色显式绑定到 `--lexique-accent`。因此首页目标模块在切换 blue / purple / orange 时外观大部分不变，是截图表现的直接代码原因之一。

### 25.4 ui-system.css 的首页与布局规则大量使用品牌固定色

`ui-system.css` 同时负责 Header、learning progress、navigation、daily goal 等全局组件，并包含大量 `--lx-forest`、`--lx-lake`、硬编码绿色/奶油白与金色。其 dark 状态区主要通过固定深绿表面与浅色文字实现，并非完整的 accent-aware 组件系统。部分按钮规则使用 `--lexique-accent`，但 Header、学习数据卡片、导航 active 状态及目标卡片的许多声明仍引用品牌色或固定色。故“登录状态图标随 accent 变化、主体仍近似原配色”的截图现象与代码职责现状一致。

### 25.5 site-polish.css 与 brand-ip.css 的职责边界仍混合

- `site-polish.css` 定义了品牌色 token（如 `--lx-lake`、`--lx-goose`）并直接设置 Header、学习进度、导航和目标区域的固定色；这些规则会让布局组件继续保持森林绿/金色，不会因 accent 变化而整体变色。
- `brand-ip.css` 中五福品牌图形、气泡、装饰色大量使用固定暖棕色，属于应保留的 IP 品牌色；不应为了让四种 accent“看起来变化明显”而将五福本体颜色替换为用户 accent。
- 登录状态勾选图标等少量控件呈现 accent 色，并不能证明整个 accent 系统已覆盖所有组件。

### 25.6 当前可确认的问题与尚不能确认的事项

**静态代码已确认：**
1. dark 模式下 soft / wash token 被 JS 固定覆盖为绿色，四种 accent 的这两项差异丢失。
2. home-goals.css 的进度轨道、计数文字等关键视觉元素使用固定色，不完整响应 accent。
3. ui-system.css / site-polish.css 对 Header、学习数据、导航、目标区仍保留品牌固定色；accent 的实际覆盖范围有限。
4. theme.css 有重复 palette 与 dark override 区块，需在未来架构迁移中合并为单一来源。

**截图与静态代码共同支持的判断：**
- 用户切换 blue / purple 后，首页主体仍呈现相似的深棕 Header、森林绿内容区和深绿目标卡片，是现有固定品牌色规则与 accent token 覆盖不完整共同造成的，不应归因于用户操作错误。

**仍需浏览器验证：**
- 各组件最终 computed color / background / border-color；
- 当前线上 GitHub Pages 与 main 对应提交是否一致；
- light/dark × 四种 accent 下，按钮、导航 active、进度填充、表单 focus、标签和卡片的实际状态；
- 移动端媒体查询是否产生额外覆盖。

### 25.7 目标设计契约与修复优先级

不建议把整站品牌背景改成四种 accent。建议明确两层颜色职责：

| 语义层 | 应固定还是响应 accent | 示例 |
|---|---|---|
| LEXIQUE 品牌资产 | 固定 | Logo、五福 IP、品牌 Header 装饰、品牌金色 |
| 页面主题表面 | 响应 light/dark | page、surface、文字、边框、阴影 |
| 交互强调色 | 必须响应 accent | primary action、active navigation、focus ring、进度填充、选中状态、标签/提示点 |
| 功能状态色 | 独立语义色 | success、warning、error、disabled |

建议修复顺序：
1. **P0：修正 settings.js dark 分支对 soft / wash 的固定覆盖**，让四种 palette 在 dark 下仍有各自可读、可区分的暗色语义值；需做对比度验证，不能直接复用浅色值。
2. **P0：为 home-goals.css 建立 accent-aware 规则**，至少覆盖进度填充、焦点/交互状态；轨道与卡片表面继续由 light/dark 管理。
3. **P1：统一 ui-system.css / site-polish.css 的导航 active、主按钮和共享交互状态 token**，移除不必要的品牌固定色对交互状态的覆盖。
4. **P1：合并 theme.css 两段 palette / global override 重复区**，保留 dark 专属规则，避免一次性删除。
5. **P2：明确品牌固定色组件清单**，确保五福、Logo、Header 装饰保留品牌身份，不被 accent 误染。

### 25.8 验收矩阵

| 维度 | 必测组合 |
|---|---|
| Theme | light / dark |
| Accent | green / blue / purple / orange |
| Viewport | desktop / tablet / mobile |
| 首页组件 | Header、progress、navigation、goal cards、daily featured word、AI assistant、mascot |
| 交互状态 | default、hover、active/current、focus-visible、disabled、progress > 0 |
| 可访问性 | 文本对比度、焦点可见性、触控目标、减少动态效果 |

本轮新增结论：强调色问题已从截图现象推进到明确的运行时变量覆盖和组件硬编码原因。下一步应先在独立分支完成 token 修正方案/最小原型，再执行浏览器 computed-style 与截图回归；在缺少真实浏览器能力时不得宣称视觉修复已验证。生产 main 与 GitHub Pages 仍未修改。


## 26. 强调色最小修复实施记录（桌面优先）

用户确认采用桌面端为主要验收目标，并减少逐主题截图对比。本轮在独立分支 `fix/accent-theme-desktop` 基于 main 实施最小修复；没有修改 main 或 GitHub Pages 线上版本。

### 26.1 本轮修改文件

1. `js/settings.js`
   - 移除 dark 分支对 `--lexique-accent-soft` / `--lexique-accent-wash` 的固定绿色覆盖。
   - 改为分别以当前 palette accent 与暗色表面进行 `color-mix()`，保留 green / blue / purple / orange 的色相差异，同时避免直接使用浅色主题的大面积亮底。
   - 其他页面主题变量、字体偏好与设置存储逻辑未改。

2. `css/home-goals.css`
   - 目标卡片表面仍由 light/dark 控制，保持 LEXIQUE 品牌的中性/森林绿基调。
   - 进度填充改为 `--lexique-accent-strong` → `--lexique-accent` 渐变。
   - 目标计数数字改为强调色；暗色下与浅色文字混合，避免深色 accent 在深底上对比不足。

3. `css/ui-system.css`
   - 导航 hover / focus-visible / 当前页状态文字改为强调色。
   - 暗色状态将 accent 与浅色文字混合，确保状态可读。
   - Header、Logo、五福、品牌装饰色保持固定，不随 accent 改色。

4. `index.html`
   - 更新 settings.js、ui-system.css、home-goals.css 的资源版本参数，避免浏览器继续使用旧缓存。

### 26.2 静态验证结果

- 独立修复分支相对 main：4 commits ahead、0 behind。
- 修改范围仅 4 个文件：`js/settings.js`、`css/home-goals.css`、`css/ui-system.css`、`index.html`。
- 重新从 GitHub 读取四个分支文件，确认动态 dark accent token、goal progress accent、active navigation accent 与资源版本号均已写入。
- 已确认原固定暗色 soft/wash 覆盖被移除。
- 本轮没有触碰个人复习算法、Supabase 数据、认证、词汇业务逻辑。

### 26.3 验收边界与下一步

本轮完成的是代码层修复与静态验证，尚未取得浏览器实际渲染的 computed styles / 截图，因此不能宣称视觉验收完成。桌面端为主的后续验收压缩为：
- 一次桌面集中检查：light/dark × 四种 accent，重点看导航当前状态、目标数字和进度填充、按钮/焦点、卡片文字对比。
- 一次移动端快速回归：只检查布局、溢出、浮动入口遮挡和按钮触控。
- 若发现具体回归再修正，不要求用户逐个主题提交截图。

分支 `fix/accent-theme-desktop` 尚未合并；GitHub Pages 仍使用 main。


## 27. 首页每日精选词汇模块：局部强调色统一

用户进一步明确本轮主题色矛盾集中在首页「每日精选词汇」卡片及其紧邻控件，而非要求全站所有操作按钮统一换色。因此修复范围收敛至 `#daily-featured-word`，不把阅读/听力模块或其他页面的按钮纳入本轮视觉重设。

### 27.1 已确认的冲突来源

`css/daily-content.css` 原有规则同时存在两套颜色来源：
- 操作按钮 `.daily-text-button` / `.daily-add-button` 使用 `--lexique-accent`，因此在橙色强调色下呈橙色。
- `#daily-featured-word` 内的词头标签、释义/例句面板、左侧强调线、翻译文字、推荐理由和分类选择框却大量使用固定绿色值（如 `#dceee2`、`#438461`、`#42584a`、`#eef5ef`）。
- 文件末尾的高特异性 `html body #daily-featured-word h3` 再次固定标题为绿色背景。
结果是用户选择橙色强调色时，按钮变橙色，但卡片内部仍为绿色，形成同一模块内的色彩冲突。

### 27.2 局部修复

在分支 `fix/accent-theme-desktop` 更新 `css/daily-content.css`：
- 将卡片内部颜色收敛到局部变量，面板底色与边框由当前 accent token 和中性 surface/border 混合生成。
- 词汇 pill、词头底色、释义/例句左侧色条、推荐理由、选择框焦点态跟随当前强调色。
- 文字使用主题正文/辅助文字 token，避免深色强调色直接作为浅色背景上的正文色。
- 暗色主题单独使用 accent wash 与 dark surface 混合，保持可读性。
- 播放发音与加入词库按钮继续使用现有 accent token，不改变功能或交互逻辑。
- 通过更新 `index.html` 中 daily-content.css 的版本参数刷新缓存。

### 27.3 本轮边界

- 仅针对每日精选词汇卡片及其内部控件；每日阅读/听力卡片不在本轮颜色重设范围内。
- 未修改词汇数据、AI 每日精选逻辑、发音逻辑、加入词库逻辑、个人复习算法或 Supabase。
- 视觉渲染仍需浏览器预览确认；静态代码验证不能替代截图/计算样式验收。


## 28. 公共 Header / 导航 / 学习进度强调色修复（桌面优先）

本轮依据 GitHub main 的 17 个 HTML 页面重新核对页面链接和资源引用，并在独立分支 `fix/shared-shell-accent-desktop` 修改公共组件样式。PR #7： https://github.com/lorrainesufr0829-pixel/FRENCH-LEXIQUES/pull/7 。该 PR 当前为 Draft、可合并但尚未合并；不代表 GitHub Pages 已更新。

### 28.1 本轮网页树与影响范围

```text
LEXIQUE
├── 主学习系统
│   ├── index.html                 [Header / Progress / Navigation]
│   ├── library.html               [公共 Header / Progress / Navigation]
│   ├── study.html                 [公共 Header / Progress / Navigation]
│   ├── study-session.html         [公共 Header / Progress / Navigation]
│   ├── exam-collections.html      [公共 Header / Progress / Navigation]
│   ├── import.html                [公共 Header / Progress / Navigation]
│   ├── statistics.html            [公共 Header / Progress / Navigation]
│   ├── settings.html              [公共 Header / Progress / Navigation]
│   └── reading.html               [共享 UI stylesheet；页面导航结构不同]
├── 用户认证
│   ├── auth.html                 [共享 UI stylesheet]
│   └── auth-callback.html        [共享 UI stylesheet]
├── 欢迎页
│   └── welcome.html              [独立 landing.css；不受本轮影响]
└── 管理平台
    ├── admin.html                [共享 UI stylesheet]
    ├── admin-exam-collections.html
    ├── admin-reading.html
    ├── admin-changelog.html
    └── admin-ai-access.html
```

### 28.2 页面跳转关系更新

- 主学习系统八个页面继续通过共同主导航互相跳转；本轮没有改动任何 HTML 内容链接或业务跳转。
- `study-session.html` 仍通过返回学习入口回到 `study.html`。
- 管理后台仍由 `admin.html` 进入各后台专属页面；本轮只刷新共享 CSS 的缓存版本，不更改管理权限或导航结构。
- `reading.html` 仍是独立阅读入口，不因本轮 CSS 版本统一而改变认证行为。

### 28.3 CSS / JS 依赖关系更新

- `css/ui-system.css` 继续承担共享 masthead、学习进度、主导航及通用组件的呈现职责。
- 本轮将 `.progress-item strong` 的文字色从固定 `--lx-forest` 改为运行时 `--lexique-accent`。
- 主导航 active / hover 文字与 underline 从固定 `--lx-forest` / `--lx-lake` 改为 `--lexique-accent`。
- dark 模式导航 active / hover 使用 accent 与浅色混合，保留可读性。
- Header 的品牌渐变、Logo、五福 IP 与装饰金色仍保持品牌固定色；没有把品牌资产强制染成用户强调色。
- 16 个引用 `ui-system.css` 的 HTML 页面统一使用缓存参数 `20261221-shell-accent1`。
- 未修改 `settings.js`、`theme.css`、`site-polish.css` 或任何业务 JS；运行时偏好与数据依赖不变。

### 28.4 权限与数据关系更新

本轮只修改 presentation CSS 和 stylesheet cache references：
- 不修改 Supabase schema / RLS / Edge Functions。
- 不修改认证、管理员校验、访问口令或用户角色。
- 不修改词汇、学习记录、统计数据、每日精选生成和个人复习算法。

### 28.5 静态验证与未完成验证

- 在修复分支重新读取 16 个 HTML 文件，确认它们均加载 `ui-system.css?v=20261221-shell-accent1`。
- 重新读取 CSS，确认进度数字、导航 active / hover 与 underline 已使用 `--lexique-accent)，旧的固定绿色进度数字声明不存在。
- PR #7 当前 Draft、open、mergeable；未合并、未部署。
- 尚未进行浏览器 computed-style / screenshot 回归，不能声称视觉效果已在生产环境验证。
- 后续验收以桌面端为主，集中检查 light/dark × 四种 accent；移动端只做布局溢出、导航滚动和触控目标快速回归。
