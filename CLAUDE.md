# europe-trip-2026

Static GitHub Pages site (no build step). Served from `main` at the repo root.

- Trip content lives in `trip.js` (`window.TRIP`). Change plans there, not in `app.js`.
- Coordinates are `[lng, lat]`. Places are referenced by key from `days[].pins` and `days[].it[][2]`.
- The repo and site are PUBLIC: never add booking/reference numbers, phone numbers, full names, passport/visa info or private to-dos.
- Libraries load from unpkg (maplibre-gl@4.7.1). Keep versions pinned.
- After changing `trip.js`, check every pin key exists in `places`.
- index.html loads trip.js/routes.js/app.js with ?v=N. Bump N when you change them so phones don't mix old and new files. sw.js caches network-first for offline use.
