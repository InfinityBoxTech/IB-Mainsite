# InfinityBox website: design system and asset sheet (v1, 30 Nov 2026)

Direction: **Industrial Editorial**, "The work behind every meal". Agreed with ChatGPT and Shashwat on 30 Nov 2026.

Status: **CONFIRMED, build Home** (ChatGPT, 30 Nov 2026, after the two changes below).

## Decisions recorded

| Decision | Outcome |
|---|---|
| Brand green | Logo green **#4FD618** (sampled from the logo file; ChatGPT's #4ED619). Accent only. Ink text on green, never white text on green. |
| Client C details | Founder approved publishing all: 13 locations, 25,000+ employees, 14,000 plates and 50,000 glasses a day, 15% lower cost, 15 lakh litres of water saved per year (label it exactly so). |
| Footage rights | Founder confirmed: we own the Ally Studios footage (stills and cuts, website use) and the staff shown consented. |
| Video | The hero loop is the only video. Two cinematic moments on Home: (1) the 4:5 hero loop; (2) the full-bleed chapter "Our own teams. Our own facilities." The Cambro loop **fails** the frame check (spray at 0:26 to 0:28, food residue at 0:32 to 0:33), so the chapter uses a static wide photo until a better clip exists. Pause control on looping video; prefers-reduced-motion shows the poster; poster first on mobile and data-saver. |
| Fonts | General Sans (display, self-hosted WOFF2 from Fontshare under the ITF Free Font License, unmodified, not subset), Inter (body), IBM Plex Mono (small labels only). Inter Tight is the fallback. |
| Portraits | Black and white, 4:5, matched head size and eye line, until a proper shoot. Sourav's LinkedIn photo: founder confirmed InfinityBox has the right to use it (30 Nov 2026). |

## Design tokens

**Colour**

| Token | Hex | Use |
|---|---|---|
| ink | #10251D | Text, dark sections, primary buttons |
| paper | #F2F1EA | Page background |
| green | #4FD618 | Small accents, selected data, focus states; ink text on it |
| steel | #AEB9B1 | Rules and quiet backgrounds, never small body text |
| white | #FFFFFF | Cards on ink, text on ink |

**Type scale** (desktop / mobile)

| Element | Desktop | Mobile | Font |
|---|---|---|---|
| H1 | 76 to 92px | 42 to 50px | General Sans Semibold, tracking -3% |
| H2 | 48 to 60px | 32 to 38px | General Sans Semibold |
| H3 | 28 to 32px | 22 to 26px | General Sans Medium |
| Body | 18 to 20px | 16 to 18px | Inter |
| Label | 11 to 12px | 10 to 11px | IBM Plex Mono, uppercase, tracking 18% |

**Layout**: 12 columns desktop, 8 tablet, 4 mobile; max width 1,440px; gutters 24px desktop, 16px mobile. Left-aligned headings. Thin 1px rules in ink at 15% opacity. Corner radius 0, 4 or 8px only. Very few shadows; no rounded-card grids.

**Spacing**: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px. Section padding 96 to 128px desktop, 64px mobile.

**Buttons**: primary is ink with paper text; on ink sections it is green with ink text. Secondary is an underlined text link.

**Image ratios**: 16:9 full-bleed; 4:5 portraits and the hero; 3:2 inline.

**Motion**: hero video plus slow reveals (opacity and an 8 to 16px translate, 600 to 800ms). No counters, constant parallax or scroll hijacking.

## Asset sheet

Source: Ally Studios 4K video, "Infinity Box_4K Full video" (2:04). The burned-in watermark is removed with a delogo pass, letterbox cropped. Every image appears in one place only.

| ID | File | Source | Shows | Page and section | Crop and ratio | Notes |
|---|---|---|---|---|---|---|
| V1 | hero-loop.mp4 | 1:43.0 to 1:46.2, slowed to half speed (6.4s) | Team member with hairnet, mask and gloves checking stacked clean plates | Home: hero | 4:5 contained | Poster is P1. Every frame checked: no frame without a hairnet. |
| P1 | clean-plates-stack | 1:44 | Same scene, still | Home: hero poster only | 4:5 | Not reused |
| P2 | clean-plates-stack-2 | 1:46 | Stacked clean plates, team member behind | Home: What we wash, plates and cutlery | 3:2 | |
| P3 | cambros-rows | 0:30 | Rows of Cambros, no people, no spray | Home: What we wash, Cambros and crates | 3:2 | Texture only |
| P4 | qc-table | 1:42 | Three team members checking clean plates | Home: Onsite panel | 16:9, crop out wall poster | |
| P5 | crates-move | 1:58 | Two team members moving crates of clean plates | Home: Offsite panel | 16:9, crop out the desk | |
| P6 | truck-dispatch | 2:02 | Team member loading Cambros onto a truck | Home: full-bleed chapter, "Our own teams. Our own facilities." | 16:9, crop to left 70%, highlights pulled down | Static; replace with the new wide shot when available |
| P7 | van-loading | 0:08 | Two team members loading a van | About: our teams and facilities (wide) | 16:9, crop and grade | Bright exterior, needs grade |
| T1 to T6 | profilePics | Team photos; Sourav from LinkedIn | Six leaders | Team page; About leadership preview | 4:5, black and white, matched head size | Identity assets, reuse allowed |

**Typographic (no photo) until the new shoot**: About hero, About service models, Team hero, and the service, city, sector and careers heroes.

**Dropped**: team-cambros, team-cambros-2 (mop and signage), plates-lift (no hairnet or gloves), tray-finish, tray-finish-2 and qc-team (wiping, a process detail), crates-pack and crates-pack-2 (busy, bent posture), cambro-dispatch (wall posters), dispatch-desk (cables), van-loading-2 (person without PPE), cambros-close (spray), cambro-loop (spray and food residue).

**Requested from the founder**: one consistent leadership portrait session, one team group photo, and one clean wide facility shot or clip.

## Build order

1. Lock tokens (this file) and the asset library.
2. Build Home, then review on desktop and mobile (ChatGPT and the founder).
3. About, then Team.
4. Roll out to the service, city, sector and careers pages.

## Sign-offs

- **Home: APPROVED** by ChatGPT on 30 Nov 2026 at commit d6ef88a (desktop and mobile renders reviewed). Frozen; changes need a new review.
- **About spec: AGREED** by ChatGPT on 30 Nov 2026 with amendments: legend reads "Solid dot: Onsite service · Outer ring: Offsite service also available"; Why-we-exist copy uses "space, utilities, people and daily oversight" (no machines/water/power); P7 shows a team loading a vehicle and must not be captioned as facilities. Abstract coverage graphic, no India outline.
- **About: APPROVED** by ChatGPT on 30 Nov 2026 at commit 9083dea, no must-fix items. Frozen. Nice-to-haves: replace portraits after the portrait session; mobile legend enlarged to 12px (done); add a genuine facility image when new facility photography arrives.
- **Team spec: AGREED** by ChatGPT on 30 Nov 2026. Founder bios approved by Shashwat on 30 Nov 2026 (ChatGPT's tightened wording). Sourav stays "Head of KitchenWright": founder decision on 30 Nov 2026, overruling ChatGPT's recommendation not to name KitchenWright. Wider team is a typographic ink band (no photos: every remaining video still is on the drop list); no headcount until verified; no email addresses on the page.
- **Team: APPROVED** by ChatGPT on 30 Nov 2026 at commit 2e2567e. Frozen. Review fixes: heading "The leadership team."; hero line "InfinityBox is led by its two co-founders, alongside leaders responsible for its teams, operations and associated businesses." The shared footer keeps admin@getinfinitybox.com (the no-email rule covers individual team members only). Nice-to-have: portrait session.

## Hygiene-led direction (30 Nov 2026)
- Founder direction: hygiene front and centre; Sustainability its own section. Plan AGREED by ChatGPT with five amendments (all applied).
- Nav: Services · Hygiene · Sustainability · Industries · About · Insights.
- Home H1 "Hygienic dishwashing, handled."; compact hygiene proof ribbon under the hero, scale strip kept with less padding; sustainability band becomes a teaser linking to /sustainability.
- Verified proof only: (1) every item inspected by a dedicated quality check; (2) water and swab samples tested regularly by independent labs; (3) 2022 food-contact material test of PP plates and containers after 50 and 200 washes by an NABL-accredited lab (TÜV SÜD; not named until TÜV SÜD gives written permission for advertising use). Keep the three kinds of evidence distinct; the 2022 test is not a hygiene or microbiological test.
- Never: "certified", "germ-free", "sterile", "100% hygienic", "FSSAI-certified", audit invitations (founder decision), process details. FSSAI wording: we support the client's hygiene requirements; the client remains responsible for its FSSAI compliance.
- Sustainability results attributed only as documented: Client M 9 lakh litres and 41,000 kg less waste a year; Client C 15 lakh litres a year.
- /about-us/sustainability moved to /sustainability (301, sitemap and links updated). Sustainability band removed from About.
- **Hygiene, Sustainability and Home amendments: APPROVED** by ChatGPT on 30 Nov 2026 (commit 07cabe3 plus two copy fixes): ribbon label "Hygiene checks" (not "verified"); third item "PP plates and containers tested after 50 and 200 washes", sub-label "NABL-accredited food-contact material test, 2022".

## 30 Nov 2026: no ops staff in any photo (founder decision)
- No photo anywhere on the site shows ops staff. The 4K facility film is the only video source.
- hero-loop.mp4 is now cut from that film, letterbox cropped, people-free: Cambro lids (26.2 to 29.8 s) then plates racked in a wash tank (59.2 to 62.0 s). Poster: hero-poster.webp.
- People-free stills in use: cambros-close, cambros-rows, plate-racks, lids-wide. Leadership portraits are unchanged.
- WhatsApp client-group photos are not used: they carry client branding and unconfirmed consent.
