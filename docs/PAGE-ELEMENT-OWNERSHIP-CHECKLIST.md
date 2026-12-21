# LEXIQUE 页面元素与代码责任追踪清单

> 目的：把“页面有什么元素、元素由哪个文件负责、规则在哪里覆盖、改动影响哪些页面、如何验收”变成可持续追踪的工程清单。此文档是活文档；每次审计、重构、修复后更新，不以增加补丁文件代替责任归属治理。

## 0. 当前基线与状态

- 审计基线：GitHub `main`，本轮读取的 17 个 HTML 页面。
- 本文档当前位于 `main`；PR #12 建立初版，PR #14 补齐动态 DOM 静态追踪。
- 当前阶段：**P0 静态页面结构初盘完成；P1 主要动态 DOM/认证回跳/学习会话路径已追踪；P2 CSS/JS 唯一责任源仍未完成；P3 已完成共享 CSS selector/property 静态冲突初图；P4 已完成 14 张 public 表的 RLS/ACL/Edge Function 静态权限基线。浏览器视觉、交互、缓存和真实身份权限回归仍未完成。**
- 本文档记录的 PR #15–#38 已对 CSS、页面资源抽离、认证回跳和缓存版本做多批次整理；浏览器运行时和线上视觉验收仍未完成。
- 静态读取可确认 HTML 中的 ID、class、标题和资源引用；不能单独证明运行时 DOM、条件渲染、权限控制、Supabase 数据行为或浏览器最终样式。
- 页面元素列表中，已从 HTML 提取的节点为“静态结构已盘点”；由 JS 注入、列表循环、条件显示的内容必须继续追踪对应 JS，不能仅凭空容器认定其完整结构。

### 状态标记

- [x] 已完成静态 HTML 结构初盘
- [~] 已追踪主要动态 DOM / 模板 / 事件绑定；仍有未覆盖状态分支
- [ ] 已确认 CSS 唯一主要责任源
- [ ] 已确认 JS 数据与交互责任源
- [~] 已完成共享 CSS selector/property、specificity 初筛与 17 页 CSS 加载顺序；computed styles 待验收
- [~] 已核实 14 张 public 表、RLS、ACL、函数执行权限和主要 Edge Functions；真实角色数据流待验收
- [ ] 已完成桌面浏览器视觉回归
- [ ] 已完成移动端视觉回归
- [ ] 已完成主题与强调色回归
- [ ] 已完成权限角色回归

## 1. 五份架构资料的追踪范围

| 编号 | 架构资料 | 必须回答的问题 | 状态 |
|---|---|---|---|
| A | 页面导航树 | 页面之间真实的 href、跳转条件、认证重定向是什么？ | [~] 静态 href + 认证回跳/学习会话主要动态路径已核对；剩余脚本导航待补全 |
| B | 页面元素树 | 每页有哪些结构区、组件、状态、动态内容？ | [~] 17 页静态初盘；认证/设置/管理员/学习流程主要动态节点已补充 |
| C | CSS/JS 责任矩阵 | 每个元素的唯一主要样式负责人、行为负责人、数据负责人是谁？ | [~] 已明确部分页面专属资源责任；全站每元素唯一负责人仍待逐项确认 |
| D | 样式冲突与覆盖图 | 哪些规则重复、被覆盖、依赖特异性/加载顺序/!important？ | [~] 六份共享 CSS 已有静态冲突图；全站 page-specific CSS 和 computed styles 待补全 |
| E | 权限与数据关系图 | 元素读取/写入哪些数据，受何种认证、角色和 RLS 保护？ | [~] 已回读 14 张 public 表的 RLS/策略及 3 个 Edge Functions；页面调用链与角色回归待完成 |

## 2. 页面导航树（静态链接初盘）

```text
welcome.html ──登录/注册──> auth.html
     │                         │
     └──开始学习───────────────> index.html
                               │
                               ├── library.html
                               ├── exam-collections.html
                               ├── study.html ──> study-session.html（由学习流程启动，待核实）
                               ├── import.html
                               ├── statistics.html
                               ├── settings.html
                               └── reading.html（首页入口/脚本跳转待核实）

admin.html（管理员入口）
  ├── admin-exam-collections.html
  ├── admin-reading.html
  ├── admin-changelog.html
  └── admin-ai-access.html

auth.html ──认证回调/邮件流程──> auth-callback.html（待核实完整回调配置）
```

说明：这是根据本轮 HTML 中可见链接与页面用途整理的导航初稿，不是完整的运行时路由图。JS 的 location 跳转、URL 参数、Supabase Auth 回调和条件入口仍需补查。

## 3. 公共框架元素树（跨页面）

- [ ] **站点 Header / 品牌**
  - [ ] Logo / LEXIQUE 标识
  - [ ] 五福 IP / mascot 容器与加载占位
  - [ ] 页面标题或品牌副标题
  - [ ] 登录状态、用户入口、退出入口（按页面启用情况）
- [ ] **学习进度栏**（首页、词库、学习设置、导入、统计、设置等页面）
  - [ ] 已学词数 `words-learned`
  - [ ] 今日复习 `today-review`
  - [ ] 连续学习 `memory-streak`
  - [ ] 当前级别 `current-level`
- [ ] **主导航**
  - [ ] Home / Library / Exam Collections / Study / Import / Statistics / Settings
  - [ ] 当前页面 active 状态
  - [ ] 管理入口（管理员权限下）
- [ ] **全局视觉与运行时状态**
  - [ ] 明暗主题
  - [ ] 四种强调色及其 CSS variables
  - [ ] 字体偏好（英文、法文、中文）
  - [ ] 全局容器宽度、间距、断点
  - [ ] 焦点态、键盘可访问性、减少动态效果
- [ ] **全局辅助组件**
  - [ ] AI 助手入口与聊天侧栏（仅已接入页面）
  - [ ] 通知/状态消息
  - [ ] 通用卡片表面（无描边、无硬黑阴影的统一约束）

公共元素的 CSS/JS 唯一责任文件尚未最终确认。当前页面普遍加载 `style.css`、`theme.css`、`brand-ip.css`、`site-polish.css`、`ui-system.css`、`card-surfaces.css` 中的多个文件；需用选择器与加载顺序审计确定最终归属，不能仅凭文件名指定负责人。

## 4. 逐页元素树与核验清单

以下按 HTML 静态 ID、class、标题和可见链接归类。它是逐页盘点基线；动态列表内部的行、卡片、空状态、弹窗、筛选结果和错误状态需要沿 JS 补全。

### 4.1 `index.html` — 首页 / 学习仪表盘
- [x] Header、学习进度、主导航
- [x] 学习目标区：Daily / Weekly / Monthly goal；进度轨道、完成数、目标数、说明文字
- [x] 每日精选词汇：标题 `featured-word-title`、容器 `daily-featured-word`、词卡
- [x] 每日阅读：`daily-reading-title`、`daily-reading-entry`、来源、摘要/说明、状态
- [x] 每日听力：`daily-listening-title`、`daily-listening-entry`、来源、摘要/说明、状态
- [ ] 追踪每日精选词、阅读、听力的 JS 渲染模板、缓存、空/错/加载状态
- [ ] 确认各卡片视觉是否分别由单一 CSS 负责人控制
- [ ] 确认目标数据与个人学习统计的数据来源、读写权限

### 4.2 `library.html` — 个人词库
- [x] Header、学习进度、主导航
- [x] 词库布局：侧栏分类、主内容区
- [x] 搜索框 `library-search`
- [x] 词汇列表 `word-list`、词数 `word-count`
- [x] 分页：上一页、页码信息、下一页
- [ ] 追踪分类树、词汇行/卡片、编辑/删除/详情操作的动态 DOM
- [ ] 追踪搜索、筛选、分页、排序的 JS 责任与状态
- [ ] 核实个人词汇数据表与用户隔离策略

### 4.3 `study.html` — 学习任务设置
- [x] Header、学习进度、主导航
- [x] 学习启动面板与标题
- [x] 学习模式选择 `study-mode`
- [x] 学习重点/范围 `study-focus`
- [x] 分类选择 `study-category`
- [x] 题量选择 `study-count`
- [x] 开始学习按钮 `start-study-btn`、加载/错误消息
- [ ] 追踪各模式的条件字段与校验逻辑
- [ ] 追踪启动会话、词汇抽取、路由跳转和个人复习算法
- [ ] 核实学习设置如何传递到 `study-session.html`

### 4.4 `study-session.html` — 沉浸式学习会话
- [x] 沉浸式顶栏、退出按钮、会话标签
- [x] 学习进度条、当前词汇级别/分类
- [x] 闪卡模式：正面、答案揭示、释义、反馈
- [x] 选择模式：目标词、选项、反馈
- [x] 回忆模式：释义提示、输入表单、答案校验、正确答案揭示
- [x] 听力模式：音频按钮、提示、状态、来源、选项、反馈
- [x] 熟练度评价：Again / Hard / Good / Easy
- [x] 完成界面：准确率、复习数量、用时、再次学习
- [ ] 追踪模式切换、快捷键、音频资源、评分事件和状态机
- [ ] 核实个人复习算法、学习记录与 Supabase 写入路径
- [ ] 核实退出/刷新/会话恢复行为

### 4.5 `exam-collections.html` — 考试词书目录
- [x] Header、主导航
- [x] Hero / 页面介绍 / 装饰插画
- [x] 工具栏：词书数量、级别筛选、类型筛选、搜索
- [x] 词书网格 `exam-collection-grid`
- [x] 词书详情：标题、说明、关闭按钮、词数
- [x] 词书内搜索、词汇列表、分页、状态消息
- [x] 跳转个人词库入口
- [ ] 追踪词书卡片、详情面板、加入/训练等实际操作
- [ ] 核实词书与词汇多对多关联、发布状态及公开/私有边界

### 4.6 `import.html` — 词汇导入
- [x] Header、学习进度、主导航
- [x] 手动新增表单：单词、释义、分类、级别、提交按钮
- [x] 文件上传区、上传按钮、格式说明
- [x] 导入历史与空状态
- [ ] 追踪文件解析、字段映射、重复词处理、错误报告、批量写入
- [ ] 核实 xlsx 外部库、文件大小/类型限制与安全校验
- [ ] 核实导入数据的用户归属和 RLS

### 4.7 `statistics.html` — 学习统计
- [x] Header、学习进度、主导航
- [x] 总览指标：词汇总数、掌握词数、目标完成率
- [x] 级别分布、分类分布
- [x] 今日复习、今日掌握、连续学习
- [x] 图表/空状态/提示消息容器
- [ ] 追踪图表实际渲染库、数据转换、加载失败和无数据状态
- [ ] 核实统计指标口径与个人学习记录来源

### 4.8 `settings.html` — 设置与更新日志
- [x] Header、学习进度、主导航
- [x] 设置侧栏与内容面板
- [x] 外观：主题、强调色、英/法/中文字体
- [x] 语言设置
- [x] 显示设置
- [x] 学习设置
- [x] 词库设置
- [x] 网站更新：更新日志列表、管理员入口
- [x] 关于：版本、词数
- [ ] 逐个追踪 checkbox/select 的持久化、默认值和重置行为
- [ ] 核实主题运行时变量、localStorage 与跨页面初始化一致性
- [ ] 核实公开更新日志读取与管理员权限边界

### 4.9 `reading.html` — 阅读学习
- [x] Header
- [x] 阅读文章容器 `reading-article`
- [x] 词汇注释：词条、例句、翻译、分类、级别
- [x] 添加到词库按钮与状态
- [x] 文章摘要、正文
- [ ] 追踪文章内容、词汇注释的 JS 模板与数据来源
- [ ] 核实加入个人词库动作及重复处理
- [ ] 核实阅读内容发布权限与学习者读取策略

### 4.10 `auth.html` — 登录与注册
- [x] Header / 品牌
- [x] 登录/注册标签
- [x] 登录表单：邮箱、密码、忘记密码
- [x] 注册表单：邮箱、密码
- [x] 重发确认邮件、状态消息、返回首页
- [ ] 追踪邮箱验证、密码重置、错误状态和 redirect 参数
- [ ] 核实 Supabase Auth 配置及开放重定向风险

### 4.11 `auth-callback.html` — 认证回调
- [x] 品牌、回调标题、处理状态、返回登录入口
- [ ] 追踪 token/session 处理、错误回退、目标页面跳转
- [ ] 核实回调 URL 与 Supabase Auth 配置一致

### 4.12 `welcome.html` — 公开欢迎页
- [x] Landing 导航与品牌
- [x] Hero 文案、主/次 CTA、五福插画
- [x] 信任/功能介绍区
- [x] 学习路径与级别展示
- [x] 收尾 CTA、Footer
- [ ] 核实所有 CTA 的实际目标与移动端导航
- [ ] 核实公开页与登录后学习系统的样式隔离

### 4.13 `admin.html` — 管理员平台入口
- [x] Header、主导航
- [x] 管理员身份验证区、状态消息
- [x] 管理工作区
- [x] 管理入口卡片：词书、阅读、AI 访问、更新日志
- [ ] 追踪管理员鉴权、角色校验与各入口显示条件
- [ ] 核实直接访问子管理页是否仍有独立权限保护

### 4.14 `admin-exam-collections.html` — 词书管理
- [x] 管理员身份验证与工作区
- [x] 模式选择：创建词书 / 管理词书
- [x] 词书编辑表单：名称、副标题、级别、类型、出版社、封面、描述、排序、状态
- [x] 词汇编辑：手动新增、CSV 上传、搜索、数量、分页、空状态
- [x] 保存/新建操作、管理列表、状态消息
- [ ] 追踪创建/编辑模式切换、词汇列表动态渲染与分页
- [ ] 核实批量导入去重、事务/失败恢复与关联表写入
- [ ] 核实管理员权限与审计日志

### 4.15 `admin-reading.html` — 每日阅读管理
- [x] 管理员身份验证与工作区
- [x] 阅读表单：标题、日期、多语言标题、级别、主题、正文、中文摘要
- [x] 词汇注释编辑器
- [x] 来源名称、来源 URL、发布状态
- [x] 保存/重置、管理列表、状态消息
- [ ] 追踪词汇注释动态新增/删除、表单校验和编辑回填
- [ ] 核实草稿/发布状态和学习者读取权限

### 4.16 `admin-changelog.html` — 更新日志审核
- [x] 管理员验证区
- [x] 工作区
- [x] 发布规范说明
- [x] 待审核草稿列表
- [x] 已发布/已撤回记录
- [x] 刷新入口
- [ ] 追踪审核、编辑、发布、撤回、删除操作的动态控件
- [ ] 核实不同状态的允许操作与数据库权限

### 4.17 `admin-ai-access.html` — AI 访问管理
- [x] 管理员身份验证/拒绝访问状态
- [x] AI 访问工作区
- [x] 管理员令牌、状态检查
- [x] 学习者共享口令设置、保存、状态提示
- [ ] 追踪口令读取/写入与掩码展示逻辑
- [ ] 核实口令仅服务端存储、权限隔离、轮换和审计
- [ ] 核实前端不暴露服务密钥或管理员 token

## 5. CSS / JS / 数据责任矩阵（待审计填写）

| 元素/功能 | 页面 | 当前候选文件（依据 HTML 引用） | 唯一责任源 | 状态 |
|---|---|---|---|---|
| 全局基础布局与通用控件 | 多页面 | `css/style.css`, `css/ui-system.css` | 待核实 | [ ] |
| 主题、颜色、字体运行时 | 多页面 | `css/theme.css`, `js/settings.js` | 待核实 | [ ] |
| Header / 导航 / 进度 | 多页面 | `css/ui-system.css`, `js/auth-nav.js`, `js/app.js` | 待核实 | [ ] |
| 五福 IP | 多页面 | `css/brand-ip.css`, `js/brand-loader.js` | 待核实 | [ ] |
| 通用卡片表面 | 多页面 | `css/card-surfaces.css` 及各页 CSS | 待核实冲突与覆盖 | [ ] |
| 首页精选词汇 | 首页 | `css/daily-content.css`, `js/daily-content.js` | 待核实 | [ ] |
| 首页目标进度 | 首页 | `css/home-goals.css`, `js/app.js` | 待核实 | [ ] |
| AI 助手 | 已接入页面 | `css/ai-assistant.css`, `js/ai-assistant.js` | 待核实 | [ ] |
| 学习设置/会话 | study 两页 | `css/study-enhancements.css`, `css/study-immersive.css`, `js/study.js` | 待核实 | [ ] |
| 词书学习者目录 | 词书页 | `css/exam-collections.css`, `js/exam-collections.js` | 待核实 | [ ] |
| 管理员共享表单/词汇编辑器 | 管理阅读、管理词书页 | `css/admin-shared.css`, `js/admin-reading.js`, `js/admin-exam-collections.js` | `admin-shared.css` 承担共享表单/编辑器基础；页面专属 CSS 承担页面差异 | [x] 初步拆分 |\n| 词书管理 | 管理词书页 | `css/admin-exam-collections.css`, `css/admin-shared.css`, `js/admin-exam-collections.js` | 待核实 | [ ] |
| 阅读管理 | 管理阅读页 | `css/admin-shared.css`, `css/admin-reading.css`, `js/admin-reading.js` | 待核实 | [ ] |
| 更新日志 | 设置/管理页 | `css/changelog.css`, `js/changelog.js`, `js/admin-changelog.js` | 待核实 | [ ] |
| 设置 tab / panel 状态 | 设置页 | `js/settings-tabs.js` | `js/settings-tabs.js` 只负责 active 状态切换；`js/settings.js` 负责偏好持久化 | [x] 源码已抽离，交互待浏览器验收 |\n| 管理员入口卡片与门禁布局 | 管理员入口 | `css/admin-hub.css` | `css/admin-hub.css` 负责本页 hub 局部布局，不承担公共框架 | [x] 源码已抽离，视觉待验收 |\n| AI 访问管理卡片与表单 | AI 管理页 | `css/admin-ai-access.css` | `css/admin-ai-access.css` 负责本页局部样式 | [x] 源码已抽离，视觉待验收 |\n| 认证与权限 | 多页面 | `js/supabase.js`, `js/auth-nav.js` 及页面脚本 | 待核实 | [ ] |
| 词汇与学习数据 | 多页面 | `js/storage.js`, `js/vocabulary.js`, 页面脚本 | 待核实 | [ ] |

**填写规则：** 每一行必须最终指定一个主要负责人；其他文件只能承担明确的基础 token、布局、状态或适配职责。若两个文件同时定义同一组件的主要视觉属性，必须说明谁是 source of truth，或通过重构消除重复。不能用“多个 CSS 都有关”作为最终结论。

## 6. CSS 冲突与覆盖审计清单

- [ ] 逐页记录 CSS 实际加载顺序（包括版本 query）。
- [ ] 汇总各 CSS 的 selector、媒体查询、状态伪类、层叠层级。
- [ ] 对跨文件重复 selector 做差异比较，区分有意复用与冲突。
- [ ] 记录 specificity、source order、inline style、`!important` 的实际胜出规则。
- [ ] 重点审计 `theme.css` 与 `ui-system.css`、`site-polish.css`、功能 CSS 的重复定义。
- [ ] 审计 `card-surfaces.css` 是否被更高特异性、inline style 或动态 class 覆盖。
- [ ] 审计暗色/亮色、四种强调色、窄屏断点下的规则分支。
- [ ] 每次修复优先修改唯一责任源；新增 override 必须写明无法修改源头的原因和移除条件。
- [ ] 完成后记录浏览器 computed styles 与截图，不以 grep 命中作为视觉验收。

## 7. JS 动态元素与数据流审计清单

- [ ] 对每页脚本记录入口、初始化顺序、DOMContentLoaded/模块依赖。
- [ ] 列出 createElement、innerHTML、模板字符串、循环渲染产生的 DOM。
- [ ] 为每个交互元素记录事件监听器、触发条件、状态变化和错误处理。
- [ ] 追踪 localStorage/sessionStorage 的 key、读写位置、跨页初始化。
- [ ] 追踪 Supabase 查询/写入、Edge Function 调用和数据转换。
- [ ] 区分公开数据、个人数据、管理员数据。
- [ ] 为每个写操作记录认证要求、角色校验、RLS policy 和失败反馈。

## 8. 变更追踪日志

| 日期 | 变更编号 | 页面/元素 | 责任文件 | 变更内容 | 分支/PR/Commit | 验证 | 状态 |
|---|---|---|---|---|---|---|---|
| 2026-12-21 | BASE-01 | 全站 17 个页面 | 17 个 HTML 的 CSS/JS 引用 | 建立页面元素清单初版；未修改站点功能代码 | `docs/page-element-ownership-checklist` | 静态 HTML 提取 | 进行中 |
| 2026-12-21 | UI-READ-01 | 首页每日阅读/每日听力卡片 | `css/card-surfaces.css` | PR #11 将 `.daily-content-entry` 纳入无描边/无阴影选择器 | `fix/daily-reading-listening-borderless` / PR #11 / `58f7171` | main 源码回读；未做浏览器视觉验收 | 已合并，视觉待验收 |

## 9. 每次修改的强制记录模板

每个变更在实施前先补齐：
1. **页面元素树：** 页面 → 区域 → 元素/状态。
2. **影响范围：** 直接页面、共享组件页面、可能受 CSS 加载顺序影响的页面。
3. **唯一责任源：** HTML/模板、CSS、JS、数据表/RLS。
4. **现状证据：** 文件路径、选择器/函数/DOM ID、必要时行号。
5. **实施策略：** 修改源头还是兼容层；如新增覆盖，解释原因。
6. **验收标准：** 静态检查、功能测试、桌面/移动端、主题、权限。
7. **结果：** 分支、PR、commit、是否合并、是否部署、线上验证截图/记录。

## 10. 后续执行顺序

- [ ] P1：补齐 17 页实际 DOM 层级、语义区域和动态渲染节点。
- [ ] P2：逐页读取 CSS/JS 源码，建立精确责任矩阵。
- [ ] P3：生成重复 selector / specificity / source-order 冲突清单。
- [ ] P4：建立页面元素 → JS 状态 → Supabase 表/RLS 的数据关系图。
- [ ] P5：对公共组件和功能页分别提出“单一责任源”重构方案，先审计，不直接批量改写。
- [ ] P6：按小范围 PR 实施；每个 PR 附影响页面清单和验收记录。
- [ ] P7：桌面、移动端、亮/暗主题、强调色、认证角色完成回归后再合并。

---
**维护原则：** 这份清单的目标不是把所有文件都列出来，而是让任何一个页面元素都能回答“它在哪里定义、谁负责、谁覆盖它、改它会影响哪里、如何证明改对了”。未经核实的责任关系必须保持“待核实”，不能为了填满表格而猜测。


## 11. P1 静态资源与动态 DOM 追踪结果（2026-12-21）

本节来自对 `main` 分支 17 个 HTML 的 CSS/JS 引用和部分 JS 源码回读。它补充第 4 节元素树，不代表已完成全部运行时验证。

### 11.1 各页面脚本入口（HTML 实际引用）

| 页面 | 本地脚本入口（按 HTML 加载顺序） | 动态元素/交互责任初判 |
|---|---|---|
| `index.html` | `supabase.js`、`auth-nav.js`、`storage.js`、`app.js`、`i18n.js`、`settings.js`、`daily-content.js`、`brand-loader.js`、`ai-assistant.js` | 首页统计/进度、每日精选词、阅读与听力内容、品牌与 AI 浮层 |
| `library.html` | `supabase.js`、`auth-nav.js`、`storage.js`、`vocabulary.js`、`app.js`、`i18n.js`、`settings.js`、`brand-loader.js`、`ai-assistant.js` | 分类列表、词汇行、搜索筛选、分页主要由 vocabulary.js |
| `study.html` | `supabase.js`、`auth-nav.js`、`storage.js`、`app.js`、`i18n.js`、`settings.js`、`study.js`、`brand-loader.js`、`ai-assistant.js` | 学习选项、会话启动与配置校验由 study.js |
| `study-session.html` | `supabase.js`、`auth-nav.js`、`storage.js`、`app.js`、`i18n.js`、`settings.js`、`study.js`、`brand-loader.js`、`ai-assistant.js` | 闪卡、选择、回忆、听力、评分与完成状态由 study.js |
| `exam-collections.html` | `supabase.js`、`auth-nav.js`、`app.js`、`i18n.js`、`settings.js`、`exam-collections.js`、`brand-loader.js`、`ai-assistant.js` | 词书目录、详情、词汇列表、分页和训练入口由 exam-collections.js |
| `import.html` | `supabase.js`、`auth-nav.js`、`import-page.js`、`storage.js`、`vocabulary.js`、`app.js`、`i18n.js`、`settings.js`、`brand-loader.js`、`ai-assistant.js`；另有 XLSX CDN | `import-page.js` 负责页面会话门禁；`vocabulary.js` 负责导入表单、文件解析与词库操作 |
| `statistics.html` | `supabase.js`、`auth-nav.js`、`storage.js`、`app.js`、`statistics.js`、`i18n.js`、`settings.js`、`brand-loader.js`、`ai-assistant.js` | 统计值、分布内容和目标进度由 statistics.js |
| `settings.html` | `supabase.js`、`auth-nav.js`、`storage.js`、`app.js`、`i18n.js`、`settings.js`、`settings-tabs.js`、`changelog.js`、`brand-loader.js`、`ai-assistant.js` | `settings-tabs.js` 负责 tab/panel 显示状态；设置持久化由 settings.js；更新日志列表由 changelog.js |
| `reading.html` | `supabase.js`、`reading.js`、`brand-loader.js`、`ai-assistant.js` | **文章查询、渲染、词汇注释和加入个人词库由 `js/reading.js` 负责；页面样式由 `css/reading.css` 负责** |
| `auth.html` | `supabase.js`、`auth-redirect.js`、`auth-nav.js`、`i18n.js`、`auth-page.js`、`brand-loader.js` | `auth-redirect.js` 负责同源白名单回跳解析和本机暂存；`auth-page.js` 负责登录/注册与回跳；`supabase.js` 提供认证客户端 |
| `auth-callback.html` | `supabase.js`、`auth-redirect.js`、`auth-callback.js`、`auth-callback.css` | `auth-redirect.js` 负责同源白名单回跳解析；`auth-callback.js` 负责 token_hash / PKCE code 交换、邮箱确认、密码恢复表单与密码更新；`auth-callback.css` 负责回调和恢复表单样式 |
| `welcome.html` | 无本地 JS | 独立 landing 页面，交互以静态链接为主；待核实无脚本控件 |
| `admin.html` | `supabase.js`、`brand-loader.js`、`admin-hub.js` | `admin-hub.css` 负责入口卡片与门禁布局；`admin-hub.js` 负责管理员身份检查和工作区切换 |
| `admin-exam-collections.html` | `supabase.js`、`auth-nav.js`、`admin-exam-collections.js`、`brand-loader.js` | 创建/编辑模式、词汇编辑器、CSV 解析和管理列表由 admin-exam-collections.js |
| `admin-reading.html` | `supabase.js`、`auth-nav.js`、`admin-reading.js`、`brand-loader.js` | 阅读词汇编辑器、阅读记录编辑/删除由 admin-reading.js |
| `admin-changelog.html` | `supabase.js`、`auth-nav.js`、`admin-changelog.js`、`brand-loader.js` | 待审核/已发布记录、编辑、删除、发布、撤回由 admin-changelog.js |
| `admin-ai-access.html` | `supabase.js`、`auth-nav.js`、`admin-ai-access.js`、`brand-loader.js` | 管理员状态检查和共享访问口令由 admin-ai-access.js |

### 11.2 已回读 JS 动态 DOM / 事件证据

| JS 文件 | 已确认的动态责任 | 证据摘要 |
|---|---|---|
| `js/app.js` | 学习进度摘要 | 读取 streak、words learned、today review、current level；监听 DOMContentLoaded / visibilitychange |
| `js/settings.js` | 外观、语言等设置 | 读取主题、强调色、字体与语言控件；监听 change 和 vocabulary-updated |
| `js/vocabulary.js` | 词库、手动添加、文件导入 | 动态写入约 17 处；处理分类、搜索、词表、分页、文件上传 |
| `js/study.js` | 学习会话状态机 | 动态写入约 8 处；包含卡片/选项渲染、听力准备、答案校验、评分、结束会话 |
| `js/daily-content.js` | 首页每日内容 | 动态写入约 4 处；精选词渲染、AI 精选词加载、个性化词、每日阅读加载 |
| `js/exam-collections.js` | 学习者词书目录 | 动态写入约 10 处；词书渲染、加载、详情、词汇列表、开始训练 |
| `js/statistics.js` | 统计内容 | 动态写入约 2 处；统计加载、分布渲染 |
| `js/changelog.js` | 设置页更新日志 | 动态写入约 5 处；更新日志加载和列表渲染 |
| `js/admin-exam-collections.js` | 词书管理 | 动态写入约 2 处；去重、词汇渲染、CSV 解析、列表加载、编辑模式 |
| `js/admin-reading.js` | 阅读管理词汇编辑器 | 动态写入约 5 处；增加/刷新词汇行、读写词汇、编辑/删除列表 |
| `js/admin-changelog.js` | 更新日志审核 | 动态写入约 2 处；编辑器、草稿保存、删除、发布、撤回 |
| `js/admin-ai-access.js` | AI 访问口令管理 | 通过现有 ID 控件执行状态检查和口令保存 |
| `js/auth-nav.js` | 认证状态导航 | 动态写入约 4 处；处理登录态导航和退出交互 |
| `js/brand-loader.js` | 品牌与吉祥物 | 动态写入约 10 处；操作 Header、h1、mascot 节点 |
| `js/ai-assistant.js` | AI 助手浮层 | 动态写入约 2 处；处理点击与键盘事件 |

“动态写入约 N 处”是源码中 `innerHTML`、`insertAdjacentHTML`、`createElement` 的静态命中数，不等于最终生成节点数量。

### 11.3 CSS 实际加载分布与初步风险

- 17 个 HTML 页面都引用 `css/card-surfaces.css?v=20261221-borderless1`，但该文件并非所有页面最后一个资源（脚本通常位于后部；CSS 本身在各页样式列表末端）。需要进一步检查页面内联 style 和运行时注入样式。
- 多数学习者页面共享 `style.css`、`theme.css`、`brand-ip.css`、`site-polish.css`、`ui-system.css`、`card-surfaces.css`；功能页再加载对应专属 CSS。
- `welcome.html` 是明显例外：仅加载 `landing.css` 和 `card-surfaces.css`，不走常规学习系统样式栈。
- `reading.html` 已有独立 `css/reading.css` 与 `js/reading.js`；页面内联 CSS/JS 已抽离（PR #27），资源顺序保持原位。
- `admin-exam-collections.html` 已改为加载 `admin-shared.css` 与 `admin-exam-collections.css`；`admin-reading.html` 加载 `admin-shared.css` 与 `admin-reading.css`。公共表单/词汇编辑器样式已从阅读专属文件中抽出（PR #21）。
- 初步规则规模：`style.css` 约 449 个选择器命中、11 个 !important；`theme.css` 约 480 个选择器命中、550 个 !important；`brand-ip.css` 约 154 个选择器命中、16 个 !important；`site-polish.css` 约 144 个选择器命中、4 个 !important；`ui-system.css` 约 355 个选择器命中、27 个 !important。统计为粗略正则提取，需用 CSS parser 精确化。
- `card-surfaces.css` 当前仅约 6 个大选择器组、4 个 !important。其泛化属性选择器覆盖面较广，必须审计表单、管理面板和嵌套卡片是否被误伤。
- `daily-content.css` 有约 65 个 !important，需重点确认是否承担了首页精选卡片的单一视觉责任，避免与 `ui-system.css` 的通用精选词规则竞争。
- `study-immersive.css` 有约 24 个 !important；与 `study-enhancements.css` 的责任边界需按组件逐项确认。
- 管理员公共表单/词汇编辑器由 `admin-shared.css` 承担；`admin-reading.css` 与 `admin-exam-collections.css` 只负责各自页面特有模块。

### 11.4 本轮发现的需要纠正/继续核实事项

1. 阅读页原先将渲染与加词逻辑写在 HTML 内联脚本中；已通过 PR #27 抽取为 `js/reading.js`，样式抽取为 `css/reading.css`。
2. `import.html` 的会话门禁已抽取到 `js/import-page.js`，与 `vocabulary.js` 的导入逻辑保持分离。
3. `study-session.html` 和 `study.html` 共用 `study.js`，但通过页面 DOM/状态承担不同职责；应继续拆分学习设置与会话控制的责任边界。
4. 多个页面的 CSS 版本 query 不一致（例如 theme.css、brand-ip.css、auth-nav.js、settings.js、study.js）；必须记录版本差异，确认是否为有意回滚或遗留缓存参数。
5. 当前已确认的仅为静态资源引用和源码线索；尚未执行浏览器 DOM 快照、computed styles、交互流程或 RLS 实测。

### 11.5 P1 完成标准更新

- [x] 17 个页面静态 ID/class/标题初盘
- [x] 17 个页面 CSS/JS 外部资源引用初盘
- [x] 阅读页与导入页内联脚本存在性确认
- [x] 主要 JS 动态写入与事件类型初盘
- [ ] 逐个页面完整重建动态 DOM 层级与状态分支
- [ ] 对所有内联脚本逐行归属和迁移风险核查
- [ ] 浏览器运行时 DOM 与元素树核验


## 12. P1 动态 DOM 与页面内部责任补充（2026-12-21）

本节基于 `main` 分支本轮实际回读的 HTML 与 JS 源码。已核实页面：`reading.html`、`import.html`、`study.html`、`study-session.html`、`exam-collections.html`、`admin-exam-collections.html`；JS：`js/study.js`、`js/vocabulary.js`、`js/exam-collections.js`、`js/admin-exam-collections.js`。这是源码级责任追踪，不是浏览器运行时 DOM 或视觉验收。

### 12.1 本轮页面内部元素树（含动态节点）

#### `reading.html` — 每日阅读详情

```text
reading.html
└── .reading-page
    ├── .site-header                         [brand-loader.js 注入品牌内容]
    └── #reading-article                     [内联脚本唯一负责文章主体]
        ├── 来源 / 发布日期 / 标题
        ├── .reading-summary                 [summary_zh 有值时显示]
        ├── .reading-body[lang=fr]            [content_fr]
        ├── .reading-vocab（有词汇时）
        │   └── .reading-vocab-list
        │       └── .reading-vocab-item × N
        │           ├── 词条 / 中文释义
        │           ├── .vocab-example（可选）
        │           ├── .vocab-translation（可选）
        │           └── .reading-vocab-actions
        │               ├── .reading-category
        │               ├── .reading-level
        │               ├── .reading-add-button
        │               └── .reading-vocab-status[aria-live]
        └── 来源链接（source_url 有值时）
```

- **DOM/数据责任：** `js/reading.js`（约 5.7K 字符），读取 URL 的 `id`，查询 `daily_readings` 中已发布文章；生成文章、词汇条目、类别/级别选择器和添加按钮。
- **交互责任：** `js/reading.js` 中的 `addWordToLibrary`、`showLogin`；读取当前会话，检查个人 `vocabulary` 重复词，必要时插入词条，再写入 `vocabulary_category_links`。
- **样式候选：** `css/reading.css` 负责阅读正文、摘要、词汇注释和加词控件；共享 Header/主题/卡片表面仍由全局 CSS 提供，尚未通过 computed style 完成最终视觉责任验收。
- **异常/空状态：** 缺少 id、查询失败或文章不存在时，脚本在文章根容器输出不可用提示；无词汇时不创建词汇区；登录失效、类别未选、重复词、写入失败分别更新状态提示。
- **架构判断：** 页面结构留在 HTML，业务逻辑与专属样式已拆到独立资源；后续需进行浏览器交互和视觉回归。

#### `import.html` — 个人词汇导入

```text
import.html
├── Header / 学习进度 / 主导航
└── .import-container
    ├── 手动新增卡片
    │   └── #new-word / #new-meaning / #new-category / #new-level / #add-word-btn
    ├── 文件导入卡片
    │   └── #file-upload（.xlsx / .csv）
    ├── 格式说明卡片
    └── 导入历史卡片
        └── .history-empty（静态初始空态；动态历史待核实）
    └── #import-comic-overlay（vocabulary.js 按需创建）
        └── .comic-feedback[role=dialog]
            ├── .comic-feedback__icon
            ├── .comic-feedback__close
            ├── .comic-feedback__title
            └── .comic-feedback__detail（有消息时）
```

- **认证责任：** `js/import-page.js` 在页面加载时调用 `lexiqueAuth.getSession()`；无会话或异常时重定向 `auth.html?redirect=import.html`。脚本保持原位置，位于 `auth-nav.js` 后、`storage.js` 前。
- **导入/词库交互责任：** `js/vocabulary.js` 负责手动新增、重复检测、词汇写入、分类关联及词库相关渲染；文件解析和保存需继续逐函数核对。其 `showComicFeedback` 会动态创建全屏反馈层和 dialog。
- **第三方依赖：** 页面加载 XLSX CDN；文件输入 accept 为 `.xlsx,.csv`。实际文件类型校验、大小限制及 CSV/XLSX 解析边界仍需单独验证。
- **责任区分：** 内联脚本只做页面访问前的会话门禁，不等同于数据写入权限；最终安全边界必须由数据库 RLS/服务端校验保证。

#### `study.html` — 学习任务设置

```text
study.html
├── Header / 学习进度 / 主导航
└── .study-container
    └── .study-launch-panel
        ├── 标题 / 说明 / 序号与标签
        └── #study-setup
            ├── #study-mode
            ├── #study-focus
            ├── #study-category
            ├── #study-count
            ├── #start-study-btn
            └── #study-load-message
```

- **JS 责任：** `js/study.js` 在设置页读取四个控件值，形成 `sessionConfig`，写入 `sessionStorage.lexique_study_session`，然后跳转 `study-session.html`。
- **状态：** 分类选项由学习词汇数据动态填充；加载、无可学习词汇和启动失败状态由同一脚本更新。
- **重要边界：** 设置页和会话页共用同一个 706 行左右的 `study.js`，但前者负责配置/启动，后者负责会话状态机。当前是同文件内通过 `body.dataset.studyPage` 区分，不应误认为两页拥有完全相同的 DOM 或交互。

#### `study-session.html` — 学习会话

```text
study-session.html
├── .study-immersive-shell
│   ├── .immersive-topbar（退出 / 品牌 / 会话标签）
│   ├── #study-load-message
│   └── #study-session
│       ├── 会话进度 / 当前词汇级别与分类
│       ├── #mode-flashcards
│       │   ├── #study-card-front / #study-word / #reveal-answer-btn
│       │   └── #study-card-back / #study-meaning / #flashcard-feedback
│       ├── #mode-choice
│       │   ├── #choice-target-word
│       │   ├── #choice-options（JS 动态生成按钮）
│       │   └── #choice-feedback
│       ├── #mode-recall
│       │   ├── #recall-meaning
│       │   ├── #recall-answer-form / #study-answer / #check-answer-btn
│       │   └── #recall-feedback / #recall-correct-answer
│       ├── #mode-listening
│       │   ├── #study-audio-btn / 音频提示、状态、来源
│       │   ├── #listening-options（JS 动态生成按钮）
│       │   └── #listening-feedback / 正确答案
│       └── #study-rating（Again / Hard / Good / Easy）
└── #study-complete
    ├── 完成摘要 / 准确率 / 复习数 / 用时
    └── #study-again-btn
```

- **JS 责任：** `js/study.js` 控制四种模式面板显隐、队列和当前词、选项生成、答案判断、音频准备/缓存/来源归属、熟练度评分、完成页和退出路由。
- **状态与持久化：** 会话配置从 `sessionStorage.lexique_study_session` 读取；个人词汇和复习状态加载、评分保存及会话完成逻辑均在 `study.js`。词书训练通过配置中的 `collectionId` 区分，完成摘要明确提示词书专属会话不修改个人 Library。
- **动态节点：** 选择题/听力选项由脚本创建 button 和内部 span；音频来源/许可链接由脚本创建；这些节点不在 HTML 初始结构中。
- **事件：** 设置启动、答案揭示、听力播放、回忆表单提交、退出、再次学习、评分按钮和键盘快捷键均在 `study.js` 绑定。
- **责任风险：** 一个脚本同时负责设置页与沉浸会话页；后续重构应先建立共享状态/数据层与两个页面控制器的边界，不要直接拆文件而未验证初始化顺序。

#### `exam-collections.html` — 学习者词书目录与详情

```text
exam-collections.html
├── Header / 主导航
└── .exam-page
    ├── .exam-hero（标题、介绍、标签、装饰插画）
    ├── .exam-toolbar
    │   ├── 词书数量
    │   └── 级别筛选 / 类型筛选 / 搜索
    ├── .exam-catalog-layout
    │   ├── #exam-collection-grid
    │   │   └── .exam-book-card × N（JS 生成）
    │   │       ├── 类型 / 级别 / 标题 / 副标题 / 描述 / 出版社
    │   │       └── 详情入口 / 开始训练入口
    │   └── 侧栏学习路径说明 / 个人词库入口
    ├── #exam-detail[hidden]
    │   ├── 标题 / 描述 / 关闭按钮 / 词数
    │   ├── 词汇搜索
    │   ├── #exam-word-list
    │   │   └── .exam-word-row × N（JS 生成）
    │   └── 分页 / 状态
    └── #exam-page-status
```

- **JS 责任：** `js/exam-collections.js` 负责多语言文案、公开词书读取、筛选、搜索、卡片模板、详情加载、词汇分页和登录后的整本词书训练。
- **状态分支：** 目录加载中、读取失败、无已发布词书、筛选无结果；详情加载中、读取失败、词书无词汇、搜索无匹配；未登录训练重定向。
- **数据边界：** 目录查询 `exam_collections` 中已发布词书；详情从 `exam_collection_words` 读取对应词书词汇。具体 RLS 与公开可读策略仍列入 P4。

#### `admin-exam-collections.html` — 管理员词书创建与管理

```text
admin-exam-collections.html
├── Header / 主导航
└── .admin-page
    ├── #admin-gate / #admin-status
    └── #admin-workspace[hidden]
        ├── #collection-home
        │   ├── #choose-create
        │   └── #choose-manage
        ├── #collection-editor[hidden]
        │   ├── 创建/编辑模式标签与标题
        │   ├── #collection-form（词书元数据、发布状态）
        │   ├── 词汇编辑器
        │   │   ├── 手动添加 / CSV 文件导入
        │   │   ├── 搜索 / 数量 / 分页
        │   │   └── #book-vocab-editor
        │   │       └── .vocab-editor-row × 当前页词汇（JS 生成）
        │   │           └── 8 个字段输入 + 删除按钮
        │   └── 保存 / 新建 / 返回 / 状态消息
        └── #collection-manager[hidden]
            └── #collection-list
                └── .admin-book-row × N（JS 生成）
                    └── 编辑 / 发布或撤回
```

- **JS 责任：** `js/admin-exam-collections.js` 负责管理员邮箱检查、工作区门禁、创建/管理/编辑模式切换、词书回填、CSV 解析、词汇分页和字段编辑、保存及发布状态切换。
- **动态节点：** 词汇行每行含 French word、Chinese meaning、English meaning、French definition、Part of speech、Topic、French example、Example translation；管理列表每条有 Edit 与 Publish/Unpublish。
- **状态分支：** Supabase 不可用、未授权、加载失败、空词书列表、空词汇列表、搜索无结果、CSV 无有效行、保存/发布失败或成功。
- **重要发现：** 页面模式切换已由 `showMode` 控制，HTML 中三个工作区分别隐藏；词汇行由 JS 动态生成。此处是页面元素树必须包含的动态内容，不能只记录静态表单 ID。

### 12.2 本轮责任矩阵增补

| 页面元素/功能 | HTML/DOM 来源 | 行为/数据责任 | CSS 候选/待核实项 | 结论 |
|---|---|---|---|---|
| 阅读文章、摘要、词汇注释与加词控件 | `reading.html` 的 `#reading-article` | `js/reading.js` | `css/reading.css` + 全局主题/表面层 | 已抽离内联资源；浏览器验收待完成 |
| 导入反馈弹层 | 初始不存在，`vocabulary.js` 动态创建 | `js/vocabulary.js` | `comic-feedback*` 对应样式需追踪 | 动态 DOM 已定位 |
| 导入页认证门禁 | `import.html` 引入 `js/import-page.js` | `lexiqueAuth.getSession` | 无独立视觉组件 | 已抽离；仅前端路由门禁，不构成 RLS |
| 学习设置 | `study.html` 静态表单 | `js/study.js` | `study-enhancements.css` 等待 computed style 核实 | 与会话页共用脚本 |
| 会话模式/选项/评分/完成 | `study-session.html` 静态容器 + JS 生成选项 | `js/study.js` | `study-enhancements.css`、`study-immersive.css` | 行为责任已定位，视觉唯一负责人未确认 |
| 学习者词书卡片/词条 | 静态容器 + `js/exam-collections.js` 模板 | `js/exam-collections.js` | `exam-collections.css` | 动态状态已初步还原 |
| 管理员词汇编辑行/词书列表 | 静态容器 + `js/admin-exam-collections.js` 模板 | `js/admin-exam-collections.js` | `admin-shared.css`（共用编辑器基础）+ `admin-exam-collections.css`（词书分页/列表） | 已解除对阅读专属 CSS 的依赖；视觉待浏览器验收 |

### 12.3 本轮明确的架构问题与下一步

1. 阅读页已抽离为 `js/reading.js` 与 `css/reading.css`；后续需验证登录跳转、重复词处理、分类关联和异常状态。
2. `import.html` 的认证门禁与 `vocabulary.js` 的导入功能分属不同层；应分别追踪会话门禁和数据写入授权，不把前端重定向视为安全控制。
3. `study.js` 同时承担设置页和会话页；应进一步拆分“会话配置/加载数据/学习状态机/页面 DOM 控制器”的职责边界。
4. `exam-collections.js` 和 `admin-exam-collections.js` 各自动态生成列表，后续应把加载、空态、错误态、分页和行模板纳入页面元素树及 CSS 责任矩阵。
5. 本轮只完成源码静态追踪。**尚未完成**浏览器运行时 DOM 快照、computed styles、交互实测、移动端/主题回归、Supabase RLS 验证；不得将本节视为 P1 全部完成。

### 12.4 本轮变更记录

| 日期 | 变更编号 | 页面/元素 | 责任文件 | 变更内容 | 分支/PR/Commit | 验证 | 状态 |
|---|---|---|---|---|---|---|---|
| 2026-12-21 | P1-DOM-02 | 阅读、导入、学习设置/会话、学习者词书、管理员词书 | 6 个 HTML、4 个 JS | 补充逐页动态元素树、状态分支和行为责任定位 | `docs/p1-dynamic-dom-audit-20261221`（待 PR） | main 源码回读；未做浏览器验证 | 静态追踪已完成，P1 未完成 |


## 13. P1 其余页面与共享动态组件追踪（2026-12-21）

本节继续基于 `main` 分支源码回读，覆盖其余 11 个页面及公共 JS。页面静态结构与脚本入口均来自实际文件；动态节点依据 JS 模板/DOM API 初步还原。浏览器运行时快照和样式计算仍未执行。

### 13.1 逐页内部元素树

#### `index.html` — 首页仪表盘

```text
index.html
├── Header / 学习进度（4 项）
├── 主导航
└── main-content
    ├── .learning-goals
    │   ├── Daily goal：目标值 / 完成值 / 进度轨道 / 说明
    │   ├── Weekly goal：目标值 / 完成值 / 进度轨道 / 说明
    │   └── Monthly goal：目标值 / 完成值 / 进度轨道 / 说明
    ├── .featured-word
    │   └── #daily-featured-word
    │       ├── 等级 / 主题 / AI 推荐理由（条件显示）
    │       ├── 单词 / 音标 / 词性 / 释义
    │       ├── 法语例句 / 例句翻译
    │       ├── 发音按钮
    │       └── 分类选择 / 级别选择 / 加入个人词库 / 状态
    ├── 每日阅读 #daily-reading-entry
    │   ├── 来源 / 级别日期 / 标题 / 摘要
    │   └── 站内阅读入口
    └── 每日听力 #daily-listening-entry
        ├── 来源 / 级别日期 / 标题 / 摘要
        └── audio / 节目链接 / 文字稿链接（按数据条件）
```

- **进度与目标：** `js/app.js` 更新 Header 进度指标与 Daily/Weekly/Monthly 目标；目标数在脚本中定义为 daily 20、weekly 140、monthly 600，需继续核对其与用户设置/产品口径的一致性。
- **每日内容：** `js/daily-content.js` 负责 AI 每日精选词、个人弱词复习状态读取、共享阅读内容读取与三个区域渲染。个人复习算法结果保留为独立变量，不再覆盖共享每日精选词。
- **品牌与助手：** `brand-loader.js` 注入五福；`ai-assistant.js` 在认证后初始化悬浮助手。
- **状态：** AI 服务不可用时回退平台精选词；登录状态影响个性化数据读取和加词操作；阅读/听力暂无已发布内容时显示准备中/空状态。
- **样式候选：** 首页额外加载 `daily-content.css`、`home-goals.css`；精选词、目标进度的视觉唯一负责人仍需与公共 `ui-system.css` 逐项比较。

#### `library.html` — 个人词库

```text
library.html
├── Header / 学习进度 / 主导航
└── .library-container
    └── .library-layout
        ├── .library-sidebar
        │   └── #library-category-list
        │       └── 分类项 × N（JS 动态生成/更新）
        └── .library-content
            ├── #library-search
            ├── #word-count
            ├── #word-list
            │   ├── .word-row × 当前页词汇
            │   │   ├── 单词 / 释义 / 序号
            │   │   └── 行操作（编辑/删除等，以 JS 实际模板为准）
            │   └── .library-empty-state（无词或搜索无结果）
            └── #library-pagination（上一页 / 页码 / 下一页）
```

- **责任：** `js/vocabulary.js` 负责分类/词库加载、搜索、筛选、分页、行节点创建和相关交互；`js/storage.js` 提供词汇/进度数据访问基础；`js/app.js` 更新顶部进度。
- **状态：** 空词库、当前分类无词、搜索无匹配、分页边界；具体编辑/删除写入路径需结合该脚本剩余函数与 Supabase RLS 继续追踪。
- **CSS：** 页面加载公共 CSS 栈，无单独 library 专属 CSS；`style.css` 与 `ui-system.css` 的词行规则需列入冲突审计。

#### `statistics.html` — 个人学习统计

```text
statistics.html
├── Header / 学习进度 / 主导航
└── .statistics-main
    ├── 标题 / 当前级别
    ├── .statistics-overview
    │   ├── 总词汇量
    │   ├── 已掌握词汇
    │   └── 目标完成率 / 进度条
    ├── 级别分布区
    │   └── .statistics-breakdown（JS 生成分布行）
    ├── 分类分布区
    │   └── .statistics-breakdown（JS 生成分布行）
    ├── 今日复习 / 今日掌握 / 连续学习指标
    └── #statistics-message（错误/状态）
```

- **责任：** `js/statistics.js` 通过 `getVocabulary()`、`getUserProgress()` 计算总量、掌握量、目标比例、级别和分类分布；分布条形行动态写入容器。
- **空状态：** 无词汇时输出 `.statistics-empty`；加载失败时更新统计提示。
- **注意：** 统计页没有独立图表库引用，当前是 DOM/CSS 分布条，不应在责任矩阵中误记为图表插件。

#### `settings.html` — 设置、外观与更新日志

```text
settings.html
├── Header / 学习进度 / 主导航
└── .settings-page
    └── .settings-layout
        ├── .settings-sidebar
        │   └── .settings-tab × 7
        │       ├── appearance
        │       ├── language
        │       ├── display
        │       ├── learning
        │       ├── library
        │       ├── updates
        │       └── about（需按实际 HTML 重新确认标签数量/映射）
        └── .settings-content
            ├── #appearance：主题 / 强调色 / 英法中文字体
            ├── #language：语言选择
            ├── #display：显示偏好
            ├── #learning：学习偏好
            ├── #library：词库偏好
            ├── #updates：#release-notes-list / 管理员入口
            └── #about：版本 / 词汇数量
```

- **交互责任：** 页面内联脚本负责 tab 与 panel 的 active 切换；`js/settings.js` 负责主题、强调色、字体、语言等偏好应用与持久化；`js/changelog.js` 负责公开更新日志列表。
- **注意：** 静态提取到的 tab 与 panel 通过 `data-tab` 与 panel `id` 配对；`settings-tabs.js` 仅负责 active 状态切换，`settings.js` 负责偏好持久化。实际点击和键盘行为仍待浏览器验收。

#### `auth.html` — 登录与注册

```text
auth.html
├── Header / 品牌
└── .auth-page
    ├── .auth-panel
    │   ├── .auth-tabs（登录 / 注册）
    │   ├── #login-form（邮箱 / 密码 / 忘记密码）
    │   ├── #signup-form（邮箱 / 密码）
    │   ├── #resend-confirmation
    │   └── #auth-message[aria-live]
    └── 返回首页
```

- **责任：** `auth-page.js` 处理登录、注册、忘记密码、重发确认邮件与认证后跳转；`auth-redirect.js` 解析同源白名单目标；`supabase.js` 提供认证客户端并保留邮箱验证回跳参数；`auth-nav.js` 负责 Header 登录状态。
- **安全相关观察：** 登录回跳由 `auth-redirect.js` 白名单控制，必须同源且位于 LEXIQUE 项目路径内；不合法目标回退到 `index.html`。阅读详情允许保留 `id` 查询参数；`study-session.html` 不作为外部回跳目标，仍通过 sessionStorage 配置启动。
- **状态：** 登录失败、邮箱未验证、用户已存在、密码不符合要求、重发邮件、认证成功等状态通过状态区域显示。

#### `auth-callback.html` — 邮箱确认/认证回调

```text
auth-callback.html
├── Header / 品牌
└── .callback-panel
    ├── #callback-title
    ├── #callback-message
    └── #callback-link（失败时显示）
```

- **责任：** HTML 内联脚本读取 query/hash 中的错误信息、token_hash/type 或 PKCE code；调用 `verifyOtp`、`getSession` 或 `exchangeCodeForSession`；成功/失败后清理 URL 并更新状态。
- **状态：** URL 携带错误、验证失败、回调成功、无效/过期链接；需进一步核对成功后的实际重定向目标和 Supabase Dashboard 配置。

#### `welcome.html` — 公开欢迎页

```text
welcome.html
└── .landing-shell
    ├── .landing-nav（品牌 / 登录链接）
    ├── .hero
    │   ├── 标题 / 介绍 / CTA
    │   └── 五福插画 / 装饰贴纸
    ├── .trust-strip
    ├── #features
    │   └── .feature-grid / .feature-card × N
    ├── #path
    │   └── 学习路径 / 级别列表
    ├── .closing（CTA）
    └── .landing-footer
```

- **责任：** 静态 HTML；无本地 JS。样式由 `landing.css` 负责主页面结构，`card-surfaces.css` 提供卡片表面约束。该页面与学习系统常规 CSS 栈隔离。
- **状态：** 无客户端业务状态；CTA 目标和移动端导航需在导航树审计中继续核验。

#### `admin.html` — 管理员平台入口

```text
admin.html
├── Header / 主导航
└── .admin-hub
    ├── #hub-gate
    │   ├── 管理平台说明 / #hub-status
    │   └── #hub-login
    └── #hub-workspace[hidden]
        └── .hub-grid
            ├── 词书管理入口
            ├── 阅读管理入口
            ├── AI 访问管理入口
            └── 更新日志管理入口
```

- **责任：** HTML 内联脚本使用 `lexiqueAuth.getUser()` 检查当前用户邮箱；符合管理员账号才隐藏 gate、显示 workspace。入口卡片为静态链接；品牌由 `brand-loader.js` 注入。
- **权限边界：** 管理员入口的前端邮箱判断只控制 UI；各子页面还需要独立校验，数据库写操作必须由 RLS/服务端授权兜底。

#### `admin-reading.html` — 每日阅读内容管理

```text
admin-reading.html
├── Header / 主导航
└── .admin-page
    ├── #admin-gate / #admin-status
    └── #admin-workspace[hidden]
        ├── #reading-form
        │   ├── 标题 / 日期 / 多语言标题
        │   ├── 级别 / 主题 / 法语正文 / 中文摘要
        │   ├── #vocab-editor
        │   │   └── .vocab-editor-row × N（JS 创建）
        │   │       ├── 法语词 / 中文释义
        │   │       ├── 法语例句 / 中文翻译
        │   │       └── 删除按钮
        │   ├── 来源名称 / 来源标题 / 来源 URL / 发布状态
        │   └── 保存 / 重置 / 状态
        └── #reading-list
            └── .admin-reading-row × N（JS 创建）
                └── 编辑 / 删除
```

- **责任：** `js/admin-reading.js` 负责管理员校验、词汇行增删与序号刷新、表单回填、文章列表、删除、插入/更新 `daily_readings`。
- **状态：** 无权限、词汇字段缺失、读取失败、空列表、保存失败/成功、删除确认与结果。
- **CSS：** 公共表单与词汇编辑器基础样式已迁移到 `admin-shared.css`；`admin-reading.css` 仅保留阅读列表、阅读词汇区等专属样式。

#### `admin-changelog.html` — 更新日志审核

```text
admin-changelog.html
├── Header / 主导航
└── .admin-page
    ├── #changelog-gate / #changelog-gate-message
    └── #changelog-workspace[hidden]
        ├── 发布规范说明
        ├── #refresh-release-notes
        ├── #pending-release-notes
        │   └── .release-review-card × N（JS 模板）
        │       ├── 状态 / 创建日期
        │       ├── 版本 / 类型 / 标题 / 摘要 / 详情编辑控件
        │       ├── GitHub 文件变更证据
        │       └── 保存草稿 / 删除 / 发布 / 撤回 / 状态
        └── #published-release-notes
            └── .release-review-card × N（JS 模板）
```

- **责任：** `js/admin-changelog.js` 负责管理员校验、读取 `release_notes`、审核卡片模板、版本/文案验证、保存、删除、发布、撤回。
- **状态：** 无权限、待审核为空、历史为空、加载失败、版本校验失败、各项操作成功/失败。

#### `admin-ai-access.html` — AI 专属访问管理

```text
admin-ai-access.html
├── Header / 主导航
└── .ai-access-page
    ├── #ai-access-denied（拒绝访问状态）
    └── #ai-access-workspace
        ├── #admin-token（管理员服务口令）
        ├── #check-status
        ├── #shared-password（学习者共享口令）
        ├── #save-password
        └── #ai-access-status
```

- **责任：** `js/admin-ai-access.js` 负责状态检查、保存口令等动作；请求发送至 `lexique-ai-trial` Edge Function，使用 `x-studio-action`、`x-studio-admin-token` 等请求头。
- **安全边界：** 前端输入的管理员服务口令只用于请求时传输；PR #41 将请求同时携带 Supabase 用户 JWT 与独立服务口令，Edge Function 后端同时验证 JWT 用户邮箱和服务端 Secret。当前已修改仓库源码，尚待合并和部署，生产函数在部署前仍是旧的 Secret-only 授权。

### 13.2 跨页面动态组件责任

| 组件 | 注入/渲染源 | 触发与状态 | 影响页面 |
|---|---|---|---|
| Header 账户状态 | `js/auth-nav.js` | 读取会话、登录/退出、管理员入口；动态创建 `.account-nav` | 加载该脚本的学习者/管理/认证页面 |
| 五福品牌 IP | `js/brand-loader.js` | 查找品牌标题并插入 mascot 图片；部分页面加载版本不同 | 加载 brand-loader 的页面 |
| AI 助手浮层 | `js/ai-assistant.js` + `css/ai-assistant.css` | 登录后显示 launcher；AI 专属口令验证；聊天消息、会话恢复、错误/过期状态 | 首页、词库、学习、导入、统计、设置等已接入页面 |
| 顶部学习进度 | `js/app.js` + `js/storage.js` | 读取个人进度，更新已学/复习/连续学习/级别 | 引用 app.js 的学习者页面 |
| 主题/字体 | `js/settings.js` + `css/theme.css` | localStorage 偏好、body data 属性与 CSS variables | 引用 settings.js 的页面 |
| 公开更新日志 | `js/changelog.js` + `css/changelog.css` | 读取已发布 `release_notes`，加载/空/错误状态 | 设置页 |
| 管理审核卡片 | `js/admin-changelog.js` | 按记录状态生成审核卡片与操作 | 更新日志管理页 |

### 13.3 新增的结构/责任风险

1. **内联资源抽离状态已更新：** PR #31 已将 `auth.html`、`auth-callback.html` 的页面 CSS/JS 抽离；PR #32 已进一步处理 `settings.html`、`admin.html`、`admin-ai-access.html`；main 回读确认三个页面均无内联 style/script 块。阅读页和导入页已分别于 PR #27、#29 完成抽离。
2. **共享组件跨页面注入：** `auth-nav.js`、`brand-loader.js`、`ai-assistant.js` 的动态 DOM 不能只出现在页面静态树中；必须作为跨页面子树纳入 CSS/JS 责任矩阵。
3. **共享资源缓存版本：** PR #34 已依据资源 Git 历史统一 `settings.js`、`auth-nav.js`、`brand-loader.js`、`brand-ip.css`、`site-polish.css` 的跨页 query 参数；17 页源码回读通过，浏览器网络缓存验证仍待完成。
4. **权限前端门禁重复：** 管理员 hub、词书管理、阅读管理、更新日志管理和 AI 访问管理各自有前端身份判断；必须继续比对账号判定逻辑、Edge Function 和数据库 RLS，不能把前端邮箱判断当成安全边界。
5. **设置 tab/panel 映射：** 当前静态提取显示设置分区与 tab 数据属性需要精确配对核验；后续要将隐藏/active 状态作为元素状态列出，而非只记录面板名称。

### 13.4 P1 静态追踪覆盖范围更新

- [x] 17 个 HTML 页面均已做静态结构与资源入口初盘。
- [x] 本轮补充阅读、导入、学习设置/会话、学习者词书、管理员词书的动态 DOM。
- [x] 本轮补充首页、词库、统计、设置、认证、回调、欢迎页及三类管理页的动态责任。
- [x] 已识别 Header、五福、AI 助手、学习进度、主题、更新日志等共享注入组件。
- [ ] 仍需完整核对所有页面 JS 动态模板和事件委托细节；PR #32 的内联资源抽离已合并并回读 main。
- [ ] 仍需浏览器运行时 DOM 快照、computed styles 和真实交互验证。
- [ ] 仍需完成 CSS 唯一责任源、冲突图、Supabase 表/RLS 与角色数据流。
- [ ] 仍需桌面/手机、亮/暗主题、四种强调色回归。

### 13.5 本轮变更记录

| 日期 | 变更编号 | 页面/元素 | 责任文件 | 变更内容 | 分支/PR/Commit | 验证 | 状态 |
|---|---|---|---|---|---|---|---|
| 2026-12-21 | P1-DOM-03 | 首页、词库、统计、设置、认证/回调、欢迎、管理阅读/日志/AI访问 | 11 个 HTML、9 个 JS | 补齐其余页面内部元素树、共享动态组件及状态责任 | `docs/p1-dynamic-dom-audit-20261221` / PR #14 | main 源码回读；待分支文档回读 | 静态追踪已补充，P1 未完成 |


## 14. 2026-12-21 页面 CSS 责任清理与合并记录

本节记录 PR #15–#21 的已合并改动。它们以“删除已被后加载统一规则覆盖的重复声明、明确专属/共享 CSS 责任、修复缓存版本不一致”为目标；没有宣称完成浏览器视觉验收。

### 14.1 已合并变更

| PR | 页面/范围 | 文件 | 责任调整/改动 | 合并 commit | 验证状态 |
|---|---|---|---|---|---|
| #15 | 首页学习目标区 | `css/home-goals.css` | 删除被 `card-surfaces.css` 覆盖的目标卡片边框/阴影声明；布局、进度、排版仍由 home-goals 负责 | `4406ea3` | 静态回读通过 |
| #16 | 首页每日精选词卡片 | `css/style.css` | 删除失效的基础/暗色表面声明，保留手机端内边距 | `9274d0e` | 静态回读通过 |
| #17 | 个人词库行 | `css/theme.css` | 删除旧漫画式 `.word-row` 边框和硬阴影，保留间距、圆角、hover 位移/背景 | `ee9b767` | 静态回读通过 |
| #18 | 首页精选词标题标签 | `css/theme.css` | 删除残留硬黑阴影，保留标题标签布局与字重 | `03b914b` | 静态回读通过 |
| #19 | 16 个页面 | 16 个 HTML | 统一 `theme.css?v=20261221-theme-refresh1`；welcome 不加载 theme.css，未改 | `faf8a2c` | 17 页逐一回读通过 |
| #20 | 学习会话四种模式面板 | `css/study-immersive.css` | 删除被统一卡片层覆盖的 `.mode-panel` 边框/阴影声明 | `2e804bd` | 静态回读通过 |
| #21 | 管理员阅读/词书页面 | 新增 `css/admin-shared.css`；更新两页 HTML 与 `admin-reading.css` | 抽出共享管理表单和词汇编辑器样式；词书页不再依赖阅读专属 CSS | `c4eda0b` | 四个文件回读及依赖检查通过 |
| #23 | 管理员阅读/词书页面 | `css/admin-shared.css`, `css/admin-exam-collections.css` | 删除已由 `card-surfaces.css` 接管的 `.admin-panel`、`.collection-mode-card` 边框/阴影声明 | `73ec0c3` | 分支源码回读与选择器覆盖检查通过 |
| #25 | 学习者词书目录 | `css/exam-collections.css` | 移除已由共享卡片层接管的边框与书卡阴影声明；保留 hero/detail 软阴影与书卡 hover 位移 | `dd184da` | 选择器覆盖与保留规则静态检查通过 |
| #27 | 每日阅读页 | 新增 `css/reading.css`、`js/reading.js`；更新 `reading.html` | 抽离页面内联样式与文章/词汇加词控制器，保持 CSS/JS 加载顺序 | `39d2fd8` | 3 个文件回读；无内联块；资源顺序与关键逻辑标记检查通过 |
| #29 | 个人词汇导入页 | 新增 `js/import-page.js`；更新 `import.html` | 抽离页面级登录门禁，保留原脚本位置（auth-nav 后、storage 前）与重定向行为 | `9937437` | 2 个文件回读；无内联脚本；原始脚本顺序与会话逻辑检查通过 |
| #31 | 登录/注册与认证回调 | 新增 `css/auth.css`、`js/auth-page.js`、`css/auth-callback.css`、`js/auth-callback.js`；更新两个 HTML | 抽离认证页面样式与认证/回调控制器 | `b3c249c` | main 回读确认两个页面无内联 style/script；浏览器认证流程待回归 |
| #32 | 设置、管理员入口、AI 访问管理 | 新增 `js/settings-tabs.js`、`css/admin-hub.css`、`js/admin-hub.js`、`css/admin-ai-access.css`；更新三个 HTML | 抽离剩余设置/管理页面内联脚本与样式 | `4911a10` | main 回读确认三个页面无内联 style/script；浏览器交互与视觉待回归 |

### 14.2 当前初步 CSS 责任归属

| 页面/组件 | 主要责任源 | 明确不再承担的责任 |
|---|---|---|
| 首页学习目标布局/进度 | `home-goals.css` + `js/app.js` | 不再声明卡片边框/阴影 |
| 首页精选词内容与强调色 | `daily-content.css` + `js/daily-content.js` | `style.css` 不再保留旧卡片基础/暗色表面规则 |
| 全站卡片描边/阴影约束 | `card-surfaces.css` | 各页面功能 CSS 不应重复声明同一表面属性 |
| 个人词库动态词行 | `js/vocabulary.js` 生成；`theme.css` 负责词行间距/圆角/交互状态；`card-surfaces.css` 负责边框/阴影约束 | `theme.css` 不再为词行声明漫画式硬阴影 |
| 学习会话模式面板 | `study-immersive.css` 负责布局/内容排版；`card-surfaces.css` 负责表面约束 | `study-immersive.css` 不再声明面板边框/阴影 |
| 管理员共享表单/词汇编辑器 | `admin-shared.css` | 阅读页专属 CSS 不再作为词书页共享依赖 |
| 管理阅读专属列表/容器 | `admin-reading.css` | 不再承担通用管理框架和通用词汇编辑器 |
| 管理词书专属模式/列表/分页 | `admin-exam-collections.css` | 不依赖 `admin-reading.css` |
| 管理员入口卡片/门禁布局 | `admin-hub.css` | 不承担公共 Header/导航样式 |
| 每日阅读页面 | `js/reading.js` 负责查询/渲染/加词；`css/reading.css` 负责正文/摘要/词汇注释/加词控件 | 不再由 HTML 内联脚本/样式承担 |
| 个人词汇导入页面 | `js/import-page.js` 负责页面会话门禁；`js/vocabulary.js` 负责词汇/文件导入 | 门禁与词汇业务逻辑分离；前端门禁不替代 RLS |
| 学习者词书目录卡片/详情 | `exam-collections.css` 负责布局、排版、响应式与内部列表；`card-surfaces.css` 负责统一边框/书卡阴影约束 |

### 14.3 验收边界与未完成项

- [x] PR #14 架构文档已合并；PR #15–#21 已逐项合并。
- [x] 目标页 HTML/CSS 文件均已从对应分支回读；资源版本参数在 17 页中核验。
- [x] 管理员共享样式已从阅读专属 CSS 中抽离。\n- [x] 管理员面板与模式卡片的边框/阴影责任已统一交给 `card-surfaces.css`（PR #23）。
- [ ] 尚未在真实浏览器检查亮/暗主题、四种强调色、桌面/移动端 computed styles。
- [ ] 尚未验证 GitHub Pages 部署后的缓存刷新效果。
- [~] 已完成六个共享 CSS 文件的 selector/property 初筛；学习页、管理员页完整高特异性 `!important` 冲突图和 computed styles 仍未完成。
- [ ] 尚未完成 RLS、Edge Function 和管理员角色回归。

**禁止把上述静态源码验证写成页面视觉验收通过。**


## 15. 认证与剩余管理/设置页面资源抽离（2026-12-21）

### 15.1 已合并认证资源抽离（PR #31）

- `auth.html` 使用 `css/auth.css` 与 `js/auth-page.js`；`auth-callback.html` 使用 `css/auth-callback.css` 与 `js/auth-callback.js`。
- main 回读确认两个认证页面当前均无内联 `<style>` 或业务 `<script>` 块。
- 认证页面业务责任已从 HTML 内联代码迁移到对应独立文件；认证流程、回调流程和权限安全仍需独立功能/配置回归。

### 15.2 已合并资源抽离（PR #32）

| 页面元素 | 页面 | 新责任文件 | 保留的职责边界 | 验证状态 |
|---|---|---|---|---|
| 设置侧栏 tab 与内容面板 active 状态 | `settings.html` | `js/settings-tabs.js` | 只负责 tab/panel 切换；偏好持久化继续由 `js/settings.js` 负责 | [x] PR #32 合并；main 回读通过 |
| 管理员入口布局、门禁区与管理卡片 | `admin.html` | `css/admin-hub.css` | 只负责该页 hub 样式，不接管公共 Header/导航 | [x] PR #32 合并；main 回读通过 |
| 管理员身份检查、工作区显隐 | `admin.html` | `js/admin-hub.js` | 保留原邮箱判断与提示行为；前端判断不构成安全边界 | [x] PR #32 合并；main 回读通过 |
| AI 访问管理页面局部样式 | `admin-ai-access.html` | `css/admin-ai-access.css` | 页面样式外置；分隔线内联样式改为类选择器 | [x] PR #32 合并；main 回读通过 |

### 15.3 本轮尚未完成的验证

- [x] PR #32 已合并；main 回读确认三页资源引用和内联块数量。
- [ ] 浏览器测试设置 tab/panel 映射、键盘操作与所有设置持久化行为。
- [ ] 测试管理员入口登录、非管理员拒绝、管理员工作区显示和子页面直接访问。
- [ ] 测试 AI 访问页在亮/暗主题、四种强调色和窄屏下的可读性。
- [ ] 继续核对所有页面资源版本 query 参数，区分有意版本冻结与缓存遗漏。



## 16. Supabase 数据关系与权限基线（2026-12-21）

本节依据当前 Supabase 项目 `LEXIQUE` 的实时 schema、`pg_policies`、表级 ACL、Edge Function 部署清单与源码回读整理。它是数据库静态权限基线，不代表匿名/普通用户/管理员真实登录态的端到端测试已经完成。

### 16.1 页面元素到数据表的关系

| 页面/功能元素 | 数据表 | 读写路径 | 权限边界 |
|---|---|---|---|
| 个人词库列表、搜索、编辑、删除 | `vocabulary` | `js/vocabulary.js`、`js/storage.js` | RLS：`auth.uid() = user_id` |
| 个人词库分类与多对多关联 | `vocabulary_categories`、`vocabulary_category_links` | 词库/分类管理脚本 | 分类表公开读取；关联表通过所属 `vocabulary.user_id` 校验当前用户 |
| 学习进度、每日目标 | `user_progress` | `js/app.js`、学习会话流程 | RLS：当前用户只能管理自己的 `user_id` 行 |
| 闪卡复习排期与熟练度 | `vocabulary_review_state` | 学习会话流程 | RLS：当前用户只能管理自己的状态，并要求关联词汇属于本人 |
| 个人外观/显示偏好（表已存在） | `user_settings` | 当前 `js/settings.js` 主要写入 localStorage | RLS：当前用户只能管理自己的设置行；页面与该表的实际同步关系仍需核实 |
| 首页每日精选词 | `daily_words` | `daily-featured-word` Edge Function | anon/authenticated 仅 SELECT；写入由 Edge Function 的 service role 执行 |
| 每日阅读内容 | `daily_readings` | `js/reading.js`、`js/admin-reading.js` | 公开读取已发布内容；管理员 JWT email claim 控制管理操作 |
| 考试词书目录与词汇 | `exam_collections`、`exam_collection_words` | `js/exam-collections.js`、`js/admin-exam-collections.js` | 公开读取已发布词书及其词汇；管理员 JWT email claim 控制写操作 |
| 设置页公开更新日志 | `release_notes` | `js/changelog.js` | 公开读取已发布记录 |
| 管理员更新日志审核 | `release_notes` | `js/admin-changelog.js` | 管理员 JWT email claim 控制读取全部、更新和删除；草稿 INSERT 由 GitHub Actions 脚本使用服务端凭据完成 |
| AI 专属口令、尝试与频率限制 | `lexique_ai_access_control`、`lexique_ai_access_attempts`、`lexique_ai_rate_limits` | `lexique-ai-trial` Edge Function | RLS 开启；无 anon/authenticated 表权限，仅 service_role；AI access control 不向浏览器直接读取 |

### 16.2 实时 RLS 策略概况

当前读取到的 14 张 public 表均启用了 RLS。已发现的策略按访问模型归纳如下：

| 表 | 公开/学习者读取 | 用户写入 | 管理员写入/读取 |
|---|---|---|---|
| `vocabulary` | 无公开读取策略 | 仅本人全部操作 | 无独立管理员策略 |
| `user_progress` | 无公开读取策略 | 仅本人全部操作 | 无独立管理员策略 |
| `user_settings` | 无公开读取策略 | 仅本人全部操作 | 无独立管理员策略 |
| `vocabulary_review_state` | 无公开读取策略 | 仅本人状态，且关联词汇必须属于本人 | 无独立管理员策略 |
| `vocabulary_category_links` | 无公开读取策略 | 仅本人词汇对应的关联行 | 无独立管理员策略 |
| `vocabulary_categories` | anon/authenticated 可读取 | 无写策略 | 需通过管理流程另行核实 |
| `daily_words` | anon/authenticated 可读取全部每日精选行 | 无客户端写策略 | 由 Edge Function service_role 写入 |
| `daily_readings` | anon/authenticated 仅读取 `status='published'`；管理员可读取全部 | 管理员 JWT email claim | 管理员 JWT email claim |
| `exam_collections` | anon/authenticated 仅读取 `is_published=true`；管理员可读取全部 | 管理员 JWT email claim | 管理员 JWT email claim |
| `exam_collection_words` | 仅读取已发布词书关联词汇；管理员可读取全部 | 管理员 JWT email claim | 管理员 JWT email claim |
| `release_notes` | 仅读取 `status='published'`；管理员可读取全部 | GitHub Actions 服务端凭据创建草稿 | 管理员 JWT email claim 更新/删除 |
| 三张 `lexique_ai_*` 内部表 | 无 anon/authenticated 策略或表权限 | 仅 service_role | 仅 service_role |

### 16.3 Edge Functions 与数据库安全边界

- `daily-featured-word`：部署状态 ACTIVE，`verify_jwt=false`。函数使用 service_role 读取/写入 `daily_words`，当天已有记录时返回缓存，否则请求模型生成并保存。公开入口的 CORS 白名单不是认证边界；当前代码通过“每日缓存”控制常规重复生成，但并发首次请求的重复生成保护仍需压测/审计。
- `lexique-ai-trial`：部署状态 ACTIVE，`verify_jwt=false`。普通学习者的请求由函数自行调用 Supabase Auth 验证用户，并校验绑定 user id、过期时间与 token_version 的 HMAC 会话令牌；个人学习数据读取使用用户 JWT，而不是 service_role。
- `lexique-ai-trial` 管理动作（`admin-status`、`set-password`、`tags`、`skill-source`）在 PR #41 合并前仍只比对 `x-studio-admin-token` 与服务端 Secret；PR #41 的源码改为同时验证 Supabase 用户 JWT、管理员邮箱和服务端 Secret。该函数尚未部署新版本，生产授权状态仍以已部署版本为准。
- `lexique_ai_consume_rate_limit` 是 public schema 下的 SECURITY DEFINER 函数；其 search_path 已固定，实时权限核对确认 anon/authenticated 无 EXECUTE，只有 service_role 可执行。
- `french-pronunciation`：部署状态 ACTIVE，`verify_jwt=true`；函数内部业务权限与调用页面仍需纳入后续完整数据流审计。

### 16.4 需要后续处理的权限风险/验证项

- [ ] **高优先级：public 表的角色 ACL 过宽。** 实时 `relacl` 显示 `daily_readings`、`exam_collections`、`exam_collection_words`、`release_notes`、`user_progress`、`user_settings`、`vocabulary`、`vocabulary_category_links`、`vocabulary_review_state` 对 anon 和 authenticated 均有 `arwdDxtm`（INSERT/SELECT/UPDATE/DELETE/TRUNCATE/REFERENCES/TRIGGER/MAINTAIN）；`vocabulary_categories` 对两者有 `rDxtm`；`daily_words` 有 `rm`。RLS 会拦截无策略的普通行级写操作，但 **TRUNCATE 不受 RLS 保护**。当前未发现 anon 可执行的通用 SQL RPC（唯一 SECURITY DEFINER 限流函数仅 service_role 可执行），因此不能据此声称匿名浏览器已能通过 PostgREST 直接 TRUNCATE；但这些权限仍严重违反最小权限原则，应优先收窄并测试。
- [ ] 以普通学习者、管理员、未登录三种身份执行真实 API 回归，覆盖读取/插入/更新/删除和跨用户 IDOR。
- [ ] 验证管理员 JWT email claim 与前端管理员入口、Edge Function Secret 门禁的身份一致性。
- [ ] 核实 `user_settings` 表是否应由设置页同步；当前设置脚本主要持久化到 localStorage。
- [ ] 对每日精选词 Edge Function 做并发首次请求测试，确认不会重复消耗模型调用。
- [ ] Supabase Security Advisor 当前报告：Leaked Password Protection Disabled（此前用户选择暂停该付费保护）；三张 AI 内部表 RLS enabled/no policy 属于 service_role-only 访问设计，需与权限矩阵一起持续核对。

**边界说明：** 本节基于数据库 schema、策略、ACL 和已部署函数源码；尚未执行真实用户身份的端到端 RLS 测试，也未修改任何生产数据库权限或 Edge Function。


## 17. 公共 CSS 重复选择器与资源版本初筛（2026-12-21）

### 17.1 公共 CSS 重复选择器初筛

对以下 6 个共享 CSS 文件进行了源码级 selector 初筛：`style.css`、`theme.css`、`site-polish.css`、`ui-system.css`、`card-surfaces.css`、`brand-ip.css`。本节原先的正则初筛统计已由第 19 节的上下文保留解析器结果取代；最新统计为 2,606 个 rule block、255 个跨文件重复 selector、890 个跨文件 selector-property 重复声明。

以下是重复较多、值得优先做声明级 cascade 审计的选择器（此处只代表跨文件重复定义，不等于每一条都是冲突）：

| Selector | 涉及文件 | 初步风险 |
|---|---|---|
| `.primary-button` | `style.css`、`theme.css`、`site-polish.css`、`ui-system.css`、`brand-ip.css` | 基础尺寸、颜色、边框、阴影与 hover 行为分散；theme 中存在多组 `!important` |
| `.word-card` | `style.css`、`theme.css`、`site-polish.css`、`ui-system.css`、`brand-ip.css` | 表面、排版和 IP 装饰混在不同层；需要明确组件布局与表面负责人 |
| `.daily-content-entry` | `style.css`、`theme.css`、`site-polish.css`、`ui-system.css`、`card-surfaces.css`、`brand-ip.css` | 页面内容卡片被多个公共层重复定义；需核实 card-surfaces 与其他层的职责边界 |
| `.progress-item` | `style.css`、`theme.css`、`site-polish.css`、`ui-system.css` | 布局、边框、间距和移动端规则跨文件分散 |
| `.site-header h1` / `.site-header p` | `theme.css`、`site-polish.css`、`ui-system.css`（部分还涉及 style.css） | 品牌标题与副标题在多个文件中重复定义，且 theme 有旧视觉体系的高优先级声明 |
| `.main-navigation a` / `:hover` | `style.css`、`theme.css`、`site-polish.css`、`ui-system.css`、`brand-ip.css` | 导航排版、下划线、hover 位移和颜色需要归并为单一责任 |
| `.settings-tab` | `theme.css`、`ui-system.css`、`brand-ip.css` | Tab 的尺寸、状态和动效分散；设置页与其他同类组件需区分 |
| `.learning-progress` | `theme.css`、`site-polish.css` | 公共进度栏布局和视觉状态重复 |
| `.word-row:hover` | `theme.css`、`site-polish.css`、`ui-system.css` | hover 位移/背景存在多个实现，需要按实际加载顺序核实胜出规则 |

### 17.2 初步级联判断与限制

- 六个共享文件中，`theme.css` 包含较多高优先级兼容声明；`card-surfaces.css` 对边框/阴影使用 `!important` 作为统一表面约束；`ui-system.css` 又提供一套全局组件样式。三者之间的职责边界仍不够清晰。
- 静态解析器保留了 `@media` 等 at-rule 上下文，并对简单 selector 计算 specificity；它不是完整 CSS AST，也没有在浏览器中读取 computed styles。复杂函数伪类 specificity 仍需进一步核验。
- 下一步必须对重点选择器记录：来源文件、所在媒体查询/主题上下文、specificity、声明属性、加载顺序、`!important`、运行时 DOM class 和实际 computed value。优先从公共 Header、导航、学习进度、按钮、词卡、每日内容卡片开始。
- 不在本轮直接批量删除重复规则；先确定唯一责任源，再分小批次 PR 调整。

### 17.3 页面资源版本参数差异初筛

| 资源 | 当前观察到的参数/状态 | 页面范围 | 处理原则 |
|---|---|---|---|
| `js/settings.js` | `20261220-accent-fix1`、`20261128-fontfix1`、无 query | 首页、多个学习页、学习会话等 | 对照当前文件内容与历史提交后再统一缓存版本 |
| `css/brand-ip.css` | `20261218-no-transition1`、`20261204-loader2` | 认证回调、管理员阅读页仍有旧参数 | 确认是否仍需要旧缓存隔离，再统一版本 |
| `js/brand-loader.js` | `20261218-lazy-mascot1`、`20261218-no-transition1`、`20261205-mascot1` | 多个学习/管理页面 | 核对脚本内容与历史版本意图，不能只按日期大小判断 |
| `js/auth-nav.js` | 带 query 与无 query 并存 | 多个学习/管理页面 | 核对是否存在需要单独缓存的版本 |
| `css/site-polish.css` | 多数页面带 `20261206-lake-goose2`，部分管理页无 query | 全站公共样式 | 确认是否会导致管理页继续使用旧缓存 |

**初筛状态：** selector/property 重叠和资源版本差异已定位；共享资源跨页面 query 参数已由 PR #34/#38 统一；唯一责任源、全站 page-specific 冲突图和浏览器 computed styles 仍未完成。


## 18. 全站共享静态资源缓存版本统一（PR #34）

根据资源文件历史提交记录，本次将跨页面不一致的 query 参数统一到各资源实际最新内容对应的缓存标识：

| 资源 | 统一参数 | 对应最新资源提交 | 本次修正范围 |
|---|---|---|---|
| `js/settings.js` | `?v=20261220-accent-fix1` | `8b2be899`（2026-12-20，深色主题强调色修正） | 8 页统一，PR #34 main 回读通过 |
| `js/auth-nav.js` | `?v=20261220-admin-hub1` | `2fb3c1d`（2026-12-20，管理员导航入口整合） | 13 页统一，PR #34 main 回读通过 |
| `css/brand-ip.css` | `?v=20261218-no-transition1` | `04c1595`（2026-12-18，关闭页面转场/入场动画） | 16 页统一，PR #34 main 回读通过 |
| `js/brand-loader.js` | `?v=20261218-lazy-mascot1` | `9e6efd5`（2026-12-18，吉祥物延迟加载优化） | 15 页统一，PR #34 main 回读通过 |
| `css/site-polish.css` | `?v=20261206-lake-goose2` | `17237ad`（2026-12-06，Header 吉祥物视觉调整） | 16 页统一，PR #34 main 回读通过 |

- [x] 资源版本号按 Git 历史核对，不按日期字符串主观推断。
- [x] 仅修改 HTML 资源引用，不修改 JS/CSS 资源内容和页面业务逻辑。
- [x] PR #34 合并后回读 17 个页面：五类共享资源均统一到唯一 query 参数，全部 17 页无内联 style/script 块。
- [ ] GitHub Pages 部署后仍需真实浏览器验证缓存刷新与脚本加载。

**验收边界：** 统一 query 参数可以促使浏览器请求当前资源版本，但不能替代浏览器网络面板、控制台和页面功能测试。


### 16.5 默认权限根因

实时 `pg_default_acl` 显示 public schema 的默认 ACL 对 `postgres` 与 `supabase_admin` 两个对象创建者均授予：

- 新表：anon、authenticated、service_role 默认获得 `arwdDxtm`。
- 新函数：anon、authenticated、service_role 默认获得 EXECUTE。
- 新序列：anon、authenticated、service_role 默认获得 `rwU`。

这解释了为什么多个新表会继承过宽权限。此前 AI 内部表 migration 已通过显式 `REVOKE ALL` 收紧权限，但其他业务表并没有统一的默认权限基线。

**建议的独立修复方案（尚未执行）：**
1. 对 `postgres` 和 `supabase_admin` 两个角色分别收紧 public schema 的未来表默认权限，默认不向 anon/authenticated 授予全表权限。
2. 收紧未来函数默认 EXECUTE；每个需要由浏览器 RPC 调用的函数必须显式 GRANT 给对应角色。
3. 对现有 14 张表按用途逐表 REVOKE，再按最小需求 GRANT：anon 只读公开内容；authenticated 保留个人数据 CRUD 和管理员页面必要 CRUD；AI 内部表只给 service_role。
4. 明确撤销 anon/authenticated 的 TRUNCATE、TRIGGER、REFERENCES、MAINTAIN 权限。
5. 单独审计序列默认权限，确认 identity/serial 写入依赖后再收窄，避免破坏插入流程。
6. 在隔离 Supabase 分支或测试项目执行迁移，覆盖匿名、普通用户、管理员和服务端写入后，再安排生产应用。

**当前状态：** 只完成权限盘点与根因定位；未执行任何 REVOKE、GRANT、ALTER DEFAULT PRIVILEGES 或生产迁移。


## 19. 六份共享 CSS 的声明重叠与初步责任审计（2026-12-21）

### 19.1 本轮静态统计范围

检查文件：`css/style.css`、`css/theme.css`、`css/site-polish.css`、`css/ui-system.css`、`css/card-surfaces.css`、`css/brand-ip.css`。

- 使用保留 at-rule 上下文的静态规则解析器提取 2,606 个 CSS rule block。
- 255 个 selector 在多个文件中重复出现。
- 890 个 selector-property 组合在多个文件中重复声明；其中仍需结合页面 DOM 和加载顺序区分有效覆盖与上下文隔离。
- 源码文本中 `theme.css` 出现 547 次 `!important`；其他五份文件分别为：`style.css` 11、`site-polish.css` 4、`ui-system.css` 27、`card-surfaces.css` 4、`brand-ip.css` 16。
- 上述由保留 at-rule 上下文的静态解析器生成，不是完整 CSS AST；媒体查询已保留，复杂嵌套伪类 specificity 和运行时 DOM 匹配仍需确认。

### 19.2 首页实际 CSS 加载顺序

`index.html` 当前顺序：

1. `css/style.css`
2. `css/theme.css`
3. `css/daily-content.css`
4. `css/brand-ip.css`
5. `css/site-polish.css`
6. `css/ui-system.css`
7. `css/home-goals.css`
8. `css/ai-assistant.css`
9. `css/card-surfaces.css`

这意味着同等 specificity 的普通声明通常由后加载文件覆盖；`!important` 会改变优先级比较。不同页面加载的功能 CSS 不同，不能把首页顺序机械套用到所有页面。

### 19.3 已定位的跨文件属性重叠

| Selector | 主要来源 | 重复声明的属性 | 需核验的关键点 |
|---|---|---|---|
| `.site-header .lx-brand-wordmark` | `site-polish.css`、`ui-system.css` | display、gap、font-family、font-size、font-weight、line-height、letter-spacing、text-shadow | 两套品牌字标字体/字重/阴影定义并存；明确唯一品牌字标源 |
| `.site-header h1` | `theme.css`、`site-polish.css`、`ui-system.css` | font-size、font-weight、letter-spacing、color、text-shadow、gap | theme 中存在高优先级声明，可能压过后加载的系统排版 |
| `.primary-button` / `.study-primary-button` | 五个共享 CSS | background、border、border-radius、box-shadow、color、transition、min-height、padding、font-weight、margin-top | `.study-primary-button` 单 selector 有 14 个跨文件属性重叠项；theme 对 border/background/color/font-weight 等存在高优先级声明 |
| `.main-navigation ul` | `style.css`、`theme.css`、`site-polish.css`、`ui-system.css` | justify-content、gap、padding、min-height、width、flex-wrap | 存在 wrap / nowrap 不同值；需按桌面/移动端媒体查询确认胜出规则 |
| `.main-navigation a` | `style.css`、`theme.css`、`site-polish.css`、`ui-system.css` | color、font-size、font-weight、letter-spacing、min-height | 普通状态、当前页、hover、focus-visible 规则分散 |
| `.study-flashcard` | `style.css`、`theme.css`、`site-polish.css`、`ui-system.css`、`card-surfaces.css`、`brand-ip.css` | min-height、padding、background、border、border-radius、box-shadow | 学习专属布局、主题外观、卡片表面和品牌装饰需要分层 |
| `.study-setup` | 六个共享 CSS | padding、background、border、border-radius、box-shadow | 同一容器在基础、主题、系统、表面层均有声明 |
| `.daily-content-entry` | 六个共享 CSS | padding、border、border-radius、background、box-shadow | 首页内容卡片的表面责任已部分由 card-surfaces 接管，旧声明仍需逐条核验 |
| `.settings-sidebar` | `style.css`、`theme.css`、`site-polish.css`、`ui-system.css` | background、border、border-radius、box-shadow、padding | 设置页专属布局与通用卡片表面应分离 |
| `.site-header p` | 四个共享 CSS | font-size、color、font-weight、letter-spacing | 副标题字级与颜色存在多套值 |

### 19.4 建议的唯一责任目标（待逐项验证后迁移）

| 样式职责 | 目标主要文件 | 不应继续承担的职责 |
|---|---|---|
| 全局基础 reset 与未迁移的旧基础组件 | `style.css`（逐步缩减） | 不再承接已迁移组件的二次定义 |
| 主题 tokens、亮/暗主题变量、强调色状态 | `theme.css` | 不应通过大量 `!important` 接管全站布局/字号/组件几何 |
| 全站 Shell、Header、导航、基础排版、表单控件 | `ui-system.css` | 不与 site-polish 重复定义同一元素的基础几何 |
| Header 装饰性视觉 polish | `site-polish.css`（待收敛） | 不重复拥有 Header 标题的字体、字号、字重等基础排版 |
| 卡片/面板边框、背景、阴影统一约束 | `card-surfaces.css` | 页面专属 CSS 不再重复声明同一表面属性 |
| 五福 IP 图像、品牌专属装饰 | `brand-ip.css` | 不承担通用按钮、普通词卡、学习面板的基础样式 |
| 页面专属组件 | 对应页面 CSS（如 `home-goals.css`、`daily-content.css`、`study-immersive.css`） | 不重复声明全站 tokens、公共 Shell 和通用卡片表面 |

### 19.5 下一轮精确冲突审计任务

- [ ] 对上述 10 组 selector 做 CSS AST 解析，按 media query、theme selector、pseudo state 分组。
- [~] 已对简单 selector 计算 specificity，并记录来源文件、at-rule 上下文和 `!important`；仍需完善复杂 selector specificity 与逐页 source order。
- [ ] 结合每页真实 DOM class，排除没有被页面使用的 selector。
- [ ] 在浏览器中对 Header、导航、按钮、学习闪卡、每日精选卡片、设置侧栏读取 computed styles。
- [ ] 完成桌面/移动端、亮/暗主题、四种强调色的回归后，再按唯一责任目标分批移除旧声明。

**验收边界：** 当前已完成跨文件重复与属性重叠的静态初筛；尚未证明 890 个 selector-property 重复声明全部构成真实级联冲突，也未完成浏览器 computed styles 验收。


## 20. 动态认证回跳与学习路径（PR #36）

### 20.1 本轮发现与修复

此前 `reading.js` 在未登录用户点击“加入个人词库”时，会把 `location.pathname + location.search` 编码到 `auth.html?redirect=...`；但旧 `auth-page.js` 只允许固定文件名，且白名单没有 `reading.html`，导致成功登录后可能回到首页，丢失原阅读文章。

本轮修复包括：

- 新增 `js/auth-redirect.js`：只接受同源、位于当前 LEXIQUE 项目目录下且文件名在白名单中的目标；保留合法查询参数和 hash；非法/外站/路径穿越目标统一回退 `index.html`。
- `auth-page.js` 登录成功与立即获得会话的注册成功均调用统一回跳解析。
- `auth-page.js` 在本机浏览器 localStorage 中保存已验证的回跳目标；`auth-callback.js` 验证成功后读取并清除该目标。未修改 Supabase 邮件 redirect URL，避免未经核实就扩大 Supabase Redirect URL allowlist。
- `auth-callback.js` 验证成功后按相同白名单解析器返回原目标。
- 仅认证专属脚本更新为 `20261221-safe-redirect1`；`supabase.js` 保持原文件与引用不变。

### 20.2 当前动态页面路径

| 起点 | 动态行为 | 目标 | 状态 |
|---|---|---|---|
| 阅读详情 `reading.html?id=...` | 未登录点击加入个人词库，带 pathname + search 跳转认证 | 登录/邮箱验证后回到同一篇阅读详情 | 本 PR 修复；浏览器待验收 |
| 词书目录 `exam-collections.html` | 未登录开始整本训练时设置 redirect | 登录后返回词书目录，再启动训练 | 源码路径已核对 |
| 词汇导入 `import.html` | `import-page.js` 检查 session，无会话时 replace 到认证页 | 登录后返回导入页 | 源码路径已核对 |
| 管理员入口 | `auth-nav.js` 使用 `redirect=admin.html` | 登录后返回管理员入口 | 源码路径已核对 |
| 学习页 `study.html` | 将模式/类别/数量写入 `sessionStorage.lexique_study_session` | `study-session.html` | 源码路径已核对 |
| 词书训练 | 将 collectionId/title/level 写入同一 sessionStorage key | `study-session.html` | 源码路径已核对 |
| 学习完成 | 根据 sessionConfig.collectionId 判断返回目的地 | `exam-collections.html` 或 `study.html` | 源码路径已核对 |
| 邮箱验证回调 | token_hash / PKCE code 交换后读取本机浏览器保存的合法 redirect | 同源白名单页面 | 本 PR 修复；若邮件在另一设备/浏览器打开则安全回退首页；浏览器待验收 |

### 20.3 认证回跳安全约束

- [x] 不接受外站 origin。
- [x] 不接受 LEXIQUE 项目路径之外的目标。
- [x] 只接受白名单文件名，不接受任意嵌套路径。
- [x] 保留合法页面的 query/hash 参数（阅读详情依赖 `id`）。
- [x] 登录、立即注册成功、邮箱验证成功共用同一解析规则。
- [x] 邮件验证回跳状态只保存站内页面路径，不把任意外部 URL 写入 localStorage。
- [ ] 浏览器实测登录、注册立即会话、同浏览器邮箱验证、不同浏览器回退、恶意外站 URL、路径穿越 URL。
- [x] PR #37 已修复忘记密码回调地址和密码更新表单；真实邮件回归仍待完成。

**验收边界：** 本 PR 修复源码中的回跳目标解析，并通过本机 localStorage 在同一浏览器中跨邮箱验证流程暂存返回路径；尚未进行真实 Supabase 邮件点击和浏览器会话端到端测试。


## 21. 忘记密码与密码恢复流程（PR #37）

### 21.1 页面元素树

```text
auth.html
└── 忘记密码
    └── js/auth-page.js
        └── js/supabase.js: resetPasswordForEmail()
            └── auth-callback.html
                ├── 邮箱确认/回调状态标题与消息
                ├── recovery-form（初始隐藏）
                │   ├── 新密码输入
                │   ├── 确认新密码输入
                │   ├── 更新密码按钮
                │   └── 状态/错误提示
                └── 返回 LEXIQUE 链接
```

### 21.2 本轮修复

- `resetPasswordForEmail` 的 `redirectTo` 从 `window.location.origin` 改为现有且已用于注册确认的精确回调地址：`https://lorrainesufr0829-pixel.github.io/FRENCH-LEXIQUES/auth-callback.html`。
- `auth-callback.js` 识别 query/hash 中的 `type=recovery`，并监听 Supabase `PASSWORD_RECOVERY` 事件。
- recovery session 验证成功后显示新密码和确认密码表单，不再直接跳转首页。
- 表单校验两次密码一致且至少 6 个字符；通过 `supabaseClient.auth.updateUser({ password })` 更新密码。
- 成功后显示完成状态并提供返回 LEXIQUE 的链接。
- `supabase.js` 是全站共享资源，16 个引用页面统一更新为 `?v=20261221-password-recovery1`；`auth-callback.css`、`auth-callback.js` 也更新缓存版本。

### 21.3 验收状态

- [x] 回调 URL 使用既有精确地址，不新增 Supabase Redirect URL allowlist 要求。
- [x] 页面具备 recovery form、密码确认和错误状态。
- [x] 代码通过 `PASSWORD_RECOVERY` 事件或 `type=recovery` 判断恢复流程。
- [ ] 使用真实 Supabase 测试邮箱发起重置、打开邮件链接、提交新密码。
- [ ] 测试无效/过期 token、密码不一致、弱密码、更新失败与重复提交。
- [ ] 确认新密码可正常登录，旧密码不能登录。

**验收边界：** 本 PR 完成源码流程和页面控件；未声称真实邮件、Supabase recovery token 或浏览器交互已经通过。


## 22. 全站 CSS 加载顺序与剩余资源版本核验（PR #38）

### 22.1 17 页 CSS 加载顺序清单

以下顺序来自各 HTML 的 stylesheet link 实际排列；这是浏览器级联计算的 source order 输入，不等于最终 computed style。

| 页面 | CSS 加载顺序（按文件） |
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

### 22.2 剩余五组共享资源版本差异（PR #38）

| 资源 | 最新文件提交 | 统一参数 | 页面范围 |
|---|---|---|---|
| `css/style.css` | `9274d0e3`（2026-12-21，移除过时每日精选卡片基础样式） | `?v=20261221-style-cleanup1` | 16 页 |
| `js/app.js` | `e66b343f`（2026-12-18，首页目标进度条刷新） | `?v=20261218-goals2` | 8 页 |
| `js/vocabulary.js` | `f6c23253`（2026-12-20，词库列表布局调整） | `?v=20261220-library-list1` | 词库页、导入页 |
| `js/study.js` | `1ac2994c`（2026-12-06，修复合并冲突后的模块问题） | `?v=20261206-module-fix1` | 学习页、学习会话页 |
| `css/changelog.css` | `65e82440`（2026-12-14，更新日志审核表单样式） | `?v=20261214-release1` | 设置页、管理员更新日志页 |

### 22.3 当前资源版本盘点结果

- [x] 17 个 HTML 页面已读取并提取本地 CSS/JS 资源引用。
- [x] 共识别 47 个唯一资源路径。
- [x] PR #34 已统一 settings.js、auth-nav.js、brand-loader.js、brand-ip.css、site-polish.css。
- [x] PR #37 已统一 supabase.js 的 16 页缓存参数。
- [x] PR #38 将本节剩余五组资源差异统一到各自最新文件提交。
- [~] 47 个资源路径已完成跨页面 query 一致性核验；尚未逐一核对全部 47 个资源是否都已使用最新提交对应的 query 参数。
- [ ] 仍需浏览器 Network 面板确认部署后实际下载的资源版本。

**验收边界：** CSS 加载顺序与 query 参数来自 HTML 源码；没有读取浏览器 CSSOM、computed styles 或缓存命中状态。


### 16.6 数据库实际外键关系与 RLS 执行属性

实时查询 public schema 后，当前仅发现以下 4 条外键关系：

| 子表 | 字段 | 父表 | 字段 | ON DELETE |
|---|---|---|---|---|
| `exam_collection_words` | `collection_id` | `exam_collections` | `id` | CASCADE |
| `vocabulary_category_links` | `vocabulary_id` | `vocabulary` | `id` | CASCADE |
| `vocabulary_category_links` | `category_id` | `vocabulary_categories` | `id` | CASCADE |
| `vocabulary_review_state` | `vocabulary_id` | `vocabulary` | `id` | CASCADE |

由此可确认：
- 删除个人词汇会级联删除其分类关联和复习状态。
- 删除考试词书会级联删除该词书下的词汇行。
- 删除分类会级联删除该分类关联行。
- `user_id`、`created_by` 等用户身份字段当前没有 public → auth.users 外键约束；RLS 仍可按 `auth.uid()` 隔离数据，但删除 Auth 用户后是否会留下孤儿数据需要单独定义清理策略。

RLS 属性回读：
- 14 张 public 表均为 `relrowsecurity=true`。
- 14 张表均为 `relforcerowsecurity=false`，owner 均为 `postgres`。
- 普通 anon/authenticated API 请求仍受 RLS 约束；表 owner 与拥有 `BYPASSRLS` 的服务角色不受普通 RLS 过滤约束，这是当前 Supabase 常见的角色执行边界。
- 不能把“RLS enabled”理解成 owner、service_role 或拥有 TRUNCATE 权限的角色也会被行策略限制。

### 16.7 现有序列权限核验

当前 public schema 仅发现两条 sequence：

| Sequence | 用途 | anon | authenticated | service_role |
|---|---|---|---|---|
| `lexique_ai_access_attempts_id_seq` | AI 访问尝试记录主键 | USAGE/SELECT/UPDATE | USAGE/SELECT/UPDATE | USAGE/SELECT/UPDATE |
| `vocabulary_categories_id_seq` | 词汇分类主键 | USAGE/SELECT/UPDATE | USAGE/SELECT/UPDATE | USAGE/SELECT/UPDATE |

两条序列当前 ACL 均为 `rwU` 授予 anon/authenticated/service_role。AI 访问尝试表本身仅 service_role 有表权限；分类表是公开读取、无客户端写策略。因此 anon/authenticated 对上述序列的权限没有明显业务必要性，建议与表 ACL/default ACL 一起收窄。

**权限修复仍未执行：** 当前只读取了实时 schema、RLS flags、FK、ACL 和 sequence privilege；未对生产执行任何权限变更。


## 23. AI 管理接口双重身份校验（PR #41，待部署）

### 23.1 页面与请求责任树

```text
admin-ai-access.html
└── js/admin-ai-access.js
    ├── 页面入口：Supabase Auth getUser() 检查管理员邮箱
    └── 管理动作 call(action, body)
        ├── Supabase Auth getSession() 获取 access_token
        ├── x-studio-admin-token：管理员服务口令
        └── POST /functions/v1/lexique-ai-trial
            ├── Authorization: Bearer <user JWT>
            ├── apikey: publishable key
            ├── x-studio-action
            └── x-studio-admin-token
                └── Edge Function admin(req)
                    ├── authenticatedUser(req) → Supabase Auth /auth/v1/user
                    ├── email === lorrainesufr@outlook.com
                    └── constant-time hash compare with LEXIQUE_AI_ACCESS_TOKEN
```

### 23.2 PR #41 源码修改

- `authenticatedUser(req)` 返回经 Supabase Auth 验证的 user id、email、authorization、apiKey。
- `admin(req)` 先验证 Supabase JWT 用户邮箱，再校验 `LEXIQUE_AI_ACCESS_TOKEN` Secret 与请求头 `x-studio-admin-token`。
- `admin-ai-access.js` 每次管理请求先读取当前 Supabase session，并发送 Bearer access token；独立服务口令仍按原流程由管理员输入。
- Edge Function 的 `verify_jwt=false` 保持不变：普通学习者请求仍由函数内部的 `authenticatedUser` + 七天 HMAC AI session 校验；管理请求由 `admin(req)` 手动校验 JWT + 管理 Secret。
- 管理员聊天请求没有发送管理 Secret，因此不会获得 admin bypass；会按普通学习者路径验证 AI 会话。

### 23.3 部署与回归状态

- [x] 仓库 Edge Function 源码已改为 JWT + 管理员邮箱 + Secret 三重校验。
- [x] 管理前端已增加 Authorization Bearer header。
- [ ] PR #41 静态检查通过并合并。
- [ ] 将 main 上的 `supabase/functions/lexique-ai-trial/index.ts` 部署到项目 `uccznppecrkdbgykrucx`。
- [ ] 无 JWT + 正确管理 Secret → 401。
- [ ] 普通用户 JWT + 正确管理 Secret → 401。
- [ ] 管理员 JWT + 错误 Secret → 401。
- [ ] 管理员 JWT + 正确 Secret → admin-status / set-password / tags / skill-source 成功。
- [ ] 普通学习者 verify-password、7 天会话和聊天请求不受影响。

**重要：** PR 合并不等于 Edge Function 已部署。部署成功前，线上函数仍按旧版本授权；必须以部署后的负向/正向请求回归作为完成标准。


## 12. CSS 层叠责任修复（2026-12-21）

本轮按管理员表单、沉浸式学习、考试词书、阅读页、认证页的顺序完成源码级清理。只处理确认存在的重复声明或被后加载规则覆盖的旧声明；未将正常的断点适配误判为缺陷。

| 顺序 | 页面 / 组件 | 责任源调整 | 处理结果 | 验证边界 |
|---|---|---|---|---|
| 1 | admin-exam-collections.html、admin-reading.html | ui-system.css 负责 admin-page 框架、admin-panel 表面与内边距；admin-shared.css 负责共享表单/词汇编辑器，并保留面板顶部间距 | 移除共享 CSS 中已被后加载全局规则覆盖的页面宽度、卡片表面和内边距声明；删除移动端重复的 panel padding | 已做源码与加载顺序核验；桌面/移动浏览器视觉待验收 |
| 2 | study-session.html | study-immersive.css 负责沉浸式闪卡释义与揭示按钮；theme.css 保留学习评分按钮的主题状态与用户字体设置 | 删除主题文件中对 .study-reveal-button、.study-meaning 的旧 !important 强制样式，并从评分按钮状态组中剥离揭示按钮，避免压过沉浸式组件 | 已检查 !important 与后加载顺序；需浏览器核对明暗主题与强调色 |
| 3 | exam-collections.html | 页面 CSS 负责 Hero 尺寸、网格基础列数；site-polish.css 负责 Hero 圆角/裁切及目录间距、响应式单列 | 删除页面 CSS 中被全局规则覆盖的 Hero 圆角/溢出、目录 gap 和重复的 max-width 850px 单列声明 | 保留 max-width 900px/850px 的全局响应式切换；未更改内容布局数据逻辑 |
| 4 | reading.html | ui-system.css 负责阅读页宽度、外边距和 640px 以下操作区堆叠；reading.css 负责阅读内容与词汇注释细节 | 移除被全局覆盖的 max-width/margin 以及重复的 600px 操作区媒体查询 | 已核对 600–640px 断点由全局规则覆盖；待浏览器验收 |
| 5 | auth.html | ui-system.css / card-surfaces.css 负责认证页容器、卡片表面与内边距；auth.css 负责认证表单、标签页、按钮和消息状态 | 移除认证 CSS 中被后加载系统样式覆盖的容器 margin/padding、卡片表面和移动端 padding；保留 480px 内容宽度上限 | 登录/注册 JS 未修改；仅静态 CSS 核验，认证流程未重新执行 |

**纠正此前静态审计中的两项误判：** .admin-form-grid 桌面端两列定义并未被 ui-system.css 改成单列；单列规则只在移动断点生效。 .exam-catalog-layout 的单列规则同样属于 900px/850px 以下的响应式布局，不是桌面布局冲突。本轮保留这些行为。

**本轮未修改：** 页面业务 JS、Supabase 表结构、RLS、Edge Functions、管理员鉴权和学习复习算法。所有相关 HTML 的 CSS query 版本已更新，避免继续命中旧缓存。

| 日期 | 变更编号 | 页面/元素 | 责任文件 | 变更内容 | 分支/PR/Commit | 验证 | 状态 |
|---|---|---|---|---|---|---|---|
| 2026-12-21 | CSS-CASCADE-01 | 管理员表单、学习会话、考试词书、阅读、认证 | css/admin-shared.css、css/theme.css、css/exam-collections.css、css/reading.css、css/auth.css 与对应 HTML | 清理失效覆盖和重复声明，明确组件样式责任源并更新资源版本 | fix/css-ownership-cascade-20261221 / 待 PR | 静态源码/选择器/加载顺序检查；无真实浏览器截图 | 进行中 |


## 25. Supabase 实时数据关系与权限审计校正（2026-12-21）

本节以 Supabase 项目 `uccznppecrkdbgykrucx` 的实时只读查询为准，补充/纠正此前第 16 节的历史快照。完整页面—JS—数据表—RLS—ACL 映射见 `docs/DATA-AND-PERMISSION-RELATIONSHIP-MAP.md`。

### 25.1 实时结构校正

- 当前 public schema 返回 14 张表，14/14 启用 RLS。
- 实时表结构显示 10 条外键关系；旧第 16.6 节仅记录 4 条，已不完整。当前新增可见的用户归属 FK 包括 `vocabulary.user_id`、`user_progress.user_id`、`user_settings.user_id`、`vocabulary_review_state.user_id`、`daily_readings.created_by`、`exam_collections.created_by` 指向 `auth.users.id`。
- 当前 3 个 Edge Functions 均为 ACTIVE：`french-pronunciation` v14 / verify_jwt=true，`daily-featured-word` v5 / verify_jwt=false，`lexique-ai-trial` v10 / verify_jwt=false。
- 第 23 节原有“lexique-ai-trial 待部署”状态已经过期：实时部署列表显示 v10 ACTIVE。其 JWT/Secret 正负向请求测试是否完成，仍需单独验证；ACTIVE 不等于安全回归已通过。

### 25.2 新发现：客户端表级 ACL 过宽（P1，未修复）

实时查询 `information_schema.role_table_grants` 发现，多个业务表向 `anon` 和 `authenticated` 授予了宽泛表级权限，其中包含 `TRUNCATE`。涉及个人数据、词书、阅读和更新日志等表。

- RLS 行策略不会约束 `TRUNCATE`；因此不能用“表已启用 RLS”来证明该权限安全。
- 本轮只确认 ACL 元数据，不证明当前网站 REST API 存在可执行任意 TRUNCATE 的路径，也没有证据表明发生过数据泄露或破坏。
- 应按最小权限原则单独规划 ACL 收敛 migration：保留实际需要的 SELECT / DML，撤销客户端不需要的 TRUNCATE、TRIGGER、REFERENCES 和多余 DML。
- 本轮没有执行 GRANT/REVOKE、migration 或生产数据修改。

### 25.3 数据映射缺口

- [ ] `settings.js` 当前静态扫描主要发现 localStorage 偏好持久化；需确认 `user_settings` 表是否仍未接入或由其他代码路径使用。
- [ ] `statistics.js` 未发现直接 Supabase `.from()`；需追踪其通过 storage/app 层取得统计数据的准确路径。
- [ ] 三个 Edge Function 的部署源码仍需与仓库源码比对。
- [ ] 10 条外键的 ON DELETE 细节需从 pg_constraint 精确读取后再全部写入关系图。
- [ ] ACL 收敛后需执行普通用户、管理员、anon 的正负向验证。

**重要边界：** 用户确认网站功能回归正常，代表主要业务流程可用；不代表客户端表级 ACL 已满足最小权限，也不代表完成了独立安全审计。
