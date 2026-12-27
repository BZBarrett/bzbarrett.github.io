(async () => {
  "use strict";

  const $ = selector => document.querySelector(selector);
  const panel = $("#panel"), recipe = $("#recipe");
  const {lang, t, dishes, serves} = dishLanguage;
  const globe = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/></svg>';
  const languageLabel = () => lang("Switch to English", "切换到中文");
  const languageContent = () => globe + lang("EN", "中文");
  const languageButton = () => `<button class="language" data-action="language" type="button" lang="${lang("en","zh-Hans")}" title="${languageLabel()}" aria-label="${languageLabel()}">${languageContent()}</button>`;

  // Bind just the static page once. Templates below use the same dictionary.
  const bindings = [];
  const nodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (nodes.nextNode()) {
    const node = nodes.currentNode, original = node.data.trim();
    if (/[\u4e00-\u9fff]/.test(original)) bindings.push(() => { node.data = t(original); });
  }
  for (const attr of ["aria-label", "placeholder", "title", "alt"]) {
    document.querySelectorAll(`[${attr}]`).forEach(el => {
      const original = el.getAttribute(attr);
      if (original) bindings.push(() => el.setAttribute(attr, t(original)));
    });
  }
  function paintPage() {
    bindings.forEach(render => render());
    document.querySelectorAll(".language").forEach(button => {
      button.lang = lang("en", "zh-Hans");
      button.title = languageLabel();
      button.setAttribute("aria-label", languageLabel());
      button.innerHTML = languageContent();
    });
  }
  dishLanguage.apply();
  paintPage();
  let repaint = () => {};
  document.addEventListener("click", e => {
    const button = e.target.closest('[data-action="language"]');
    if (!button) return;
    const host = button.closest("dialog") || document;
    dishLanguage.toggle();
    paintPage();
    repaint();
    host.querySelector(".language")?.focus({preventScroll:true});
  });
  let dishRecipes;
  try {
    dishRecipes = await dishCatalog.load();
  } catch {
    repaint = () => {
      $("#grid").innerHTML = `<div class="empty">${t("菜谱暂时无法加载。")}<button class="plain">${t("重新加载")}</button></div>`;
      $("#grid button").onclick = () => location.reload();
    };
    repaint();
    return;
  }
  let byId = new Map(dishRecipes.map(d => [d.id, d]));
  let cuisine = "中餐";
  const preferences = {
    balanced: {label: "均衡搭配", hint: "主菜搭配深色蔬菜，兼顾荤素和主食。"},
    light: {label: "健康清淡", hint: "优先选鱼禽、时蔬和清爽的做法，避开油炸菜。"},
    hearty: {label: "硬菜为主", hint: "优先选肉类大菜，三人起搭配多道荤菜和时蔬。"},
    quick: {label: "快手家常", hint: "优先选预计用时不超过 30 分钟的单道菜。"}
  };
  let preference = "balanced";
  const key = "barrett.dish-menu.v1";
  const pantryKey = "barrett.pantry.v1";
  const icons = {
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/>',
    target: '<circle cx="11" cy="13" r="9"/><circle cx="11" cy="13" r="5"/><path d="M11 13 21 3m-4 0h4v4"/>',
    fridge: '<rect x="5" y="2" width="14" height="19" rx="3"/><path d="M5 10h14M9 6v1m0 6v3m-2 5v1m10-1v1"/>',
    share: '<path d="M12 15V2m-5 5 5-5 5 5M5 10H3v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9h-2"/>',
    download: '<path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    unlock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0m-4 8v2"/>',
    swap: '<path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4"/>',
    balanced: '<path d="M3 12h18a9 9 0 0 1-18 0Zm5 9h8M6 12a4 4 0 0 1 7-3m-1 3a5 5 0 0 1 7-4M9 4l1 2M15 3l-1 2"/>',
    light: '<path d="M20 3C14 7 5 3 5 13a6 6 0 0 0 6 6c9 0 10-10 9-16ZM3 21l12-11"/>',
    hearty: '<path d="M8 14C5 9 10 4 15 3a5 5 0 0 1 6 6c-1 5-6 10-11 7Zm0 0-3 3a2 2 0 1 0-2 3 2 2 0 1 0 4-1l3-3M12 8l3 3"/>',
    quick: '<circle cx="13" cy="13" r="8"/><path d="M11 2h4m-2 0v3m0 4v4l3 2M2 8h2m-3 5h2m-1 5h2"/>',
    search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
    bag: '<path d="M4 8h16l1 12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM8 10V7a4 4 0 0 1 8 0v3"/>',
    dice: '<g transform="rotate(-14,12,12)"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01" stroke-width="2.7"/></g>',
    sort: '<path d="M3 6h11M3 11h8M3 16h5M18 5v14m-3-3 3 3 3-3"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    minus: '<path d="M5 12h14"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>',
    refresh: '<path d="M20 10a8 8 0 0 0-14-4L3 9m0-6v6h6m-5 5a8 8 0 0 0 14 4l3-3m0 6v-6h-6"/>',
    list: '<path d="m3 6 2 2 4-5M12 6h9M3 13l2 2 4-5m3 3h9M3 20l2 2 4-5m3 3h9"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>'
  };
  const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">${icons[name]}</svg>`;
  document.querySelectorAll("[data-icon]").forEach(el => el.innerHTML = icon(el.dataset.icon));

  const valid = n => Number.isInteger(n) && n > 0 && n <= 6;
  let people = 2, selected = [], bought = new Set();
  let pantry = new Set(), amounts = new Map(), allowShopping = false, filterPantry = true;
  let pantrySaved = true;
  const inventory = () => ({pantry, amounts, allowShopping, byId});

  function restorePantry(data) {
    pantry = new Set(Array.isArray(data?.pantry) ? data.pantry : []);
    amounts = new Map(Object.entries(data?.amounts || {}).filter(([name,n]) =>
      pantry.has(name) && Number.isFinite(n) && n >= 0));
    allowShopping = data?.allowShopping === true;
    filterPantry = data?.filterPantry !== false;
  }

  function keepKnownIngredients() {
    const known = new Set([...pantryGroups.values()].flat());
    for (const name of pantry) {
      if (!known.has(name)) {
        pantry.delete(name);
        amounts.delete(name);
      }
    }
  }

  // Menu edits (including opening a shared link in another tab) must not
  // overwrite ingredients saved independently by the picker.
  function savePantry() {
    try {
      localStorage.setItem(pantryKey, JSON.stringify({
        pantry: [...pantry], amounts: Object.fromEntries(amounts), allowShopping, filterPantry
      }));
      pantrySaved = true;
    } catch { pantrySaved = false; }
  }

  try {
    const saved = localStorage.getItem(pantryKey);
    restorePantry(JSON.parse(saved ?? localStorage.getItem(key)));
    if (saved === null && pantry.size) savePantry();
  } catch { pantrySaved = false; }

  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (data && valid(data.people) && Array.isArray(data.selected)) {
      people = data.people;
      if (data.cuisine === "西餐") cuisine = data.cuisine;
      if (Object.hasOwn(preferences, data.preference)) preference = data.preference;
      selected = data.selected.filter(x => byId.has(x.id) && valid(x.serves))
        .map(({id, serves}) => ({id, serves}));
      bought = new Set(data.bought || []);
    }
  } catch { /* Keep working when storage is unavailable. */ }

  let category = "全部", view = "", currentId, portions, draft = [], guests;
  const locked = new Set();
  const isPicked = id => selected.find(x => x.id === id);
  const img = id => `images/dish-menu/${id}.webp${String(id).startsWith("week-") ? "?v=2" : ""}`;
  const time = m => (m >= 60 ? Math.floor(m / 60) + lang(" 小时"," hr") : "") +
    (m % 60 ? (m >= 60 ? " " : "") + m % 60 + lang(" 分钟"," min") : "");
  const clock = d => !d.mins ? "" : `<span class="time">${icon("clock")}${time(d.mins)}</span>`;
  const close = label => `${languageButton()}<button class="round close" data-action="close" aria-label="${t("关闭" + label)}">${icon("close")}</button>`;
  const stepper = (type, n, label = "用餐人数", id = 0) => {
    const guests = type === "people" || type === "plan" || type === "week";
    const value = guests ? lang(n + " 人", dishLanguage.count(n, "guest")) : lang(n + " 人份", "For " + n);
    return `
    <div class="stepper" role="group" aria-label="${t(label)}">
      <button data-action="step" data-field="${type}" data-id="${id}" data-diff="-1" aria-label="${lang("减少", "Decrease ")}${t(label)}" ${n === 1 ? "disabled" : ""}>${icon("minus")}</button>
      <span aria-live="polite">${value}</span>
      <button data-action="step" data-field="${type}" data-id="${id}" data-diff="1" aria-label="${lang("增加", "Increase ")}${t(label)}" ${n === 6 ? "disabled" : ""}>${icon("plus")}</button>
    </div>`;
  };

  function save() {
    try {
      // A failed migration must leave the only copy of the old inventory intact.
      if (!pantrySaved && localStorage.getItem(pantryKey) === null) return;
      localStorage.setItem(key, JSON.stringify({people, cuisine, preference, selected, bought: [...bought]}));
    } catch { /* No account or remote state is required. */ }
  }

  function sync() {
    $("#count").textContent = selected.length;
    $("#guests").innerHTML = stepper("people", people);
    for (const box of document.querySelectorAll(".pick input")) {
      box.checked = !!isPicked(+box.value);
    }
    save();
  }

  function updateMenu(next) {
    selected = next;
    bought.clear();
    sync();
    if ($("#sort").value === "picked") renderGrid();
    if (panel.open && view !== "plan") showBasket();
  }

  function toggle(id, serves = people) {
    updateMenu(isPicked(id) ? selected.filter(x => x.id !== id) : [...selected, {id, serves}]);
  }

  const normalize = s => s.toLowerCase().replaceAll("花生米", "花生").replaceAll("小葱", "葱").replaceAll("西红柿", "番茄")
    .replaceAll("马铃薯", "土豆").replaceAll("蛤蜊", "花甲").replaceAll("小油菜", "上海青")
    .replaceAll("青菜", "上海青").replaceAll("三文魚", "三文鱼");
  const stockDialog = $("#pantry");
  let stockMatches, pantryGroups, planMatches, stockDirty = false;
  const stockUnits = new Map();
  const stockUnit = name => t(({g:"克", ml:"毫升"})[stockUnits.get(name)] || stockUnits.get(name));
  const popular = {
    中餐: ["鸡蛋", "番茄", "大米", "西兰花", "虾仁", "鸡腿肉", "土豆", "上海青", "猪里脊", "牛里脊"],
    西餐: ["番茄", "鸡蛋", "三文鱼", "芦笋", "土豆", "鸡胸肉", "西兰花", "意面", "牛排", "口蘑"]
  };

  function ingredientGroups() {
    const groups = new Map();
    const counts = new Map();
    stockUnits.clear();
    for (const d of dishRecipes) {
      for (const [name, , unit] of [...d.food, ...d.spice]) {
        if (!["水","鸡蛋清","鸡蛋黄"].includes(name)) stockUnits.set(name, unit);
      }
      for (const name of dishPlanner.ingredients(d)) counts.set(name, (counts.get(name) || 0) + 1);
    }
    for (const name of dishWeek.names) stockUnits.set(name, dishWeek.unit(name));
    for (const name of ["燕麦片","全麦吐司","香蕉","蓝莓","火鸡肉末","库斯库斯"]) {
      if (!counts.has(name)) counts.set(name,1);
    }
    for (const [name] of [...counts].sort((a, b) => b[1] - a[1])) {
      const group = /高汤|酱|淀粉|粉丝|面粉|面包糠/.test(name) ? "干货与其他" :
        /肉|猪|鸡|牛排|牛肩|牛肋|牛里|腿|肋排|蛋$|豆腐|培根/.test(name) ? "肉蛋与豆制品" :
        /虾|鱼|花甲|扇贝/.test(name) ? "鱼虾海鲜" :
        /米饭|米$|红薯$|土豆$|面$|粉$|法棍|吐司|汤圆|面团|藜麦|燕麦|库斯库斯/.test(name) ? "主食与谷物" :
        /香蕉|蓝莓/.test(name) ? "蔬菜水果" :
        /奶|乳|巧克力|饼干|可可|咖啡|吉利丁|芝麻|核桃|松子|腰果|花生|酒酿/.test(name) ? "乳品与烘焙" :
        /菜|葱|黄瓜|南瓜|柠檬|番茄|西芹|菇|木耳|豆|椒|荠|笋|茄|薯|蔬|萝卜|蒜苗|葫芦|芥蓝|罗勒|橄榄|葡萄$|果|草莓|覆盆子|玉米/.test(name) ? "蔬菜水果" : "干货与其他";
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(name);
    }
    groups.set("调料与配料", [...stockUnits.keys()].filter(name => !counts.has(name)));
    return groups;
  }

  function pantryBar() {
    stockMatches = pantry.size && filterPantry ? dishPlanner.matches(ordered, pantry, allowShopping, inventory(), people) : null;
    const names = [...new Set([...pantry, ...popular[cuisine]])];
    $("#pantry-bar").innerHTML = `
      <button class="stock-trigger" data-action="pantry">${icon("fridge")}${pantry.size ? lang("已有 " + pantry.size + " 种", "Pantry · " + pantry.size) : t("家里有什么？")}</button>
      <div class="chip-row">${names.map(name => `<button class="chip" data-action="quick-food" data-food="${name}" aria-pressed="${pantry.has(name)}">${t(name)}${amounts.has(name) ? " " + amounts.get(name) + lang("", " ") + stockUnit(name) : ""}${icon(pantry.has(name) ? "close" : "plus")}</button>`).join("")}</div>
      <button class="plain stock-all" data-action="pantry">${pantry.size ? t("编辑食材") : t("全部食材")}${icon("chevron")}</button>
      ${pantry.size ? `<div class="stock-status"><span>${stockMatches ? (allowShopping ? t("允许补买") : t("食材齐全")) + " · " + dishes(stockMatches.size) : t("未按库存筛选")}</span>
      <button class="plain" data-action="clear-food">${filterPantry ? t("取消筛选") : t("恢复筛选")}</button><button class="plain plan-stock" data-action="pantry-plan">${icon("dice")}${t("按食材配餐")}</button></div>` : ""}
      ${pantrySaved ? "" : `<span class="stock-warning" role="status">${t("浏览器无法保存库存，关闭页面后可能丢失。")}</span>`}`;
  }

  function refreshPantry() {
    stockDirty = false;
    pantryBar();
    renderGrid();
    if (panel.open && view === "list") showBasket("list");
    if (panel.open && view === "plan") showPlan();
    if (weekDialog.open) showWeek();
  }

  function pantryChanged(inventoryChanged = true) {
    if (inventoryChanged && bought.size) {
      bought.clear();
      save();
    }
    if (!weekDialog.open) filterPantry = true;
    savePantry();
    if (stockDialog.open) stockDirty = true;
    else refreshPantry();
  }

  function setPantryFilter(active) {
    filterPantry = active;
    savePantry();
    refreshPantry();
  }

  function stockOptions() {
    const query = normalize($("#stock-search").value.trim());
    const groups = weekDialog.open ? [[lang("本周食材","Weekly ingredients"),weekIngredients]] : [...pantryGroups];
    $("#stock-options").innerHTML = groups.map(([label, names]) => {
      const hits = names.filter(name => normalize(dishLanguage.index(name)).includes(query));
      return hits.length ? `<h3>${t(label)}</h3><div>${hits.map(name => `
        <button class="chip" data-action="stock-toggle" data-food="${name}" aria-pressed="${pantry.has(name)}">${t(name)}</button>`).join("")}</div>` : "";
    }).join("") || `<p class="hint">${t("没找到这种食材，试试更短的关键词。")}</p>`;
    $("#stock-options").scrollTop = 0;
  }

  function stockSummary(redraw = true) {
    const stock = inventory();
    const n = panel.open && view === "plan" ? guests : people;
    const count = pantry.size ? dishPlanner.matches(ordered, pantry, allowShopping, stock, n).size : ordered.length;
    const invalid = !redraw && !!$("#stock-picked").querySelector(":invalid");
    $("#stock-count").textContent = invalid ? t("请输入非负数量") : lang(`已选 ${pantry.size} 种 · ${n} 人份可做 ${count} 道`, `${pantry.size} selected · ${dishes(count)} for ${n}`);
    const memory = $("#stock-memory");
    memory.textContent = !pantrySaved ? t("无法保存，仅本次有效") : invalid ? t("无效数量未保存") : t("本机自动保存");
    memory.classList.toggle("stock-warning", invalid || !pantrySaved);
    const clear = stockDialog.querySelector('[data-action="stock-clear"]');
    clear.textContent = t("清空库存");
    clear.disabled = !pantry.size;
    delete clear.dataset.confirm;
    $("#stock-hint").textContent = (allowShopping ? t("每道最多补买两种。") : t("按整桌用量配餐。")) + t("数量留空视为够用。调料只在填写数量后参与配餐。");
    const picked = [...pantry].filter(name => !weekDialog.open || weekIngredients.includes(name));
    if (redraw) $("#stock-picked").innerHTML = picked.reverse().map(name => `
      <div class="stock-entry">
        <label><span>${t(name)}</span><input type="number" min="0" step="any" inputmode="decimal" data-qty="${name}" aria-label="${t(name)}${lang("库存数量"," in pantry")} (${stockUnit(name)})" value="${amounts.get(name) ?? ""}" placeholder="${t("够用")}">${stockUnit(name)}</label>
        <button data-food="${name}" data-action="stock-toggle" aria-label="${lang("移除","Remove ")}${t(name)}">${icon("close")}</button>
      </div>`).join("");
    for (const button of stockDialog.querySelectorAll("[data-mode]")) {
      button.setAttribute("aria-pressed", (button.dataset.mode === "more") === allowShopping);
    }
    for (const button of $("#stock-options").querySelectorAll("button")) {
      button.setAttribute("aria-pressed", pantry.has(button.dataset.food));
    }
    const canSharePortions = !count && n > 1 && dishPlanner.matches(ordered, pantry, allowShopping, stock, 1).size > 0;
    stockDialog.querySelector('[data-action="stock-plan"]').disabled = invalid || !pantry.size || (!count && !canSharePortions);
    const apply = stockDialog.querySelector('[data-action="stock-apply"]');
    apply.disabled = invalid;
    apply.textContent = panel.open && view === "list" ? t("更新清单") : pantry.size ? `${t("筛选菜谱")} · ${count}` : t("查看全部");
    if (weekDialog.open) {
      if (!invalid) $("#stock-count").textContent = lang(`已有 ${picked.length} 种`,`${picked.length} on hand`);
      $("#stock-hint").textContent = lang("只显示本周食材，与日常菜单共用库存。留空视为够用。","Showing this week’s ingredients from your shared pantry. Leave quantities blank if you have enough.");
      apply.textContent = t("更新清单");
    }
  }

  function openPantry() {
    stockDialog.classList.toggle("for-week", weekDialog.open);
    $("#stock-search").value = "";
    stockOptions();
    stockSummary();
    stockDialog.showModal();
  }
  $("#stock-search").addEventListener("input", stockOptions);
  $("#stock-picked").addEventListener("input", e => {
    const field = e.target;
    if (field.validity.valid) {
      if (field.value === "") amounts.delete(field.dataset.qty);
      else amounts.set(field.dataset.qty, field.valueAsNumber);
      pantryChanged();
    }
    stockSummary(false);
  });
  stockDialog.addEventListener("close", () => {
    if (stockDirty && !stockDialog.open) refreshPantry();
  });

  // Keep a previously opened tab from writing an older inventory back.
  window.addEventListener("storage", event => {
    if (event.key !== pantryKey && event.key !== null) return;
    const previous = pantry, quantities = amounts;
    try {
      if (event.storageArea !== localStorage) return;
      restorePantry(JSON.parse(localStorage.getItem(pantryKey)));
      pantrySaved = true;
    } catch { return; }
    keepKnownIngredients();
    if (previous.size !== pantry.size || [...pantry].some(name =>
      !previous.has(name) || quantities.get(name) !== amounts.get(name))) bought.clear();
    if (stockDialog.open) {
      stockSummary();
      stockDirty = true;
    } else refreshPantry();
  });

  function stockLabel(id, matches = stockMatches) {
    const match = matches?.get(id);
    if (!match) return "";
    return match.missing.length ? lang("需补买 ", "Buy ") + match.missing.map(dishLanguage.missing).join(lang("、", ", ")) : t("食材齐全");
  }

  let ordered, searchText;
  function browse() {
    const western = cuisine === "西餐";
    document.documentElement.dataset.cuisine = cuisine;
    document.querySelectorAll("[data-cuisine][data-action]").forEach(button => {
      button.setAttribute("aria-pressed", button.dataset.cuisine === cuisine);
    });
    $("#catalog-title").textContent = western ? t("西式菜谱") : t("中式菜谱");
    $(".hero p").textContent = western ? t("按人数和口味偏好，配一桌西式佳肴。") : t("按人数和口味偏好，配一桌家常菜。");
    const names = western
      ? ["前菜", "沙拉", "汤品", "主菜", "意面", "主食", "配菜", "早餐", "甜品"]
      : ["猪肉", "鸡肉", "牛肉", "海鲜", "时蔬", "蛋豆", "凉菜", "汤羹", "主食", "甜品"];
    const active = dishRecipes.filter(d => d.cuisine === cuisine);
    pantryGroups = ingredientGroups();
    keepKnownIngredients();
    const cats = new Set(active.map(d => d.cat));
    const categories = ["全部", ...new Set([...names.filter(n => cats.has(n)), ...cats])];
    if (!categories.includes(category)) category = "全部";
    $("#categories").innerHTML = categories.map(c =>
      `<button data-action="filter" data-category="${c}" aria-pressed="${c === category}">${t(c)}</button>`).join("");
    const leading = western
      ? [91, 74, 84, 106, 78, 94, 75, 89, 95, 80, 12, 77, 71, 92, 101, 107]
      : [6, 48, 40, 28, 1, 10, 32, 35, 14, 47, 26, 18, 55, 9, 38, 22, 2, 50, 29, 24];
    ordered = [...leading.map(id => byId.get(id)).filter(d => d?.cuisine === cuisine),
      ...active.filter(d => !leading.includes(d.id))];
    searchText = new Map(ordered.map(d => [d.id, normalize(
      [d.name, d.cat, ...d.food.concat(d.spice).map(x => x[0])].map(dishLanguage.index).join(" ")
    )]));
    pantryBar();
    renderGrid();
  }

  function renderGrid() {
    const words = normalize($("#search").value.trim()).split(/\s+/);
    const results = ordered.filter(d => (!stockMatches || stockMatches.has(d.id)) && (category === "全部" || category === d.cat)
      && words.every(w => searchText.get(d.id).includes(w)));
    const sort = $("#sort").value;
    if (stockMatches) results.sort((a,b) => dishPlanner.pantryRank(stockMatches, a.id, b.id));
    if (sort === "quick") results.sort((a,b) => (a.mins ?? Infinity) - (b.mins ?? Infinity));
    if (sort === "few") results.sort((a,b) => a.food.length - b.food.length);
    if (sort === "picked") results.sort((a,b) => Number(!!isPicked(b.id)) - Number(!!isPicked(a.id)));
    $("#total").textContent = dishes(results.length);
    $("#grid").innerHTML = results.map((d,i) => `
      <article class="card">
        <button class="dish" data-action="recipe" data-id="${d.id}" aria-label="${lang("查看"+d.name+"的做法","View recipe for "+t(d.name))}">
          <span class="photo"><img src="${img(d.id)}" loading="${i < 8 ? "eager" : "lazy"}" alt="${t(d.name)}"></span>
          <span class="intro"><strong>${t(d.name)}</strong>
            <span class="meta"><span class="category">${t(d.cat)}</span>${clock(d)}</span>
            ${stockMatches ? `<span class="stock-label">${stockLabel(d.id)}</span>` : ""}
          </span>
        </button>
        <label class="pick"><input type="checkbox" value="${d.id}" aria-label="${lang("选择","Select ")}${t(d.name)}" ${isPicked(d.id) ? "checked": ""}>
          <span>${icon("check")}</span>
        </label>
      </article>`).join("") ||
      `<div class="empty"><strong>${t("没有找到匹配的菜谱")}</strong>${stockMatches ? `<button class="plain" data-action="pantry">${t("调整食材或允许补买")}</button>` : ""}<button class="plain" data-action="reset">${t("清空筛选条件")}</button></div>`;
  }

  function setCategory(value) {
    category = value;
    $("#categories").querySelectorAll("button").forEach(el => {
      el.setAttribute("aria-pressed", el.dataset.category === category);
    });
    renderGrid();
  }

  $("#search").addEventListener("input", () => {
    renderGrid();
    if ($("#catalog").getBoundingClientRect().top < 0) $("#catalog").scrollIntoView();
  });
  $("#sort").addEventListener("change", renderGrid);
  $("#grid").addEventListener("change", e => toggle(+e.target.value));
  const rowsFor = items => dishPlanner.shopping(items, byId, true);
  const listsFor = items => dishPlanner.stockList(rowsFor(items), inventory(), items === selected ? bought : new Set());
  const quantity = (row, buy) => dishLanguage.amount(dishPlanner.amount(row, buy));
  function openRecipe(id) {
    currentId = id;
    portions = (view === "plan" && panel.open ? draft.find(x => x.id === id) : isPicked(id))?.serves || people;
    showRecipe();
    recipe.showModal();
    recipe.scrollTop = 0;
  }

  function renderStep(text) {
    const marker = "【要点】";
    const split = text.indexOf(marker);
    if (split < 0) return `<li>${text}</li>`;
    return `<li>${text.slice(0, split).trimEnd()}
      <span class="step-detail"><b>${t("要点")}</b>${text.slice(split + marker.length)}</span></li>`;
  }

  function showRecipe() {
    const d = dishLanguage.recipe(byId.get(currentId));
    const rows = dishPlanner.shopping([{id: currentId, serves: portions}], byId);
    const preview = view === "plan" && panel.open;
    const parts = (group, title) => {
      const list = rows.filter(r => r.group === group);
      return list.length ? `<h3>${t(title)}</h3><dl class="ingredients">${list.map(r =>
        `<div><dt>${t(r.name)}</dt><dd>${quantity(r)}</dd></div>`).join("")}</dl>` : "";
    };
    const chosen = isPicked(currentId);
    let action = "add", caption = t("加入我的菜单");
    if (preview) { action = "close"; caption = t("返回配餐"); }
    else if (chosen) {
      if (chosen.serves === portions) { action = "remove"; caption = t("从菜单移除"); }
      else { action = "portion"; caption = t("更新菜品份量"); }
    }
    recipe.innerHTML = `
      ${close("做法")}
      <aside>
        <img src="${img(d.id)}" alt="${t(d.name)}">
        <div class="recipe-name">
          <span class="meta"><span class="category">${t(d.cat)}</span>${clock(d)}</span>
          <h2 id="recipe-title">${t(d.name)}</h2>
          ${stepper("recipe", portions, "菜品份量")}
          <button class="primary" data-action="${action}" data-id="${d.id}">${icon(action === "remove" ? "minus" : preview ? "arrow" : "bag")}${t(caption)}</button>
        </div>
      </aside>
      <div class="directions">
        ${parts("food", "食材")}${parts("spice", "调料")}
        <h3>${t("制作步骤")}</h3>
        <ol>${dishPlanner.directions(d.steps).map(renderStep).join("")}</ol>
        ${d.tip ? `<p class="note"><b>${t("厨房笔记")}</b>${d.tip}</p>` : ""}
        ${d.url ? `<a class="reference" href="${d.url}" rel="noopener noreferrer" target="_blank">${t("技法参考")} · ${d.ref || d.name} ↗</a>` : ""}
      </div>`;
  }

  // Keep the cards mounted so a swap doesn't move focus or scroll the dialog.
  function updateSuggestions(message = "") {
    const cards = panel.querySelectorAll(".suggestion");
    const stock = stockMatches && inventory();
    const allocation = stock && dishPlanner.assess(draft, stock);
    draft.forEach((item, i) => {
      const card = cards[i];
      const name = t(byId.get(item.id).name);
      const preview = card.querySelector('[data-action="recipe"]');
      const lock = card.querySelector('[data-action="lock"]');
      const swap = card.querySelector('[data-action="swap"]');
      if (preview.dataset.id !== String(item.id)) {
        preview.dataset.id = lock.dataset.id = swap.dataset.id = item.id;
        preview.querySelector("img").src = img(item.id);
        preview.querySelector("b").textContent = name;
      }
      if (stockMatches) preview.querySelector(".stock-label").textContent = stockLabel(item.id, allocation);
      const pinned = locked.has(item.id);
      const canSwap = dishPlanner.alternatives(draft, item, stock).length > 0;
      card.classList.toggle("locked", pinned);
      lock.setAttribute("aria-pressed", pinned);
      lock.title = (pinned ? lang("解锁","Unlock ") : lang("锁定","Lock ")) + name;
      lock.setAttribute("aria-label", lock.title);
      lock.innerHTML = icon(pinned ? "lock" : "unlock");
      swap.disabled = pinned || !canSwap;
      swap.title = pinned ? t("解锁后可更换") : canSwap ? lang("只更换","Swap ") + name : t("当前偏好下暂无其他合适的菜");
      swap.setAttribute("aria-label", swap.disabled ? name + lang("，",", ") + swap.title : swap.title);
      swap.querySelector("span").textContent = pinned ? t("已锁定") : canSwap ? t("换菜") : t("暂无替换");
    });
    const allLocked = locked.size === draft.length;
    panel.querySelector('[data-action="shuffle"]').disabled = allLocked;
    if (!draft.length) return;
    panel.querySelector(".lock-count").textContent = locked.size ? lang(`已锁 ${locked.size} 道`, `${locked.size} locked`) : "";
    panel.querySelector(".plan-hint").textContent = message || (allLocked
      ? t("已锁定整桌，解锁后可换菜。")
      : locked.size ? t("换一桌会保留锁定的菜。调整人数或偏好会重新配餐。") : t(preferences[preference].hint));
  }

  function changeDishes(onlyId) {
    const previous = draft;
    draft = dishPlanner.shuffle(previous, locked, onlyId, planMatches, stockMatches && inventory());
    const changed = draft.filter((item, i) => item.id !== previous[i].id);
    let message = "";
    if (onlyId !== undefined && changed.length) {
      message = lang(`已将${byId.get(onlyId).name}换成${byId.get(changed[0].id).name}。`,
        `Swapped ${t(byId.get(onlyId).name)} for ${t(byId.get(changed[0].id).name)}.`);
    } else {
      const kept = draft.length - locked.size - changed.length;
      message = lang(`已换 ${changed.length} 道` + (kept ? `，另有 ${kept} 道暂无合适替换。` : "。"),
        `Swapped ${dishes(changed.length)}.` + (kept ? ` No alternatives for ${kept} more.` : ""));
    }
    updateSuggestions(message);
  }

  function showPlan() {
    locked.clear();
    planMatches = stockMatches && dishPlanner.matches(ordered, pantry, allowShopping, inventory(), 1);
    draft = stockMatches ? dishPlanner.pantryPlan(guests, cuisine, preference, ordered, planMatches, inventory())
      : dishPlanner.plan(guests, cuisine, preference);
    renderPlan();
  }

  function renderPlan() {
    const soups = guests >= 5 ? 1 : 0;
    const summary = lang(
      stockMatches ? `按食材 · ${draft.length} 道` : `${draft.length - 1 - soups} 道菜${soups ? " · 1 汤" : ""} · 1 主食`,
      (stockMatches ? "Pantry · " : "") + dishes(draft.length));
    view = "plan";
    panel.className = "plan";
    panel.innerHTML = `
      <div class="panel-head"><h2 id="panel-title">${t(cuisine)}${lang("搭配"," menu")}</h2><span class="plan-count" role="status">${summary}</span>${close("配餐")}</div>
      <div class="panel-body">
        <div class="plan-settings">${stepper("plan", guests)}<span class="lock-count"></span><button class="plain" data-action="shuffle">${icon("refresh")}${t("换一桌")}</button></div>
        <div class="preferences" role="group" aria-label="${t("配餐偏好")}">
          ${Object.entries(preferences).map(([key, item]) => `
            <button data-action="preference" data-preference="${key}" aria-pressed="${preference === key}">
              ${icon(key)}${t(item.label)}
            </button>`).join("")}
        </div>
        <p class="plan-hint" role="status"></p>
        <div class="suggestions">${draft.map(x => `
          <article class="suggestion">
            <button data-action="recipe">
              <img alt=""><span><small>${t(x.role)} · ${serves(x.serves)}</small><b></b>${stockMatches ? '<em class="stock-label"></em>' : ""}</span>
            </button>
            <button data-action="lock"></button>
            <button data-action="swap">${icon("swap")}<span></span></button>
          </article>`).join("")}
        </div>
        ${stockMatches ? `<div class="note"><b>${draft.length ? t("按家里的食材配餐") : t("没有同时符合食材和偏好的菜")}</b>${draft.length ? t("按整桌用量核对库存，食材有限时菜数会减少。未填数量的调料请另核对。") : t("试试其他偏好，或增加食材、允许补买。")}<button class="plain" data-action="pantry">${t("调整食材")}</button></div>` :
        `<p class="note"><b>${t("份量怎么分")}</b>${guests === 6 ? t("七道菜各做两人份，主食和汤各做六人份，全桌分享。") : guests > 2 ? t("主食按人数准备，各道菜按标注的份量做，全桌分享。") : t("每道菜都按用餐人数准备。")}${t("选用后可以在「我的菜单」里调整份量。")}<a href="https://dg.cnsoc.org/article/04/J4-AsD_DR3OLQMnHG0-jZA.html" target="_blank" rel="noopener noreferrer">${t("参考《中国居民膳食指南》↗")}</a></p>`}
      </div>
      <div class="panel-foot split-actions">
        <button class="secondary" data-action="export" ${draft.length ? "" : "disabled"}>${icon("share")}${t("导出分享")}</button>
        <button class="primary" data-action="apply" ${draft.length ? "" : "disabled"}>${icon("check")}${selected.length ? t("替换已选菜单") : t("选用这桌菜单")}</button></div>`;
    updateSuggestions();
    if (!panel.open) panel.showModal();
  }

  const share = $("#share");
  let poster;
  function releasePoster() {
    if (!poster) return;
    for (const url of poster.urls) URL.revokeObjectURL(url);
    poster = null;
  }

  function previewPage() {
    const {urls, page, images, pdf, format, kind} = poster;
    const asPdf = format === "pdf";
    const mobile = matchMedia("(pointer: coarse), (max-width: 760px)").matches || navigator.maxTouchPoints > 0;
    $("#poster").src = urls[page];
    $("#poster").hidden = false;
    $("#poster").alt = dishExport.titles[kind] + lang(` · 第 ${page+1} 页，共 ${images.length} 页`, ` · Page ${page+1} of ${images.length}`);
    $("#page-no").textContent = `${page + 1} / ${images.length}`;
    $("#pager").hidden = images.length === 1;
    share.querySelector('[data-action="prev"]').disabled = page === 0;
    share.querySelector('[data-action="next"]').disabled = page === images.length - 1;
    for (const button of share.querySelectorAll("[data-format]")) {
      button.setAttribute("aria-pressed", button.dataset.format === format);
    }
    const download = $("#download-menu");
    download.href = urls[asPdf ? images.length : page];
    download.download = asPdf ? pdf.name : images[page].name;
    download.querySelector("span").textContent = asPdf ? t("下载 PDF") : images.length > 1 ? t("保存本页") : t("保存图片");
    download.hidden = false;
    const files = asPdf ? [pdf] : images;
    const native = $("#native-share");
    native.disabled = false;
    poster.shareData = null;
    if (navigator.share) {
      if (canSend(files)) poster.shareData = {files};
      else if (!asPdf && canSend([images[page]])) poster.shareData = {files:[images[page]]};
      else if (kind === "menu") poster.shareData = {url:poster.link};
    }
    native.hidden = !poster.shareData;
    const single = !asPdf && images.length > 1 && poster.shareData?.files?.length === 1;
    native.querySelector("span").textContent = poster.shareData?.url ? t("分享链接") : single ? t("分享本页") : t("分享");
    $("#to-album").hidden = !mobile || asPdf;
    $("#share-hint").textContent = mobile && !asPdf
      ? (navigator.share && canSend([images[page]]) ? t("在系统菜单中选「存储图像」，也可长按图片保存当前页。") : t("点击「存入相册」后长按原图，选择保存图片。"))
      : !native.hidden ? t("可在系统分享面板中选择微信等应用。") : t("保存文件后即可发到微信。");
    if (images.length > 1 && !asPdf && !single && poster.shareData?.files) {
      $("#share-hint").textContent += lang(` 分享将包含全部 ${images.length} 张。`, ` All ${images.length} images will be shared.`);
    }
  }

  function canSend(files) {
    try { return !!navigator.canShare?.({files}); } catch { return false; }
  }

  async function saveToAlbum() {
    const state = poster;
    const files = [state.images[state.page]];
    if (navigator.share && canSend(files)) {
      try {
        await navigator.share({files});
        return;
      } catch (err) {
        if (err.name === "AbortError" || poster !== state) return;
      }
    }
    $("#full-image").src = state.urls[state.page];
    $("#photo-view").showModal();
  }

  async function renderExport(kind, page = 0) {
    const state = poster;
    const photo = $("#photo-view");
    if (photo.open) $("#full-image").removeAttribute("src");
    const token = state.render = Symbol();
    const active = () => poster === state && state.render === token;
    for (const url of state.urls) URL.revokeObjectURL(url);
    Object.assign(state,{kind, page, urls:[], images:[], pdf:null, shareData:null});
    for (const button of share.querySelectorAll("[data-kind]")) {
      button.setAttribute("aria-pressed", button.dataset.kind === kind);
    }
    for (const button of share.querySelectorAll("[data-format]")) button.disabled = true;
    for (const id of ["#poster", "#pager", "#download-menu", "#native-share", "#to-album"]) $(id).hidden = true;
    share.querySelector('[data-action="copy-link"]').hidden = kind !== "menu";
    $("#share-hint").textContent = lang("正在排版","Preparing ") + dishExport.titles[kind] + "…";
    try {
      const week = state.week ? dishWeek.build(weekSettings) : null;
      const images = await dishExport.documentPages(kind,week?.meals || state.items,state.count,state.lists,active,week);
      if (!active()) return;
      state.images = images;
      state.page = Math.min(page, images.length - 1);
      state.pdf = dishExport.pdf(images,kind);
      state.urls = [...images,state.pdf].map(blob => URL.createObjectURL(blob));
      for (const button of share.querySelectorAll("[data-format]")) button.disabled = false;
      previewPage();
      if (photo.open) $("#full-image").src = state.urls[state.page];
    } catch {
      if (active() && photo.open) photo.close();
      if (active()) $("#share-hint").textContent = t("排版失败，请重新选择导出内容或减少菜品后再试。");
    }
  }

  function openExport(rows, count, received = false, kind = "menu") {
    if (!rows.length) return;
    releasePoster();
    const items = rows.map(({id, serves}) => ({...byId.get(id), serves}));
    poster = {items, count, received, format:"jpg", urls:[], lists:listsFor(rows), link:dishExport.link(items,count)};
    showExport(kind);
  }

  function showExport(kind, page = 0) {
    const {received} = poster;
    share.innerHTML = `
      <div class="panel-head"><h2 id="share-title">${received ? t("分享的菜单") : t("导出与分享")}</h2>${close("分享")}</div>
      <div class="share-kinds" role="group" aria-label="${t("导出内容")}">
        ${Object.entries({menu:"菜单",list:"食材",buy:"补买",steps:"做法",all:"全套"}).map(([value,label]) =>
          `<button data-action="document" data-kind="${value}" title="${dishExport.titles[value]}" aria-label="${dishExport.titles[value]}">${poster.week && value === "menu" ? lang("餐表","Week") : t(label)}</button>`).join("")}
      </div>
      <div class="panel-body poster-body">
        <img id="poster" alt="" hidden>
        <div id="pager" hidden>
          <button class="plain" data-action="prev">${t("上一页")}</button><span id="page-no"></span><button class="plain" data-action="next">${t("下一页")}</button>
        </div>
      </div>
      <div class="panel-foot">
        <div class="share-formats" role="group" aria-label="${t("导出格式")}">
          <button data-action="format" data-format="jpg" aria-pressed="${poster.format === "jpg"}" disabled>${t("图片 JPG")}</button>
          <button data-action="format" data-format="pdf" aria-pressed="${poster.format === "pdf"}" disabled>${t("文档 PDF")}</button>
          <button class="plain" data-action="copy-link">${icon("copy")}${t("复制链接")}</button>
        </div>
        <p class="hint" role="status" id="share-hint"></p>
        <div class="share-actions">
          <a class="secondary" id="download-menu" hidden>${icon("download")}<span></span></a>
          <button class="secondary" id="to-album" data-action="album" hidden>${t("存入相册")}</button>
          <button class="primary" id="native-share" data-action="share-file" hidden>${icon("share")}<span>${t("分享")}</span></button>
        </div>
        ${received ? `<button class="plain use-shared" data-action="use-shared">${selected.length ? t("替换已选菜单") : t("选用这桌")}</button>` : ""}
      </div>`;
    if (!share.open) share.showModal();
    renderExport(kind, page);
  }

  async function shareFile() {
    const state = poster;
    $("#native-share").disabled = true;
    try {
      await navigator.share({...state.shareData, title:"Barrett " + dishExport.titles[state.kind]});
    } catch (err) {
      if (poster === state && err.name !== "AbortError") $("#share-hint").textContent = t("当前应用无法分享此文件，请先保存再发送。");
    } finally {
      if (poster === state) $("#native-share").disabled = false;
    }
  }

  async function copyLink() {
    const state = poster;
    try {
      await navigator.clipboard.writeText(state.link);
      if (poster === state) $("#share-hint").textContent = t("菜单链接已复制，可直接粘贴到微信。");
    } catch {
      if (poster !== state) return;
      const field = document.createElement("input");
      field.readOnly = true;
      field.value = state.link;
      field.setAttribute("aria-label", t("菜单链接"));
      $("#share-hint").replaceChildren(t("请复制菜单链接 "),field);
      field.select();
    }
  }

  function sharedMenu() {
    const options = dishWeek.readLink(location.hash);
    if (options || location.hash === "#week") {
      openWeek(options);
      return;
    }
    const incoming = dishExport.readLink(location.hash, byId);
    if (incoming) openExport(incoming.items,incoming.people,true);
  }
  share.addEventListener("close", () => {
    if (share.open) return;
    releasePoster();
    if (location.hash.startsWith("#menu=")) history.replaceState(null,"",location.pathname+location.search);
  });
  window.addEventListener("hashchange", sharedMenu);

  const weekDialog = $("#workweek");
  const profileDialog = $("#week-profile");
  let weekIngredients = [];
  const weekKey = "barrett.meal-prep.v1";
  let weekTab = "days", weekSettings = dishWeek.settings(), weekBought = new Map();
  function saveWeek() {
    try {
      localStorage.setItem(weekKey,JSON.stringify({...weekSettings,bought:Object.fromEntries(weekBought)}));
    } catch { /* The workweek can also be used without storage. */ }
  }
  function openWeek(incoming) {
    let stored;
    try { stored = JSON.parse(localStorage.getItem(weekKey)); } catch { /* Session only. */ }
    if (incoming || stored || weekDialog.dataset.shared) {
      weekSettings = dishWeek.settings(incoming || stored);
      weekBought = new Map(Object.entries(incoming ? {} : stored?.bought || {}));
    }
    weekDialog.dataset.shared = incoming ? "1" : "";
    showWeek("days");
    if (!weekDialog.open) weekDialog.showModal();
    weekDialog.querySelector(".panel-body").scrollTop = 0;
  }
  weekDialog.addEventListener("close", () => {
    if (location.hash === "#week" || dishWeek.readLink(location.hash)) history.replaceState(null,"",location.pathname+location.search);
  });
  function changeWeek(patch) {
    if (Object.entries(patch).every(([k,v]) => weekSettings[k] === v)) return;
    weekSettings = dishWeek.settings({...weekSettings,...patch});
    if (Object.keys(patch).some(key => !["swaps","plan","breakfast","legacy"].includes(key))) weekBought.clear();
    saveWeek();
    showWeek();
  }
  function weekLists(week) {
    // Purchases cover a specific shortfall. Ignore stale checks after stock changes.
    const original = dishPlanner.stockList(week.rows,inventory());
    if (!weekBought.size) return original;
    const marked = new Set(original.need.filter(r => weekBought.get(r.key) === r.amount).map(r => r.key));
    return dishPlanner.stockList(week.rows,inventory(),marked);
  }
  weekDialog.addEventListener("change", e => {
    const field = e.target.dataset.schedule;
    if (field === "perDay" || field === "dayCount") {
      changeWeek({[field]:Number(e.target.value),legacy:false});
      weekDialog.querySelector(`[data-schedule="${field}"]`).focus({preventScroll:true});
      return;
    }
    if (e.target.id === "week-breakfast") {
      changeWeek({breakfast:e.target.checked,legacy:false});
      $("#week-breakfast").focus({preventScroll:true});
      return;
    }
    if (!e.target.matches(".shop-row input")) return;
    const key = e.target.value;
    if (e.target.checked) {
      const row = weekLists(dishWeek.build(weekSettings)).need.find(r => r.key === key);
      if (row) weekBought.set(key,row.amount);
    } else weekBought.delete(key);
    saveWeek();
    showWeek();
  });
  function openWeekExport(kind) {
    releasePoster();
    const week = dishWeek.build(weekSettings);
    poster = {week:true, count:week.people, format:"jpg", urls:[], lists:weekLists(week),
      link:location.origin+location.pathname+dishWeek.hash(week)};
    showExport(kind);
  }

  const weekLink = (href,label) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  // Raw measurements live only in the open page. Save just the computed
  // targets with the plan, and retain partially typed inputs on translation.
  function readProfile() {
    const form = $("#profile-form");
    if (!form) return null;
    const {age,height,weight,sex,activity,goal} = form.elements;
    return {age:age.valueAsNumber,height:height.valueAsNumber,weight:weight.valueAsNumber,
      sex:sex.value,activity:Number(activity.value),goal:Number(goal.value)};
  }
  function updateProfile() {
    const fields = readProfile();
    $("#activity-note").textContent = dishWeek.activityNotes()[fields.activity];
    const result = dishWeek.estimate(fields);
    const output = $("#profile-result");
    const complete = $("#profile-form").matches(":valid");
    $("#week-generate").disabled = !complete || !!result.error;
    if (!complete || result.error) {
      const invalid = $("#profile-form input:invalid:not(:placeholder-shown)");
      output.textContent = invalid ? invalid.validationMessage :
        complete ? result.error : lang("填写资料后可预览每日营养目标。","Complete your details to preview your daily targets.");
      return;
    }
    const values = dishWeek.amounts(dishWeek.targets(result.energy,result.protein));
    output.innerHTML = `<small>${lang("维持热量约 ","Maintenance ≈ ")}${result.maintenance} kcal · ${dishWeek.goals()[fields.goal]} ${["−10%","±0%","+5%"][fields.goal]}</small>
      <strong>${values[0]} ${lang("/ 天","/ day")}</strong>
      <span>${values.slice(1).map((value,i) => dishWeek.nutrients()[i+1]+" "+value).join(" · ")}</span>`;
  }
  function showProfile() {
    const previous = $("#profile-form");
    const offset = profileDialog.open ? profileDialog.querySelector(".panel-body").scrollTop : 0;
    const split = profileDialog.open ? $("#profile-breakfast").checked : weekSettings.breakfast;
    const field = (key,label,min,max,unit) => `<label>${label} <small>${unit}</small>
      <input name="${key}" type="number" inputmode="${key==="age"?"numeric":"decimal"}" min="${min}" max="${max}"
        step="${key==="age"?"1":"0.1"}" placeholder="${min}–${max}" required></label>`;
    profileDialog.innerHTML = `<div class="panel-head"><h2 id="profile-title">${lang("自动配餐","Auto plan")}</h2>${close("自动配餐")}</div>
      <div class="panel-body">
        <p class="hint">${lang("适用于 19 岁及以上健康成人。孕期、哺乳期或有特殊饮食需求时，请咨询专业人士。","For healthy adults aged 19+. Seek individual advice for pregnancy, breastfeeding or special dietary needs.")}</p>
        <form id="profile-form" autocomplete="off">
          <fieldset><legend>${lang("健身目标","Fitness goal")}</legend><div class="goal-options">
            ${dishWeek.goals().map((label,i) => `<label><input name="goal" type="radio" value="${i}" ${i===(weekSettings.auto?.goal ?? 1)?"checked":""}><span>${label}</span></label>`).join("")}
          </div></fieldset>
          <div class="measurements">
            ${field("height",lang("身高","Height"),120,230,"cm")}
            ${field("weight",lang("体重","Weight"),35,250,"kg")}
            ${field("age",lang("年龄","Age"),19,100,lang("岁","yr"))}
          </div>
          <label>${lang("公式使用的性别","Sex for the equation")}
            <select name="sex" required>
              <option value="">${lang("请选择","Choose…")}</option><option value="female">${lang("女性","Female")}</option>
              <option value="male">${lang("男性","Male")}</option>
            </select>
          </label>
          <label>${lang("平均每日活动量（包括工作和运动）","Typical daily activity, including work and training")}
            <select name="activity" aria-describedby="activity-note">${dishWeek.activities().map((label,i) => `<option value="${i}">${label}</option>`).join("")}</select>
            <small id="activity-note"></small>
          </label>
          <label class="morning"><input id="profile-breakfast" type="checkbox" ${split?"checked":""} ${weekSettings.perDay===1?"disabled":""}>${lang("早餐单独安排","Separate breakfast")}</label>
        </form>
        <div id="profile-result" role="status"></div>
        <p class="hint">${lang("按一人估算，人数只扩大备餐量。身高、体重、年龄、性别及活动量只在本页计算。本机保存目标，分享链接仅带份量目标与餐表设置。","Targets are for one person. Guest count scales quantities. Measurements and activity stay on this page. This browser stores the targets. Links include portion targets and schedule settings only.")}</p>
        <details class="profile-notes"><summary>${lang("计算方法与适用范围","How targets are estimated")}</summary>
          <p>${lang("采用成人每日能量需求估算公式（EER），已含活动消耗。配餐预设为减脂 −10%、维持不变、增肌 +5%。维持期蛋白质按每天每公斤体重 1.6 克，其他两档 1.8 克，最多占能量的 27%。脂肪占 28%，其余为碳水。","The adult EER equation includes activity. Planning presets use −10% for fat loss, no change for maintenance and +5% for muscle gain. Protein is set to 1.6 g/kg for maintenance or 1.8 g/kg otherwise, capped at 27% of energy. Fat gets 28%, with the balance from carbs.")}</p>
          <p>${lang("默认把全天目标均分给每天的餐次。早餐单独安排时，早餐占均份的 75%，其余各餐平分剩余目标。额外饮料和加餐未计入，请结合训练表现和体重趋势调整。","The daily target is split equally. A separate breakfast gets 75% of one equal share. Other meals split the remainder. Extra snacks and drinks are excluded. Adjust to training and weight trends.")}</p>
          ${weekLink("https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/equations-estimate-energy-requirement.html",lang("加拿大卫生部 EER","Health Canada EER"))} ·
          ${weekLink("https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/",lang("NIH 运动营养","NIH sports nutrition"))}
        </details>
      </div>
      <div class="panel-foot"><button class="primary" id="week-generate" type="submit" form="profile-form">${lang("生成一周工作餐","Generate week")}${icon("arrow")}</button></div>`;
    if (previous) {
      const next = $("#profile-form");
      for (const name of ["height","weight","age","sex","activity","goal"]) {
        next.elements.namedItem(name).value = previous.elements.namedItem(name).value;
      }
    }
    updateProfile();
    if (!profileDialog.open) profileDialog.showModal();
    profileDialog.querySelector(".panel-body").scrollTop = offset;
  }
  profileDialog.addEventListener("input",updateProfile);
  profileDialog.addEventListener("submit", event => {
    event.preventDefault();
    const auto = dishWeek.estimate(readProfile());
    if (auto.error) return;
    const breakfast = $("#profile-breakfast").checked;
    profileDialog.close();
    changeWeek({auto,breakfast,legacy:false});
    weekDialog.querySelector(".panel-body").scrollTop = 0;
  });

  function weekOverview(week) {
    const {size,people,days,daily,meals,plan,breakfast,auto,target,perDay,dayCount,canSwap} = week;
    const swap = perDay<=3 ? lang("对调午餐和晚餐","Swap lunch and dinner") : lang("对调两餐","Swap two meals");
    const times = dishWeek.times(week);
    const selector = (field,title,count,max) => `<label>${title}
      <select data-schedule="${field}" aria-label="${title}">${Array.from({length:max},(_,i) =>
        `<option value="${i+1}" ${i+1===count?"selected":""}>${i+1}</option>`).join("")}</select></label>`;
    const values = dishWeek.amounts(daily);
    return `<div class="week-options">
      <div class="week-counts">${stepper("week",people)}
        ${selector("perDay",lang("每天几餐","Meals/day"),perDay,6)}
        ${selector("dayCount",lang("备餐天数","Days"),dayCount,7)}
      </div>
      <div class="week-sizes" role="group" aria-label="${lang("每餐份量","Serving size")}">
        ${dishWeek.labels().map((label,i) => `<button data-action="week-size" data-id="${i}" aria-pressed="${!auto && i===size}">${label}</button>`).join("")}
      </div>
      <button data-action="week-auto" aria-pressed="${!!auto}" class="auto-plan">${icon("target")}${lang("自动配餐","Auto plan")}</button></div>
      <div class="breakfast-line">
        <label class="morning"><input id="week-breakfast" type="checkbox" ${breakfast?"checked":""} ${perDay===1?"disabled":""}>${lang("早餐单独安排","Separate breakfast")}</label>
        <small>${week.legacy ? lang("原版餐表","Original schedule") : perDay===1 ? lang("一餐包含全天目标","Full daily target in one meal") :
          breakfast ? lang(`早餐 ${+(week.breakfastShare*100).toFixed(1)}% · 其余均分`,`Breakfast ${+(week.breakfastShare*100).toFixed(1)}% · Share the rest`) :
          lang(`均分 · 每餐约 ${Math.round(target[0]/perDay)} 千卡`,`Equal · ~${Math.round(target[0]/perDay)} kcal each`)}</small>
      </div>
      <section class="week-totals" aria-live="polite">
        <h3>${dishWeek.dailyNote()}</h3>
        <dl>${dishWeek.nutrients().map((label,i) => `<div><dt>${label}</dt><dd>${Math.round(daily[i])}<small>${values[i].split(" ")[1]}</small></dd>${auto ? `<small>${i===4 ? lang("净重","Raw wt.") : lang("目标 ","Goal ")+Math.round(target[i])}</small>` : ""}</div>`).join("")}</dl>
      </section>
      <div class="week-rotate">
        <strong aria-live="polite"><small>0${plan+1} / 0${dishWeek.themes().length}</small>${dishWeek.themes()[plan]}</strong>
        <button class="plain" data-action="week-shuffle">${icon("refresh")}${lang("换一周","New week")}</button>
      </div>
      <div class="week-cards" style="--boxes:${meals.length}">${meals.map((meal,i) => `
        <button data-action="week-meal" data-id="${i}">
          <img src="${img(meal.id)}" alt=""><strong>${meal.name}</strong>
          <span>${dishWeek.amounts(meal.macros)[0]}<span>${lang("蛋白质 ","")}${dishWeek.amounts(meal.macros)[1]}${lang(""," protein")}</span></span>
        </button>`).join("")}
      </div>
      <table class="week-grid ${perDay>3?"many-meals":""}">
        <thead><tr><th>${lang("日期","Day")}</th>${times.map(label => `<th>${label}</th>`).join("")}${canSwap ? `<th>${lang("对调","Swap")}</th>` : ""}</tr></thead>
        <tbody>${days.map((day,i) => `<tr><th scope="row">${day.label}</th>${day.meals.map((m,j) =>
          `<td data-slot="${times[j]}"><button data-action="week-meal" data-id="${meals.indexOf(m)}">${m.short}</button></td>`).join("")}
          ${canSwap ? `<td><button class="round" data-action="week-swap" data-id="${i}" aria-label="${day.label} · ${swap}" title="${swap}">${icon("swap")}</button></td>` : ""}</tr>`).join("")}</tbody>
      </table>
      <p class="hint">${lang("点菜名查看批量做法。餐表营养按食材用量估算，与目标可能略有差异。配图仅供参考。","Tap a meal for batch instructions. Estimates use actual ingredient amounts and may differ from targets. Images are illustrative.")}</p>
      <p class="hint">${weekLink("https://fdc.nal.usda.gov/download-datasets/","USDA FoodData Central")} · ${weekLink("https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/",lang("NIH 运动营养参考","NIH sports nutrition"))}</p>`;
  }
  function weekPrep(week, expanded) {
    return `<div class="week-intro"><h3>${lang(`${week.meals.length} 款 · 共 ${week.totalBoxes} 份`,`${dishLanguage.count(week.meals.length,"recipe")} · ${serves(week.totalBoxes)}`)}</h3>
      <p>${dishWeek.instructions(week)}</p></div>
      <p class="hint">${dishWeek.weightNote(week)}</p>
      ${week.meals.map((m,i) => `<details class="week-recipe" data-index="${i}" ${expanded.includes(i) ? "open" : ""}>
        <summary><img src="${img(m.id)}" alt=""><span><b>${m.name}</b><small>${serves(m.serves)} · ${m.subtitle}</small></span>${icon("chevron")}</summary>
        <div class="week-detail">
          <p>${lang("每份","Per serving")} · ${dishWeek.amounts(m.macros).map((v,j) => (j ? dishWeek.nutrients()[j]+" " : "") + v).join(" · ")}</p>
          <table><thead><tr><th>${t("食材")}</th><th>${lang("每份","Each")}</th><th>${lang(`整批 ${m.serves} 份`,`Batch of ${m.serves}`)}</th></tr></thead>
            <tbody>${m.rows.map(row => `<tr><td>${t(row.name)}</td><td>${quantity(row)}</td><td>${quantity({...row,amount:row.amount*m.serves})}</td></tr>`).join("")}</tbody>
          </table>
          <ol>${m.steps.map(step => `<li>${step}</li>`).join("")}</ol>
          <p class="hint">${m.tip}</p>
        </div></details>`).join("")}
      <section class="week-storage"><h3>${lang("分装、通勤与复热","Pack, transport & reheat")}</h3>
        <ol>${dishWeek.safety().map(s => `<li>${s}</li>`).join("")}</ol>
        <p class="hint">${weekLink("https://ask.fsis.usda.gov/article/How-do-I-handle-leftovers-safely",lang("熟食保存","Storing leftovers"))} ·
        ${weekLink("https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures",lang("安全温度","Cooking temperatures"))} ·
        ${weekLink("https://www.gov.uk/government/publications/home-food-fact-checker/home-food-fact-checker#rice",lang("米饭保存","Rice safety"))}</p>
      </section>`;
  }
  function showWeek(tab = weekTab, index) {
    const week = dishWeek.build(weekSettings);
    weekIngredients = week.rows.map(row => row.name);
    const same = weekDialog.open && tab === weekTab && index === undefined;
    const scroll = same ? weekDialog.querySelector(".panel-body").scrollTop : 0;
    const expanded = same ? [...weekDialog.querySelectorAll("details[open]")].map(d => +d.dataset.index) :
      index !== undefined ? [index] : [];
    weekTab = tab;
    const tabs = {days:lang(`${week.dayCount} 日餐表`,`${week.dayCount}-day plan`), prep:lang("批量备餐","Batch prep"), shopping:lang("整周食材","Groceries")};
    const shopping = tab === "shopping";
    const lists = shopping && weekLists(week);
    const active = weekDialog.contains(document.activeElement) ? document.activeElement.dataset : null;
    weekDialog.innerHTML = `<div class="panel-head"><div><h2 id="week-title">${dishWeek.title()}</h2>
      <small>${week.caption}</small></div>${close("工作餐")}</div>
      <div class="tabs">${Object.entries(tabs).map(([key,label]) => `<button data-action="week-tab" data-tab="${key}" aria-pressed="${tab===key}">${label}</button>`).join("")}</div>
      <div class="panel-body">
        ${shopping ? `<p class="hint">${dishWeek.weightNote(week)}</p>${shoppingList(lists,true)}
          ${lists.have.some(row => row.marked) ? `<button class="plain" data-action="week-reset">${lang("清除本周已购标记","Reset purchase checks")}</button>` : ""}`
          : tab === "prep" ? weekPrep(week,expanded) : weekOverview(week)}
      </div>
      <div class="panel-foot split-actions">
        <button class="secondary" data-action="week-export">${icon("share")}${t("导出分享")}</button>
        ${shopping ? `<button class="primary" data-action="copy">${icon("copy")}${t("复制食材清单")}</button>` :
          `<button class="primary" data-action="week-tab" data-tab="${tab==="days"?"prep":"shopping"}">${tab==="days"?tabs.prep:tabs.shopping}${icon("arrow")}</button>`}
      </div>`;
    const body = weekDialog.querySelector(".panel-body");
    body.scrollTop = scroll;
    if (index !== undefined) {
      const target = body.querySelector("details[open]");
      body.scrollTop = target.getBoundingClientRect().top - body.getBoundingClientRect().top - 8;
      target.querySelector("summary").focus({preventScroll:true});
    } else if (active?.action === "week-tab" || active?.action === "week-size" || active?.action === "week-swap") {
      const selector = active.action === "week-tab" ? `[data-tab="${tab}"]` : `[data-action="${active.action}"][data-id="${active.id}"]`;
      weekDialog.querySelector(selector)?.focus({preventScroll:true});
    }
  }

  function menuRows() {
    return `<p class="hint">${t("每道菜可以单独调整份量。多人分享时，同类菜可分摊人数。")}</p><div class="menu-list">${selected.map(({id, serves}) => {
      const d = byId.get(id);
      return `<div class="menu-row">
        <button data-action="recipe" data-id="${id}"><img alt="" src="${img(id)}"><span><b>${t(d.name)}</b>${clock(d)}</span></button>
        ${stepper("item", serves, t(d.name)+lang("份量"," servings"), id)}
        <button class="round" aria-label="${lang("移除","Remove ")}${t(d.name)}" data-action="remove" data-id="${id}">${icon("close")}</button>
      </div>`;
    }).join("")}</div><div class="clear"><button class="plain" data-action="clear">${t("清空菜单")}</button></div>`;
  }

  function shoppingList(lists = listsFor(selected), weekly = false) {
    const {need, have, optional} = lists;
    const section = (title, group, kind) => {
      if (!group.length) return "";
      return `<section class="supply-group ${kind}"><h3>${t(title)} · ${group.length}</h3>${group.map(row => {
        const check = kind === "need" || row.marked;
        const tag = check ? "label" : "div";
        const notes = [];
        if (kind === "need" && row.used) notes.push(lang("总需 ","Total ") + quantity({...row, amount:row.total}) + lang("，已有 ",", on hand ") + quantity({...row, amount:row.used}));
        if (kind === "have" && !row.marked && Number.isFinite(row.inventory)) {
          notes.push(lang("用后余 ","Left over ") + (quantity({...row, amount:row.inventory - row.used}) || "0"));
        }
        if (row.frying && kind !== "optional") notes.push(t("含备炸油"));
        if (row.marked) notes.push(t("已购齐，取消勾选可恢复"));
        return `<${tag} class="shop-row">
          ${check ? `<input type="checkbox" value="${row.key}" aria-label="${t(row.name)}${lang("已购齐"," purchased")}" ${row.marked ? "checked" : ""}>` : icon("check")}
          <span>${t(row.name)}${notes.length ? `<small>${notes.join(" · ")}</small>` : ""}</span>
          <span>${quantity(row,kind === "need")}</span>
        </${tag}>`;
      }).join("")}</section>`;
    };
    return `<div class="stock-count"><span id="progress">${need.length ? lang("还需补买 " + need.length + " 种", dishLanguage.count(need.length, "item") + " to buy") : t("必需食材已齐")}</span>
      <button class="plain" data-action="pantry">${icon("fridge")}${t("编辑库存")}</button></div>
      <p class="hint">${weekly ? lang("已扣除家中库存。勾选后标为本周已购，不改动库存。","Pantry quantities are deducted. Checking a purchase only marks it for this plan.") : t("按整桌合计后扣除库存。勾选已买齐的项目会移至已有清单，不改变家中库存。")}</p>
      ${need.length ? `<button class="secondary export-needed" data-action="buy-export">${icon("share")}${t("只导出补买清单")}</button>` : ""}
      ${section("需要补买",need,"need")}
      ${section(weekly ? "已有食材 · 本周用量" : "已有食材 · 本桌用量",have,"have")}
      ${section("可选配料 · 不计入补买",optional,"optional")}`;
  }

  function showBasket(tab = view) {
    const scroll = panel.open && view === tab ? panel.querySelector(".panel-body")?.scrollTop : 0;
    view = tab;
    const rows = rowsFor(selected);
    const menu = tab === "menu";
    panel.className = "basket";
    panel.innerHTML = `
      <div class="panel-head"><h2 id="panel-title">${t("我的菜单")}</h2>${close("菜单")}</div>
      <div class="tabs">
        <button data-action="basket" aria-pressed="${menu}">${t("已选菜品")} · ${selected.length}</button>
        <button data-action="list" aria-pressed="${!menu}">${t("食材清单")} · ${rows.length}</button>
      </div>
      <div class="panel-body">${selected.length ? (menu ? menuRows() : shoppingList()) :
        `<div class="empty">${icon("bag")}<strong>${t("还没有选菜")}</strong>${t("勾选菜品，或按人数搭配一桌。")}<button class="plain" data-action="close">${t("去选菜")}</button></div>`}
      </div>
      ${selected.length ? `<div class="panel-foot split-actions">
        <button class="secondary" data-action="export">${icon("share")}${t("导出分享")}</button>
        ${menu ? `<button class="primary" data-action="list">${icon("list")}${t("查看食材清单")}</button>` :
          `<button class="primary" data-action="copy">${icon("copy")}${t("复制食材清单")}</button>`}
      </div>` : ""}`;
    if (!panel.open) panel.showModal();
    panel.querySelector(".panel-body").scrollTop = scroll || 0;
  }

  panel.addEventListener("change", e => {
    if (!e.target.matches(".shop-row input")) return;
    if (e.target.checked) bought.add(e.target.value);
    else bought.delete(e.target.value);
    showBasket("list");
    save();
  });

  async function copyShopping(button) {
    const week = weekDialog.open ? dishWeek.build(weekSettings) : null;
    const {need, have, optional} = week ? weekLists(week) : listsFor(selected);
    const lines = week ? [dishWeek.title(),week.caption,dishWeek.weightNote(week)] :
      [t("我的菜单"), ...selected.map(x => t(byId.get(x.id).name) + " · " + serves(x.serves))];
    for (const [group, title] of [[need,"需要补买"], [have,week ? "已有食材 · 本周用量" : "已有食材 · 本桌用量"], [optional,"可选配料"]]) {
      if (group.length) lines.push("", t(title));
      for (const r of group) lines.push((group === need ? "☐ " : "· ") + t(r.name) + "  " + quantity(r, group === need));
    }
    const text = lines.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = t("清单已复制");
      setTimeout(() => { button.innerHTML = icon("copy") + t("复制食材清单"); }, 1800);
    } catch {
      const area = document.createElement("textarea");
      area.readOnly = true;
      area.value = text;
      area.setAttribute("aria-label", t("请手动复制清单"));
      button.parentElement.replaceChildren(t("请手动复制清单"), area);
      area.select();
    }
  }
  function changeAmount(button) {
    const {field, id, diff} = button.dataset;
    const value = field === "week" ? weekSettings.people : field === "plan" ? guests : field === "recipe" ? portions :
      field === "item" ? isPicked(+id).serves : people;
    const n = value + Number(diff);
    if (!valid(n)) return;
    if (field === "week") changeWeek({people:n});
    if (field === "people") { people = n; sync(); if (pantry.size) { pantryBar(); renderGrid(); } }
    if (field === "plan") { guests = n; showPlan(); }
    if (field === "recipe") { portions = n; showRecipe(); }
    if (field === "item") {
      isPicked(+id).serves = n;
      updateMenu(selected);
    }
    const match = `[data-field="${field}"][data-id="${id}"]`;
    const next = $(match + `[data-diff="${diff}"]:enabled`) || $(match + ":enabled");
    next?.focus({preventScroll: true});
  }

  document.addEventListener("click", e => {
    const button = e.target.closest("[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id);
    switch (button.dataset.action) {
      case "cuisine":
        if (button.dataset.cuisine === cuisine) break;
        cuisine = button.dataset.cuisine;
        category = "全部";
        $("#search").value = "";
        $("#categories").scrollLeft = 0;
        browse();
        save();
        if ($("#catalog").getBoundingClientRect().top < 0) $("#catalog").scrollIntoView();
        break;
      case "filter": setCategory(button.dataset.category); break;
      case "reset": $("#search").value = ""; setPantryFilter(false); setCategory("全部"); break;
      case "pantry": openPantry(); break;
      case "clear-food": setPantryFilter(!filterPantry); break;
      case "quick-food":
      case "stock-toggle": {
        const name = button.dataset.food;
        if (weekDialog.open && !pantry.size) filterPantry = false;
        if (pantry.has(name)) { pantry.delete(name); amounts.delete(name); }
        else pantry.add(name);
        pantryChanged();
        if (stockDialog.open) {
          stockSummary();
          $("#stock-picked").scrollTop = 0;
        }
        break;
      }
      case "mode": allowShopping = button.dataset.mode === "more"; pantryChanged(false); stockSummary(false); break;
      case "stock-clear":
        if (!button.dataset.confirm) {
          button.dataset.confirm = "yes";
          button.textContent = t("确认清空？");
          break;
        }
        pantry.clear();
        amounts.clear();
        pantryChanged();
        stockSummary();
        break;
      case "pantry-plan":
      case "stock-plan":
      case "stock-apply":
        if (weekDialog.open) { stockDialog.close(); break; }
        stockDirty = false;
        stockDialog.close();
        $("#search").value = "";
        filterPantry = true;
        savePantry();
        pantryBar();
        setCategory("全部");
        if (button.dataset.action !== "stock-apply") {
          if (!panel.open) guests = people;
          showPlan();
        } else if (panel.open && view === "list") showBasket("list");
        else if (panel.open) panel.close();
        break;
      case "step": changeAmount(button); break;
      case "workweek": openWeek(); break;
      case "week-tab": showWeek(button.dataset.tab); break;
      case "week-meal": showWeek("prep", id); break;
      case "week-size": changeWeek({size:id,auto:null,legacy:false}); break;
      case "week-auto": showProfile(); break;
      case "week-shuffle":
        changeWeek({plan:(weekSettings.plan+1)%dishWeek.themes().length,legacy:false});
        weekDialog.querySelector('[data-action="week-shuffle"]').focus({preventScroll:true});
        break;
      case "week-swap": changeWeek({swaps:weekSettings.swaps ^ (1 << id)}); break;
      case "week-export": openWeekExport({days:"menu", prep:"steps", shopping:"list"}[weekTab]); break;
      case "week-reset": weekBought.clear(); saveWeek(); showWeek(); break;
      case "recipe": openRecipe(id); break;
      case "plan": guests = people; showPlan(); break;
      case "preference":
        if (button.dataset.preference !== preference) {
          preference = button.dataset.preference;
          save();
          showPlan();
          panel.querySelector('[aria-pressed="true"]').focus({preventScroll: true});
        }
        break;
      case "lock":
        if (locked.has(id)) locked.delete(id);
        else locked.add(id);
        updateSuggestions();
        break;
      case "swap": changeDishes(id); break;
      case "shuffle": changeDishes(); break;
      case "apply":
        people = guests;
        if (pantry.size) { pantryBar(); renderGrid(); }
        updateMenu(draft.map(({id, serves}) => ({id, serves})));
        showBasket("menu");
        break;
      case "basket": showBasket("menu"); break;
      case "list": showBasket("list"); break;
      case "document": renderExport(button.dataset.kind); break;
      case "album": saveToAlbum(); break;
      case "buy-export":
        if (weekDialog.open) openWeekExport("buy");
        else openExport(selected, people, false, "buy");
        break;
      case "export":
        if (view === "plan") openExport(draft, guests);
        else openExport(selected, people, false, view === "list" ? "list" : "menu");
        break;
      case "format": poster.format = button.dataset.format; previewPage(); break;
      case "prev": poster.page--; previewPage(); break;
      case "next": poster.page++; previewPage(); break;
      case "copy-link": copyLink(); break;
      case "share-file": shareFile(); break;
      case "use-shared":
        people = poster.count;
        share.close();
        updateMenu(poster.items.map(({id,serves}) => ({id,serves})));
        showBasket("menu");
        break;
      case "copy": copyShopping(button); break;
      case "add":
      case "remove":
        if (recipe.open) recipe.close();
        toggle(id, portions);
        break;
      case "portion":
        isPicked(id).serves = portions;
        recipe.close();
        updateMenu(selected);
        break;
      case "clear":
        if (button.dataset.confirm) updateMenu([]);
        else {
          button.textContent = t("确认清空所有菜品？");
          button.dataset.confirm = "yes";
        }
        break;
      case "close": button.closest("dialog").close(); break;
    }
  });

  for (const dialog of [recipe, panel, weekDialog, profileDialog, stockDialog, $("#share"), $("#photo-view")]) {
    dialog.addEventListener("click", e => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right ||
          e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
    });
  }
  panel.addEventListener("close", () => { view = ""; });
  function shoppingSignature() {
    return JSON.stringify(rowsFor(selected));
  }
  dishCatalog.watch(next => {
    if (JSON.stringify(next) === JSON.stringify(dishRecipes)) return;
    const previous = shoppingSignature();
    dishRecipes = next;
    byId = new Map(next.map(d => [d.id, d]));
    selected = selected.filter(x => byId.has(x.id));
    if (shoppingSignature() !== previous) bought.clear();
    browse();
    sync();
  });
  // Language changes only repaint the active views. Never generate a new
  // plan, toggle a selection, or rewrite a shared menu while switching.
  repaint = () => {
    const positions = new Map();
    for (const selector of ["#panel .panel-body", "#recipe", "#recipe .directions", "#recipe aside",
      "#pantry", "#stock-picked", "#stock-options", "#categories", ".chip-row"]) {
      const el = $(selector);
      if (el?.scrollTop || el?.scrollLeft) positions.set(selector, [el.scrollTop, el.scrollLeft]);
    }
    $("#guests").innerHTML = stepper("people", people);
    browse();
    if (panel.open) {
      if (view === "plan") renderPlan();
      else showBasket(view);
    }
    if (recipe.open) showRecipe();
    if (weekDialog.open) showWeek();
    if (profileDialog.open) showProfile();
    if (stockDialog.open) {
      // Preserve in-progress number input, including temporarily invalid values.
      const inputs = new Map([...$("#stock-picked").querySelectorAll("input")].map(el => [el.dataset.qty, el]));
      stockOptions();
      stockSummary();
      for (const next of $("#stock-picked").querySelectorAll("input")) {
        const input = inputs.get(next.dataset.qty);
        if (!input) continue;
        input.setAttribute("aria-label", next.getAttribute("aria-label"));
        input.placeholder = next.placeholder;
        next.replaceWith(input);
      }
      stockSummary(false);
    }
    if (share.open && poster) showExport(poster.kind, poster.page);
    for (const [selector, [top, left]] of positions) {
      const el = $(selector);
      if (el) { el.scrollTop = top; el.scrollLeft = left; }
    }
  };
  browse();
  sync();
  sharedMenu();
})();
