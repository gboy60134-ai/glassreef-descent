# Glassreef Descent — design identity

A deep-sea glass-reef card battler. The whole game is one static page
(`game/index.html`, inline CSS/JS, no network, no external assets) so it runs
anywhere a desktop browser does.

## Palette

- **Abyss navy / deep teal** (`#04121f`, `#07263a`, `#0b3d55`) — the water
  column; backgrounds fall from lit shallows at the top to near-black below.
- **Glass-cyan** (`#7fe7f2`, `#2ec5d8`) — reef-glass, energy, block, UI lines.
  The "glass" of the title: translucent panels, glowing orbs, bright edges.
- **Coral** (`#ff7a5c`, `#ffb199`) — danger and warmth: enemies, attack
  intents, the primary action button, the boss node.
- **Pearl-gold** (`#f4c95d`, `#f6f1e3`) — treasure: gold, relics, rare cards,
  the nodes you may choose next.
- **High-contrast ink** (`#dff6fb` on dark panels) — every number that matters
  (HP, energy, intents, card text) stays readable at 1280×800.

Rarity is colour-coded the same way everywhere: slate = common,
glass-cyan = uncommon, pearl-gold = rare.

## Feel

Rising bubbles, soft radial glows, drop-shadowed hand-drawn SVG reef
creatures (jelly, crab, eel, angler, golem, maw, leviathan), damage numbers
that float up, enemies that shake when hit, and quiet WebAudio bleeps
(mutable). Cards lift on hover; a selected attack card glows red while its
targets light up. Nothing is an emoji or a stock asset — every icon and
creature is inline SVG drawn for this game.

Screenshots are real renders of the game's own demo states
(`?shot=battle|map|reward|boss`), captured headless at 1280×800: a mid-battle
cover (hand, energy orbs, intents, statuses), the branching map, a card
reward with a relic, and the Leviathan boss fight.
