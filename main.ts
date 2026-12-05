import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const recipe = `ONE PAN, ONE PERFECT OMELETTE

You need: 3 large eggs, 1 tbsp butter, a pinch of salt and pepper, 30 g grated Gruyere, 2 tbsp chopped chives, 1 tsp water.

1. Whisk the eggs, salt, pepper and water for 20 seconds until one even colour, no streaks.
2. Heat an 18 cm pan on medium for 1 minute. Add the butter; it foams in 30 seconds. Swirl to coat.
3. Pour in the eggs, stir gently for 20 seconds, then leave to set for 30-40 seconds.
4. While the top is still soft, scatter cheese and chives over half, fold over, and slide onto a warm plate. Rest 30 seconds.

Variations: (1) Mushroom & thyme: fry 60 g mushrooms and 1 tsp thyme in the butter for 2 minutes first. (2) Salmon & dill: 40 g salmon ribbons, 1 tbsp dill and 1 tbsp creme fraiche instead of cheese.

Tips: (1) Stay on medium; take the pan off before the eggs look done - leftover heat finishes them. (2) Whisk out every streak, or the white turns rubbery. (3) Warm the plate first, or the omelette seizes.`;

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // best effort: the file is already written
}
