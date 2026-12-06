# Venue fields

## Feature shape

Each storefront is one `Feature` inside the shared `FeatureCollection`. The top-level feature keys are `type` (the literal `Feature`), `id` (a stable, unique string), `geometry` (a WGS 84 Point ordered `[longitude, latitude]`, or `null` if unverified), and `properties` (the venue object below).

## Properties schema

| Property | Type | Required | Meaning |
| --- | --- | --- | --- |
| `name` | String | Yes | Public business name. |
| `locationName` | String | No | Branch label when it helps distinguish storefronts. |
| `veganStatus` | String enum | Yes | `vegan` or `vegan-friendly`. |
| `venueType` | String enum | Yes | The location's primary format. See allowed values below. |
| `foodTypes` | Array of strings | Yes | Lowercase tags for the food served. |
| `address` | String | Yes | Full display address, including unit if applicable. |
| `websiteUrl` | HTTP(S) URL string | No | One official link. Prefer a branch-specific page when available. |
| `hours` | Object | No | Verified weekly hours for the storefront. |
| `notes` | String | No | A short, sourced, visitor-facing detail, such as a labeled vegan menu. Omit when there is nothing useful to add. Keep research caveats and approval questions in the review response. |

Use these property names consistently. Omit optional fields when absent and propose new fields for review before adding them.

## Hours object

| Key | Type | Required | Meaning |
| --- | --- | --- | --- |
| `timeZone` | String | Yes | `America/Los_Angeles` for Portland. |
| `verifiedOn` | Date string | Yes | Date checked, in ISO `YYYY-MM-DD` format. |
| `weekly` | Object | Yes | Keys `mon` through `sun`, each with an array of opening intervals. |
| `exceptions` | Object | No | ISO dates mapped to interval arrays that replace the regular schedule on those dates. |

An interval has `opens` and `closes` strings in local 24-hour `HH:mm` format, and an optional boolean `closesNextDay` that defaults to false. Put the interval under the day or exception date it opens. Use `"closes": "00:00", "closesNextDay": true` for a midnight close, or the actual closing time with the same flag for an overnight close. An empty interval array means confirmed closed.

## `veganStatus`

| Value | Use when |
| --- | --- |
| `vegan` | The venue's entire menu is vegan. |
| `vegan-friendly` | The venue has a meaningful vegan option for its format, such as a full meal at a restaurant or a vegan scoop at an ice cream shop. |

Flag an uncertain classification for review before adding it to the collection.

## `venueType`

Choose one value for the location's primary format.

| Value | Use for |
| --- | --- |
| `restaurant` | A permanent kitchen focused on meals, including sit-down and counter-service restaurants. |
| `food-cart` | A cart or truck operating from a verifiable location. |
| `dessert-shop` | A dessert-focused shop, such as an ice cream or gelato shop. |
| `bakery` | A venue focused on bread, pastries, doughnuts, or other baked goods. |
| `cafe` | A coffee or tea shop or café focused on beverages and light food. |

If no value fits, flag the venue for review before introducing another enum value.

## `foodTypes`

An array of descriptive lowercase, hyphenated tags. Reuse existing tags when they fit, such as `ice-cream`, `ice-cream-cakes`, `pizza`, `thai`, or `pastries`. These are open tags that describe the food served. The venue type describes the business format.

See the [example collection](example-spots.geojson) for a mapped dessert shop with hours and a food cart draft with coordinates pending.
