// Serving counts refer to the two-person base recipes. A group shares
// each food group between the dishes on the table.
const dishPlanner = (() => {
  const pick = list => list[Math.floor(Math.random() * list.length)];

  function plan(people, cuisine = "中餐", preference = "balanced") {
    const light = preference === "light";
    const hearty = preference === "hearty";
    const quick = preference === "quick";
    const six = people === 6;
    // Seven shared plates for six diners. Keep the staple and soup table-sized.
    const large = six ? 2 : Math.ceil(people / 2);
    const small = six ? 2 : Math.floor(people / 2);
    const table = [];
    const has = id => table.some(item => item.id === id);
    const add = (role, choices, serves) => {
      const id = pick(choices.filter(id => !has(id)));
      if (!id) throw new Error("没有可选的" + role);
      table.push({id, serves, role});
    };

    if (cuisine === "西餐") {
      const staples = light ? [98, 103] : quick ? [92, 96, 97, 103] : [97, 98, 103, 92];
      const fish = light || six ? [89, 71] : [71, 89, 90];
      const meat = hearty ? [12, 86, 87, 88] : light ? [84, 85] : quick ? [85, 86] : [84, 85, 86, 88];
      const greens = [99, 100];
      const salad = light ? [74, 75] : [74, 75, 76, 77];
      add("谷薯主食", staples, people);
      if (people <= 2) {
        add("鱼肉主菜", hearty ? meat : [...fish, ...meat], people);
        add("深色蔬菜", greens, people);
        return table;
      }

      add("海鲜主菜", fish, large);
      add("肉类主菜", meat, small);
      if (hearty) add("禽肉主菜", [84, 85], 2);
      if (six && !light) add("贝类主菜", [90], 2);
      add("深色蔬菜", greens, large);
      if (!hearty || six) add("沙拉配菜", salad, small);
      if (six) {
        if (!hearty) add("烤蔬菜", [99, 100, 102], 2);
        if (light) add("炖蔬菜", [101], 2);
        add("开胃前菜", light ? [73, 74, 75] : [72, 73, 78], 2);
      }
      if (people >= 5) add("分享汤品", light ? [83] : quick ? [82] : [80, 81, 82, 83], six ? 6 : 4);
      return table;
    }

    const staples = light ? [66, 68, 21] : quick ? [19, 21, 43] : [20, 66, 21, 68];
    const fish = light ? [38, 40, 41] : [13, 14, 38, 40, 41, 42];
    const chicken = quick ? [9] : light ? [31, 32] : [8, 9, 31, 32, 33];
    const meat = quick ? [1, 4, 35, 36, 37] : [1, 5, 6, 11, 27, 35, 36, 37];
    const signature = [2, 3, 5, 6, 26, 27, 30];
    const greens = () => [47, 48, 49, 51, 52].filter(id =>
      !(id === 47 && has(35)) && !(id === 48 && (has(31) || has(57))) &&
      !(id === 51 && has(48)) && !(id === 48 && has(51)));
    add("谷薯主食", staples, people);
    if (people <= 2) {
      const mains = light ? [31, 32, 40, 41, 57, 59] : hearty ? [...signature, 8, 11, 36] :
        [...chicken, ...meat, 40, 41, 42, 57, 58, 10];
      add(hearty ? "招牌硬菜" : "鱼肉蛋豆", mains, people);
      add("深色蔬菜", greens(), people);
      return table;
    }

    if (hearty) {
      add("招牌硬菜", signature, large);
      add("牛肉主菜", [11, 35, 36, 37], small);
      add("海鲜主菜", fish, 2);
      if (six) add("鸡肉主菜", chicken, 2);
    } else if (six) {
      add("鸡肉主菜", chicken, 2);
      add("海鲜主菜", fish, 2);
      if (!light) add("猪牛主菜", meat, 2);
    } else {
      add("鱼禽瘦肉", light ? [31, 32, 40, 41] : [...chicken, 35, 36, 37, 40, 41, 42, 58], large);
    }
    if (!hearty || six) {
      const eggs = has(58) ? [57] : light || hearty ? [57, 59] : [10, 29, 57, 59];
      add("豆腐或蛋", has(31) ? [59] : eggs, small);
    }
    add("深色蔬菜", greens(), large);
    if (!hearty || six) {
      add("时令蔬菜", light ? [46, 50] : [46, 50, 53, 56], small);
    }
    if (six && !hearty) {
      if (light) add("爽口时蔬", [46, 50], 2);
      add(has(46) ? "时令蔬菜" : "凉拌小菜", has(46) ? greens() : [46], 2);
    }
    if (people >= 5) {
      const soups = hearty ? [60, 61, 62, 63, 65] : [60, 61, 63, 64];
      add("分享汤羹", soups.filter(id =>
        !(id === 60 && has(10)) && !(id === 64 && has(21))
      ), six ? 6 : 4);
    }
    return table;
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
  return {plan, shopping, amount};
})();
