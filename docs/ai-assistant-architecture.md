# LEXIQUE AI — Integrated Architecture

## User experience
- LEXIQUE remains the single public website and account system.
- Every user signs in or registers with their email and password through Supabase Auth.
- The AI assistant is embedded as a floating paw/mascot launcher with a right-hand desktop sidebar and a full-screen mobile panel.
- Opening the AI assistant requires a second, shared AI access password. This grants AI access only; it does not create another user account.
- The AI session is bound to the authenticated Supabase user ID and expires after seven days. Rotating the shared password invalidates prior AI sessions.
- Target authorization contract: AI access administration requires both a verified Supabase Auth JWT for the configured administrator email and the separate server-side management token. PR #41 updates the canonical function source; this contract is not active in production until the Edge Function is deployed.

## Data access
- The AI gateway validates the user's Supabase access token through Supabase Auth.
- The gateway reads vocabulary, user_progress, and vocabulary_review_state using the user's own JWT as the PostgREST Authorization bearer.
- Existing RLS policies remain the data access boundary. The service-role key is used only for AI access-control records and private Skill assets; it is never used as the bearer for learning-data queries.
- AI requests do not write to formal learning tables in this phase.

## AI services
- The canonical Edge Function source is `supabase/functions/lexique-ai-trial/index.ts` in the FRENCH-LEXIQUES repository.
- Private Skill guides are loaded server-side from the `lexique-ai-skills` private Storage bucket.
- The Qianwen API key and HMAC session secret remain Function Secrets and are never sent to the browser.

## Deployment
1. Merge the reviewed website changes to `main` to publish the Pages front end.
2. Deploy the canonical Edge Function from this repository to Supabase project `uccznppecrkdbgykrucx`.
3. Verify email/password auth, AI password verification, session-to-user binding, RLS-scoped context reads, desktop sidebar, mobile layout, logout and token expiry.
4. Keep the former standalone Studio trial page out of the public LEXIQUE navigation.
