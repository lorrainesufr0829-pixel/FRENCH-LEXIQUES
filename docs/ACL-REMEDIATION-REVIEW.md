# LEXIQUE ACL least-privilege remediation — review notes

**Status:** Draft for review only. The migration has not been applied to any Supabase database.
**Branch:** `security/least-privilege-acl-review-20261221`
**Scope:** Existing ACLs and default privileges for objects in the `public` schema only.

## Affected page / element tree

```text
LEXIQUE
├── Public content
│   └── index.html
│       ├── Daily featured word / category lookup
│       └── Daily reading preview
├── Learner area
│   ├── library.html          personal vocabulary CRUD + category links
│   ├── study.html            study data reads
│   ├── study-session.html    review state + progress writes
│   ├── import.html           vocabulary inserts
│   ├── statistics.html       progress reads
│   ├── settings.html         user settings data (where DB-backed)
│   ├── reading.html          published reading reads
│   └── exam-collections.html published collection reads
└── Admin area
    ├── admin.html
    ├── admin-exam-collections.html  collection / word CRUD
    ├── admin-reading.html           reading CRUD
    ├── admin-changelog.html         release note update/delete
    └── admin-ai-access.html         server-only AI access controls
```

### Element → implementation → data mapping

| UI / operation | HTML + JS responsibility | Database objects |
|---|---|---|
| Personal word list, add/edit/delete | `library.html`, `js/storage.js` | `vocabulary` |
| Category and level labels / links | `js/vocabulary.js`, `js/daily-content.js` | `vocabulary_categories`, `vocabulary_category_links` |
| Progress and spaced repetition | `js/storage.js`, `js/study.js` | `user_progress`, `vocabulary_review_state` |
| Home shared content | `index.html`, `js/daily-content.js` | `daily_words`, `daily_readings` |
| Published exam collections | `exam-collections.html`, `js/exam-collections.js` | `exam_collections`, `exam_collection_words` |
| Admin collection editor | `admin-exam-collections.html`, `js/admin-exam-collections.js` | `exam_collections`, `exam_collection_words` |
| Admin reading editor | `admin-reading.html`, `js/admin-reading.js` | `daily_readings` |
| Admin release-note editor | `admin-changelog.html`, `js/admin-changelog.js` | `release_notes` |
| AI access control | `admin-ai-access.html` + Edge Functions | `lexique_ai_access_control`, `lexique_ai_access_attempts`, `lexique_ai_rate_limits` |

No HTML, CSS, browser JS, Edge Function source, table data, RLS enablement, or RLS policy definitions are changed by this PR. The SQL permission changes can nevertheless affect all pages listed above.

## What the migration changes

1. **Existing public tables:** revoke all table privileges from `anon` and `authenticated`, then grant back only the operations used by the application.
2. **Personal learner data:** authenticated CRUD remains for `vocabulary`, `user_progress`, `user_settings`, `vocabulary_category_links`, and `vocabulary_review_state`. Existing RLS policies remain responsible for restricting rows to the owner.
3. **Shared catalogue / published content:** public SELECT remains for `vocabulary_categories`, `daily_words`, `daily_readings`, `exam_collections`, `exam_collection_words`, and `release_notes`.
4. **Editorial writes:** authenticated table privileges remain for reading/collection management, but existing RLS admin policies continue to gate actual writes. `release_notes` receives UPDATE/DELETE only because the current admin script uses update and the live policy inventory has no INSERT policy.
5. **Sequences:** revoke direct sequence privileges from browser roles. Current frontend reads category IDs but does not create shared category rows; AI attempt sequence use is server-side.
6. **Trigger functions:** revoke direct EXECUTE from PUBLIC / anon / authenticated for four trigger functions. Trigger bindings are not removed; service_role ACLs are not changed.
7. **Future objects:** remove broad default table, sequence, and function grants for object creators `postgres` and `supabase_admin` in `public` only. Other schemas' default ACLs are not touched.
8. **AI tables:** no grants are added to the three AI internal tables. Their current service_role-only boundary is preserved.
9. **Rate-limit RPC:** the SECURITY DEFINER function remains service_role-only; client EXECUTE is explicitly revoked.

## Target privilege matrix

| Public table | anon | authenticated | Enforcement |
|---|---|---|---|
| vocabulary | none | SELECT/INSERT/UPDATE/DELETE | existing owner RLS |
| user_progress | none | SELECT/INSERT/UPDATE/DELETE | existing owner RLS |
| user_settings | none | SELECT/INSERT/UPDATE/DELETE | existing owner RLS |
| vocabulary_category_links | none | SELECT/INSERT/UPDATE/DELETE | existing linked-vocabulary ownership RLS |
| vocabulary_review_state | none | SELECT/INSERT/UPDATE/DELETE | existing owner + vocabulary ownership RLS |
| vocabulary_categories | SELECT | SELECT | read policy |
| daily_words | SELECT | SELECT | public read policy |
| daily_readings | SELECT | SELECT + INSERT/UPDATE/DELETE | published-read + admin RLS |
| exam_collections | SELECT | SELECT + INSERT/UPDATE/DELETE | published-read + admin RLS |
| exam_collection_words | SELECT | SELECT + INSERT/UPDATE/DELETE | published-read + admin RLS |
| release_notes | SELECT | SELECT + UPDATE/DELETE | published-read + admin RLS; no INSERT policy observed |
| lexique_ai_access_control | none | none | service_role only |
| lexique_ai_access_attempts | none | none | service_role only |
| lexique_ai_rate_limits | none | none | service_role only |

Admin is still an authenticated user evaluated by the existing RLS policies; this migration does not introduce a database role or change admin identity logic.

## Important implementation notes / risks

- PostgreSQL table ACLs and RLS are separate layers. This migration narrows table-level capabilities; it does not replace RLS.
- The current category-link policy inventory already contains an authenticated-only owner check. The migration preserves it and removes anon table privileges.
- The `release_notes` insert capability is intentionally not granted. If the admin UI is later changed to insert rows, add a deliberate INSERT policy and grant after reviewing that workflow.
- The migration assumes the audited object owners remain `postgres` / `supabase_admin`. Re-check ownership before applying if the schema changes.
- The `ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin` statements require the migration execution role to be permitted to alter that role's defaults. Confirm this in a staging database first.
- The migration is wrapped in a transaction. A permission/role error should abort the transaction rather than leave a partial ACL state.
- The rollback SQL deliberately restores the broad pre-audit ACL pattern. It is emergency rollback material, not a recommended steady state.
- No production SQL was executed by this PR authoring task.

## Required pre-merge / pre-deploy checks

### 1. SQL / schema checks

- [ ] Apply the migration to an isolated staging database with the same Postgres major version and role setup.
- [ ] Confirm all 14 public tables still have RLS enabled.
- [ ] Confirm service_role grants are unchanged.
- [ ] Confirm AI internal tables remain inaccessible to anon/authenticated.
- [ ] Confirm trigger rows still point to the four trigger functions.
- [ ] Confirm `lexique_ai_consume_rate_limit(text,integer,integer)` is executable by service_role and not by PUBLIC / anon / authenticated.
- [ ] Inspect `pg_class.relacl`, `pg_proc.proacl`, and `pg_default_acl` after applying.
- [ ] Create disposable test table/sequence/function as postgres and supabase_admin in staging; verify no anon/authenticated default grants. Drop test objects afterwards.
- [ ] Run Supabase Security Advisor; do not try to clear expected INFO entries for service-only AI tables by adding client policies.

### 2. Role-based functional regression

- [ ] anon can read published readings, published exam collections and words, published release notes, shared categories, and daily words.
- [ ] anon cannot read or write personal vocabulary, progress, settings, review state, or category links.
- [ ] normal authenticated user can create/read/update/delete only their own vocabulary and linked review/progress/settings data.
- [ ] normal authenticated user cannot insert/update/delete shared readings, exam collections, collection words, or release notes.
- [ ] admin can create/update/delete readings and exam collections / collection words through existing admin UI.
- [ ] admin can update/delete release notes; verify the current UI does not require INSERT.
- [ ] French pronunciation and AI Edge Functions still work with their existing service-role/server-side permissions.
- [ ] Run real browser regression for Library, Study, Import, Statistics, Reading, Exam Collections, and all admin editors.

### 3. Rollback

The companion file `supabase/rollback/20261221_restore_pre_acl_remediation.sql` restores the pre-remediation ACL pattern observed on 2026-12-21. It does not restore table data or alter RLS policies. Because it reintroduces broad grants, use only with explicit approval and after recording the post-migration ACL state.

## Review boundary

This PR is a code review artifact only. Do not merge or apply to production until the owner has reviewed the SQL, staging checks have passed, and a production backup / maintenance window / rollback decision is documented.
