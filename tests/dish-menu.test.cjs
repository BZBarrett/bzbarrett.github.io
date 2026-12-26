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

const preferences = ["balanced", "light", "hearty", "quick"];
const dishCounts = [0, 3, 3, 5, 5, 6, 9];
const mains = new Set(["猪肉", "鸡肉", "牛肉", "海鲜", "主菜"]);

test("All preferences build distinct dishes within each cuisine for 1–6 guests", () => {
  for (const cuisine of ["中餐", "西餐"]) {
    for (const preference of preferences) {
      for (let people = 1; people <= 6; people++) {
        for (let i = 0; i < 60; i++) {
          const items = dishPlanner.plan(people, cuisine, preference);
          assert.equal(items.length, dishCounts[people]);
          assert.equal(new Set(items.map(x => x.id)).size, items.length);
          assert.ok(items.every(x => byId.get(x.id).cuisine === cuisine && x.serves > 0 && x.serves <= people));
          assert.equal(items[0].role, "谷薯主食");
          assert.equal(items[0].serves, people);
          assert.ok(items.some(x => x.role === "深色蔬菜"));
          assert.equal(items.filter(x => x.role.startsWith("分享汤")).length, people >= 5 ? 1 : 0);
          const recipes = items.map(x => byId.get(x.id));
          if (preference === "quick") assert.ok(recipes.every(d => d.mins && d.mins <= 30));
          if (preference === "light") {
            assert.ok(recipes.every(d => !d.spice.some(row => row[3] === "*")));
            assert.ok(recipes.every(d => !["牛肉", "猪肉"].includes(d.cat)));
          }
          if (preference === "hearty") {
            const count = recipes.filter(d => mains.has(d.cat)).length;
            assert.ok(count >= (people === 6 ? 4 : people > 2 ? 3 : 1));
          }
          if (people === 6) {
            assert.equal(items.at(-1).serves, 6);
            assert.ok(items.slice(1, -1).every(x => x.serves === 2));
            assert.ok(dishPlanner.shopping(items, byId, true).every(r => r.amount + r.extra + r.oil > 0));
          }
        }
      }
    }
  }
});

test("Default menus split smaller tables between food groups and add shared plates for six", () => {
  for (let people = 1; people <= 6; people++) {
    const items = dishPlanner.plan(people);
    assert.equal(items.length, dishCounts[people]);
    if (people === 6) {
      assert.equal(items.filter(x => mains.has(byId.get(x.id).cat)).length, 3);
      assert.ok(items.some(x => x.role === "豆腐或蛋"));
      assert.equal(items.filter(x => ["时蔬", "凉菜"].includes(byId.get(x.id).cat)).length, 3);
    } else {
      const portions = labels => items.filter(x => labels.includes(x.role)).reduce((n, x) => n + x.serves, 0);
      assert.equal(portions(["深色蔬菜", "时令蔬菜"]), people);
      assert.equal(portions(["鱼肉蛋豆", "鱼禽瘦肉", "豆腐或蛋"]), people);
      const western = dishPlanner.plan(people, "西餐");
      assert.equal(western.filter(x => x.role.endsWith("主菜")).reduce((n, x) => n + x.serves, 0), people);
      assert.equal(western.filter(x => ["深色蔬菜", "沙拉配菜"].includes(x.role)).reduce((n, x) => n + x.serves, 0), people);
    }
  }
});

test("Locks and single swaps keep the rest of the table, preference and portions intact", () => {
  for (const cuisine of ["中餐", "西餐"]) {
    for (const preference of preferences) {
      for (let people = 1; people <= 6; people++) {
        const table = dishPlanner.plan(people, cuisine, preference);
        const locked = new Set(table.map(d => d.id));
        assert.deepEqual(dishPlanner.shuffle(table, locked), table);
        for (const item of table) {
          const before = table.map(x => x.id);
          const options = dishPlanner.alternatives(table, item);
          locked.delete(item.id);
          const one = dishPlanner.shuffle(table, locked, item.id);
          assert.deepEqual(table.map(x => x.id), before);
          const changed = one.filter((x, i) => x.id !== before[i]);
          assert.equal(changed.length, options.length ? 1 : 0);
          if (changed.length) assert.ok(options.includes(changed[0].id));
          assert.deepEqual(dishPlanner.shuffle(table, new Set([item.id]), item.id), table);
          for (const next of [one, dishPlanner.shuffle(table, locked)]) {
            const ids = new Set(next.map(x => x.id));
            assert.equal(ids.size, table.length);
            for (const [i, x] of next.entries()) {
              const old = table[i];
              if (locked.has(old.id) || (next === one && old !== item)) assert.equal(x.id, old.id);
              if (x.id !== old.id) assert.ok(!before.includes(x.id));
              assert.equal(x.role, old.role);
              assert.equal(x.serves, old.serves);
              assert.ok(old.choices.includes(x.id));
              const recipe = byId.get(x.id);
              assert.equal(recipe.cuisine, cuisine);
              if (preference === "quick") assert.ok(recipe.mins <= 30);
              if (preference === "light") assert.ok(!["猪肉", "牛肉"].includes(recipe.cat));
            }
          }
        }
      }
    }
  }
});

test("Repeated shuffles keep a locked plate in place and respect other plates' ingredients", () => {
  let table = dishPlanner.plan(6, "中餐", "balanced");
  const pinned = table[2];
  const locked = new Set([pinned.id]);
  for (let i = 0; i < 40; i++) {
    const next = dishPlanner.shuffle(table, locked);
    assert.equal(next[2], pinned);
    assert.notEqual(next[0].id, table[0].id);
    const ids = new Set(next.map(x => x.id));
    for (const [a, b] of [[35, 47], [48, 51], [31, 57], [10, 60], [21, 64]]) {
      assert.ok(!(ids.has(a) && ids.has(b)));
    }
    table = next;
  }
  const quick = dishPlanner.plan(6, "西餐", "quick");
  const soup = quick.at(-1);
  assert.equal(dishPlanner.alternatives(quick, soup).length, 0);
  assert.deepEqual(dishPlanner.shuffle(quick, new Set(), soup.id), quick);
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

test("Ingredient totals span both cuisines", () => {
  const rows = dishPlanner.shopping([{id: 10, serves: 2}, {id: 74, serves: 2}], byId, true);
  assert.equal(rows.find(x => x.name === "番茄").amount, 550);
});
test("Matching ignores water, seasonings and optional ingredients, and counts whole eggs", () => {
  const stock = new Set(["番茄", "鸡蛋", "大米", "西兰花"]);
  const ready = dishPlanner.matches(dishRecipes, stock, false);
  for (const id of [10, 20, 47, 59]) assert.ok(ready.has(id));
  assert.ok(!ready.has(35));
  const flexible = dishPlanner.matches(dishRecipes, stock, true);
  assert.equal(flexible.get(35).missing.join(), "牛里脊");
  assert.ok(!flexible.has(51));
  assert.ok([...flexible.values()].every(m => m.hits > 0 && m.missing.length <= 2));
  const extra = {id: 999, food: [["鸡蛋黄",1,"个"],["水",120,"ml"],["牛奶",10,"ml","?"]]};
  assert.ok(dishPlanner.matches([extra], stock, false).has(extra.id));
});

test("Pantry plans and swaps respect ingredient limits, locks, portions and cuisine", () => {
  const stock = new Set(["鸡蛋", "番茄", "大米", "西兰花", "芦笋", "土豆", "黄瓜", "鸡胸肉", "虾仁"]);
  for (const allow of [true, false]) {
    const matches = dishPlanner.matches(dishRecipes, stock, allow);
    for (const cuisine of ["中餐", "西餐"]) {
      for (const pref of preferences) {
        for (let n = 1; n <= 6; n++) {
          const table = dishPlanner.pantryPlan(n, cuisine, pref, dishRecipes, matches);
          assert.ok(table.length && table.length <= dishCounts[n]);
          const next = dishPlanner.shuffle(table, new Set([table[0].id]), undefined, matches);
          assert.equal(next[0], table[0]);
          assert.equal(new Set(next.map(x => x.id)).size, next.length);
          for (const item of [...table, ...next]) {
            assert.ok(item.serves > 0 && item.serves <= n);
            assert.ok(matches.has(item.id));
            assert.equal(byId.get(item.id).cuisine, cuisine);
            if (pref === "quick") assert.ok(byId.get(item.id).mins <= 30);
            if (!allow) assert.equal(matches.get(item.id).missing.length, 0);
          }
        }
      }
    }
  }
});

test("Pantry results favor ready dishes and never fill an empty table with unrelated recipes", () => {
  const stock = new Set(["番茄", "鸡蛋", "大米", "西兰花"]);
  const matches = dishPlanner.matches(dishRecipes, stock, true);
  const table = dishPlanner.pantryPlan(2, "中餐", "balanced", dishRecipes, matches);
  assert.equal(table.map(x => x.id).sort((a,b) => a-b).join(","), "10,20,47");
  assert.equal(dishPlanner.pantryPlan(6, "中餐", "balanced", dishRecipes, new Map()).length, 0);
});
function supplies(amounts, allowShopping = false) {
  return {byId, pantry:new Set(Object.keys(amounts)), amounts:new Map(Object.entries(amounts)), allowShopping};
}

test("Shared stock is checked across dishes, not reserved twice, and never deducted by a preview", () => {
  const table = [{id:10, serves:2}, {id:59, serves:2}];
  const stock = supplies({"番茄":300, "鸡蛋":4});
  assert.ok(table.every(x => dishPlanner.assess([x], stock)));
  assert.equal(dishPlanner.assess(table, stock), null);
  stock.allowShopping = true;
  assert.equal(dishPlanner.assess(table, stock).get(59).missing.join(), "鸡蛋 2 个");
  const rows = dishPlanner.shopping(table, byId, true);
  const {need,have,optional} = dishPlanner.stockList(rows,stock);
  assert.equal(need.find(x => x.name === "鸡蛋").amount, 2);
  assert.equal(have.find(x => x.name === "鸡蛋").amount, 4);
  assert.equal(stock.amounts.get("鸡蛋"),4);
  assert.ok(!need.some(x=>x.name === "水" || x.name === "番茄" || x.name === "白糖"));
  assert.ok(optional.some(x=>x.name === "白糖"));
  const checked = dishPlanner.stockList(rows,stock,new Set(["鸡蛋-个"]));
  assert.ok(!checked.need.some(x=>x.name === "鸡蛋"));
  assert.equal(checked.have.find(x=>x.name === "鸡蛋").amount,6);
});

test("Per-serving filters account for measured seasonings and optional quantities", () => {
  const stock = supplies({"鸡蛋":3, "番茄":300, "盐":1.5});
  const catalog = [byId.get(10)];
  const match = n => dishPlanner.matches(catalog, stock.pantry, stock.allowShopping, stock, n).has(10);
  assert.ok(match(2));
  assert.ok(!match(3));
  stock.amounts.set("盐",0);
  assert.ok(!match(2));
  stock.amounts.delete("盐");
  stock.amounts.delete("番茄");
  assert.ok(match(2));
  stock.amounts.set("鸡蛋",0);
  assert.ok(!match(2));
});

test("Strict planning fits multiple partial portions and checks swaps against locked stock", () => {
  const stock = supplies({"西兰花":340, "黄瓜":320, "鸡蛋":3, "番茄":300, "虾仁":120});
  const matches = dishPlanner.matches(dishRecipes,stock.pantry,false,stock,1);
  const four = dishPlanner.pantryPlan(4,"中餐","balanced",dishRecipes,matches,stock);
  assert.ok(four.some(x=>x.id===47 && x.serves===2));
  assert.ok(four.some(x=>x.id===46 && x.serves===2));
  assert.ok(dishPlanner.assess(four, stock));
  const table = [{id:10,serves:2,choices:[10]}, {id:47,serves:2,choices:[47,59,46]}];
  const next = dishPlanner.shuffle(table, new Set([10]), 47, matches, stock);
  assert.equal(next[0].id,10);
  assert.equal(next[1].id,46);
  assert.ok(dishPlanner.assess(next,stock));
});

test("Long instructions and their cooking notes retain the original order without a step limit", () => {
  for (const d of dishRecipes) {
    const expanded = dishPlanner.directions(d.steps);
    assert.equal(expanded.join("").replaceAll(" ", ""), d.steps.join("").replaceAll(" ", ""));
  }
  assert.ok(dishPlanner.directions(byId.get(10).steps).length > 4);
  assert.equal(dishPlanner.directions(Array(22).fill("第一句。第二句。 【要点】保留。")).length,44);
});
