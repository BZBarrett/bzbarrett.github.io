const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const data = JSON.parse(read("data/dish-recipes.json"));
const source = ["dish-english","dish-language","dish-planner","dish-export"]
  .map(file => read("js/" + file + ".js")).join("\n");
const create = (store = new Map()) => {
  const document = {documentElement:{}};
  const localStorage = {getItem:key => store.get(key), setItem:(key,value) => store.set(key,value)};
  const [ui, planner, exporter] = vm.runInNewContext(source +
    "\ndishLanguage.apply(); [dishLanguage, dishPlanner, dishExport]", {document, localStorage});
  return {ui, planner, exporter, document};
};

test("Language is independent of menu, quantities and shopping keys, and survives a new visit", () => {
  const store = new Map([["barrett.pantry.v1", "inventory"], ["barrett.dish-menu.v1", "selection"]]);
  const {ui, exporter, document} = create(store);
  assert.equal(document.documentElement.lang, "zh-Hans");
  assert.equal(exporter.titles.buy, "补买清单");
  ui.toggle();
  assert.equal(document.documentElement.lang, "en");
  assert.equal(exporter.titles.buy, "Shopping list");
  const next = create(store);
  assert.equal(next.ui.t("鸡蛋"), "Eggs");
  next.ui.toggle();
  assert.equal(next.ui.t("鸡蛋"), "鸡蛋");
  assert.equal(store.get("barrett.pantry.v1"), "inventory");
  assert.equal(store.get("barrett.dish-menu.v1"), "selection");
});

test("Recipe names, ingredients, steps, tips and sources are available in English for the original 108 dishes", () => {
  const {ui, planner} = create();
  ui.toggle();
  const original = data.filter(d => d.id <= 108);
  assert.equal(original.length, 108);
  for (const d of original) {
    const view = ui.recipe(d);
    assert.equal(view.id, d.id);
    assert.equal(view.name, ui.t(d.name));
    assert.equal(view.steps.length, d.steps.length, d.name);
    const steps = planner.directions(view.steps);
    const text = [view.name,view.cat,view.ref,view.tip,...steps].join("\n").replaceAll("【要点】", "");
    assert.doesNotMatch(text, /[\u4e00-\u9fff<>"]/, d.name);
    assert.ok(steps.length >= d.steps.length && view.tip.length, d.name);
    for (const [, temp] of (d.steps.join("") + d.tip).matchAll(/(\d+)℃/g)) {
      assert.ok(text.includes(temp + "°C"), d.name + " " + temp);
    }
    for (const [name,amount,unit] of [...d.food,...d.spice]) {
      assert.doesNotMatch(ui.t(name), /[\u4e00-\u9fff]/, name);
      assert.doesNotMatch(ui.amount(planner.amount({unit,amount})), /[\u4e00-\u9fff]/);
    }
  }
  ui.toggle();
  assert.equal(ui.recipe(original[0]), original[0]);
});

test("Search recognizes both languages. Amounts preserve optional and frying notes", () => {
  const {ui, planner} = create();
  const index = ui.index("番茄");
  assert.match(index,/tomato/i);
  assert.match(index,/番茄/);
  const row = {amount:1.5,unit:"g",extra:2,oil:500};
  ui.toggle();
  assert.equal(ui.index("番茄"),index);
  assert.equal(ui.amount(planner.amount(row)),"1.5 g + 2 g (optional) + 500 g (for frying)");
  assert.equal(ui.missing("鸡蛋 1 个"), "Eggs 1 pc");
  assert.equal(ui.amount(planner.amount({amount:1.5,unit:"个"},true)), "2 pcs");
  assert.equal(planner.directions(["Add 1.5 g salt. Stir. 【要点】Use a fork."]).length,2);
  ui.toggle();
  assert.equal(ui.amount(planner.amount(row)), "1.5 克 + 2 克（可选） + 500 克（备炸油）");
});
