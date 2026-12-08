---
name: conceva-posts
description: Design Conceva social posts (Instagram, LinkedIn, Facebook) in the Conceva Figma file with the Figma MCP server. Use when asked to make, draft, vary or animate a Conceva post, carousel, story, reel cover or template, or to place Conceva images, app parts, cursors, scans or before/afters in a layout.
---

# Conceva posts in Figma

Conceva is the image app for architects and interior designers: screenshot a SketchUp or Revit view and get the finished room, no prompts. This skill builds its social posts in one Figma file, using that file's own components, images, colour variables and text styles. Never draw a part of the app freehand when a component exists.

**File:** https://www.figma.com/design/0h5Wh18unZkeec8MTTv1DE/Conceva (fileKey `0h5Wh18unZkeec8MTTv1DE`). It is view-only by link: if you can't write to it, ask the user to duplicate it to their drafts and give you the copy's link. Node ids stay the same in a duplicate.
**Kit:** https://github.com/Up-Stride/conceva-brand-kit

## Before you start
1. Load the Figma `figma-use` skill before every `use_figma` call, and call `create_session` with the fileKey first.
2. Read `message.md` in the brand kit folder for what to say, and `FIRST-NINE.md` for the brief behind the first nine posts. Never invent features, prices or claims.
3. Work on your own page (for example "Ben · drafts"). Never edit Cover, Foundations, Components or Imagery, and never edit the originals on First nine or Social templates: duplicate them.
4. Each `use_figma` call starts on the first page: `await figma.setCurrentPageAsync(page)` once per call.
5. Fonts to load before writing text: `{family:"DM Sans",style:"Regular"}` and `{family:"Lexend Tera",style:"Regular"}`. DM Sans stands in for Satoshi in the text styles; always set text through the text styles, never raw fonts, so the Satoshi swap updates everything.

## Pages
| Page | id |
|---|---|
| Cover | 0:1 |
| Foundations | 7:2 |
| Components | 7:3 |
| Imagery | 7:4 |
| Image direction | 41:16 (the photography: mood board, rules, prompts, how to put the app on a screen; the references are never posted or used as model input) |
| Image library | 53:16 (every made-up image with the app's read: 50 pairs as `Image/library/<name>/Before` and `/After` with a Read tile between, and 58 `Image/library/<name>/Reference`, each beside its read. Copy a Read tile to get the scan and part boxes already placed) |
| App screens | 7:5. Desktop, use these first: `App screen/Project` 36:85, `App screen/View` 36:184, `App screen/Edit` 36:268, and `Laptop` 36:369 (its `Screen` instance swaps to any App screen). Phone screens only for posts about the phone: Drop 15:7, Read 15:42, Six 15:95, Compare 15:145, Change 15:186 |
| Ben's grid | 39:16 (the brief for the first nine: the profile grid, a card per post with its point, headline, what to show and caption, and the module grid with four example layouts) |
| First nine | 7:6 (earlier drafts of the launch posts) |
| Social templates | 7:7 |

## Colour variables (bind them; never type hex)
Prefix each id with `VariableID:`.
| Name | id | Use |
|---|---|---|
| site/night #111111 | 7:9 | the post ground |
| site/card #1c1c1b | 7:10 | panels |
| site/raised #232322 | 7:11 | raised panels, icon tiles |
| site/light #f2f2ee | 7:12 | headlines, primary buttons, lines |
| site/silver #c9c9c5 | 7:13 | body copy |
| site/steel #8c8c88 | 7:14 | labels |
| site/sage-deep #2e3829 | 7:15 | the one accent ground: ticks, "added" states |
| site/sage-edge #6f7d62 | 7:16 | its edge |
| neutral/ink #111111 | 7:20 | type on Light |
| site/hairline | 7:26 | 1 px edges, at 8% |

## Text styles (by name)
Posts: `Post/Headline` 84, `Post/Body` 32, `Post/Small` 24, `Post/Label` 18 (Lexend Tera, uppercase), `Post/Big number` 220.
Others: Display 96, Heading 56, Title 32, Body L 20, Body 16, Small 13, Label L 14, Label 11, Label S 9.

## Components (id · properties)
Set text properties with `instance.setProperties({[key]: value})`, where key is the property name plus its `#id` suffix (find it with `Object.keys(instance.componentProperties).find(k => k.startsWith("Label"))`). Variants: take the child of the set by name, e.g. `set.children.find(c => c.name === "Type=Grab").createInstance()`. Scale instances with `rescale()`, never by resizing their children (instance children can't be moved).

| Component | id | Properties / variants |
|---|---|---|
| Logo / Wordmark / Mark | 8:38 / 8:47 / 8:72 | Tone=Light, Ink |
| Sign-off (mark + wordmark, 936 wide) | 14:17 | put at x 72, y 1238 on every 1080 × 1350 post |
| Button | 11:34 | Style=Primary, Secondary, Sage · Label |
| Button state | 19:250 | State=Default, Hover, Pressed, Working, Done |
| Label chip (small uppercase tag on images) | 11:39 | Text |
| Part label | 11:41 | Part |
| Part box (the read's box round a part) | 19:115 | Part, Type · resize freely |
| Scan (oak kitchen, real read) | 19:212 | Stage=Scanning, Read |
| Read panel | 11:83 | Percent, Doing |
| Progress bar | 23:201 | Doing, Percent |
| Brush mark (painted area + ring) | 19:217 | rescale to fit the part |
| Box edit | 13:21 | Change |
| Compare slider | 13:6 | for a movable split build it from two images (recipe below) |
| Upload drop | 13:34 | Line |
| Steps | 11:48 | |
| Shot tile | 13:58 | Label |
| Version strip | 13:61 | |
| Action chip | 23:200 | State=Default, Hover, Active, Added · Label ("Add people", "Dress it") |
| Tick item | 23:171 | Text |
| Numbered item | 23:175 | Number, Text |
| Icon item | 23:179 | Icon, Title, Detail |
| Stat | 23:185 | Value, Label |
| Cursor | 19:110 | Type=Pointer, Grab, Grabbing, Click, Busy · about 2× on a post |
| Phone | 14:76 | empty frame; prefer cloning a screen from App on mobile |
| Post 4:5 / Story 9:16 | 14:34 / 14:53 | blank frames with the sign-off |

## Images
Every image is a component named `Image/<room>/<stage>`. Its picture is an IMAGE fill set to FILL on a rectangle that scales with the instance, so `instance.resize(w, h)` to any size crops it cleanly. Swap one for another with `instance.swapComponent(otherComponent)`.

Stages for 12 rooms: `Model` (the SketchUp or Revit screenshot), `Render`, `Dressed`, `People`, `Box edit` (one part changed). Rooms and their Model ids (the other stages follow at +2, +4, +6, +8):
fin-kitchen-fluted 17:130 · fin-country-kitchen 17:140 · fin-living-penthouse 17:150 · fin-mid-living 17:160 · fin-country-bath 17:170 · fin-dining-moody 17:180 · fin-trad-hall 17:190 · fin-country-bedroom 17:200 · ext-concrete-cliff 17:210 · uk-cotswold-stone 17:220 · uk-barn-conversion 17:230 · uk-mill-extension 17:240.
Six-at-once sets (one model, six lights): kitchen-island-oak Model 17:253, then 17:257, 261, 265, 269, 273, 277 (Soft morning light, Golden hour, Overcast and calm, Evening lights on, Bright midday, Blue hour). living-sunken Model 17:284, then 17:288 to 17:308 in steps of 4.
fin-kitchen-fluted "Box edit" is the island changed to green marble. Its Render has no person; Box edit has one.

## The post recipe
- Frame 1080 × 1350 (stories and reels 1080 × 1920), fill site/night, clip content.
- **Build on the module.** A 60 px margin and 160 px square modules, six across. Add it as layout grids: columns (count 6, offset 60, gutter 0, stretch) and rows (section 160, offset 60, gutter 0). Snap text, images and the app to whole modules.
- **Then vary the layout.** The grid gives the consistency, so place things anywhere on it: centred, bottom right, across the middle, a laptop running off an edge, type alone. Not everything top left. No two neighbouring posts with the same layout. See the four examples on Ben's grid.
- **Kinds of post to mix:** type only (one line, big), a big number, the app on a laptop (the real dashboard), an image full bleed, a before/after, a grid of options, the plans.
- **Two focus points:** the headline, and the one thing being shown (the app, the compare handle, a box round a part, the six options). One action per frame.
- **Show the app on a laptop.** Use `Laptop` with an `App screen`. Phones only when the post is about the phone. Cursors only when something is being clicked.
- Headline in `Post/Headline`, two lines at most. Then at most one line of `Post/Body`, or a short list. Labels in `Post/Label`, 2 to 4 words.
- Scans and part boxes (`Scan`, `Part box`) can go on any image: box the part the post is about, label it with what it is. Every image on Image library already has its read placed: start from that Read tile.
- The sign-off (`Sign-off`) on posts that need the logo and URL; type-only posts can leave it off.
- Carousels: one frame per slide, a "n / total" counter, each slide one step.
- Animated posts: draw every key frame in order as separate frames, named "Post · Frame n", and write the motion under them (what moves, how long). Straight cuts, never fades. Quick eased movement on the app, slow on the camera. A static can carry one small loop (a scan line, a count ticking) if posted as a short video.

## Rules that must hold
- Dark, flat grounds. Regular weight only. Lexend Tera only for short uppercase labels, never a sentence.
- Words to use: screenshot, view, the room, visual, render, as drawn, your client, in seconds, no prompts.
- Never: AI magic, revolutionary, game-changer, unleash, stunning, prompt engineering, "generate" in headlines, exclamation marks.
- Facts you may use: about 35 seconds a visual; six visuals from one screenshot; up to 4 views of one room; upscale to 4K; works with SketchUp and Revit; 3 images free; plans a month before VAT: Light £29 (100 credits), Pro £59 (250), Premium £99 (500), Team £129 (800, a login for everyone); one credit is one image, edit or upscale; top-ups 50 for £15, 150 for £39, 500 for £119; conceva.ai.
- New photography follows `IMAGE-DIRECTION.md`: screens generated blank, the real App screen placed in Figma.
- Never use images of real client projects. Only the made-up rooms in the Imagery page and kit.
- After building, take a screenshot (`get_screenshot`) and check: nothing clipped, no text over busy image areas, headline two lines, everything on the module, layout different from its neighbours.

## Helpers
`figma-helpers.js` next to this file has the functions the launch posts were built with (`img`, `chip`, `cursor`, `signoff`, `head`, `post`, `compare`, `partBox`). Paste it at the top of a `use_figma` call.
