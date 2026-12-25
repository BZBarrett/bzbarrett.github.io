(async () => {
  "use strict";

  const $ = selector => document.querySelector(selector);
  const panel = $("#panel"), recipe = $("#recipe");
  let dishRecipes;
  try {
    dishRecipes = await dishCatalog.load();
  } catch {
    $("#grid").innerHTML = '<div class="empty">菜谱暂时无法加载。<button class="plain">重新加载</button></div>';
    $("#grid button").onclick = () => location.reload();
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
  const icons = {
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
  const img = id => `images/dish-menu/${id}.webp`;
  const time = m => (m >= 60 ? Math.floor(m / 60) + " 小时" : "") +
    (m % 60 ? (m >= 60 ? " " : "") + m % 60 + " 分钟" : "");
  const clock = d => !d.mins ? "" : `<span class="time">${icon("clock")}${time(d.mins)}</span>`;
  const close = label => `<button class="round close" data-action="close" aria-label="关闭${label}">${icon("close")}</button>`;
  const stepper = (type, n, label = "用餐人数", id = 0) => `
    <div class="stepper" role="group" aria-label="${label}">
      <button data-action="step" data-field="${type}" data-id="${id}" data-diff="-1" aria-label="减少${label}" ${n === 1 ? "disabled" : ""}>${icon("minus")}</button>
      <span aria-live="polite">${n} 人${type === "people" || type === "plan" ? "" : "份"}</span>
      <button data-action="step" data-field="${type}" data-id="${id}" data-diff="1" aria-label="增加${label}" ${n === 6 ? "disabled" : ""}>${icon("plus")}</button>
    </div>`;

  function save() {
    try {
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
  let ordered, searchText;
  function browse() {
    const western = cuisine === "西餐";
    document.documentElement.dataset.cuisine = cuisine;
    document.querySelectorAll("[data-cuisine][data-action]").forEach(button => {
      button.setAttribute("aria-pressed", button.dataset.cuisine === cuisine);
    });
    $("#catalog-title").textContent = western ? "西式菜谱" : "中式菜谱";
    $(".hero p").textContent = western ? "按人数和口味偏好，配一桌西式佳肴。" : "按人数和口味偏好，配一桌家常菜。";
    const names = western
      ? ["前菜", "沙拉", "汤品", "主菜", "意面", "主食", "配菜", "早餐", "甜品"]
      : ["猪肉", "鸡肉", "牛肉", "海鲜", "时蔬", "蛋豆", "凉菜", "汤羹", "主食", "甜品"];
    const active = dishRecipes.filter(d => d.cuisine === cuisine);
    const cats = new Set(active.map(d => d.cat));
    const categories = ["全部", ...new Set([...names.filter(n => cats.has(n)), ...cats])];
    if (!categories.includes(category)) category = "全部";
    $("#categories").innerHTML = categories.map(c =>
      `<button data-action="filter" aria-pressed="${c === category}">${c}</button>`).join("");
    const leading = western
      ? [91, 74, 84, 106, 78, 94, 75, 89, 95, 80, 12, 77, 71, 92, 101, 107]
      : [6, 48, 40, 28, 1, 10, 32, 35, 14, 47, 26, 18, 55, 9, 38, 22, 2, 50, 29, 24];
    ordered = [...leading.map(id => byId.get(id)).filter(d => d?.cuisine === cuisine),
      ...active.filter(d => !leading.includes(d.id))];
    searchText = new Map(ordered.map(d => [d.id, normalize(
      [d.name, d.cat, ...d.food.concat(d.spice).map(x => x[0])].join(" ")
    )]));
    renderGrid();
  }

  function renderGrid() {
    const words = normalize($("#search").value.trim()).split(/\s+/);
    const results = ordered.filter(d => (category === "全部" || category === d.cat)
      && words.every(w => searchText.get(d.id).includes(w)));
    const sort = $("#sort").value;
    if (sort === "quick") results.sort((a,b) => (a.mins ?? Infinity) - (b.mins ?? Infinity));
    if (sort === "few") results.sort((a,b) => a.food.length - b.food.length);
    if (sort === "picked") results.sort((a,b) => Number(!!isPicked(b.id)) - Number(!!isPicked(a.id)));
    $("#total").textContent = results.length + " 道";
    $("#grid").innerHTML = results.map((d,i) => `
      <article class="card">
        <button class="dish" data-action="recipe" data-id="${d.id}" aria-label="查看${d.name}的做法">
          <span class="photo"><img src="${img(d.id)}" loading="${i < 8 ? "eager" : "lazy"}" alt="${d.name}"></span>
          <span class="intro"><strong>${d.name}</strong>
            <span class="meta"><span class="category">${d.cat}</span>${clock(d)}</span>
          </span>
        </button>
        <label class="pick"><input type="checkbox" value="${d.id}" aria-label="选择${d.name}" ${isPicked(d.id) ? "checked": ""}>
          <span>${icon("check")}</span>
        </label>
      </article>`).join("") ||
      '<div class="empty"><strong>没有找到匹配的菜谱</strong><button class="plain" data-action="reset">清空筛选条件</button></div>';
  }

  function setCategory(value) {
    category = value;
    $("#categories").querySelectorAll("button").forEach(el => {
      el.setAttribute("aria-pressed", el.textContent === category);
    });
    renderGrid();
  }

  $("#search").addEventListener("input", () => {
    renderGrid();
    if ($("#catalog").getBoundingClientRect().top < 0) $("#catalog").scrollIntoView();
  });
  $("#sort").addEventListener("change", renderGrid);
  $("#grid").addEventListener("change", e => toggle(+e.target.value));
const rowsFor = items => dishPlanner.shopping(items, byId);
  const quantity = dishPlanner.amount;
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
      <span class="step-detail"><b>要点</b>${text.slice(split + marker.length)}</span></li>`;
  }

  function showRecipe() {
    const d = byId.get(currentId);
    const rows = dishPlanner.shopping([{id: currentId, serves: portions}], byId);
    const preview = view === "plan" && panel.open;
    const parts = (group, title) => {
      const list = rows.filter(r => r.group === group);
      return list.length ? `<h3>${title}</h3><dl class="ingredients">${list.map(r =>
        `<div><dt>${r.name}</dt><dd>${quantity(r)}</dd></div>`).join("")}</dl>` : "";
    };
    const chosen = isPicked(currentId);
    let action = "add", caption = "加入我的菜单";
    if (preview) { action = "close"; caption = "返回配餐"; }
    else if (chosen) {
      if (chosen.serves === portions) { action = "remove"; caption = "从菜单移除"; }
      else { action = "portion"; caption = "更新菜品份量"; }
    }
    recipe.innerHTML = `
      ${close("做法")}
      <aside>
        <img src="${img(d.id)}" alt="${d.name}">
        <div class="recipe-name">
          <span class="meta"><span class="category">${d.cat}</span>${clock(d)}</span>
          <h2 id="recipe-title">${d.name}</h2>
          ${stepper("recipe", portions, "菜品份量")}
          <button class="primary" data-action="${action}" data-id="${d.id}">${icon(action === "remove" ? "minus" : preview ? "arrow" : "bag")}${caption}</button>
        </div>
      </aside>
      <div class="directions">
        ${parts("food", "食材")}${parts("spice", "调料")}
        <h3>制作步骤</h3>
        <ol>${d.steps.map(renderStep).join("")}</ol>
        ${d.tip ? `<p class="note"><b>厨房笔记</b>${d.tip}</p>` : ""}
        ${d.url ? `<a class="reference" href="${d.url}" rel="noopener noreferrer" target="_blank">技法参考 · ${d.ref || d.name} ↗</a>` : ""}
      </div>`;
  }

  // Keep the cards mounted so a swap doesn't move focus or scroll the dialog.
  function updateSuggestions(message = "") {
    const cards = panel.querySelectorAll(".suggestion");
    draft.forEach((item, i) => {
      const card = cards[i];
      const name = byId.get(item.id).name;
      const preview = card.querySelector('[data-action="recipe"]');
      const lock = card.querySelector('[data-action="lock"]');
      const swap = card.querySelector('[data-action="swap"]');
      if (preview.dataset.id !== String(item.id)) {
        preview.dataset.id = lock.dataset.id = swap.dataset.id = item.id;
        preview.querySelector("img").src = img(item.id);
        preview.querySelector("b").textContent = name;
      }
      const pinned = locked.has(item.id);
      const canSwap = dishPlanner.alternatives(draft, item).length > 0;
      card.classList.toggle("locked", pinned);
      lock.setAttribute("aria-pressed", pinned);
      lock.title = (pinned ? "解锁" : "锁定") + name;
      lock.setAttribute("aria-label", lock.title);
      lock.innerHTML = icon(pinned ? "lock" : "unlock");
      swap.disabled = pinned || !canSwap;
      swap.title = pinned ? "解锁后可更换" : canSwap ? "只更换" + name : "当前偏好下暂无其他合适的菜";
      swap.setAttribute("aria-label", swap.disabled ? name + "，" + swap.title : swap.title);
      swap.querySelector("span").textContent = pinned ? "已锁定" : canSwap ? "换菜" : "暂无替换";
    });
    const allLocked = locked.size === draft.length;
    panel.querySelector('[data-action="shuffle"]').disabled = allLocked;
    panel.querySelector(".lock-count").textContent = locked.size ? `已锁 ${locked.size} 道` : "";
    panel.querySelector(".plan-hint").textContent = message || (allLocked
      ? "已锁定整桌，解锁后可换菜。"
      : locked.size ? "换一桌会保留锁定的菜。调整人数或偏好会重新配餐。" : preferences[preference].hint);
  }

  function changeDishes(onlyId) {
    const previous = draft;
    draft = dishPlanner.shuffle(previous, locked, onlyId);
    const changed = draft.filter((item, i) => item.id !== previous[i].id);
    let message = "";
    if (onlyId !== undefined && changed.length) {
      message = `已将${byId.get(onlyId).name}换成${byId.get(changed[0].id).name}。`;
    } else {
      const kept = draft.length - locked.size - changed.length;
      message = `已换 ${changed.length} 道` + (kept ? `，另有 ${kept} 道暂无合适替换。` : "。");
    }
    updateSuggestions(message);
  }

  function showPlan() {
    locked.clear();
    draft = dishPlanner.plan(guests, cuisine, preference);
    const soups = guests >= 5 ? 1 : 0;
    const summary = `${draft.length - 1 - soups} 道菜${soups ? " · 1 汤" : ""} · 1 主食`;
    view = "plan";
    panel.className = "plan";
    panel.innerHTML = `
      <div class="panel-head"><h2 id="panel-title">${cuisine}搭配</h2><span class="plan-count" role="status">${summary}</span>${close("配餐")}</div>
      <div class="panel-body">
        <div class="plan-settings">${stepper("plan", guests)}<span class="lock-count"></span><button class="plain" data-action="shuffle">${icon("refresh")}换一桌</button></div>
        <div class="preferences" role="group" aria-label="配餐偏好">
          ${Object.entries(preferences).map(([key, item]) => `
            <button data-action="preference" data-preference="${key}" aria-pressed="${preference === key}">
              ${icon(key)}${item.label}
            </button>`).join("")}
        </div>
        <p class="plan-hint" role="status"></p>
        <div class="suggestions">${draft.map(x => `
          <article class="suggestion">
            <button data-action="recipe">
              <img alt=""><span><small>${x.role} · ${x.serves} 人份</small><b></b></span>
            </button>
            <button data-action="lock"></button>
            <button data-action="swap">${icon("swap")}<span></span></button>
          </article>`).join("")}
        </div>
        <p class="note"><b>份量怎么分</b>${guests === 6 ? "七道菜各做两人份，主食和汤各做六人份，全桌分享。" : guests > 2 ? "主食按人数准备，各道菜按标注的份量做，全桌分享。" : "每道菜都按用餐人数准备。"}选用后可以在「我的菜单」里调整份量。<a href="https://dg.cnsoc.org/article/04/J4-AsD_DR3OLQMnHG0-jZA.html" target="_blank" rel="noopener noreferrer">参考《中国居民膳食指南》↗</a></p>
      </div>
      <div class="panel-foot"><button class="primary" data-action="apply">${icon("check")}${selected.length ? "用这桌替换已选菜单" : "选用这桌菜单"}</button></div>`;
    updateSuggestions();
    if (!panel.open) panel.showModal();
  }

  function menuRows() {
    return `<p class="hint">每道菜可以单独调整份量。多人分享时，同类菜可分摊人数。</p><div class="menu-list">${selected.map(({id, serves}) => {
      const d = byId.get(id);
      return `<div class="menu-row">
        <button data-action="recipe" data-id="${id}"><img alt="" src="${img(id)}"><span><b>${d.name}</b>${clock(d)}</span></button>
        ${stepper("item", serves, d.name+"份量", id)}
        <button class="round" aria-label="移除${d.name}" data-action="remove" data-id="${id}">${icon("close")}</button>
      </div>`;
    }).join("")}</div><div class="clear"><button class="plain" data-action="clear">清空菜单</button></div>`;
  }

  function shoppingList(rows) {
    return `<p class="hint">相同食材已合并，按个购买的食材向上取整。可勾选已备好的项目，改菜或调整份量后会清除勾选。</p>
      <div id="progress" role="status">已备好 ${bought.size} / ${rows.length} 项</div>` +
      [["food", "食材"], ["spice", "调料"]].map(([group, title]) => {
        const matches = rows.filter(r => r.group === group);
        if (!matches.length) return "";
        return `<h3>${title}</h3>${matches.map(r => `<label class="shop-row">
          <input type="checkbox" value="${r.key}" ${bought.has(r.key) ? "checked" : ""}>
          <span>${r.name}</span><span>${quantity(r, true)}</span>
        </label>`).join("")}`;
      }).join("");
  }

  function showBasket(tab = view) {
    const scroll = panel.open && view === tab ? panel.querySelector(".panel-body")?.scrollTop : 0;
    view = tab;
    const rows = rowsFor(selected);
    const menu = tab === "menu";
    panel.className = "basket";
    panel.innerHTML = `
      <div class="panel-head"><h2 id="panel-title">我的菜单</h2>${close("菜单")}</div>
      <div class="tabs">
        <button data-action="basket" aria-pressed="${menu}">已选菜品 · ${selected.length}</button>
        <button data-action="list" aria-pressed="${!menu}">食材清单 · ${rows.length}</button>
      </div>
      <div class="panel-body">${selected.length ? (menu ? menuRows() : shoppingList(rows)) :
        `<div class="empty">${icon("bag")}<strong>还没有选菜</strong>勾选菜品，或按人数搭配一桌。<button class="plain" data-action="close">去选菜</button></div>`}
      </div>
      ${selected.length ? `<div class="panel-foot">
        ${menu ? `<button class="primary" data-action="list">${icon("list")}查看食材清单</button>` :
          `<button class="primary" data-action="copy">${icon("copy")}复制食材清单</button>`}
      </div>` : ""}`;
    if (!panel.open) panel.showModal();
    panel.querySelector(".panel-body").scrollTop = scroll || 0;
  }

  panel.addEventListener("change", e => {
    if (!e.target.matches(".shop-row input")) return;
    if (e.target.checked) bought.add(e.target.value);
    else bought.delete(e.target.value);
    $("#progress").textContent = `已备好 ${bought.size} / ${rowsFor(selected).length} 项`;
    save();
  });

  async function copyShopping(button) {
    const rows = rowsFor(selected);
    const lines = ["我的菜单", ...selected.map(x => `${byId.get(x.id).name} · ${x.serves} 人份`)];
    for (const [group, title] of [["food", "食材"], ["spice", "调料"]]) {
      const list = rows.filter(r => r.group === group);
      if (list.length) lines.push("", title);
      for (const r of list) lines.push(`${bought.has(r.key) ? "☑" : "☐"} ${r.name}  ${quantity(r, true)}`);
    }
    const text = lines.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "清单已复制";
      setTimeout(() => { button.innerHTML = icon("copy") + "复制食材清单"; }, 1800);
    } catch {
      const area = document.createElement("textarea");
      area.readOnly = true;
      area.value = text;
      area.setAttribute("aria-label", "请手动复制清单");
      button.parentElement.replaceChildren("请手动复制清单", area);
      area.select();
    }
  }
function changeAmount(button) {
    const {field, id, diff} = button.dataset;
    const value = field === "plan" ? guests : field === "recipe" ? portions :
      field === "item" ? isPicked(+id).serves : people;
    const n = value + Number(diff);
    if (!valid(n)) return;
    if (field === "people") { people = n; sync(); }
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
      case "filter": setCategory(button.textContent); break;
      case "reset": $("#search").value = ""; setCategory("全部"); break;
      case "step": changeAmount(button); break;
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
        updateMenu(draft.map(({id, serves}) => ({id, serves})));
        showBasket("menu");
        break;
      case "basket": showBasket("menu"); break;
      case "list": showBasket("list"); break;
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
          button.textContent = "确认清空所有菜品？";
          button.dataset.confirm = "yes";
        }
        break;
      case "close": button.closest("dialog").close(); break;
    }
  });

  for (const dialog of [recipe, panel]) {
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
  browse();
  sync();
})();
