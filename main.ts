// One Pound, One Perfect Banana Cake — make.fun entry (program/v1).
// Node 22 stdlib only, no network. Writes the recipe text to /output/entry.txt.
// Deterministic: the same text on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `BANANA CAKE
1 lb (454g) each: plain flour, softened butter, caster sugar, beaten eggs (about 8), mashed very ripe bananas (about 4); plus 1 tsp baking soda, 1 tsp vanilla, pinch of salt.
Heat oven to 180°C (350°F). Butter and line a 23 cm round tin. Cream butter and sugar 4 min until pale and fluffy. Beat in eggs bit by bit, then vanilla. Fold in banana, then flour, soda and salt in 2 goes; stop when no dry streaks show.
Bake 55-60 min until deep gold and a skewer comes out clean. Cool in tin 10 min, then on a rack.
Buttery, tender crumb; a crust smelling of caramelised banana; banana flavour that leads, warm and unmistakable.
VARIATIONS: 1) Brown-butter pecan: brown the butter, add 100 g toasted pecans. 2) Espresso swirl: ripple 2 tsp espresso through the batter.
TIPS: 1) Moist crumb: black-spotted, soft bananas only; underripe fruit bakes dry. 2) Even rise: cream the full 4 min; trapped air is the lift. 3) Banana flavour: mash, never puree; salt lifts the banana.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

const chars = [...ENTRY].length;
console.log(`wrote /output/entry.txt (${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
if (chars < 1 || chars > 1000) {
  console.error("GATE FAIL: entry must be 1–1000 characters");
  process.exit(1);
}
console.log("gate OK: UTF-8, 1–1000 chars, non-blank");
