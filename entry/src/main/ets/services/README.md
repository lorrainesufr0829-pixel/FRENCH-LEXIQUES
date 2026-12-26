# Native services

Service modules are the only layer that should communicate with Supabase or other remote APIs.

Planned modules:

- `AuthService.ets`: sign-in, sign-up, sign-out, session restoration.
- `VocabularyService.ets`: vocabulary and category queries/mutations.
- `StudyService.ets`: review state, spaced repetition, progress updates.
- `ExamCollectionService.ets`: published collections and user-owned collections.
- `AiService.ets`: authenticated calls to existing Supabase Edge Functions.

Security requirements:

- Never ship Supabase service-role keys or AI provider secrets in the app.
- Use only the public anon/publishable client key on the client, protected by RLS.
- Do not invent endpoint contracts; verify each function and database schema before implementing its client.
- Handle token refresh, expired sessions, offline state, and request timeouts explicitly.
