const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = ["dish-english","dish-language","dish-planner","dish-week"]
  .map(file => fs.readFileSync(path.join(__dirname,"../js/"+file+".js"),"utf8")).join("\n");
const create = () => vm.runInNewContext(source+"\n({dishWeek,dishLanguage,dishPlanner})",
  {document:{documentElement:{}}});

// Previously shared three-field links should keep their original portions and breakfast.
const original = {legacy:true,plan:0,breakfast:true,swaps:10};
test("Original weekday plans repeat each batch five times and only switch lunch and dinner", () => {
  const {dishWeek} = create();
  const week = dishWeek.build(dishWeek.readLink("#week=1,1,10"));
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
  const reversed = dishWeek.build({...original,swaps:21});
  assert.deepEqual(reversed.rows,week.rows);
  assert.deepEqual(reversed.daily,week.daily);
  assert.equal(reversed.days[2].meals[2].id,"week-chicken");
});

test("Nutrition is per person per day, groceries cover 5 days and 1–6 diners", () => {
  const {dishWeek} = create();
  const standard = dishWeek.build(original);
  assert.deepEqual(Array.from(standard.daily,Math.round),[2122,131,263,66,640]);
  for (let i=0; i<4; i++) {
    assert.ok(dishWeek.build({...original,size:0}).daily[i]<standard.daily[i]);
    assert.ok(standard.daily[i]<dishWeek.build({...original,size:2}).daily[i]);
  }
  for (let n=1; n<=6; n++) {
    const week = dishWeek.build({...original,people:n});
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
  const week = dishWeek.build({...original,people:2});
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
  const week = dishWeek.build({...original,people:6,size:0,swaps:31});
  assert.equal(dishWeek.hash(week),"#week=6,0,31");
  assert.deepEqual(dishWeek.readLink(dishWeek.hash(week)), dishWeek.settings(week));
  for (const hash of ["#week=1,2,32","#week=7,2,0","#week=1,3,10","#week=1,0,1xyz","#menu=1,1,2"]) {
    assert.equal(dishWeek.readLink(hash),null);
  }
  assert.deepEqual(dishWeek.settings({people:0,size:null,swaps:-1}),dishWeek.settings());
});
const profile = {age:30, height:180, weight:75, sex:"male", activity:2, goal:1};

test("Adult EER uses age, sex, weight, height, activity and goal without double-counting exercise", () => {
  const {dishWeek:w} = create();
  assert.equal(w.estimate(profile).energy,3047);
  assert.equal(w.estimate(profile).protein,120);
  assert.equal(w.estimate({...profile,goal:0}).energy,2742);
  assert.equal(w.estimate({...profile,goal:2}).energy,3199);
  assert.equal(w.estimate({...profile,sex:"female",activity:0}).energy,2282);
  const changes = [{age:48},{height:167},{weight:66},{sex:"female"},{activity:0},{activity:1},{activity:3}];
  for (const change of changes) assert.notEqual(w.estimate({...profile,...change}).energy,3047);
  for (const change of [{sex:""},{height:NaN},{age:17},{weight:-1},{weight:52,goal:0},{goal:4},{activity:7}]) {
    assert.ok(w.estimate({...profile,...change}).error);
  }
});

test("Six weekly menus use interchangeable meals by default and an optional lighter breakfast", () => {
  const {dishWeek:w,dishLanguage:ui} = create();
  const ids = new Set();
  assert.equal(w.build().breakfast,false);
  assert.equal(w.themes().length,6);
  const unique = [new Set(),new Set()];
  for (let plan=0;plan<w.themes().length;plan++) {
    for (const breakfast of [false,true]) {
      const week = w.build({plan,breakfast,auto:w.estimate(profile),people:3});
      const keys = week.meals.map(m=>m.id);
      unique[Number(breakfast)].add([...keys].sort().join());
      assert.equal(week.days.length,5);
      for (const day of week.days) {
        assert.deepEqual(new Set(day.meals.map(m=>m.id)),new Set(keys));
        if (breakfast) assert.equal(day.meals[0].id,keys[0]);
      }
      assert.equal(new Set(week.days.map(d=>d.meals[0].id)).size,breakfast ? 1 : 3);
      for (const [i,meal] of week.meals.entries()) {
        ids.add(meal.id);
        assert.equal(meal.serves,15);
        assert.ok(meal.rows.every(r=>r.amount>0));
        assert.ok(meal.steps.length>=4);
        const portion = breakfast ? [0.25,0.375,0.375][i] : 1/3;
        assert.ok(Math.abs(meal.macros[0]-week.target[0]*portion)<10);
        assert.ok(fs.existsSync(path.join(__dirname,"../images/dish-menu/",meal.id+".webp")));
      }
      for (const row of week.rows) {
        const exact = week.days.flatMap(d=>d.meals).flatMap(m=>m.rows).filter(r=>r.key===row.key)
          .reduce((n,r)=>n+r.amount*week.people,0);
        assert.equal(row.amount,exact);
      }
      ui.toggle();
      const translated = w.build(week);
      assert.deepEqual(translated.rows,week.rows);
      assert.doesNotMatch(JSON.stringify(w.cookingSheets(translated).map(m=>[m.name,m.steps,m.tip])),/[\u4e00-\u9fff]/);
      for (const row of translated.rows) assert.doesNotMatch(ui.t(row.name),/[\u4e00-\u9fff]/);
      ui.toggle();
    }
  }
  assert.equal(ids.size,12);
  assert.equal(unique[0].size,6);
  assert.equal(unique[1].size,6);
});

test("Auto portions track each target, pantry quantities, and diners without sharing personal fields", () => {
  const {dishWeek:w,dishPlanner:planner} = create();
  const totals = [];
  for (const goal of [0,1,2]) {
    const auto = w.estimate({...profile,goal});
    const week = w.build({auto,plan:4,breakfast:true,swaps:13});
    const family = w.build({...week,people:6});
    assert.deepEqual(week.daily,family.daily);
    assert.ok(Math.abs(week.daily[0]-auto.energy)<18);
    assert.ok(Math.abs(week.daily[1]-auto.protein)<4);
    for (const [i,r] of week.rows.entries()) assert.equal(family.rows[i].amount,r.amount*6);
    const row = week.rows.find(r=>r.name==="意面");
    totals.push(row.amount);
    const stock = {pantry:new Set(["意面"]),amounts:new Map([["意面",80]])};
    assert.equal(planner.stockList(week.rows,stock).need.find(r=>r.name==="意面").amount,row.amount-80);
    const hash = w.hash(week);
    assert.equal(hash,`#week=1,1,13,4,1,${auto.energy},${auto.protein}`);
    const copy = w.build(w.readLink(hash));
    assert.deepEqual(copy.days,week.days);
    assert.deepEqual(copy.rows,week.rows);
    assert.deepEqual(Object.keys(copy.auto),["energy","protein"]);
  }
  assert.ok(totals[0]<totals[1] && totals[1]<totals[2]);
  for (const hash of ["#week=1,0,1,7,0","#week=1,1,0,4,1,1100,120","#week=1,1,0,4,0,2800,999"]) {
    assert.equal(w.readLink(hash),null);
  }
});
test("Adjustable day and meal counts drive slots, nutrition, purchase amounts and batch sizes", () => {
  const {dishWeek:w} = create();
  const auto = w.estimate(profile);
  const defaultPlan = w.build();
  assert.equal(defaultPlan.dayCount,5);
  assert.equal(defaultPlan.perDay,3);
  assert.equal(defaultPlan.totalBoxes,15);
  assert.equal(w.build({dayCount:0,perDay:8}).totalBoxes,15);
  assert.equal(w.build({people:2,perDay:4}).totalBoxes,40);
  for (const dayCount of [1,2,3,4,5,6,7]) for (const perDay of [1,2,3,4,5,6]) {
    for (let plan=0;plan<6;plan++) for (const breakfast of [true,false]) {
      const week = w.build({dayCount,perDay,auto,plan,breakfast,people:2,swaps:127});
      assert.equal(week.days.length,dayCount);
      assert.equal(w.times(week).length,perDay);
      assert.equal(week.totalBoxes,dayCount*perDay*2);
      assert.equal(week.meals.reduce((n,m)=>n+m.serves,0),week.totalBoxes);
      const counts = new Map();
      const recipes = new Map();
      for (const day of week.days) {
        assert.equal(day.meals.length,perDay);
        assert.ok(Math.abs(day.meals.reduce((n,m)=>n+m.macros[0],0)-auto.energy)<16);
        for (const meal of day.meals) {
          recipes.set(meal.id,(recipes.get(meal.id)||0)+2);
          for (const row of meal.rows) counts.set(row.key,(counts.get(row.key)||0)+2*row.amount);
        }
      }
      for (const meal of week.meals) assert.equal(meal.serves,recipes.get(meal.id));
      for (const row of week.rows) assert.ok(Math.abs(counts.get(row.key)-row.amount)<1e-6);
      const restored = w.build(w.readLink(w.hash(week)));
      assert.equal(restored.totalBoxes,week.totalBoxes);
      assert.deepEqual(restored.rows,week.rows);
      assert.deepEqual(restored.days.map(d=>d.meals.map(m=>m.id)),week.days.map(d=>d.meals.map(m=>m.id)));
    }
  }
});
