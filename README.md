# Rexique — HarmonyOS Native App

This directory is the native HarmonyOS Stage-model application. The UI is implemented in ArkTS/ArkUI; it is not a WebView wrapper.

## Source of truth and workflow

- GitHub branch: `feat/harmonyos-native-app`
- GitHub is the canonical source of code.
- Open this `HarmonyOS/` directory as the project root in DevEco Studio.
- Use DevEco Studio to sync dependencies, build, run, and verify on the HarmonyOS emulator.
- Commit validated changes back to this branch.

## Toolchain baseline

The project configuration targets the user's confirmed DevEco model version `26.0.1`. SDK and Hvigor compatibility must be checked in the installed DevEco Studio before the first build. No signing secrets or Supabase credentials belong in this repository.

## Architecture

```text
HarmonyOS/
├── AppScope/                         # Application-wide metadata/resources
├── entry/
│   └── src/main/
│       ├── ets/
│       │   ├── entryability/          # UIAbility lifecycle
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

## Migration boundaries

- Keep the existing Web app, CSS, JavaScript, SQL migrations, and Supabase Edge Functions intact.
- Reimplement presentation and client-side behavior in ArkTS; do not copy DOM code into the native app.
- Reuse the existing Supabase project, schema, RLS policies, and Edge Functions where their contracts are suitable.
- Implement and verify authentication before exposing account-scoped data.
- Do not embed service-role keys, API secrets, or other private credentials in ArkTS source.

## Current status

- [x] Native Stage-model project scaffold added.
- [x] ArkTS app entry and initial native tab shell added.
- [x] Initial native page placeholders added.
- [ ] Confirm local DevEco build and emulator launch.
- [ ] Implement Supabase authentication and session lifecycle.
- [ ] Migrate vocabulary, collections, review scheduling, and user progress.
- [ ] Complete feature parity and regression verification.
