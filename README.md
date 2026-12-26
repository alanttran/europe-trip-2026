# Central Europe winter itinerary (Dec 16–26, 2026)

A shareable day-by-day itinerary with a 3D map: Frankfurt → Nuremberg → Prague → Český Krumlov → Vienna.
Written after the trip, with tips on what worked (and what to check first). Pick a day to fly the map to that day's stops.

Live site: https://alanttran.github.io/europe-trip-2026/

## Files
- `trip.js`: all trip data (places, route legs, days, restaurants). Edit this to change the plan.
- `app.js`: map and panel logic (MapLibre GL JS).
- `index.html`: layout and styles.

## Run locally
Open `index.html` through a local server (the map needs http, not file://):

```
npx serve .
```

## Data sources
- Map tiles: OpenFreeMap (OpenStreetMap data), no API key.
- Terrain: AWS Terrain Tiles (terrarium encoding).

## Privacy
This repo and site are public. Keep booking numbers, phone numbers, full names,
visa or passport details and private to-dos out of every file.

## Artwork
The mascot poses in `img/` are clipart bought by the site owner from Cute Dreamy Store (free commercial license, not for resale as images). Do not reuse them elsewhere.
