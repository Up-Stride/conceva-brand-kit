# Conceva brand kit

Everything you need to design Conceva posts. The Figma file is the main tool. This folder has the same assets as plain files.

**Figma:** https://www.figma.com/design/0h5Wh18unZkeec8MTTv1DE/Conceva (anyone with the link can view; duplicate it to your drafts to build in it)
Start on the Cover page. It explains the pages, the rules and what to say.

## Add it to your Claude
Give Claude this link and say: "Install the conceva-posts skill from https://github.com/Up-Stride/conceva-brand-kit and use it to make Conceva posts."

Or by hand, in Claude Code:

```bash
git clone https://github.com/Up-Stride/conceva-brand-kit.git && cp -R conceva-brand-kit/claude-skill/conceva-posts ~/.claude/skills/
```

In the Claude app: download `claude-skill/conceva-posts` as a zip and upload it under Settings → Capabilities → Skills. Connect the Figma connector too. Full steps are in `claude-skill/README.md`.

## Start here
- `FIRST-NINE.md`: the brief for the profile's first nine posts.
- `IMAGE-DIRECTION.md`: how the photography looks, with prompts to make it.
- `message/message.md`: what Conceva says.

## Fonts (install both, Regular only)
- **Satoshi Regular**, free from https://www.fontshare.com/fonts/satoshi, is for headlines and body. Until it's installed, the Figma text styles use DM Sans as a stand-in. Once it is, edit the six Satoshi styles once.
- **Lexend Tera Regular** is in `fonts/` (Open Font License, also on Google Fonts). Use it for uppercase labels only: a few words, never a sentence.

## Colour: dark and flat
| Name | Hex | Use |
|---|---|---|
| Night | #111111 | the ground |
| Card | #1c1c1b | panels |
| Raised | #232322 | raised panels |
| Light | #f2f2ee | type, primary buttons |
| Silver | #c9c9c5 | body copy |
| Steel | #8c8c88 | labels, quiet text |
| Deep sage | #2e3829 | the one accent ground (edge #6f7d62) |
| Sage ink | #1f261b | type on light sage |
| Hairline | #f2f2ee at 8% | edges and rules |

The full tokens are in `colours/`.

## Using it with Claude and the Figma MCP server
`claude-skill/` holds a Claude skill, `conceva-posts`, that tells Claude where everything is in the Figma file (pages, components and their properties, every image, colours, text styles), the post recipe and the rules, with tested helper code. Follow `claude-skill/README.md` to install it.

## The first nine
`FIRST-NINE.md` is the brief for the profile's first nine posts: the point of each, the headline, what it must show and the caption. The same brief is on the "Ben's grid" page in Figma, with the grid as it will read.

## Folders
- `logos/`: the horizontal logo, wordmark and mark, in white and ink, as SVG and PNG
- `avatars/`, `icons/`: profile pictures and app icons
- `dot-words/`: the dotted word graphics
- `message/`: the line, benefits, proof, words to use and avoid, how to show each feature, and the first nine posts. Read `message.md`; `message.json` is the same content as data.
- `imagery/`: every reference room by stage. Model is the SketchUp or Revit screenshot, then render, dressed, people and the brush edit. These are made-up projects, free to use in posts.

## The rules
1. Dark, flat grounds. No text over grid lines or busy parts of an image.
2. Regular weight only.
3. Headlines are two lines at most. After that, one short line of body, a list or ticks.
4. Each post has two focus points: the headline, and the one thing being shown.
5. Build on the module (60 px margin, 160 px modules, six across), then vary the layout: centred, bottom right, across the middle, off an edge, type alone.
6. Show the app on a laptop first. Phones only when the post is about the phone; cursors only when something is clicked.
7. Show the app as it really is, using the Figma components. Never invent features.
8. Posts are 1080 × 1350. Stories and reels are 1080 × 1920.
