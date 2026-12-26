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

The app receives the redirect in `EntryAbility.onCreate()` or `EntryAbility.onNewWant()`, reads the access and refresh tokens returned in the URI fragment, fetches the authenticated user, and stores the session in the encrypted local KV store. Recovery callbacks open the native new-password form.

## Migration boundaries

- Keep the existing Web app, CSS, JavaScript, SQL migrations, and Supabase Edge Functions intact.
- Reimplement presentation and client-side behavior in ArkTS; do not copy DOM code into the native app.
- Reuse the existing Supabase project, schema, RLS policies, and Edge Functions where their contracts are suitable.
- Implement and verify authentication before exposing account-scoped data.
- Never embed service-role keys, AI API secrets, or other private credentials in ArkTS source.

## Current status

- [x] Native Stage-model project scaffold added.
- [x] ArkTS app entry and initial native tab shell added.
- [x] Supabase password sign-in, signup, resend, recovery request, and encrypted session persistence added.
- [x] Native URI callback handling and password update flow added.
- [ ] Add the native redirect URI to Supabase Auth Redirect URLs.
- [ ] Confirm local DevEco build and emulator launch.
- [ ] Exercise signup confirmation, resend, and password recovery end to end.
- [ ] Migrate vocabulary, collections, review scheduling, and user progress.
- [ ] Complete feature parity and regression verification.
