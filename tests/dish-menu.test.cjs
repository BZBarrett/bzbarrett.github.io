const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const base = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(base, file), "utf8");
const {dishPlanner, dishRecipes} = vm.runInNewContext([
  read("js/dish-recipes.js"), read("js/dish-planner.js"), "({dishPlanner, dishRecipes})"
].join("\n"));
const byId = new Map(dishRecipes.map(d => [d.id, d]));

test("Every dish has a reference, directions, quantities and a local photo", () => {
  assert.ok(dishRecipes.length >= 72);
  assert.equal(byId.size, dishRecipes.length);
  assert.equal(new Set(dishRecipes.map(d => d.name)).size, byId.size);
  for (const d of dishRecipes) {
    assert.ok(d.name && d.cat && d.tip && d.mins > 0 && d.steps.length >= 3 && d.food.length > 0);
    assert.ok(d.ref && new URL(d.url).protocol === "https:");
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
