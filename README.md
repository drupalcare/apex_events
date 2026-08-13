# APEX Events

Conferences / festivals / venues sub-theme for [APEX](https://www.drupal.org/project/apex). Cinematic-hero + countdown homepage with three landing layouts (event landing, speaker bio, venue / location detail). Targets conference organizers, festivals, event-management companies, and venues with event programming.

## Overview

apex_events is the catalog's conference-energy sub-theme. Per the [APEX Sub-Theme Catalog](../../docs/planning/APEX-SUBTHEME-CATALOG.md):

- **Audience**: conference organizers, festivals, event-management companies, venues with event programming
- **Visual identity**: Outfit display sans + Inter body sans + JetBrains Mono utility (countdown numerals, session times). Vibrant Violet 600 primary + Pink 500 accent + Emerald 500 live indicator.
- **Homepage archetype**: Cinematic hero + countdown
- **Landing layouts**: event landing, speaker bio, venue / location detail
- **Content emphasis**: event (sessions, conferences, festivals), person (speakers, organizers), location (venues), resource (recordings, slides), announcement (program updates)

## Audience

Sites where attendee energy + countdown urgency + speaker credibility drive registration. Reference set: DrupalCon, AWS re:Invent, JSConf, SXSW, Resonate, Cannes Lions. Per Pillar 3 of the audience research, hybrid events are permanent post-pandemic; on-demand replay libraries are revenue extension. apex_events makes recording libraries + transcripts + AI-summary indicators first-class concerns.

## Visual identity

| Aspect | Choice |
|---|---|
| Display font | Outfit (Plus Jakarta Sans / Inter Tight / Inter / system fallback) — bold geometric, modern, conference-credible |
| Body font | Inter (system fallback) — readable agenda + speaker-bio copy |
| Mono utility font | JetBrains Mono (IBM Plex Mono / SF Mono / Menlo / Consolas / DejaVu Sans Mono fallback) — countdown numerals + session-time chrome + recording duration |
| Type scale | H1 clamp(2.25rem, 4vw + 1rem, 3.75rem); hero clamp(2.5rem, 5vw + 1rem, 5rem); countdown clamp(2.25rem, 3vw + 1rem, 3.5rem) mono numerals |
| Palette | Violet 600 `#7c3aed` festival primary + Slate 600 `#475569` secondary + Pink 500 `#ec4899` conference accent + Emerald 500 `#10b981` live indicator (overridable via `apex_schemes` for per-edition brand) |
| Density | Dense in agenda/schedule (1.4 line-height), generous in marketing pages (1.55) |
| Reading measure | 65ch (speaker bios + session abstracts) |
| Layout direction | LTR + RTL via logical properties |
| Accessibility | WCAG 2.2 AA baseline. 3px magenta focus ring. 44px+ touch targets. Reduced-motion compliance on countdown live-pulse + sponsor-logo color transitions. |

## Layouts

### Homepage — Cinematic hero + countdown

Region map per the catalog:

```
[apex_top_bar — register / agenda / sponsors quick links]
[apex_header — logo + edition (year/issue) + utility nav]
[apex_main_navigation — agenda / speakers / sponsors / venue / about]
[apex_hero — full-bleed event imagery + apex-events-countdown + Register CTA]
[apex_content_pre — featured speakers (apex-events-speaker-card 4-up)]
[apex_content — agenda highlights (apex-events-agenda-day teaser) + apex-events-sponsor-strip + apex-events-recording-card grid]
[apex_content_post — past events archive + newsletter signup]
[apex_footer — venue + accessibility + sponsors + media]
```

### Landing layouts

| Archetype | Drupal template | Content type |
|---|---|---|
| Event landing | `node--apex-event--full.html.twig` | apex_event |
| Speaker bio | `node--apex-person--full.html.twig` | apex_person |
| Venue / location detail | `node--apex-location--full.html.twig` | apex_location |

## SDC components

Per the catalog spec — 5 components ship with apex_events:

- `apex-events-countdown` — live countdown to event start (server-rendered static values; JS-side enhancement updates live, not bundled). Three states: upcoming (full countdown), live (pulsing live-indicator + happening-now text), past (took-place-on date).
- `apex-events-speaker-card` — three sizes (featured / grid / compact); portrait + name + title + company + session reference + keynote badge variant
- `apex-events-agenda-day` — single-day schedule with three-column session row layout (time / content / type-badge); session-type accent colors (keynote / talk / workshop / panel / break / social)
- `apex-events-sponsor-strip` — tier-grouped sponsor logos (xl / large / medium / small per tier); grayscale-by-default + full-color on hover
- `apex-events-recording-card` — on-demand replay card (video poster + play overlay + duration corner + transcript link + AI-summary indicator)

Components live in `components/<name>/` per the [sub-theme contract](../../docs/architecture/sub-theme-contract.md#sdc-components-contract).

## Demo content

apex_events's demo content pack (`content/`) imports ~50 nodes via `drush apex:import-demo apex_events`:

| Content type | Count |
|---|---|
| apex_event (sessions / conferences / festivals) | 20 |
| apex_person (speakers / organizers) | 15 |
| apex_location (venues) | 3 |
| apex_resource (recordings / slides) | 8 |
| apex_announcement (program updates) | 4 |

## Installation

```bash
composer require drupal/apex_events
drush theme:enable apex_events
drush config:set system.theme default apex_events
drush cr
```

The sub-theme **automatically enables every APEX module** the parent theme depends on.

To install the demo content pack:

```bash
drush apex:import-demo apex_events   # Drush command shipped by W5 Phase A scaffolding
```

## Customization

Per the [APEX cascade-layer contract](../../docs/architecture/css-cascade-layers.md):

- **Plain CSS** in this sub-theme beats every `@layer apex.*` rule. Brand assertions (Outfit + Inter + JetBrains Mono trio, vibrant violet/magenta palette, pill-shaped CTA discipline) go here.
- **Layered CSS** (`@layer apex.base`, `@layer apex.components`, etc.) opts into a default that admin Live Editor / modules can override.

Conferences / festivals typically swap the entire palette per edition (DrupalCon Lille uses different colors than DrupalCon Atlanta uses different colors than DrupalCon Singapore). The Outfit + Inter typography pair is the brand-defining baseline; replace cautiously.

## Scheme category

apex_events introduces a new **"events"** scheme template category at `modules/apex/modules/apex_schemes/scheme_templates/events/`. As more event-shaped sub-themes / customer brands ship, this category fills in alongside government, healthcare, higher-education, technology, etc.

## Hybrid-event-first chrome

Per Pillar 3 of the audience research: hybrid events are permanent post-pandemic; on-demand replay libraries are revenue extension. apex_events surfaces this as first-class chrome:

- `apex-events-countdown` has explicit `live` and `past` states for in-progress and post-event display
- `apex-events-recording-card` ships transcript-link + AI-summary indicator props from day one
- `.apex-events-live-indicator` helper class provides the broadcast "live pulse" pattern across components

Recording libraries are not retrofittable — they're bundled into the sub-theme's component vocabulary.

## Dependencies

- Drupal core `^11.1`
- `apex_theme` (parent theme — auto-pulls every APEX module the parent depends on)

## Screenshots

_Pending Phase 5 docs polish per [W2 v1-readiness](../../docs/planning/workstreams/2-apex-v1-readiness.md)._

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

## Troubleshooting

_Pending Phase 5 docs polish. For now, see [APEX-KNOWLEDGE-BASE.md](../../docs/APEX-KNOWLEDGE-BASE.md) and the [APEX briefing](../../docs/APEX-BRIEFING.md)._

## License

GPL-2.0-or-later. Part of the [APEX](https://www.drupal.org/project/apex) design system. Sub-themes are FREE per the [APEX commercial structure](../../docs/planning/workstreams/INDEX.md#commercial-structure-locked-expanded-2026-04-26).
