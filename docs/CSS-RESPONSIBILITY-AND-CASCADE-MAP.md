# LEXIQUE CSS 责任矩阵与层叠风险图

> 审计基线：`main` / PR #43 合并提交 `d1e42b58876f1668c6274d25c5f93a413921b1cb`  
> 审计日期：2026-12-21  
> 范围：仓库内 22 个 CSS 文件、17 个 HTML 页面的 stylesheet 引用。  
> 性质：静态源码审计；不等同于浏览器 CSSOM / computed styles 审计。

## 1. 目标与判定口径

本文件记录每个 CSS 文件当前实际承担的责任、建议的唯一责任边界、引用页面及已发现的层叠风险。这里的“主要责任源”指组件主要结构/视觉规则应由哪个文件维护；共享 token、主题状态、响应式适配可由其他文件承担，但必须限定职责。

- **已确认**：由 HTML 引用、CSS 选择器/声明或 PR #43 修改证据直接支持。
- **建议边界**：作为后续重构目标，不代表当前源码已完全符合。
- **待核验**：需进一步对照浏览器 computed styles、主题组合或 JS 动态 class。
- 同名 selector 不自动等于冲突；只有在相同页面共同加载、相同属性重叠且 cascade 可能改变预期时，才升级为实际冲突。
- 本轮不修改 CSS 业务规则，不删除任何 selector；仅建立责任图与风险清单。

## 2. CSS 文件责任矩阵

| CSS 文件 | 当前责任（源码/页面证据） | 建议唯一责任边界 | 主要页面 | 风险/状态 |
|---|---|---|---|---|
| `style.css` | 全站历史基础样式、通用布局及大量早期页面组件规则 | 逐步收敛为 reset、基础排版、基础布局 token；不再新增页面专属组件样式 | 除 welcome 外的主要页面 | 高：219 个规则块；与 theme/ui-system/site-polish 重复较多 |
| `theme.css` | 主题变量、明暗主题、强调色、字体与大量历史组件/页面覆盖 | 主题 token、主题状态映射、颜色/字体语义；组件几何/布局回归组件责任文件 | 主要登录后页面 | 很高：237 个规则块、静态检出 537 处 `!important`；需分阶段拆分，禁止大范围一次性删除 |
| `site-polish.css` | 全站外观润色、响应式补充、Header/导航/卡片等细节 | 仅保留跨页面统一的视觉微调与明确的断点适配；不重复定义组件主体结构 | 主要登录后页面 | 高：与 style/theme/ui-system 的共享 shell selector 重叠 |
| `ui-system.css` | 共享页面框架、导航、通用控件、布局和管理页容器 | 全站 shell、通用控件、通用布局原语；成为共享布局组件的主要责任源 | 主要登录后页面 | 中高：176 个规则块；与 style/theme/site-polish 存在大量重复 selector |
| `card-surfaces.css` | 统一卡片表面、边框、阴影/背景规范 | 只管理明确列入清单的共享表面组件，不接管卡片内部布局和排版 | 多页面 | 低至中：规则数量少；部分属性会与各页组件和 theme 重叠 |
| `brand-ip.css` | 五福品牌 IP、品牌化交互和 hover 装饰 | 只负责 mascot/品牌组件及明确的品牌交互；通用按钮/卡片样式回归通用责任源 | 主要登录后页面 | 中高：与 button、card、navigation 的通用 selector 有重叠 |
| `daily-content.css` | 首页每日精选词、阅读/听力内容组件 | 首页 daily-content 组件的结构、内容排版与局部状态；颜色 token 由 theme 提供 | index.html | 中：35 个规则块、65 处 `!important`；需核对是否仍有历史强制覆盖 |
| `home-goals.css` | 首页每日/每周/月目标进度组件 | 首页目标进度条与目标卡片的局部布局 | index.html | 低：13 个规则块；与全局 progress token/状态需核验 |
| `ai-assistant.css` | AI 助手浮动入口、面板、消息与输入区 | AI 助手 UI 的唯一页面组件样式；主题色使用 token | 接入 AI 助手的页面 | 低：30 个规则块；仍需核对动态状态 class |
| `study-enhancements.css` | 学习任务设置页的增强样式 | study.html 的设置表单/任务入口增强 | study.html、study-session.html（按引用） | 低：13 个规则块；与 study-immersive 分工需保持明确 |
| `study-immersive.css` | 沉浸式学习卡片、释义、揭示、会话专属状态 | study-session.html 沉浸式会话组件的主要责任源 | study-session.html | 中：60 个规则块、24 处 `!important`；PR #43 已移除 theme 中两组旧强制规则，仍需继续盘点 |
| `exam-collections.css` | 学习者考试词书目录、Hero、详情布局 | 学习者词书目录与详情组件的页面专属样式 | exam-collections.html | 低至中：48 个规则块；PR #43 清理了重复布局声明 |
| `reading.css` | 阅读正文、词汇注释等阅读页细节 | 阅读内容与注释组件；共享容器/操作区堆叠归 ui-system | reading.html | 低：8 个规则块；PR #43 清理重复容器/断点声明 |
| `admin-shared.css` | 管理页共享表单、词汇编辑器 | 管理页共享表单/编辑器组件；不定义 admin-page 外框与 panel 表面 | admin-exam-collections.html、admin-reading.html | 低：14 个规则块；PR #43 明确了与 ui-system 的边界 |
| `admin-exam-collections.css` | 管理员词书页专属布局与编辑器差异 | 仅管理词书页独有组件/状态 | admin-exam-collections.html | 低至中：23 个规则块；1 处 `!important` 待核验 |
| `admin-reading.css` | 管理员阅读页专属样式 | 仅管理阅读页独有组件/状态 | admin-reading.html | 低：2 个规则块 |
| `admin-hub.css` | 管理员平台入口门禁与工作区卡片 | 管理员 hub 页面专属样式 | admin.html | 低：8 个规则块 |
| `admin-ai-access.css` | AI 访问管理页面专属布局/表单 | AI 管理页专属样式 | admin-ai-access.html | 低：7 个规则块 |
| `changelog.css` | 更新日志列表、审核卡片及表单 | 更新日志组件样式；设置页与审核页共用时需保持语义一致 | settings.html、admin-changelog.html | 低至中：17 个规则块；跨两页共享 |
| `auth.css` | 登录注册表单、认证 tab、状态消息 | 登录注册页专属组件；外层容器与卡片表面归共享系统 | auth.html | 低：8 个规则块；PR #43 已移除重复容器/表面声明 |
| `auth-callback.css` | 认证回调、邮箱确认和密码恢复表单 | 认证回调页专属组件 | auth-callback.html | 低：6 个规则块 |
| `landing.css` | 欢迎/公开落地页 Hero、功能介绍、路径区块 | 独立欢迎页全部局部布局与视觉 | welcome.html | 低：53 个规则块；独立样式体系，不应被登录后共享 shell 覆盖 |

### 2.1 当前共享责任边界（目标模型）

```text
基础层
├── style.css             reset / 基础排版 / 基础布局
├── theme.css             颜色、字体、主题状态、语义 token
└── ui-system.css         全站 shell、通用控件、共享布局

跨页面视觉规范
├── site-polish.css       受控的全站视觉细节与响应式补充
├── card-surfaces.css     共享卡片表面
└── brand-ip.css          五福品牌 IP

功能组件层
├── daily-content.css + home-goals.css
├── ai-assistant.css
├── study-enhancements.css + study-immersive.css
├── exam-collections.css
├── reading.css
├── admin-shared.css + admin-*.css
├── changelog.css
└── auth.css + auth-callback.css

独立公开页面
└── landing.css
```

这是建议的责任模型，不意味着当前文件内容已完全实现上述边界。尤其 `style.css` 与 `theme.css` 仍保留较多历史组件规则。

## 3. 17 页 CSS 实际加载映射

以下按 HTML 中 `<link rel="stylesheet">` 的 source order 记录；它是 cascade 输入，不等于浏览器最终胜出规则。

| 页面 | CSS 加载顺序 |
|---|---|
| `index.html` | style → theme → daily-content → brand-ip → site-polish → ui-system → home-goals → ai-assistant → card-surfaces |
| `library.html` | style → theme → brand-ip → site-polish → ui-system → ai-assistant → card-surfaces |
| `study.html` | style → theme → study-enhancements → brand-ip → site-polish → ui-system → ai-assistant → card-surfaces |
| `study-session.html` | style → theme → study-enhancements → study-immersive → brand-ip → site-polish → ui-system → ai-assistant → card-surfaces |
| `exam-collections.html` | style → theme → exam-collections → brand-ip → site-polish → ui-system → ai-assistant → card-surfaces |
| `import.html` | style → theme → brand-ip → site-polish → ui-system → ai-assistant → card-surfaces |
| `reading.html` | style → theme → reading → brand-ip → site-polish → ui-system → ai-assistant → card-surfaces |
| `statistics.html` | style → theme → brand-ip → site-polish → ui-system → ai-assistant → card-surfaces |
| `settings.html` | style → theme → brand-ip → site-polish → ui-system → changelog → ai-assistant → card-surfaces |
| `auth.html` | style → theme → auth → brand-ip → site-polish → ui-system → card-surfaces |
| `auth-callback.html` | style → theme → brand-ip → site-polish → ui-system → auth-callback → card-surfaces |
| `welcome.html` | landing → card-surfaces |
| `admin.html` | style → theme → brand-ip → site-polish → ui-system → admin-hub → card-surfaces |
| `admin-exam-collections.html` | style → theme → admin-shared → admin-exam-collections → brand-ip → site-polish → ui-system → card-surfaces |
| `admin-reading.html` | style → theme → admin-shared → admin-reading → brand-ip → site-polish → ui-system → card-surfaces |
| `admin-changelog.html` | style → theme → brand-ip → site-polish → ui-system → changelog → card-surfaces |
| `admin-ai-access.html` | style → theme → brand-ip → site-polish → ui-system → admin-ai-access → card-surfaces |

## 4. 静态 selector 重复与层叠风险图

### 4.1 扫描统计

本轮对 22 个 CSS 文件做静态规则块和 `!important` 计数；对共享/全站核心 CSS（style、theme、site-polish、ui-system、card-surfaces、brand-ip、daily-content、home-goals、ai-assistant、study-enhancements、study-immersive）做同名 selector 与属性重叠初筛。

| 指标 | 结果 | 解释 |
|---|---:|---|
| CSS 文件 | 22 | 当前仓库 CSS 文件 |
| 核心 CSS 规则块 | 约 940 | 基于静态规则块正则提取，含媒体查询内规则 |
| 核心组同名 selector | 160 组 | 不代表 160 个真实冲突；需按页面共载、属性重叠和 cascade 逐项定级 |
| `theme.css` 的 `!important` | 537 处 | 历史主题/组件覆盖密集区，需优先审计 |
| `daily-content.css` 的 `!important` | 65 处 | 首页每日内容局部强制声明密集 |
| `ui-system.css` 的 `!important` | 27 处 | 通用组件状态/覆盖需逐项核验 |
| `study-immersive.css` 的 `!important` | 24 处 | 沉浸式组件主题适配需核验 |

> 计数为文本静态扫描结果，不是 CSS AST 完整解析。逗号选择器、嵌套媒体查询、keyframes、CSS at-rules 可能影响简单正则计数；不得将统计数字直接解释为缺陷数量。

### 4.2 高优先级重复 selector

| selector / 组件 | 共同定义文件 | 重叠属性/风险 | 处理建议 |
|---|---|---|---|
| `.site-header`、`.site-header p` | style、theme、site-polish、ui-system | 外框、背景、边框、排版多处重复 | ui-system 管结构；theme 管颜色/字体 token；site-polish 只保留必要断点与细节 |
| `.main-navigation`、`.main-navigation ul`、`.main-navigation a` | style、theme、site-polish、ui-system，部分 hover 还涉及 brand-ip | 导航结构、间距、颜色、active/hover 状态重复 | ui-system 成为导航结构主责；theme 管状态色；brand-ip 不应重写通用导航布局 |
| `.main-content`、`.library-container`、`.study-container`、`.import-container` | style、theme、site-polish、ui-system | width、max-width、margin、padding | 页面容器几何统一归 ui-system；页面专属宽度例外必须记录 |
| `.primary-button` / hover | style、theme、site-polish、ui-system、brand-ip | 背景、颜色、padding、border、shadow、transition | ui-system 管通用按钮尺寸/结构；theme 管语义色；品牌动画只针对品牌组件 |
| `.word-card`、`.study-flashcard`、`.study-setup`、`.study-complete` | style、theme、site-polish、ui-system、card-surfaces、brand-ip | 背景、边框、圆角、阴影、内边距 | 先区分共享表面与功能组件：card-surfaces 只管表面，功能 CSS 管内部布局 |
| `.daily-content-entry` | style、theme、site-polish、ui-system、card-surfaces、brand-ip | 首页每日卡片结构和表面规则多头定义 | daily-content 管组件结构；card-surfaces 管统一表面；theme 管语义色 |
| `.statistics-module`、`.distribution-item` | style、theme、site-polish、ui-system、card-surfaces、brand-ip | 统计卡片表面及暗色主题规则重复 | 统计结构归页面/组件 CSS；共享表面归 card-surfaces；主题只映射 token |
| `.settings-content`、`.settings-sidebar` | style、theme、site-polish、ui-system，部分涉及 card/brand | 设置布局、表面、颜色、侧栏行为交叉 | ui-system 管布局；theme 管主题；card-surfaces 管面板表面 |
| `.study-meaning` | style、study-immersive | margin、font-size、line-height、white-space、color | study-immersive 是沉浸式释义唯一组件主责；style 中残余声明需核对是否还实际生效 |
| `.study-reveal-button` | PR #43 已清理 theme 中旧 `!important` 规则 | 历史主题规则曾压过功能组件样式 | 保持 study-immersive 管组件；theme 不再重复定义组件几何/状态 |

### 4.3 风险等级

- **P0（当前无已确认项）**：本轮没有仅凭静态重复就确认的线上阻断问题。
- **P1**：theme.css 537 处 `!important`；style/theme/site-polish/ui-system 的共享 shell、容器和按钮重复；必须以共同加载页面和实际 cascade 核实。
- **P2**：card-surfaces、brand-ip 与页面组件对卡片/按钮表面属性的重叠；按组件逐步收敛。
- **P3**：仅命中同名 selector、但没有相同属性重叠或不在同一页面共同加载的情况；记录即可，不应为消除重复而盲目重构。

## 5. PR #43 后已明确的责任边界

| 组件 | 主责任源 | 其他文件允许承担的职责 | 当前状态 |
|---|---|---|---|
| 管理员页面框架 `.admin-page` / `.admin-panel` | ui-system.css | admin-shared.css 保留共享表单/编辑器和必要面板间距 | PR #43 已清理重复定义 |
| 管理员共享表单与词汇编辑器 | admin-shared.css | 页面 CSS 仅处理专属差异 | PR #43 已明确 |
| 沉浸式释义与揭示按钮 | study-immersive.css | theme.css 仅提供主题 token/字体语义，不再保留旧强制覆盖 | PR #43 已清理旧 !important |
| 考试词书 Hero 与目录布局 | exam-collections.css + 明确的共享响应式规则 | site-polish/ui-system 仅承担已声明的通用细节/断点 | PR #43 已清理重复声明；响应式行为保留 |
| 阅读页容器与操作区堆叠 | ui-system.css | reading.css 负责正文和词汇注释 | PR #43 已清理重复声明 |
| 认证页容器与卡片表面 | ui-system.css / card-surfaces.css | auth.css 负责表单、tab、按钮和消息状态 | PR #43 已清理重复声明 |

## 6. 下一步审计任务（不自动触发代码修改）

1. 对 P1 重复 selector 按“页面共同加载 → selector 完整匹配 → 属性相同 → specificity → source order → media/state 条件”逐项核验。
2. 单独拆分 theme.css 的 537 处 `!important`，标注：必要主题状态、无效旧覆盖、可迁移组件规则、待浏览器确认。
3. 对 card-surfaces.css 和 brand-ip.css 建立显式组件白名单，禁止泛化规则无边界覆盖页面组件。
4. 选择一个组件一个 PR，优先修复有真实证据的冲突；不以减少 selector 数量为目标。
5. 每批修复后由用户进行视窗和功能回归；浏览器 computed styles/截图证据若未采集，文档必须标注“用户视窗验收”而非“自动化浏览器验收”。

## 7. 审计限制

- 本轮从 main 的 HTML 和 CSS 源码回读实际资源引用与声明；未运行真实浏览器、Playwright 或 DevTools。
- 未测量 computed styles、实际缓存命中、主题/强调色组合和每个媒体查询的运行时胜出规则。
- 用户已确认 PR #43 的视窗与功能回归均通过；这属于用户验收记录，不替代逐组件 computed-style 审计。
- 本轮没有修改站点业务 CSS、JS、HTML 或 Supabase schema/RLS。

## 8. 更新记录

| 日期 | 变更 | 证据/状态 |
|---|---|---|
| 2026-12-21 | 初版 CSS 责任矩阵、17 页 CSS 加载映射、核心 CSS selector 重复初筛 | 基于 main / PR #43 合并提交；静态审计，待后续逐项确认 |
