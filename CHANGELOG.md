# Changelog

## Unreleased

### Changed (security)
- Messaging: `<OASISMessaging>`, `<OASISChatWidget>` and `useOASISMessaging` now create their engine with end-to-end
  encryption `'required'` by default (before, they used the engine default, plain text). A message to a recipient who
  has not published a device key is not sent: it is marked failed with an error. Opt out explicitly with the new
  `encryption` prop: `'whenAvailable'`, or `'off'` (local tests only). An unknown value throws instead of falling back
  to a weaker mode. `messagingEncryption()` is exported.
- `@oasisomniverse/web4-api` is now `^2.2.0`, the first published version with the `encryption` option.

### Added
- Unit tests for the messaging components: `npm test` (vitest and jsdom).
