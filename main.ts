// One Pound, One Perfect Banana Cake: entry program.
// Assembles a five-pound banana cake recipe from its sections, checks that every element the
// brief asks for is present and that it fits the gate, then writes it to /output/entry.txt.
// Gate: UTF-8 text of 1 to 1000 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 1000;

// Revision 2: sharper crust/crumb/aroma line, more doneness signs, a reason or sign in every tip.
const TITLE = "Banana Pound Cake: crackly caramel crust, tender buttery crumb, toffee-banana aroma.";

const INGREDIENTS =
  "1 lb (454 g) each: plain flour, soft butter, sugar, eggs (9 large, room temp), peeled very ripe bananas. 2 tsp baking powder, ½ tsp salt.";

const STEPS = [
  "Heat oven to 325°F/160°C. Butter and flour a 10-in (25 cm) tube pan.",
  "Whisk flour, powder, salt. Mash bananas.",
  "Beat butter and sugar 5 min till pale, fluffy.",
  "Beat in eggs one by one.",
  "Fold in flour mix in 3 parts, alternating with banana, till no dry streaks.",
  "Level; bake 75-85 min, till deep gold, top springs back, skewer has moist crumbs.",
  "Cool 15 min; turn out.",
];

const VARIATIONS = [
  "Brown-butter pecan: brown and cool the butter; fold in 100 g toasted pecans.",
  "Chocolate ripple: swirl 113 g (4 oz) melted dark chocolate into a third of the batter.",
];

const TIPS = [
  "Moist: pull at moist crumbs, not a clean skewer; it firms as it cools.",
  "Even rise: room-temp eggs stop curdling; if it splits, beat in 2 tbsp flour.",
  "Banana: black skins mean sugar; yellow ones taste of nothing.",
];

function assemble(): string {
  return [
    TITLE,
    INGREDIENTS,
    STEPS.map((s, i) => `${i + 1}. ${s}`).join("\n"),
    VARIATIONS.map((v, i) => `V${i + 1} ${v}`).join("\n"),
    TIPS.map((t, i) => `T${i + 1} ${t}`).join("\n"),
  ].join("\n");
}

// Every element the judge's first criteria ask for, as a pattern the text must contain.
const REQUIRED: Array<[string, RegExp]> = [
  ["one pound in pounds and grams", /1 lb \(454 g\)/],
  ["flour", /flour/],
  ["butter", /butter/],
  ["sugar", /sugar/],
  ["eggs", /eggs/],
  ["very ripe bananas", /very ripe bananas/],
  ["oven temperature in °F and °C", /\d+°F\/\d+°C/],
  ["pan", /pan/],
  ["bake time", /bake \d+-\d+ min/],
  ["crumb and aroma", /crumb, toffee-banana aroma/],
  ["doneness sign", /skewer/],
  ["two variations", /V2 /],
  ["three tips", /T3 /],
];

function check(text: string): string {
  const t = text.trim();
  // Hold the cap on UTF-8 bytes too (° and ½ are two bytes), so either way of counting passes.
  const chars = Math.max([...t].length, Buffer.byteLength(t, "utf8"));
  if (chars < 1 || chars > LIMIT) throw new Error(`entry is ${chars} chars/bytes; the gate allows 1-${LIMIT}`);
  const missing = REQUIRED.filter(([, re]) => !re.test(t)).map(([name]) => name);
  if (missing.length) throw new Error(`recipe is missing: ${missing.join(", ")}`);
  return t;
}

const text = check(assemble());
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${[...text].length} chars to ${join(outDir, "entry.txt")}`);
