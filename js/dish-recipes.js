// The public catalog only contains recipe fields. The publisher handles
// Notion access, stable IDs, and image generation outside the browser.
const dishCatalog = (() => {
  const interval = 5 * 60 * 1000;
  let checked = 0;

  async function load() {
    checked = Date.now();
    const response = await fetch("data/dish-recipes.json", {cache: "no-cache"});
    if (!response.ok) throw new Error("Catalog unavailable");
    const data = await response.json();
    // Reject unexpected markup before interpolating fields in recipe templates.
    if (!Array.isArray(data) || !data.length ||
        data.some(d => !Number.isSafeInteger(d.id) || !d.name || !d.food?.length ||
          !d.steps?.length || !["中餐", "西餐"].includes(d.cuisine) ||
          (d.url && !d.url.startsWith("https://")))) throw new Error("Invalid catalog");
    JSON.stringify(data, (key, value) => {
      if (typeof value === "string" && /[<>"]/.test(value)) throw new Error("Invalid text");
      return value;
    });
    return data;
  }

  function watch(update) {
    async function refresh() {
      if (document.hidden || document.querySelector("dialog[open]") || Date.now() - checked < interval) return;
      try { update(await load()); }
      catch (error) { console.warn("保留当前菜谱，稍后重试。", error); }
    }
    document.addEventListener("visibilitychange", refresh);
    setInterval(refresh, 60000);
  }

  return {load, watch};
})();
