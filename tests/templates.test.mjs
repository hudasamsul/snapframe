import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

const source = await readFile(
  new URL("../src/data/templates.ts", import.meta.url),
  "utf8",
);
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText;
const { getRecommendedTemplate, TEMPLATES } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
);
const filterSource = await readFile(
  new URL("../src/data/filters.ts", import.meta.url),
  "utf8",
);
const compiledFilters = ts.transpileModule(filterSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText;
const { FILTERS } = await import(
  `data:text/javascript;base64,${Buffer.from(compiledFilters).toString("base64")}`
);

test("keeps the preferred template when it has enough slots", () => {
  assert.equal(getRecommendedTemplate(2, "polaroid-stack").id, "polaroid-stack");
});

test("recommends a template sized for four photos", () => {
  assert.equal(getRecommendedTemplate(4, "polaroid-stack").id, "editorial-grid");
});

test("recommends the smallest available layout that fits five photos", () => {
  assert.equal(getRecommendedTemplate(5, "polaroid-stack").id, "diary");
});

test("falls back to the largest layout when there are more photos than slots", () => {
  assert.equal(getRecommendedTemplate(12, "polaroid-stack").slots.length, 9);
});

test("provides the requested browser-ready creative filter effects", () => {
  const ids = new Set(FILTERS.map(({ id }) => id));
  for (const id of ["paparazzi", "sepia-90s", "dreamy", "disposable", "color-gel", "thermal", "vhs", "pop-art", "fisheye"]) {
    assert.ok(ids.has(id), `Missing filter: ${id}`);
  }
});

test("keeps every template photo slot within the frame", () => {
  for (const template of TEMPLATES) {
    assert.equal(template.slots.length, template.maxPhotos, `${template.name} slot count`);
    for (const [index, slot] of template.slots.entries()) {
      assert.ok(slot.x >= 0 && slot.y >= 0, `${template.name} slot ${index + 1} starts outside the frame`);
      assert.ok(slot.x + slot.width <= template.width, `${template.name} slot ${index + 1} exceeds the frame width`);
      assert.ok(slot.y + slot.height <= template.height, `${template.name} slot ${index + 1} exceeds the frame height`);
    }
  }
});

test("includes every vector frame asset referenced by a template", async () => {
  const assets = TEMPLATES.flatMap((template) =>
    (template.decorations ?? [])
      .filter((decoration) => decoration.type === "image")
      .map((decoration) => decoration.src),
  );
  for (const asset of assets) {
    await access(new URL(`../public${asset}`, import.meta.url));
  }
});
