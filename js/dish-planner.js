// Serving counts refer to the two-person base recipes. A group shares
// each food group between the dishes on the table.
const dishPlanner = (() => {
  const pick = list => list[Math.floor(Math.random() * list.length)];

  // Exclusions work in both directions, including when a main is replaced
  // after the accompanying vegetables and soup have already been chosen.
  const conflicts = [
    [35, 47], [31, 48], [57, 48], [48, 51], // broccoli, mushrooms, bok choy
    [31, 57], [40, 58], // mushrooms or shrimp repeated in the egg/tofu course
    [10, 60], [21, 64] // tomato or corn repeated in the soup
  ];

  function available(choices, others) {
    const used = new Set(others.map(x => x.id));
    return choices.filter(id => !used.has(id) && !conflicts.some(([a, b]) =>
      (id === a && used.has(b)) || (id === b && used.has(a))));
  }

  function alternatives(table, item, stock) {
    return available(item.choices, table.filter(x => x.id !== item.id)).filter(id =>
      id !== item.id && (!stock || assess(table.map(x => x === item ? {...x, id} : x), stock)));
  }

  // Try the most constrained plates first. Recheck the remaining choices
  // after every swap. Never move an old dish into another place on the table.
  function shuffle(table, locked = new Set(), onlyId, matches, stock) {
    const next = table.slice();
    const original = new Set(table.map(x => x.id));
    const pending = table.filter(x => !locked.has(x.id) && (onlyId === undefined || x.id === onlyId));
    while (pending.length) {
      const options = pending.map(item => ({
        item, ids: alternatives(next, item, stock).filter(id => !original.has(id))
      })).filter(x => x.ids.length);
      if (!options.length) break;
      const min = Math.min(...options.map(x => x.ids.length));
      const {item, ids} = pick(options.filter(x => x.ids.length === min));
      next[next.indexOf(item)] = {...item, id: matches ? chooseMatch(ids, matches) : pick(ids)};
      pending.splice(pending.indexOf(item), 1);
    }
    return next;
  }

  function plan(people, cuisine = "中餐", preference = "balanced") {
    const light = preference === "light";
    const hearty = preference === "hearty";
    const quick = preference === "quick";
    const six = people === 6;
    // Seven shared plates for six diners. Keep the staple and soup table-sized.
    const large = six ? 2 : Math.ceil(people / 2);
    const small = six ? 2 : Math.floor(people / 2);
    const table = [];
    const add = (role, choices, serves) => {
      const id = pick(available(choices, table));
      if (!id) throw new Error("没有可选的" + role);
      table.push({id, serves, role, choices});
    };

    if (cuisine === "西餐") {
      const staples = light ? [98, 103] : quick ? [92, 96, 97, 103] : [97, 98, 103, 92];
      const fish = light ? [89, 71] : [71, 89, 90];
      const meat = hearty ? [12, 86, 87, 88] : light ? [84, 85] : quick ? [85, 86] : [84, 85, 86, 88];
      const greens = [99, 100];
      const salad = light ? [74, 75, 77] : [74, 75, 76, 77];
      add("谷薯主食", staples, people);
      if (people <= 2) {
        add("鱼肉主菜", hearty ? meat : [...fish, ...meat], people);
        add("深色蔬菜", greens, people);
        return table;
      }

      add("海鲜主菜", fish, large);
      add("肉类主菜", meat, small);
      if (hearty) add("禽肉主菜", [84, 85], 2);
      if (six && !light) add("分享主菜", quick ? [12, 71, 89, 90] : [12, 71, 86, 88, 89, 90], 2);
      add("深色蔬菜", greens, large);
      if (!hearty || six) add("沙拉配菜", salad, small);
      if (six) {
        // Keep the asparagus and broccoli available for the green vegetable.
        if (!hearty) add("时蔬配菜", quick ? [72, 102] : [101, 102], 2);
        if (light) add("蔬果小碟", [74, 75, 76, 77], 2);
        add("开胃前菜", light ? [72, 73] : quick ? [73, 78] : [72, 73, 78], 2);
      }
      if (people >= 5) add("分享汤品", light ? [81, 83] : quick ? [82] : [80, 81, 82, 83], six ? 6 : 4);
      return table;
    }

    const staples = light ? [66, 68, 21] : quick ? [19, 21, 43] : [20, 66, 21, 68];
    const fish = light ? [14, 38, 40, 41] : [13, 14, 38, 40, 41, 42];
    const chicken = quick ? [9] : light ? [31, 32] : [8, 9, 31, 32, 33];
    const meat = quick ? [1, 4, 35, 36, 37] : [1, 5, 6, 11, 27, 35, 36, 37];
    const signature = [2, 3, 5, 6, 26, 27, 30];
    const greens = [47, 48, 49, 51, 52];
    const vegetables = light ? [46, 50] : [46, 50, 53, 56];
    add("谷薯主食", light && six ? [20, 66] : staples, people);
    if (people <= 2) {
      const mains = light ? [31, 32, 40, 41, 57, 59] : hearty ? [...signature, 8, 11, 36] :
        [...chicken, ...meat, 40, 41, 42, 57, 58, 10];
      add(hearty ? "招牌硬菜" : "鱼肉蛋豆", mains, people);
      add("深色蔬菜", greens, people);
      return table;
    }

    if (hearty) {
      add("招牌硬菜", signature, large);
      add("牛肉主菜", [11, 35, 36, 37], small);
      add("海鲜主菜", fish, 2);
      if (six) add("鸡肉主菜", chicken, 2);
    } else if (six) {
      if (quick) add("快手主菜", [1, 4, 9], 2);
      else if (light) add("鱼禽主菜", [31, 32, 38, 41], 2);
      else add("鸡肉主菜", chicken, 2);
      add("海鲜主菜", fish, 2);
      if (quick) add("牛肉主菜", [35, 36, 37], 2);
      else if (!light) add("猪牛主菜", meat, 2);
    } else {
      add("鱼禽瘦肉", light ? [31, 32, 40, 41] : [...chicken, 35, 36, 37, 13, 40, 41, 42], large);
    }
    if (!hearty || six) {
      add("豆腐或蛋", light ? [10, 57, 58, 59] : [10, 28, 29, 57, 59], small);
    }
    add("深色蔬菜", greens, large);
    if (!hearty || six) {
      add("时令蔬菜", vegetables, small);
    }
    if (six && !hearty) {
      if (light) add("清蒸小碟", [21, 68], 2);
      add("蔬菜小碟", light ? greens : vegetables, 2);
    }
    if (people >= 5) {
      const soups = hearty ? [60, 61, 62, 63, 65] : light && six ? [60, 61, 63] : [60, 61, 63, 64];
      add("分享汤羹", soups, six ? 6 : 4);
    }
    return table;
  }

  // Filter by required ingredients. Seasonings with a recorded quantity also
  // participate in the stock check, but optional garnishes never block a dish.
  function ingredients(dish) {
    return [...new Set(dish.food.filter(([name, , , flag]) => name !== "水" && flag !== "?")
      .map(([name]) => ["鸡蛋清", "鸡蛋黄"].includes(name) ? "鸡蛋" : name))];
  }

  function matches(dishes, pantry, allowShopping, stock, serves = 2) {
    const result = new Map();
    for (const dish of dishes) {
      const names = ingredients(dish);
      const missing = names.filter(n => !pantry.has(n) || stock?.amounts.get(n) === 0);
      const hits = names.length - missing.length;
      if (hits && (!missing.length || (allowShopping && missing.length <= 2))) {
        if (stock) {
          const match = assess([{id:dish.id, serves}], stock);
          if (match) result.set(dish.id, match.get(dish.id));
        } else result.set(dish.id, {missing, hits});
      }
    }
    return result;
  }

  function pantryRank(matches, a, b) {
    const left = matches.get(a), right = matches.get(b);
    return left.missing.length - right.missing.length || right.hits - left.hits;
  }

  function chooseMatch(ids, matches) {
    const best = ids.reduce((a, b) => pantryRank(matches, a, b) <= 0 ? a : b);
    return pick(ids.filter(id => !pantryRank(matches, id, best)));
  }

  // Inventory menus can be smaller than a regular table. Work from the
  // actual catalog so newly synced recipes also participate in suggestions.
  function pantryPlan(people, cuisine, preference, dishes, matches, stock) {
    const limit = people <= 2 ? 3 : people <= 4 ? 5 : people === 5 ? 6 : 9;
    const light = new Set([10, 14, 20, 21, 31, 32, 38, 40, 41, 46, 47, 48, 49, 50, 51, 52,
      57, 58, 59, 60, 61, 63, 64, 66, 68, 71, 72, 73, 74, 75, 76, 77, 81, 83, 84, 85, 89,
      98, 99, 100, 101, 102, 103]);
    const groups = new Map();
    for (const d of dishes) {
      if (d.cuisine !== cuisine || !matches.has(d.id)) continue;
      if (preference === "quick" && (!d.mins || d.mins > 30)) continue;
      if (preference === "light" && !light.has(d.id)) continue;
      const role = ["主食", "意面", "早餐"].includes(d.cat) || [97, 98, 103].includes(d.id) ? "主食" :
        ["猪肉", "鸡肉", "牛肉", "海鲜", "主菜"].includes(d.cat) ? "主菜" :
        ["汤羹", "汤品"].includes(d.cat) ? "汤" :
        ["时蔬", "凉菜", "配菜", "沙拉", "前菜"].includes(d.cat) ? "蔬菜配菜" :
        d.cat === "蛋豆" ? "蛋豆" : d.cat === "甜品" ? "甜品" : "其他";
      if (!groups.has(role)) groups.set(role, []);
      groups.get(role).push(d.id);
    }
    let table = [];
    const portioned = items => items.map(x => {
      const same = items.filter(y => y.role === x.role);
      const share = Math.floor(people / same.length) + (same.indexOf(x) < people % same.length ? 1 : 0);
      return {...x, serves:Math.max(people === 6 ? 2 : 1, share)};
    });
    // A single dish may not feed everyone, while two or three smaller
    // plates can. Reserve a whole group only if the combined totals fit.
    function sharedGroup(role, choices) {
      const max = Math.min(people, 3, limit - table.length, slots.filter(r => r === role).length);
      for (let size = 2; size <= max; size++) {
        const tryPlate = (group) => {
          if (group.length === size) return group;
          const serves = Math.floor(people / size) + (group.length < people % size ? 1 : 0);
          for (const id of available(choices, [...table, ...group])) {
            const next = [...group, {id, role, choices, serves}];
            if (!assess([...table, ...next], {...stock, allowShopping:false})) continue;
            const complete = tryPlate(next);
            if (complete) return complete;
          }
        };
        const result = tryPlate([]);
        if (result) return result;
      }
      return [];
    }
    const add = (role, maxMissing) => {
      if (table.length === limit) return;
      const choices = groups.get(role) || [];
      const ranks = new Map();
      const candidates = available(choices, table).filter(id => {
        const checks = stock && assess(portioned([...table, {id, role, choices}]), stock);
        if (stock && !checks) return false;
        const match = stock ? checks.get(id) : matches.get(id);
        ranks.set(id, match);
        return match.missing.length <= maxMissing;
      });
      if (!candidates.length) {
        if (stock && !maxMissing && choices.length > 1 && !table.some(x => x.role === role)) {
          table.push(...sharedGroup(role, choices));
        }
        return;
      }
      const id = chooseMatch(candidates, ranks);
      table = portioned([...table, {id, role, choices}]);
    };
    const order = preference === "hearty" ? ["主菜", "主菜", "主菜", "蔬菜配菜", "主菜", "蛋豆", "蔬菜配菜"] :
      ["主菜", "蔬菜配菜", "蛋豆", "蔬菜配菜", "主菜", "主菜", "蔬菜配菜"];
    const slots = ["主食", ...order, "其他", "甜品"];
    slots.splice(people >= 5 ? 1 : 5, 0, "汤");
    // Use complete recipes before offering any that require a shopping trip.
    for (let missing = 0; missing <= 2 && table.length < limit; missing++) {
      const used = new Map();
      for (const role of slots) {
        const count = (used.get(role) || 0) + 1;
        used.set(role, count);
        if (table.filter(item => item.role === role).length < count) add(role, missing);
      }
    }
    return table;
  }

  const rounded = n => Math.round(n * 1e6) / 1e6;
  function supply(row, stock) {
    if (row.name === "水") return Infinity;
    if (!stock.pantry.has(row.name)) return 0;
    return stock.amounts.get(row.name) ?? Infinity;
  }

  // Compare cumulative totals so two recipes cannot reserve the same egg,
  // and the whites and yolks or shared frying oil are counted just once.
  function assess(table, stock) {
    const result = new Map(), totals = new Map();
    const prefix = [];
    for (const item of table) {
      prefix.push(item);
      const missing = [];
      for (const row of shopping(prefix, stock.byId, true)) {
        const total = rounded(row.amount + row.oil);
        const previous = totals.get(row.key) || 0;
        totals.set(row.key, total);
        if (row.group === "spice" && !stock.amounts.has(row.name)) continue;
        const shortage = rounded(total - Math.max(previous, supply(row, stock)));
        if (shortage > 0) missing.push(row.name + " " + amount({...row, amount:shortage, extra:0, oil:0}));
      }
      if (missing.length > (stock.allowShopping ? 2 : 0)) return null;
      const hits = ingredients(stock.byId.get(item.id)).filter(n =>
        stock.pantry.has(n) && stock.amounts.get(n) !== 0).length;
      result.set(item.id, {missing, hits});
    }
    return result;
  }

  function stockList(rows, stock, bought = new Set()) {
    const need = [], have = [], optional = [];
    for (const row of rows) {
      const total = rounded(row.amount + row.oil);
      const inventory = supply(row, stock);
      const used = Math.min(total, inventory);
      const gap = rounded(total - used);
      const base = {...row, total, inventory, used, extra:0, oil:0, frying:row.oil};
      if (row.extra) optional.push({...base, amount:row.extra});
      if (gap > 0 && bought.has(row.key)) {
        have.push({...base, amount:total, marked:true});
      } else {
        if (used > 0) have.push({...base, amount:used});
        if (gap > 0) need.push({...base, amount:gap});
      }
    }
    return {need, have, optional};
  }

  // Keep optional ingredients separate from the required quantities.
  // Frying oil is a pan requirement and is not multiplied per diner.
  function shopping(items, byId, forPurchase = false) {
    const rows = new Map();
    for (const {id, serves} of items) {
      const dish = byId.get(id);
      for (const group of ["food", "spice"]) {
        for (const [name, qty, unit, flag] of dish[group]) {
          const key = name + "-" + unit;
          const row = rows.get(key) || {key, name, unit, group, amount: 0, extra: 0, oil: 0};
          if (group === "food") row.group = group;
          if (flag === "*") row.oil = Math.max(qty, row.oil);
          else row[flag === "?" ? "extra" : "amount"] += qty * serves / 2;
          rows.set(key, row);
        }
      }
    }
    // A yolk and a white for two different dishes can come from the same egg.
    if (forPurchase) {
      const yolks = rows.get("鸡蛋黄-个")?.amount || 0;
      const whites = rows.get("鸡蛋清-个")?.amount || 0;
      if (yolks || whites) {
        const key = "鸡蛋-个";
        const eggs = rows.get(key) || {key, name: "鸡蛋", unit: "个", group: "food", amount: 0, extra: 0, oil: 0};
        eggs.amount += Math.max(yolks, whites);
        rows.set(key, eggs);
        rows.delete("鸡蛋黄-个");
        rows.delete("鸡蛋清-个");
      }
    }
    return [...rows.values()];
  }

  function amount(row, buy = false) {
    const fmt = n => {
      const value = buy && !["g", "ml"].includes(row.unit) ? Math.ceil(n) : Math.round(n * 100) / 100;
      return value + (row.unit === "g" ? " 克" : row.unit === "ml" ? " 毫升" : " " + row.unit);
    };
    return [
      row.amount && fmt(row.amount),
      row.extra && fmt(row.extra) + "（可选）",
      row.oil && fmt(row.oil) + "（备炸油）"
    ].filter(Boolean).join(" + ");
  }
  // Keep technique notes with their original block, after its numbered actions.
  function directions(steps) {
    return steps.flatMap(step => {
      const [body, ...detail] = step.split("【要点】");
      const actions = /[。；]/.test(body)
        ? body.trim().match(/[^。；]*[。；]|[^。；]+$/gu) || []
        : body.trim().replace(/([.!?])\s+(?=[A-Z])/g, "$1\n").split("\n");
      if (!actions.length) return [step];
      if (detail.length) actions[actions.length - 1] += " 【要点】" + detail.join("【要点】");
      return actions;
    });
  }

  return {plan, alternatives, shuffle, shopping, amount, ingredients, matches, pantryRank, pantryPlan, assess, stockList, directions};
})();
