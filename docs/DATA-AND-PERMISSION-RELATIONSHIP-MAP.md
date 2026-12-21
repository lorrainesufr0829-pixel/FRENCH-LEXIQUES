# LEXIQUE 页面—数据—权限关系图

> 数据库基线：Supabase 项目 `uccznppecrkdbgykrucx`（2026-12-21 实时只读回读）  
> 代码基线：GitHub `main`，PR #43 合并提交 `d1e42b58876f1668c6274d25c5f93a413921b1cb`  
> 范围：17 个页面的主要 JS 数据调用、public schema 表结构、RLS policies、表权限 ACL、外键、Edge Functions。  
> 本轮只读审计，没有执行数据库写入、权限修改或 Edge Function 部署。

## 1. 页面 → JS → 数据表映射

| 页面/功能 | JS 入口/数据层 | 直接访问的数据表或服务 | 说明 |
|---|---|---|---|
| 首页 | `app.js`, `storage.js`, `daily-content.js` | `vocabulary`, `vocabulary_categories`, `vocabulary_category_links`, `vocabulary_review_state`, `daily_readings`; Edge Function `daily-featured-word` | 个人进度摘要、每日精选词、每日阅读 |
| 个人词库 | `vocabulary.js`, `storage.js` | `vocabulary`, `vocabulary_categories`, `vocabulary_category_links`, `vocabulary_review_state` | 词汇 CRUD、分类关联、复习状态 |
| 学习设置/会话 | `study.js`, `storage.js` | `vocabulary`, `vocabulary_review_state`, `user_progress`, `exam_collection_words`; Edge Function `french-pronunciation` | 学习队列、评分、复习状态、进度、发音 |
| 考试词书目录 | `exam-collections.js` | `exam_collections`, `exam_collection_words` | 公开已发布词书及其词汇 |
| 词汇导入 | `vocabulary.js`, `import-page.js` | `vocabulary`, `vocabulary_categories`, `vocabulary_category_links` | 导入入口门禁由 import-page.js；词汇写入由 vocabulary.js |
| 阅读学习 | `reading.js` | `daily_readings`, `vocabulary`, `vocabulary_categories`, `vocabulary_category_links` | 读取已发布文章；选词可加入个人词库 |
| 学习统计 | `statistics.js`, `storage.js`, `app.js` | 当前 statistics.js 未直接命中 Supabase `.from()`；统计依赖本地数据层/共享进度加载 | 需继续追踪统计数据具体由哪个 storage 函数提供 |
| 设置 | `settings.js`, `settings-tabs.js` | 当前 settings.js 扫描到的外观偏好主要写入 localStorage；schema 中存在 `user_settings`，本轮未发现该脚本直接查询它 | 需确认 user_settings 是否为预留/未接入表，不能假定偏好已云端同步 |
| 更新日志 | `changelog.js` | `release_notes` | 用户侧读取已发布记录 |
| 管理员词书 | `admin-exam-collections.js` | `exam_collections`, `exam_collection_words` | 管理员创建/编辑/删除词书和词汇 |
| 管理员阅读 | `admin-reading.js` | `daily_readings` | 管理阅读材料、词汇和发布状态 |
| 管理员更新日志 | `admin-changelog.js` | `release_notes` | 审核、发布、撤回、删除 |
| AI 访问管理 | `admin-ai-access.js` | Edge Function `lexique-ai-trial`；后端使用 AI access control/rate-limit 表 | 前端不直接查询受保护的 AI 控制表 |
| 登录/注册/回调 | `supabase.js`, `auth-page.js`, `auth-callback.js`, `auth-nav.js` | Supabase Auth | 邮箱确认、登录、退出、密码恢复、会话状态 |
| 管理员入口 | `admin-hub.js` | Supabase Auth | 前端门禁不是唯一权限边界；数据表 RLS/Edge Function 仍需独立校验 |
| AI 助手 | `ai-assistant.js` | Edge Function `lexique-ai-trial` | 通过用户 session 与 AI access session 调用后端 |

**扫描口径：** JS 文件中静态 `.from("table")`、`.rpc("fn")`、`functions.invoke("fn")` 字符串提取。动态拼接、间接封装、服务端内部 SQL 需要进一步人工追踪。

## 2. 数据实体关系图

```text
Supabase Auth: auth.users
│
├── vocabulary.user_id
│   ├── vocabulary_category_links.vocabulary_id
│   │   └── vocabulary_categories.id
│   └── vocabulary_review_state.vocabulary_id
│       └── vocabulary_review_state.user_id
│
├── user_progress.user_id
├── user_settings.user_id
├── daily_readings.created_by
└── exam_collections.created_by
    └── exam_collection_words.collection_id

公开/平台内容
├── daily_words
├── vocabulary_categories
├── daily_readings (status=published)
├── exam_collections (is_published=true)
│   └── exam_collection_words
└── release_notes (status=published)

AI 服务端控制
├── lexique_ai_access_control
├── lexique_ai_access_attempts
└── lexique_ai_rate_limits
```

## 3. 当前 public schema 表清单

实时 `list_tables(verbose=true)` 返回 14 张 public 表，全部启用 RLS。

| 表 | 主要用途 | 关键归属字段/关系 | 当前行数（审计时） |
|---|---|---|---:|
| `vocabulary` | 用户个人词汇 | `user_id → auth.users.id` | 1 |
| `user_progress` | 学习进度摘要 | `user_id → auth.users.id` | 0 |
| `daily_words` | 每日精选词缓存 | `word_date` 唯一 | 4 |
| `vocabulary_categories` | 分类/级别定义 | category_type=collection/level | 0 |
| `vocabulary_category_links` | 词汇与分类多对多关联 | `vocabulary_id`, `category_id` | 2 |
| `user_settings` | 用户偏好设置 | `user_id → auth.users.id` | 0 |
| `vocabulary_review_state` | 用户个人间隔复习状态 | `user_id → auth.users.id`, `vocabulary_id → vocabulary.id` | 2 |
| `daily_readings` | 每日阅读内容 | `created_by → auth.users.id`, status | 0 |
| `exam_collections` | 考试词书元数据 | `created_by → auth.users.id`, is_published | 1 |
| `exam_collection_words` | 词书词汇内容 | `collection_id → exam_collections.id` | 2772 |
| `release_notes` | 更新日志 | commit_sha 唯一、status | 193 |
| `lexique_ai_access_control` | AI 访问口令哈希/版本 | 单行配置 id=1 | 1 |
| `lexique_ai_access_attempts` | AI 访问尝试记录 | IP hash、时间 | 0 |
| `lexique_ai_rate_limits` | AI 请求速率桶 | bucket_key | 2 |

### 3.1 外键关系（实时数据库）

当前实际读取到 10 条外键，较旧文档第 16.6 节记录的 4 条更多：

| 子表字段 | 父表字段 | 删除行为 |
|---|---|---|
| vocabulary.user_id | auth.users.id | 需以约束定义为准 |
| user_progress.user_id | auth.users.id | 需以约束定义为准 |
| vocabulary_category_links.vocabulary_id | vocabulary.id | CASCADE |
| vocabulary_category_links.category_id | vocabulary_categories.id | CASCADE |
| user_settings.user_id | auth.users.id | 需以约束定义为准 |
| vocabulary_review_state.user_id | auth.users.id | 需以约束定义为准 |
| vocabulary_review_state.vocabulary_id | vocabulary.id | CASCADE |
| daily_readings.created_by | auth.users.id | 需以约束定义为准 |
| exam_collections.created_by | auth.users.id | 需以约束定义为准 |
| exam_collection_words.collection_id | exam_collections.id | CASCADE |

注意：本表对未在 list_tables 摘要中显示的 ON DELETE 行为不作推断；需要查 pg_constraint 精确确认后再补齐。

## 4. RLS policy 当前访问模型

以下为 `pg_policies` 实时只读查询摘要。所有 14 张 public 表均启用 RLS；本轮查询到 26 条策略。

| 表 | anon / public | authenticated 普通用户 | 管理员 / 服务端 |
|---|---|---|---|
| vocabulary | 无公开策略 | 仅 `auth.uid() = user_id` 的个人数据 | service_role 受其数据库角色权限控制 |
| user_progress | 无公开策略 | 仅本人行（ALL） | service_role |
| user_settings | 无公开策略 | 仅本人行（ALL） | service_role |
| vocabulary_review_state | 无公开策略 | `user_id = auth.uid()`，且关联词汇属于本人 | service_role |
| vocabulary_category_links | 无公开策略 | 仅关联到本人 vocabulary 的链接 | service_role |
| vocabulary_categories | SELECT true | SELECT true | service_role 可管理 |
| daily_words | SELECT true | SELECT true | service_role 可写入 |
| daily_readings | SELECT 已发布 | SELECT 已发布；管理员邮箱可读全部并执行管理操作 | service_role |
| exam_collections | SELECT 已发布 | SELECT 已发布；管理员邮箱可读全部并执行管理操作 | service_role |
| exam_collection_words | 仅父词书已发布时可读 | 仅父词书已发布时可读；管理员邮箱可管理 | service_role |
| release_notes | 已发布记录可读 | 已发布记录可读；管理员邮箱可管理 | service_role |
| lexique_ai_access_control | 无策略 | 无策略 | 表 ACL 当前只向 service_role 授权 |
| lexique_ai_access_attempts | 无策略 | 无策略 | 表 ACL 当前只向 service_role 授权 |
| lexique_ai_rate_limits | 无策略 | 无策略 | 表 ACL 当前只向 service_role 授权 |

管理员策略目前以 JWT email 与固定管理员邮箱匹配；这与前端页面隐藏/显示管理员入口是两层不同机制。前端门禁不能代替 RLS。

## 5. 当前 ACL 发现：需要进一步收窄的权限

实时 `information_schema.role_table_grants` 查询发现：

- 14 张表均启用 RLS，但多张业务表仍向 `anon` 和 `authenticated` 授予宽泛表级权限。
- 在 `daily_readings`、`exam_collections`、`exam_collection_words`、`release_notes`、`vocabulary`、`user_progress`、`user_settings`、`vocabulary_category_links`、`vocabulary_review_state` 等表上，ACL 结果包含 `TRUNCATE`，部分还包含 INSERT/UPDATE/DELETE。
- `TRUNCATE` 不受 RLS 行策略约束；因此它不应被授予 `anon` 或普通 `authenticated` 客户端角色。即使当前 PostgREST REST 端点不提供任意 SQL 执行，也应遵循最小权限原则收窄。
- AI 三张控制表只向 service_role 返回表权限；daily_words 的 anon/authenticated 权限为 SELECT；vocabulary_categories 对客户端为 SELECT（但当前 ACL 也含 REFERENCES/TRIGGER/TRUNCATE，需要评估是否必要）。

**风险等级：P1 ACL 收敛待处理。** 本轮没有执行 GRANT/REVOKE，也没有测试任何利用路径；不能将此发现表述为已发生的数据泄露或已验证可经网站 REST API 执行 TRUNCATE。

建议单独建立权限修复 PR / migration：
1. 先逐表列出真实客户端需要的 SELECT/INSERT/UPDATE/DELETE。
2. 对 anon/authenticated 撤销不需要的 TRUNCATE、TRIGGER、REFERENCES 及多余 DML。
3. 对个人数据表只保留 authenticated 必需的 DML，并由现有 RLS 限制到 auth.uid()。
4. 对公开内容表保留必要 SELECT；管理员 DML 继续由 authenticated + 管理员 policy 限制。
5. 对 AI 控制表继续仅开放 service_role / Edge Function。
6. 迁移前核对 default privileges、序列权限和 Edge Function 使用的 service_role 路径；迁移后重新执行 ACL、RLS 和正负向 API 测试。

## 6. Edge Functions 实时部署清单

Supabase 实时列表返回 3 个 ACTIVE 函数：

| Function | ACTIVE version | verify_jwt | 主要调用页面/服务 | 备注 |
|---|---:|---|---|---|
| french-pronunciation | 14 | true | study.js | 需要有效 Supabase JWT |
| daily-featured-word | 5 | false | daily-content.js | 不要求平台自动 JWT；函数内部鉴权/写入边界需独立回读 |
| lexique-ai-trial | 10 | false | ai-assistant.js、admin-ai-access.js | 函数内部执行学习者 session 与管理员 JWT/Secret 校验；不能仅凭 verify_jwt=false 判断为无鉴权 |

版本号和 verify_jwt 是本次实时部署列表的读取值；未在本轮发起任何部署。

## 7. 数据/权限待核验项

- [ ] 对 10 条外键逐一回读 `pg_constraint` 的 ON DELETE 细节并补齐。
- [ ] 对全部 14 张表确认 relrowsecurity、relforcerowsecurity、owner、BYPASSRLS 角色边界。
- [ ] 对 public schema 的序列权限及 default privileges 进行同步审计。
- [ ] 读取三个 Edge Function 的当前部署源码，与仓库 main 源码逐项比对。
- [ ] 追踪 `user_settings` 是否应由 settings.js 云端同步，或明确当前仅本地持久化。
- [ ] 追踪 statistics.js 使用的 storage 方法，明确统计指标的数据来源。
- [ ] 验证普通用户 A/B 的个人词汇、进度、复习状态、设置互不可见。
- [ ] 验证 anon 无法写入个人数据/管理内容；普通 authenticated 用户无法管理公共内容。
- [ ] 验证管理员合法操作与普通用户拒绝路径。
- [ ] 对 ACL 收敛单独规划 migration，未经确认不改生产权限。

## 8. 审计边界与更新记录

- 页面—JS 映射来自仓库当前 JS 的静态调用点扫描。
- 表结构、RLS policy、表级 ACL、Edge Function ACTIVE 版本来自 Supabase 项目实时只读查询。
- 未执行写入、migration、GRANT/REVOKE、Edge Function 部署。
- 用户此前确认全站功能回归正常；这不等于 ACL 最小权限审计已通过。
- 后续任何权限修复必须先给出逐页元素树、数据流图、受影响表、RLS/ACL 变更和回滚方案。

| 日期 | 内容 | 状态 |
|---|---|---|
| 2026-12-21 | 初版页面—JS—数据表映射、14 表 RLS/ACL、10 条 FK、3 个 Edge Function 部署状态 | 实时只读审计；ACL 收敛待单独评估 |


## 9. ACL 深度复核与建议权限矩阵（2026-12-21）

本节为第二轮只读复核结果。除 information_schema 外，进一步使用 `pg_class.relacl + aclexplode` 检查显式 ACL，避免仅依赖信息架构视图；同时检查 default privileges、序列 ACL、函数 ACL、函数定义和 Supabase advisors。

### 9.1 确认的 ACL 问题

1. **14 张 public 表全部启用 RLS，但均未 FORCE ROW LEVEL SECURITY；owner 为 postgres。** 表 owner 和 service_role 等具有绕过 RLS 的特殊能力，不能把 FORCE RLS 当作普通客户端权限的替代方案。
2. **多张业务表的 anon 与 authenticated 显式 ACL 含完整 DML 及危险表级权限**：DELETE、INSERT、MAINTAIN、REFERENCES、SELECT、TRIGGER、TRUNCATE、UPDATE。RLS policy 仍会限制大多数行级操作，但不会把不需要的表级能力变成最小权限。
3. **public schema 的 default privileges 存在系统性过宽配置**：
   - owner `postgres` 新建表默认向 anon/authenticated 授予 ALL TABLE PRIVILEGES；
   - owner `supabase_admin` 新建表也默认向 anon/authenticated 授予 ALL TABLE PRIVILEGES；
   - 两个 owner 的新建 sequence 默认授予 anon/authenticated SELECT、UPDATE、USAGE；
   - 新建 function 默认授予 anon/authenticated EXECUTE（并包含 service_role）。
   这意味着只修现有表不够；未来 migration 新建对象会再次继承宽权限。
4. **现有 public sequences**：
   - `lexique_ai_access_attempts_id_seq`
   - `vocabulary_categories_id_seq`
   两条序列均向 anon/authenticated 授予 SELECT、UPDATE、USAGE。前者属于 AI 服务端访问尝试记录，浏览器客户端不应直接操作；后者当前分类表只有 SELECT policy，也没有普通客户端写分类的业务需要。
5. **函数 ACL**：
   - `lexique_ai_consume_rate_limit(text, integer, integer)` 是 SECURITY DEFINER，当前仅 service_role 有 EXECUTE；此边界应保留。
   - `refresh_exam_collection_word_count()`、`set_daily_reading_updated_at()`、`set_exam_collection_updated_at()`、`set_release_notes_updated_at()` 是 trigger functions，当前 EXECUTE 对 PUBLIC/anon/authenticated 开放。它们不应作为客户端 RPC 暴露；后续应核对触发器绑定后收窄普通角色的 EXECUTE。
6. **Supabase Security Advisor**：
   - 3 张 AI 控制表启用 RLS 但没有 policy（INFO）。它们的 ACL 目前只向 service_role 授权，这是有意的 server-only 隔离，不应为了消除 lint 而给客户端增加 policy。
   - Leaked Password Protection Disabled（WARN）：这是已知的 Auth 设置状态；本轮不变更。
7. **Performance Advisor** 另报 3 个未覆盖索引的外键、20 条 RLS initplan 提示、4 组多条 permissive SELECT policy。它们不是本轮 ACL 收敛的直接目标，单独列为性能审计事项。

### 9.2 推荐的最小权限矩阵（目标状态）

以下是拟议目标，不代表已应用：

| 表 | anon | authenticated | service_role |
|---|---|---|---|
| vocabulary | 无权限 | SELECT/INSERT/UPDATE/DELETE（RLS 限本人） | 保留服务端需要的权限 |
| user_progress | 无权限 | SELECT/INSERT/UPDATE/DELETE（RLS 限本人） | 保留 |
| user_settings | 无权限 | SELECT/INSERT/UPDATE/DELETE（RLS 限本人） | 保留 |
| vocabulary_category_links | 无权限 | SELECT/INSERT/UPDATE/DELETE（RLS 通过本人词汇归属限制） | 保留 |
| vocabulary_review_state | 无权限 | SELECT/INSERT/UPDATE/DELETE（RLS 限本人及本人词汇） | 保留 |
| vocabulary_categories | SELECT | SELECT | 保留 |
| daily_words | SELECT | SELECT | 保留（Edge Function 写入） |
| daily_readings | SELECT | SELECT + INSERT/UPDATE/DELETE（管理员 RLS policy 限制） | 保留 |
| exam_collections | SELECT | SELECT + INSERT/UPDATE/DELETE（管理员 RLS policy 限制） | 保留 |
| exam_collection_words | SELECT | SELECT + INSERT/UPDATE/DELETE（管理员 RLS policy 限制） | 保留 |
| release_notes | SELECT | SELECT + UPDATE/DELETE（管理员 RLS policy 限制；当前无 INSERT policy） | 保留 |
| lexique_ai_access_control | 无权限 | 无权限 | 保留 |
| lexique_ai_access_attempts | 无权限 | 无权限 | 保留 |
| lexique_ai_rate_limits | 无权限 | 无权限 | 保留 |

对客户端角色，所有业务表均不需要 `TRUNCATE`、`MAINTAIN`、`TRIGGER`、`REFERENCES`。不要把 service_role 也按客户端角色收窄；Edge Functions 依赖 service_role 访问服务端数据。

### 9.3 建议 migration 的执行顺序

**阶段 A：现有表 ACL（仅在确认后执行）**

1. 对 14 张表撤销 anon/authenticated 的 ALL。
2. 按 9.2 矩阵逐表重新授予 SELECT / 必要 DML。
3. service_role 保持现有权限；不对 owner 权限做变更。
4. 对两条 public sequence 撤销 anon/authenticated 全部权限；service_role 保留。
5. 对四个 trigger functions 撤销 PUBLIC/anon/authenticated 的 EXECUTE；保留触发器定义与函数 owner。对 SECURITY DEFINER rate-limit RPC 维持 service_role only。

**阶段 B：default privileges（防止未来回弹）**

分别针对 `postgres` 与 `supabase_admin` 两个实际对象创建者，在 `public` schema：
- 对未来 TABLES 撤销 anon/authenticated 的默认 ALL；
- 对未来 SEQUENCES 撤销 anon/authenticated 的默认 ALL；
- 对未来 FUNCTIONS 撤销 PUBLIC、anon、authenticated 的默认 EXECUTE；
- service_role 默认权限是否保留，按 Edge Function 实际需求保持；新建 SECURITY DEFINER 函数应改为显式授予 service_role，而不是依赖 PUBLIC。

**阶段 C：回归验证**

- anon：公开词书/阅读/更新日志/分类/每日精选仍可读；个人数据与管理写入全部拒绝。
- authenticated 普通用户：只能读写自己的 vocabulary、progress、settings、review state、category links；不能管理阅读、词书或更新日志。
- authenticated 管理员：管理员页面现有阅读、词书、更新日志 CRUD 正常。
- service_role Edge Functions：daily featured word、AI access/rate limit、pronunciation 依赖路径正常。
- 新建临时表/序列/函数，验证 default privileges 不再自动授予客户端宽权限；完成后清理临时对象。
- 复查 pg_class ACL、information_schema grants、pg_default_acl、sequence ACL、function ACL 与 Security Advisor。

### 9.4 当前禁止直接执行的操作

- 不在未核对所有前端 CRUD 调用与管理员功能前撤销 authenticated 的 INSERT/UPDATE/DELETE。
- 不向 AI 控制表新增 anon/authenticated RLS policy。
- 不删除或重建 RLS policies。
- 不改表 owner、不启用 FORCE RLS 作为一揽子修复。
- 不撤销 service_role 的 Edge Function 所需权限。
- 不执行任何生产 GRANT/REVOKE，直至 migration 经过代码审查、备份/回滚方案确认和维护窗口安排。

### 9.5 审计结论

当前最值得优先修复的不是某一张表的单独 TRUNCATE，而是 **现有对象 ACL 过宽 + 两个对象 owner 的 default privileges 过宽** 这一组合问题。若只修现有表而不修默认权限，后续新建表、序列和函数会重新引入同类风险。

本轮依然是只读审计；上述矩阵和 migration 顺序属于待审查方案，尚未应用。
