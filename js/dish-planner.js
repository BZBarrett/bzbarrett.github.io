// Serving counts refer to the two-person base recipes. A group shares
// each food group between the dishes on the table.
const dishPlanner = (() => {
  const pick = list => list[Math.floor(Math.random() * list.length)];

  function plan(people, cuisine = "中餐") {
    const large = Math.ceil(people / 2), small = Math.floor(people / 2);
    const table = [];
    const add = (choices, serves, role) => table.push({id: pick(choices), serves, role});
    if (cuisine === "西餐") {
      add([97, 98, 103, 92], people, "谷薯主食");
      const fish = [71, 89, 90];
      const meat = [84, 85, 86, 88];
      if (people < 3) {
        add([...fish, ...meat], people, "鱼肉主菜");
        add([99, 100, 101], people, "深色蔬菜");
      } else {
        add(fish, large, "海鲜主菜");
        add(meat, small, "肉类主菜");
        add([99, 100], large, "深色蔬菜");
        add([74, 75, 76, 101, 102], small, "沙拉配菜");
        if (people >= 5) add([80, 81, 82, 83], 4, "分享汤品");
      }
      return table;
    }
    add([20, 66, 66, 21, 68], people, "谷薯主食");
    const main = [31, 32, 35, 36, 37, 40, 41, 42, 58];
    if (people < 3) {
      add([...main, 57, 10], people, "鱼肉蛋豆");
      const greens = table[1].id === 57 ? [47, 49, 52] : [47, 48, 49, 51, 52];
      add(greens.filter(id => !(id === 47 && table[1].id === 35)), people, "深色蔬菜");
    } else {
      add(main, large, "鱼禽瘦肉");
      add(table[1].id === 58 ? [57] : [10, 29, 57, 59], small, "豆腐或蛋");
      add([49, 52, ...(table[1].id === 35 ? [] : [47]), ...(table[2].id === 57 ? [] : [51])], large, "深色蔬菜");
      add([46, 50, 53, 56], small, "时令蔬菜");
      if (people >= 5) {
        const ids = table.map(item => item.id);
        add([60, 61, 63, 64].filter(id =>
          !(id === 60 && ids.includes(10)) && !(id === 64 && ids.includes(21))
        ), 4, "分享汤羹");
      }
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
