const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const base = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(base, file), "utf8");
const dishRecipes = JSON.parse(read("data/dish-recipes.json"));
const dishPlanner = vm.runInNewContext(read("js/dish-planner.js") + "\ndishPlanner");
const byId = new Map(dishRecipes.map(d => [d.id, d]));

test("Every dish has directions, quantities and a local photo", () => {
  assert.ok(dishRecipes.length >= 108);
  assert.equal(byId.size, dishRecipes.length);
  assert.equal(new Set(dishRecipes.map(d => d.name)).size, byId.size);
  for (const d of dishRecipes) {
    assert.ok(d.name && d.cat && (!d.mins || d.mins > 0) && d.steps.length >= 1 && d.food.length > 0);
    for (const step of d.steps) {
      const parts = step.split("【要点】");
      assert.ok(parts.length <= 2 && parts.every(part => part.trim()), d.name + " has an incomplete step or tip");
    }
    if (d.id <= 108 || d.url) assert.ok(d.ref && new URL(d.url).protocol === "https:");
    assert.ok(fs.statSync(path.join(base, "images", "dish-menu", d.id + ".webp")).size > 1000);
    for (const [name, n, unit] of [...d.food, ...d.spice]) {
      assert.ok(name && Number.isFinite(n) && n > 0 && unit);
    }
  }
});

test("The table splits each food group across 1–6 guests", () => {
  for (let people = 1; people <= 6; people++) {
    for (let i = 0; i < 60; i++) {
      const items = dishPlanner.plan(people);
      assert.equal(new Set(items.map(x => x.id)).size, items.length);
      assert.ok(items.every(x => byId.has(x.id) && x.serves > 0 && x.serves <= people));
      const portions = labels => items.filter(x => labels.includes(x.role)).reduce((sum, x) => sum + x.serves, 0);
      assert.equal(portions(["谷薯主食"]), people);
      assert.equal(portions(["深色蔬菜", "时令蔬菜"]), people);
      assert.equal(portions(["鱼肉蛋豆", "鱼禽瘦肉", "豆腐或蛋"]), people);
      assert.equal(items.length, people < 3 ? 3 : people < 5 ? 5 : 6);
    }
  }
});

test("Shopping combines quantities, rounds after summing and accounts for split eggs", () => {
  const items = [{id: 10, serves: 1}, {id: 59, serves: 1}, {id: 15, serves: 2}, {id: 62, serves: 2}];
  const list = dishPlanner.shopping(items, byId, true);
  assert.equal(list.length, new Set(list.map(x => x.key)).size);
  assert.equal(list.find(x => x.name === "鸡蛋").amount, 5);
  assert.equal(list.find(x => x.name === "番茄").amount, 150);
  assert.equal(list.find(x => x.name === "白糖").extra, 1.5);
  assert.ok(dishPlanner.shopping(items, byId).some(x => x.name === "鸡蛋黄"));
  const oil = dishPlanner.shopping([{id: 2, serves: 6}, {id: 3, serves: 6}, {id: 10, serves: 4}], byId)
    .find(x => x.name === "食用油");
  assert.equal(oil.oil, 500);
  assert.equal(oil.amount, 24);
});


test("Western menus share portions and never draw from the Chinese catalog", () => {
  for (let n = 1; n <= 6; n++) {
    for (let i = 0; i < 50; i++) {
      const items = dishPlanner.plan(n, "西餐");
      assert.equal(items.length, n <= 2 ? 3 : n <= 4 ? 5 : 6);
      assert.equal(new Set(items.map(x => x.id)).size, items.length);
      assert.ok(items.every(x => byId.get(x.id).cuisine === "西餐"));
      assert.equal(items[0].serves, n);
      assert.equal(items.filter(x => x.role.endsWith("主菜")).reduce((s, x) => s+x.serves, 0), n);
      assert.equal(items.filter(x => ["深色蔬菜","沙拉配菜"].includes(x.role)).reduce((s, x) => s+x.serves, 0), n);
    }
  }
});

test("Ingredient totals span both cuisines", () => {
  const rows = dishPlanner.shopping([{id: 10, serves: 2}, {id: 74, serves: 2}], byId, true);
  assert.equal(rows.find(x => x.name === "番茄").amount, 550);
});
