# Project Knowledge Base

Use this file as the first-stop project context for future work on `ParentSpace`.

It is intentionally practical rather than exhaustive: it focuses on product intent, implemented architecture, core flows, current data model, and known constraints so new prompts do not need a full repo rediscovery pass.

## Product Summary

`ParentSpace` is a map-first mobile app for helping parents understand whether parent-and-child parking spaces are likely to be available at nearby supermarkets.

The core user questions are:

- What supermarkets are near me?
- Which ones are likely better or worse for parent space availability?
- Can I quickly rate a location or add a missing one?

The intended tone is:

- helpful
- human
- practical
- lightweight rather than dashboard-heavy

## Current Product Structure

There are two main screens:

- Home: summary and funnel into the map
- Map: the primary utility surface

### Home

Implemented in:

- [app/index.tsx](/Users/willmayger/workspace/poc-app/app/index.tsx)
- [components/home](/Users/willmayger/workspace/poc-app/components/home)

Purpose:

- orient the user quickly
- show a nearby summary
- highlight a few nearby spots
- route the user into the map

Current sections:

- top header
- hero summary card
- `What's nearby`
- quick actions
- small notice card

### Map

Implemented in:

- [app/map.tsx](/Users/willmayger/workspace/poc-app/app/map.tsx)
- [components/map](/Users/willmayger/workspace/poc-app/components/map)

Purpose:

- browse supermarket locations spatially
- inspect a selected location in a bottom sheet
- rate a location
- add a missing location

Current map features:

- full-screen `react-native-maps` view
- custom markers
- selected-location bottom sheet
- rating actions
- add-a-spot flow
- recenter button
- placeholder ad banner

## Current Wording System

The app has shifted away from vague “good / chaos” language and now centers the product around parent space availability.

Important phrasing:

- Rating prompt: `How were the parent spaces?`
- Rating options:
  - `Spaces available`
  - `Some taken by non-parents`
  - `Usually full or misused`
- Score label: `Parent space availability`

Location summary states should align to:

- `Usually has parent spaces available`
- `Sometimes hard to find a parent space`
- `Parent spaces are often taken`

## App Stack

Core dependencies are defined in [package.json](/Users/willmayger/workspace/poc-app/package.json).

Current stack:

- Expo SDK 55
- React 19
- React Native 0.83
- Expo Router
- TypeScript
- `react-native-maps`
- `expo-location`
- Supabase
- Amplitude analytics
- AsyncStorage

Entry point:

- [index.js](/Users/willmayger/workspace/poc-app/index.js)

Navigation layout:

- [app/_layout.tsx](/Users/willmayger/workspace/poc-app/app/_layout.tsx)

## Data Model

Supabase client and generated local types live in:

- [common/data/supabase.ts](/Users/willmayger/workspace/poc-app/common/data/supabase.ts)

Primary database tables:

- `parking_locations`
- `parking_ratings`

Schema migration:

- [supabase/migrations/20260422133000_initial_parent_parking_schema.sql](/Users/willmayger/workspace/poc-app/supabase/migrations/20260422133000_initial_parent_parking_schema.sql)

Important enums:

- `location_type`
- `parking_status`
- `verification_status`
- `rating_value`

### App-Level Location Shape

The app still shares the main `ParkingLocation` shape from:

- [components/map/mockLocations.ts](/Users/willmayger/workspace/poc-app/components/map/mockLocations.ts)

Even though live reads/writes now come from Supabase, this file still provides important shared types and helper logic.

## Live Data Flow

Supabase read/write logic lives in:

- [common/data/parkingLocations.ts](/Users/willmayger/workspace/poc-app/common/data/parkingLocations.ts)

Current responsibilities:

- `listParkingLocations`
- `createParkingLocation`
- `submitParkingRating`

Important note:

- ratings are written both to `parking_ratings` and also aggregated back into `parking_locations`
- rating aggregation is still app-side logic, not a DB-side RPC or trigger-based aggregate workflow

## Location and Nearby Logic

Foreground location hook:

- [common/location/useUserLocation.ts](/Users/willmayger/workspace/poc-app/common/location/useUserLocation.ts)

Important behavior:

- the app uses the user’s current device/simulator location for “nearby” and map centering
- marker coordinates themselves should remain absolute DB coordinates, not projected around the user

## Rating Rules

Current rating cooldown:

- one rating per location every 30 minutes

Implementation:

- [app/map.tsx](/Users/willmayger/workspace/poc-app/app/map.tsx)

Persistence:

- stored in AsyncStorage so the cooldown survives app restarts

Important behavior:

- cooldown is per location
- the UI disables the buttons and shows remaining time

## Add Spot Flow

Implemented in:

- [components/map/AddSpotButton.tsx](/Users/willmayger/workspace/poc-app/components/map/AddSpotButton.tsx)
- [components/map/MapAddModeOverlay.tsx](/Users/willmayger/workspace/poc-app/components/map/MapAddModeOverlay.tsx)
- [components/map/PlacementMarker.tsx](/Users/willmayger/workspace/poc-app/components/map/PlacementMarker.tsx)
- [components/map/AddSpotDetailsSheet.tsx](/Users/willmayger/workspace/poc-app/components/map/AddSpotDetailsSheet.tsx)
- [components/map/AddSpotSuccessSheet.tsx](/Users/willmayger/workspace/poc-app/components/map/AddSpotSuccessSheet.tsx)

Flow summary:

- user enters add mode from the map
- pans the map under a fixed placement marker
- confirms the placement
- enters name, area, and type
- submits to Supabase
- sees the new spot immediately

Important current rule:

- nearby duplicate warning uses simple local proximity logic

## Analytics

Analytics code lives in:

- [common/analytics/setup.ts](/Users/willmayger/workspace/poc-app/common/analytics/setup.ts)
- [common/analytics/tracking.ts](/Users/willmayger/workspace/poc-app/common/analytics/tracking.ts)
- [common/analytics/index.ts](/Users/willmayger/workspace/poc-app/common/analytics/index.ts)

Current analytics coverage includes:

- screen views
- home CTA taps
- nearby highlight taps
- map marker taps
- recenter and back
- rating submission
- add-spot interactions

Important current dependency:

- Amplitude React Native

## Theme / Design System

Shared tokens live in:

- [theme/index.ts](/Users/willmayger/workspace/poc-app/theme/index.ts)

The app has already gone through several refinement passes. Important design intent:

- calm, modern, light UI
- map-first on the map screen
- home should not compete with the map
- avoid overbuilt dashboard feeling
- personality should come mostly through copy and small interaction details

## Ads

Current ad state:

- live AdMob integration was removed because native initialization caused crashes without a configured app ID
- map still reserves bottom space and renders a placeholder banner

Current implementation:

- [components/map/AdBanner.tsx](/Users/willmayger/workspace/poc-app/components/map/AdBanner.tsx)

## Seeds

Seed infrastructure:

- [common/data/seeds/types.ts](/Users/willmayger/workspace/poc-app/common/data/seeds/types.ts)
- [common/data/seeds/index.ts](/Users/willmayger/workspace/poc-app/common/data/seeds/index.ts)
- [scripts/generate-seed-sql.mjs](/Users/willmayger/workspace/poc-app/scripts/generate-seed-sql.mjs)

Current county/city seed JSON sources:

- [common/data/seeds/json/kent.json](/Users/willmayger/workspace/poc-app/common/data/seeds/json/kent.json)
- [common/data/seeds/json/london.json](/Users/willmayger/workspace/poc-app/common/data/seeds/json/london.json)

Generated SQL:

- [supabase/seeds/kent_locations.sql](/Users/willmayger/workspace/poc-app/supabase/seeds/kent_locations.sql)
- [supabase/seeds/london_locations.sql](/Users/willmayger/workspace/poc-app/supabase/seeds/london_locations.sql)

Important current seed policy:

- prefer verified official store-locator + postcode-backed rows
- avoid low-confidence loose geocoding
- wide coverage is useful, but not at the cost of obviously wrong map points

### Kent Status

Kent is currently a partially broadened verified seed pack with mixed brands but is still not perfect. It is much better than the earlier rough geocode pass, but should still be treated as a pragmatic dataset rather than a final canonical location layer.

### London Status

London currently uses a broad verified-first approach:

- official Tesco London directory scrape
- ASDA supplement
- small Co-op supplement

Current weakness:

- London count is high, but brand mix is still Tesco-heavy

## Known Product / Data Caveats

- `parking_locations` is the main source of truth for map and home reads
- seed quality matters a lot because poor coordinates are very visible on the map
- some older helper names still reference `mockLocations`, even though the app now reads and writes live Supabase data
- ad support is placeholder-only right now
- location correction flow is not yet implemented

## Known TODO

From [TODO.txt](/Users/willmayger/workspace/poc-app/TODO.txt):

- add a user flow that lets someone correct the location of a shop

This is especially relevant because seed precision is now a visible product risk.

## How To Work On This Repo

For most future tasks, start by assuming:

- Home and Map are the two key surfaces
- Map is the primary utility screen
- Supabase is the live backend
- seeds are maintained via JSON source files plus generated SQL
- location accuracy is a high-priority concern
- new product copy should stay aligned to parent space availability, not generic parking frustration

For future implementation work, the most important files to check first are usually:

- [app/index.tsx](/Users/willmayger/workspace/poc-app/app/index.tsx)
- [app/map.tsx](/Users/willmayger/workspace/poc-app/app/map.tsx)
- [common/data/parkingLocations.ts](/Users/willmayger/workspace/poc-app/common/data/parkingLocations.ts)
- [common/data/supabase.ts](/Users/willmayger/workspace/poc-app/common/data/supabase.ts)
- [theme/index.ts](/Users/willmayger/workspace/poc-app/theme/index.ts)
- [PROJECT_KNOWLEDGE_BASE.md](/Users/willmayger/workspace/poc-app/PROJECT_KNOWLEDGE_BASE.md)

## Recommended Future Additions To This Knowledge Base

As the project grows, this file should be updated when any of these change materially:

- product wording system
- Supabase schema
- analytics taxonomy
- add-spot flow behavior
- seed policy / verified source strategy
- map marker system
- ad integration status
