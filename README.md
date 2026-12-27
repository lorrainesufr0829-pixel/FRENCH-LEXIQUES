# Rexique — HarmonyOS Native App

This directory is the native HarmonyOS Stage-model application. The UI is implemented in ArkTS/ArkUI; it is not a WebView wrapper.

## Source of truth and workflow

- GitHub branch: `feat/harmonyos-native-app`
- GitHub is the canonical source of code.
- Open this `HarmonyOS/` directory as the project root in DevEco Studio.
- Use DevEco Studio to sync dependencies, build, run, and verify on the HarmonyOS emulator.
- Commit validated changes back to this branch.

## Toolchain baseline

The project configuration targets the user's confirmed DevEco model version `26.0.1`. SDK and Hvigor compatibility must be checked in the installed DevEco Studio before the first build. No service-role keys, AI API secrets, or other private server credentials belong in this repository. The Supabase publishable key is a client-side public key.

## Architecture

```text
HarmonyOS/
├── AppScope/                         # Application-wide metadata/resources
├── entry/
│   └── src/main/
│       ├── ets/
│       │   ├── entryability/          # UIAbility lifecycle and incoming links
│       │   ├── pages/                 # ArkUI pages
│       │   ├── components/            # Shared UI components
│       │   ├── models/                # Domain models
│       │   ├── services/              # Auth/API/data access
│       │   ├── utils/                 # Shared utilities
│       │   └── constants/             # App constants/design tokens
│       ├── resources/                 # Native resources and page profile
│       └── module.json5
├── build-profile.json5
├── hvigor-config.json5
├── hvigorfile.ts
└── oh-package.json5
```

## Authentication redirect setup

The native app uses the custom URI `rexique://auth/callback` for signup confirmation, confirmation resend, and password recovery.

Before testing email flows, add this exact value to **Supabase Dashboard → Authentication → URL Configuration → Redirect URLs**:

```text
rexique://auth/callback
```

Do not replace the project's Site URL and do not remove the existing GitHub Pages callback URL. This app-side change does not modify production Supabase settings or email templates.

The app receives the redirect in `EntryAbility.onCreate()` or `EntryAbility.onNewWant()`. The preferred callback carries a one-time `token_hash` and a verification `type`; the app exchanges it with Supabase over HTTPS and stores the returned session in the encrypted local KV store. Legacy implicit token-fragment callbacks are still accepted for compatibility, but new email templates should use the one-time token-hash format. Recovery callbacks open the native new-password form.

### Required Supabase email template updates

To avoid putting access and refresh tokens in a custom-scheme URL, update the email templates in **Authentication → Email Templates**:

**Confirm signup** (link target):

```html
<a href="{{ .RedirectTo }}?token_hash={{ .TokenHash }}&type=email">Confirm your email</a>
```

**Reset password** (link target):

```html
<a href="{{ .RedirectTo }}?token_hash={{ .TokenHash }}&type=recovery">Reset password</a>
```

Keep the existing email copy and replace only the link target in both templates. This template format is compatible with both clients: the Web `auth-callback.html` already reads `token_hash` and calls Supabase `verifyOtp`, while the HarmonyOS app calls `POST /auth/v1/verify` and stores the returned session. Supabase substitutes the request-specific `{{ .RedirectTo }}`, so Web requests continue to return to the GitHub Pages callback and HarmonyOS requests return to `rexique://auth/callback`. The access and refresh tokens are returned in the HTTPS response body, not in the deep-link URL.

## Migration boundaries

- Keep the existing Web app, CSS, JavaScript, SQL migrations, and Supabase Edge Functions intact.
- Reimplement presentation and client-side behavior in ArkTS; do not copy DOM code into the native app.
- Reuse the existing Supabase project, schema, RLS policies, and Edge Functions where their contracts are suitable.
- Implement and verify authentication before exposing account-scoped data.
- Never embed service-role keys, AI API secrets, or other private credentials in ArkTS source.

## Current status

### Implemented in the GitHub source

- [x] Native Stage-model project scaffold, ArkUI tab shell, and custom authentication callback.
- [x] Supabase password sign-in, signup, resend, recovery request, password update, and encrypted local session persistence.
- [x] Shared session access for page data requests, token refresh, and invalid-session handling.
- [x] Personal vocabulary list and search, shared vocabulary categories, published exam-book discovery, and joining a personal exam book.
- [x] Personal learning progress and statistics reads.
- [x] Personal vocabulary training queues for new, due, and weak words, with the same SM-2-inspired rating intervals as the Web client.
- [x] Exam-book training through the existing `get_exam_collection_scoped_training_queue` RPC and a separate `exam_collection_review_state` schedule.
- [x] Main page actions, tab navigation, collection entry/exit, and sign-out interaction.
- [x] Equal-width, centered bottom navigation items.

### Pending verification and remaining parity

- [ ] Build the current GitHub source in DevEco Studio and resolve any ArkTS/compiler or SDK compatibility issues.
- [ ] Run the app in the DevEco emulator and verify sign-in, session restoration, vocabulary reads, study writes, exam-book joins, and review-state writes.
- [ ] Visually verify bottom safe-area spacing and all touch targets on the emulator.
- [ ] Exercise signup confirmation, resend, and password recovery end to end.
- [ ] Port the Web client's other study question types, pronunciation/audio playback, and advanced session options.
- [ ] Complete regression verification before considering a merge to `main`.

The code changes above do not apply database migrations, modify RLS policies, alter email templates or redirect settings, deploy the Web app, or merge this branch. The existing Supabase schema, RLS policies, and scoped exam-book RPC are reused as-is.
