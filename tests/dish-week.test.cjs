const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = ["dish-english","dish-language","dish-planner","dish-week"]
  .map(file => fs.readFileSync(path.join(__dirname,"../js/"+file+".js"),"utf8")).join("\n");
const create = () => vm.runInNewContext(source+"\n({dishWeek,dishLanguage,dishPlanner})",
  {document:{documentElement:{}}});

test("A weekday plan repeats each batch five times and only switches lunch and dinner", () => {
  const {dishWeek} = create();
  const week = dishWeek.build();
  assert.equal(week.days.length,5);
  assert.equal(week.days.flatMap(day => day.meals).length,15);
  for (const [i,day] of week.days.entries()) {
    assert.equal(day.meals[0].id,"week-oats");
    assert.equal(day.meals[1].id,i%2 ? "week-beef" : "week-chicken");
    assert.equal(day.meals[2].id,i%2 ? "week-chicken" : "week-beef");
    for (const meal of day.meals) {
      assert.equal(meal.serves,5);
      assert.ok(meal.macros.every(n => n > 0));
      assert.ok(meal.steps.length >= 4);
      assert.ok(fs.existsSync(path.join(__dirname,"../images/dish-menu/",meal.id+".webp")));
    }
  }
  const reversed = dishWeek.build({swaps:21});
  assert.deepEqual(reversed.rows,week.rows);
  assert.deepEqual(reversed.daily,week.daily);
  assert.equal(reversed.days[2].meals[2].id,"week-chicken");
});

test("Nutrition is per person per day, groceries cover 5 days and 1–6 diners", () => {
  const {dishWeek} = create();
  const standard = dishWeek.build();
  assert.deepEqual(Array.from(standard.daily,Math.round),[2122,131,263,66,640]);
  for (let i=0; i<4; i++) {
    assert.ok(dishWeek.build({size:0}).daily[i]<standard.daily[i]);
    assert.ok(standard.daily[i]<dishWeek.build({size:2}).daily[i]);
  }
  for (let n=1; n<=6; n++) {
    const week = dishWeek.build({people:n});
    assert.deepEqual(week.daily,standard.daily);
    const foods = new Map(week.rows.map(r => [r.name,r.amount]));
    assert.equal(foods.size,week.rows.length);
    assert.equal(foods.get("鸡蛋"),n*5);
    assert.equal(foods.get("糙米"),n*475);
    assert.equal(foods.get("菠菜"),n*800);
    assert.equal(foods.get("橄榄油"),n*110);
    assert.equal(foods.get("蒜"),n*50);
    for (const meal of week.meals) assert.equal(meal.serves,n*5);
  }
});

test("Weekly groceries deduct pantry amounts once, and export batches in both languages", () => {
  const {dishWeek,dishPlanner,dishLanguage} = create();
  const week = dishWeek.build({people:2});
  const stock = {pantry:new Set(["鸡蛋","菠菜"]),amounts:new Map([["菠菜",450]])};
  const shopping = dishPlanner.stockList(week.rows,stock);
  assert.equal(shopping.need.find(r=>r.name==="菠菜").amount,1150);
  assert.equal(shopping.have.find(r=>r.name==="鸡蛋").amount,10);
  const prep = dishWeek.cookingSheets(week);
  assert.match(prep[1].steps[0],/燕麦片 650 克/);
  dishLanguage.toggle();
  const en = dishWeek.build(week);
  assert.deepEqual(week.rows,en.rows);
  assert.match(dishWeek.cookingSheets(en)[1].steps[0],/Rolled oats 650 g/);
  for (const row of en.rows) assert.doesNotMatch(dishLanguage.t(row.name),/[\u4e00-\u9fff]/);
  assert.doesNotMatch(JSON.stringify(dishWeek.cookingSheets(en).map(m=>[m.name,m.steps,m.tip])),/[\u4e00-\u9fff]/);
});

test("Shared links contain only validated plan settings", () => {
  const {dishWeek} = create();
  const week = dishWeek.build({people:6,size:0,swaps:31});
  assert.equal(dishWeek.hash(week),"#week=6,0,31");
  assert.deepEqual(dishWeek.readLink(dishWeek.hash(week)), dishWeek.settings(week));
  for (const hash of ["#week=1,2,32","#week=7,2,0","#week=1,3,10","#week=1,0,1xyz","#menu=1,1,2"]) {
    assert.equal(dishWeek.readLink(hash),null);
  }
  assert.deepEqual(dishWeek.settings({people:0,size:null,swaps:-1}),dishWeek.settings());
});
