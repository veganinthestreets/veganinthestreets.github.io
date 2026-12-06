---
name: geojson-spot-creator
description: Research, classify, draft, or update Portland food and dessert venues for the Portland Vegan Map's GeoJSON collection.
---

# GeoJSON Spot Creator

Start by checking what is already verified for each storefront. When details are missing, stale, or conflicting, research the location thoroughly before drafting or updating its feature. Check the venue’s official location page, menu, and recent announcements, and use a reliable address source to verify the pin. Reuse existing details when their sources still support them. Flag anything you cannot verify instead of guessing.

Read `pages/maps/portland-vegan-spots.geojson` for the current records and field names. For every proposed addition or update, show the complete GeoJSON feature for each affected location in a fenced JSON block, followed by source links and any unresolved fields. If there are multiple features, show them together as a JSON array. Ask the user to approve the snippets and wait for approval before editing the collection, even when the initial request says to add a spot. An already approved snippet can be applied directly. Show any material revisions for review before writing.

Use the [properties schema and field reference](references/fields.md) to check required fields, optional fields, and allowed values. See the [example collection](references/example-spots.geojson) for fictional examples.

1. Check the venue's official location page, current menu, or official social account. Verify the location name, address, and vegan status. Prefer the storefront's own page for branch-specific details and report conflicts that affect the listing.
2. Use one feature per physical location. Use `vegan` for a fully vegan menu and `vegan-friendly` for a meaningful vegan option for the venue type. Keep `venueType` separate from `foodTypes`. An ice cream shop can be a `dessert-shop` with `ice-cream` as a food type, and a restaurant or cart can qualify for either vegan status.
3. Geocode once during research using the [PortlandMaps Active Address Points layer](https://www.portlandmaps.com/od/rest/services/COP_OpenData_Property/MapServer/1272) or Oregon's public address locator. Match the street number, directional prefix, street, ZIP code, and unit when applicable. Prefer an exact unit match or the main address point for a listing without a unit. Request WGS 84 (`outSR=4326` in ArcGIS) and store the point as `[longitude, latitude]` (`[x, y]`). Keep the display address and cite the coordinate source in the review. The map should use the stored point directly. Use `geometry: null` for an unverified pin and mention it in the handoff. Compare verified points with `pages/maps/portland-city-limits.geojson` when scope is unclear. Flag locations beyond the incorporated city and temporary pop-ups for review.
4. Use a stable, unique ID, the business `name`, a `locationName` when it helps identify a branch, the full `address`, and one `websiteUrl` where available. Prefer a storefront-specific official page when one exists. Use `notes` only for useful venue details. Keep the boundary in its separate collection.
5. Store verified hours per storefront using the hours schema in the field reference. For a close at or after midnight, put the interval under its opening day and set `closesNextDay: true`. If any regular day is unresolved, leave the weekly schedule out and explain the conflict in the review.
6. Before writing, check for duplicate IDs and storefront addresses. After writing, parse the GeoJSON, verify the affected feature IDs and geometry, and check the schedules against the sources. Report source links and remaining unknowns.

Kate’s Ice Cream is the existing example of a fully vegan dessert shop with two storefronts that share a business name and have different weekday hours.
