# FRAME — Expo movie discovery

A small Expo + React Native + TypeScript app with a movie list and detail screen, English/German/Arabic strings, RTL-aware controls, long-title fixtures, and TMDB integration.

## Requirements and run

- Node.js 20.19+ (Expo SDK 54 requirement) and npm.
- iOS Simulator, Android emulator/device, or Expo Go compatible with SDK 54.

```sh
npm install
cp .env.example .env
# Optional: add your TMDB Read Access Token to .env
npm start
```

Use `i` or `a` in the Expo terminal to open iOS or Android. On the web, run `npm run web` after installing dependencies. Without a token, the app displays bundled sample movies. Network/API failures also fall back to fixtures.

## TMDB setup

1. Create a TMDB account and request an API credential at <https://www.themoviedb.org/settings/api>.
2. Copy the **API Read Access Token** (Bearer token) to `.env` as `EXPO_PUBLIC_TMDB_ACCESS_TOKEN=...`.
3. Restart Expo after changing `.env`.

The app calls `GET /3/movie/popular` with locale-specific `language` and uses TMDB image URLs for artwork. Keep in mind that `EXPO_PUBLIC_` values are bundled into the client: this is suitable for a learning/demo app, not a secret-bearing production architecture. For production, proxy TMDB requests through a server you control. Follow the current TMDB attribution and usage terms: <https://developer.themoviedb.org/docs/attribution>.

## Localization and RTL

The language control switches among English (`en`), German (`de`), and Arabic (`ar`). Labels and copy are translated in `src/i18n.ts`. Dates and decimal ratings use `Intl.DateTimeFormat` and `Intl.NumberFormat` with the active locale. Arabic uses an RTL-aware back arrow and logical `start`/`end` positioning; React Native may require a reload after changing global RTL direction. Text uses flexible/wrapping layouts and search input uses `textAlign: 'auto'`.

## Locale-by-screen verification matrix

Use the in-app language control for each row. On a device/simulator, reload after switching to Arabic if the platform has not reapplied global RTL direction. For deterministic layout checks, tap the extra-long title fixture in English, German, and Arabic (or temporarily replace fixture title/overview strings with equally long translated samples).

| Screen | EN (LTR) | DE (LTR) | AR (RTL) | Pass criteria |
|---|---|---|---|---|
| Movie list | Check heading, search, posters and ratings | Check long copy and card title wrapping | Check RTL reading order, search, language selector and rating badge | No clipped heading; title wraps within card; badge stays inside poster; controls remain tappable |
| Movie details | Open a fixture and inspect title, release date, score and synopsis | Check longer labels/date and long title | Check title/synopsis alignment, localized date/numerals and back arrow | No title/metadata overlap; synopsis remains readable; back action returns to list |
| Empty/search state | Search a nonexistent term | Repeat with German text | Repeat with Arabic text | Empty message is translated and aligned naturally |
| Data fallback | Run without a token or disconnect network | Repeat | Repeat | Fixture list and details render; offline notice is readable |

## Checks

```sh
npm run typecheck
npm start
```

Fixtures intentionally include a very long movie title so wrapping can be checked without TMDB access.
