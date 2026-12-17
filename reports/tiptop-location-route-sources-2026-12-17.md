# Tip Top Hybrid — Location Route Sources and Word Counts (2026-12-17)

## Mapping sources used

- **City reference points:** OpenStreetMap Nominatim (`nominatim.openstreetmap.org/search`) for each city / neighborhood centroid, queried as `<City>, California, USA` with `limit=1` on 2026-12-17.
- **Shop reference point:** 1894 W 9th St, Upland, CA 91786 — OSM/Photon geocode result for the street address: **34.0956356, -117.6854965** (`photon.komoot.io`).
- **Driving distance, free-flow duration and highway sequence:** OSRM public routing API (`router.project-osrm.org/route/v1/driving/...`, `steps=true`, `overview=false`) from each city centroid to the shop point, queried 2026-12-17.
- **Drive-time ranges in page copy:** OSRM free-flow time rounded to a realistic traffic range (roughly the free-flow time up to +40–50% for commute conditions), rounded to 5 minutes. Distances in copy are rounded to the nearest mile.
- **Arcade note:** Nominatim/Photon do not resolve an Arcade centroid in Southern California (the only OSM `Arcade, CA` is in Yolo County, ~400 miles away and not a sensible local route). The repo's `app/src/data/service-areas.ts` maps Arcade to San Bernardino County as an unincorporated community near San Bernardino, so Arcade was routed from central San Bernardino via I-215 S / I-10 W as a stated proxy. Page copy uses “about 28 to 30 miles” and “roughly 35 to 55 minutes” and says “From the San Bernardino side”; verify locally if Operations has a more specific Arcade reference point.

Raw query output (city coordinates, OSRM distance/duration, route steps): `/data/tmp/opencode/tiptophybrid-routes.json`.

## 36 pages — route table

| # | City | Copy distance | Copy drive time | OSRM miles | OSRM free-flow min | Nearby city pages | Nominatim display / source |
|---:|---|---|---|---:|---:|---|---|
| 1 | Alhambra | about 28 miles | roughly 35 to 55 minutes | 28.3 | 36.5 | san-gabriel, monterey-park, rosemead | Alhambra, Los Angeles County, California, United States |
| 2 | Apple Valley | about 58 miles | roughly 70 to 100 minutes | 57.6 | 69.8 | hesperia, victorville, san-bernardino | Apple Valley, San Bernardino County, California, United States |
| 3 | Arcade | about 28 to 30 miles | roughly 35 to 55 minutes | 28.3 (central San Bernardino proxy) | 36.5 (proxy) | san-bernardino, colton, rialto | OSRM via central San Bernardino proxy (no OSM centroid for Arcade in Southern California; repo service-areas.ts maps Arcade to San Bernardino County) |
| 4 | Azusa | about 15 miles | roughly 20 to 35 minutes | 14.6 | 22.7 | glendora, baldwin-park, covina | Azusa, Los Angeles County, California, United States |
| 5 | Baldwin Park | about 18 miles | roughly 25 to 40 minutes | 17.9 | 24.6 | el-monte, west-covina, covina | Baldwin Park, Los Angeles County, California, 91706, United States |
| 6 | Brea | about 20 miles | roughly 27 to 45 minutes | 20.3 | 27.3 | la-habra, yorba-linda, diamond-bar | Brea, Orange County, California, United States |
| 7 | Chino | about 6 miles | roughly 10 to 18 minutes | 6.1 | 12.3 | montclair, chinohills, pomona | Chino, San Bernardino County, California, United States |
| 8 | Chino Hills | about 12 miles | roughly 18 to 30 minutes | 12.3 | 20.2 | chino, diamond-bar, yorba-linda | Chino Hills, San Bernardino County, California, United States |
| 9 | Claremont | about 3 miles | roughly 6 to 12 minutes | 2.6 | 5.4 | montclair, upland, la-verne | Claremont, Los Angeles County, California, 91711, United States |
| 10 | Colton | about 22 miles | roughly 27 to 45 minutes | 22.3 | 26.6 | san-bernardino, rialto, loma-linda | Colton, San Bernardino County, California, 92324, United States |
| 11 | Covina | about 14 miles | roughly 20 to 35 minutes | 14.1 | 19.9 | west-covina, san-dimas, azusa | Covina, Los Angeles County, California, United States |
| 12 | Diamond Bar | about 11 miles | roughly 15 to 25 minutes | 10.6 | 14.9 | walnut, pomona, chinohills | Diamond Bar, Los Angeles County, California, 91765, United States |
| 13 | Eagle Rock | about 32 miles | roughly 43 to 65 minutes | 32.3 | 43.2 | glendale, pasadena, la-crescenta | Eagle Rock, Los Angeles, Los Angeles County, California, 90041, United States |
| 14 | Eastvale | about 15 miles | roughly 24 to 40 minutes | 15.3 | 24.1 | jurupa-valley, norco, chino | Eastvale, Riverside County, California, 92880, United States |
| 15 | Garden Grove | about 35 miles | roughly 45 to 70 minutes | 34.7 | 44.5 | anaheim, yorba-linda, brea | Garden Grove, Orange County, California, United States |
| 16 | Glendora | about 12 miles | roughly 20 to 35 minutes | 11.8 | 20.5 | azusa, san-dimas, la-verne | Glendora, Los Angeles County, California, United States |
| 17 | Hesperia | about 47 miles | roughly 56 to 85 minutes | 46.8 | 56.2 | victorville, apple-valley, san-bernardino | Hesperia, San Bernardino County, California, United States |
| 18 | Jurupa Valley | about 19 miles | roughly 28 to 45 minutes | 19.2 | 27.8 | eastvale, norco, riverside | Jurupa Valley, Riverside County, California, United States |
| 19 | La Crescenta | about 37 miles | roughly 48 to 70 minutes | 36.9 | 48.5 | glendale, eagle-rock, pasadena | La Crescenta, Los Angeles County, California, 91214, United States |
| 20 | La Habra | about 23 miles | roughly 31 to 50 minutes | 22.7 | 31.5 | brea, yorba-linda, whittier | La Habra, Orange County, California, 90631, United States |
| 21 | La Puente | about 19 miles | roughly 27 to 42 minutes | 18.8 | 26.8 | rowland-heights, baldwin-park, west-covina | La Puente, Los Angeles County, California, United States |
| 22 | La Verne | about 6 miles | roughly 10 to 18 minutes | 5.6 | 9.9 | claremont, san-dimas, pomona | La Verne, Los Angeles County, California, 91750, United States |
| 23 | Loma Linda | about 27 miles | roughly 34 to 50 minutes | 27.2 | 33.7 | san-bernardino, redlands, colton | Loma Linda, San Bernardino County, California, United States |
| 24 | Los Feliz | about 39 miles | roughly 50 to 75 minutes | 39.1 | 49.8 | glendale, eagle-rock, los-angeles | Los Feliz, Los Angeles, Los Angeles County, California, United States |
| 25 | Monrovia | about 20 miles | roughly 29 to 45 minutes | 20.4 | 28.7 | pasadena, glendora, azusa | Monrovia, Los Angeles County, California, United States |
| 26 | Montclair | about 1.5 miles | roughly 5 to 10 minutes | 1.5 | 3.4 | claremont, pomona, chino | Montclair, San Bernardino County, California, 91763, United States |
| 27 | Monterey Park | about 28 miles | roughly 36 to 55 minutes | 28.0 | 35.9 | alhambra, rosemead, el-monte | Monterey Park, Los Angeles County, California, United States |
| 28 | Norco | about 19 miles | roughly 30 to 45 minutes | 18.8 | 29.5 | corona, eastvale, jurupa-valley | Norco, Riverside County, California, 92860, United States |
| 29 | Pasadena | about 28 miles | roughly 38 to 55 minutes | 28.3 | 37.6 | glendale, eagle-rock, monrovia | Pasadena, Los Angeles County, California, United States |
| 30 | Pomona | about 6 miles | roughly 10 to 18 minutes | 6.2 | 10.3 | claremont, chino, montclair | Pomona, Los Angeles County, California, United States |
| 31 | Rosemead | about 24 miles | roughly 31 to 48 minutes | 24.4 | 30.8 | alhambra, san-gabriel, el-monte | Rosemead, Los Angeles County, California, 91770, United States |
| 32 | Rowland Heights | about 18 miles | roughly 24 to 38 minutes | 17.8 | 24.3 | walnut, diamond-bar, la-puente | Rowland Heights, Los Angeles County, California, United States |
| 33 | San Dimas | about 8 miles | roughly 13 to 22 minutes | 7.7 | 13.4 | glendora, la-verne, covina | San Dimas, Los Angeles County, California, 91773, United States |
| 34 | San Gabriel | about 27 miles | roughly 36 to 55 minutes | 27.3 | 36.6 | alhambra, rosemead, monterey-park | San Gabriel, Los Angeles County, California, United States |
| 35 | Victorville | about 53 miles | roughly 61 to 95 minutes | 52.6 | 61.2 | hesperia, apple-valley, san-bernardino | Victorville, San Bernardino County, California, United States |
| 36 | Walnut | about 13 miles | roughly 18 to 32 minutes | 13.5 | 21.2 | diamond-bar, rowland-heights, west-covina | Walnut, Los Angeles County, California, 91789, United States |

## 36 pages — full word-count table (user order: alhambra … walnut)

| # | Slug (short) | New copy words | Total article words | Required H2s | FAQ exact | Nearby links |
|---:|---|---:|---:|---|---|---:|
| 1 | alhambra | 722 | 959 | yes | yes | 3 |
| 2 | apple-valley | 746 | 993 | yes | yes | 3 |
| 3 | arcade | 736 | 973 | yes | yes | 3 |
| 4 | azusa | 737 | 974 | yes | yes | 3 |
| 5 | baldwin-park | 732 | 969 | yes | yes | 3 |
| 6 | brea | 733 | 970 | yes | yes | 3 |
| 7 | chino | 724 | 961 | yes | yes | 3 |
| 8 | chinohills | 746 | 983 | yes | yes | 3 |
| 9 | claremont | 716 | 953 | yes | yes | 3 |
| 10 | colton | 711 | 948 | yes | yes | 3 |
| 11 | covina | 706 | 943 | yes | yes | 3 |
| 12 | diamond-bar | 722 | 959 | yes | yes | 3 |
| 13 | eagle-rock | 732 | 969 | yes | yes | 3 |
| 14 | eastvale | 727 | 964 | yes | yes | 3 |
| 15 | garden-grove | 716 | 953 | yes | yes | 3 |
| 16 | glendora | 751 | 988 | yes | yes | 3 |
| 17 | hesperia | 754 | 998 | yes | yes | 3 |
| 18 | jurupa-valley | 727 | 964 | yes | yes | 3 |
| 19 | la-crescenta | 703 | 940 | yes | yes | 3 |
| 20 | la-habra | 737 | 974 | yes | yes | 3 |
| 21 | la-puente | 735 | 972 | yes | yes | 3 |
| 22 | la-verne | 741 | 978 | yes | yes | 3 |
| 23 | loma-linda | 738 | 975 | yes | yes | 3 |
| 24 | los-feliz | 732 | 969 | yes | yes | 3 |
| 25 | monrovia | 711 | 948 | yes | yes | 3 |
| 26 | montclair | 702 | 939 | yes | yes | 3 |
| 27 | monterey-park | 744 | 981 | yes | yes | 3 |
| 28 | norco | 719 | 956 | yes | yes | 3 |
| 29 | pasadena | 704 | 941 | yes | yes | 3 |
| 30 | pomona | 729 | 966 | yes | yes | 3 |
| 31 | rosemead | 713 | 950 | yes | yes | 3 |
| 32 | rowland-heights | 753 | 990 | yes | yes | 3 |
| 33 | san-dimas | 753 | 990 | yes | yes | 3 |
| 34 | san-gabriel | 754 | 991 | yes | yes | 3 |
| 35 | victorville | 709 | 953 | yes | yes | 3 |
| 36 | walnut | 724 | 961 | yes | yes | 3 |

All 36 pages are within 700–1000 on both counts, have 3 exact FAQPage schema matches, 6 service links, free-estimate + phone CTA, 3 nearby links to existing active pages, exact H1, and kept title/description. All 51 active pages passed `tools/verify-locations.js` (0 failures).
