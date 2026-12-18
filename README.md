![Travel Adviser banner](docs/assets/banner.svg)

![Travel Adviser screenshot](docs/assets/screenshot.png)

# Travel Adviser

A travel-discovery interface for finding restaurants, stays and attractions around you — split place list + map, category filters, search and saved places. Built with **React 19, Vite and Material UI v7**.

## Status: interface complete, live data not connected

This build deliberately ships **without API keys**, so it shows no real
places, ratings, prices or bookings. Instead:

- the list renders clearly labelled **preview cards** describing the fields
  each real listing will show (`src/data/placePreviews.js`),
- the map panel is a styled **layout preview** whose category pins really do
  filter the list, with working zoom controls,
- search, category chips, bookmarks and empty states all work locally.

## The blank-page bug (fixed)

The app previously rendered a blank page with
`TypeError: Cannot read properties of undefined (reading 'up')`.
`Header/Style.js` used `makeStyles` from the legacy **`@mui/styles` v6**
package, which expects the old theme shape, while **`@mui/material` v7** was
installed — so `theme.breakpoints.up` blew up on first render.

Fix: `@mui/styles` (and the unused `google-map-react`) were removed, and all
styling migrated to MUI v7-native `sx` props plus a shared theme in
`src/theme.js`. No `makeStyles` remains anywhere.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build
```

## Connecting live data

1. Create a Google Cloud API key with the **Maps JavaScript API** and
   **Places API** enabled, restricted to your domain.
2. Add it to a local `.env` file (git-ignored — never commit keys):

   ```bash
   VITE_GOOGLE_MAPS_API_KEY=your-key-here
   ```

3. Swap the map layout preview in `src/components/Map/Map.jsx` for
   `@react-google-maps/api`'s `GoogleMap` (already a dependency), restore
   Places `Autocomplete` in the search bar, and fetch nearby places with
   **Axios** (already a dependency) as the map moves — replacing the preview
   cards in `src/data/placePreviews.js` with real place details.

## Project structure

```
src/
  theme.js                     MUI v7 theme (palette, type, shape)
  data/placePreviews.js        illustrative preview cards + categories
  components/
    Header/Header.jsx          app bar, saved count, data-status pill
    List/List.jsx              place list + empty states
    Map/Map.jsx                map layout preview, pins, zoom
    PlaceDetails/PlaceDetails.jsx  one place card
  App.jsx                      hero, search, filters, split layout
```

## Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Build for production
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Roadmap

- Connect live Google Maps + Places data with your own API key (steps above)
- Rating, price and type filters on real listings
- Persist saved places
- Deploy a live demo

## Author

Built by [Vansh Kumar](https://github.com/Vexora-Tech).
