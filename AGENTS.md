# Vegan In The Streets

This is a static GitHub Pages site with plain HTML, CSS, and JavaScript. Use direct relative links to HTML files so recipes and navigation work when opened from disk. The recipe index is `index.html`, individual recipes live in `pages/recipes/`, and shared styling is in `css/main.css`.

## Portland Vegan Map

- The map is `pages/maps/portland-vegan-map.html`. It uses Leaflet with OpenStreetMap Standard tiles, visible attribution, and a full-page layout below the Recipes and Portland Map toolbar. The opening view fits the venue pins when available and stops zooming out at zoom 10. The loader is `pages/maps/map-loader.gif`. Positron is documented in the page as an optional basemap.
- The official city-limits outline is `pages/maps/portland-city-limits.geojson`. Venue records live in the separate `pages/maps/portland-vegan-spots.geojson` collection. Use the `geojson-spot-creator` skill for venue entries.
- The map loads the city boundary and plots venue Point features from the collection. Each pin opens a popup with venue details. Entries with pending geometry stay in the collection until their coordinates are verified.

## Local map preview

Run `node scripts/preview.cjs` from the repo root and open the URL it prints. The server binds to `127.0.0.1` on port 8090 by default. Pass a different port as the first argument if needed. It is a local development tool. The published site remains static.

Use HTTP for the map preview. A `file:///` tab does not provide the web referrer required by OpenStreetMap's public tile service. If an older preview shows the map but omits its boundary or loader, check the GeoJSON and GIF requests for 404s. Confirm that the page, boundary, venue file when present, and loader return HTTP 200. Verify rendering separately in a browser when available, and say which checks ran.
