// A workweek uses the same inventory keys as regular recipes. Amounts are
// per serving. The recipe catalog and saved one-off menus stay independent.
const dishWeek = (() => {
  "use strict";
  const {lang, t} = dishLanguage;
  // USDA FoodData Central, SR Legacy (April 2018), per 100 g edible portion.
  // FDC ID, kcal, protein g, carbohydrate g, fat g. One large egg = 50 g.
  const foods = {
    燕麦片: [173904,379,13.15,67.7,6.52],
    希腊酸奶: [170894,59,10.19,3.6,0.39],
    草莓: [167762,32,0.67,7.68,0.3],
    核桃仁: [170187,654,15.23,13.71,65.21],
    鸡蛋: [171287,143,12.56,0.72,9.51],
    菠菜: [168462,23,2.86,3.63,0.39],
    鸡胸肉: [171077,120,22.5,0,2.62],
    糙米: [169703,367,7.54,76.25,3.2],
    西兰花: [170379,34,2.82,6.64,0.37],
    胡萝卜: [170393,41,0.93,9.58,0.24],
    橄榄油: [171413,884,0,0,100],
    生抽: [174277,53,8.14,4.93,0.57],
    蒜: [169230,149,6.36,33.06,0.5],
    黑胡椒粉: [170931,251,10.39,63.95,3.26],
    牛肉末: [174030,176,20,0,10],
    熟白芸豆: [175203,139,9.73,25.09,0.35],
    罐装碎番茄: [170501,32,1.64,7.29,0.28],
    甜椒: [170108,26,0.99,6.03,0.3],
    洋葱: [170000,40,1.1,9.34,0.1],
    红薯: [168482,86,1.57,20.12,0.05],
    甜椒粉: [171329,282,14.14,53.99,12.89],
    盐: [173468,0,0,0,0]
  };
  const vegetables = new Set(["菠菜","西兰花","胡萝卜","罐装碎番茄","甜椒","洋葱"]);
  const portions = [
    {燕麦片:[50,65,85], 希腊酸奶:[170,200,250], 草莓:150, 核桃仁:[15,20,25], 鸡蛋:1, 菠菜:60},
    {鸡胸肉:[120,150,180], 糙米:[70,95,120], 西兰花:160, 胡萝卜:80, 橄榄油:[12,14,16], 生抽:10, 蒜:5, 黑胡椒粉:0.5},
    {牛肉末:[90,110,130], 熟白芸豆:100, 红薯:[200,260,330], 菠菜:100, 罐装碎番茄:120, 甜椒:70, 洋葱:50, 橄榄油:[7,8,10], 蒜:5, 甜椒粉:2, 盐:1}
  ];
  const unit = name => name === "鸡蛋" ? "个" : "g";
  const names = Object.keys(foods);
  const weightNote = () => lang(
    "米和燕麦按干重，肉和蔬果按生净重，白芸豆按煮熟沥干重。选原味脱脂希腊酸奶、去皮鸡胸、九成瘦牛肉末，每个大鸡蛋去壳约 50 克。",
    "Weigh rice and oats dry, meat and produce raw and trimmed, and cooked beans drained. Use nonfat plain Greek yogurt, skinless breast, 90% lean beef and large eggs (50 g each without shell).");
  const labels = () => lang(["小份","标准","加量"], ["Small","Regular","Large"]);
  const title = () => lang("一周工作餐","Weekday meal prep");
  const times = () => lang(["早餐","午餐","晚餐"],["Breakfast","Lunch","Dinner"]);
  const nutrients = () => lang(["热量","蛋白质","碳水","脂肪","蔬菜"],["Energy","Protein","Carbs","Fat","Veg"]);
  const safety = () => [
    lang("熟食做好就分浅盒，标好餐次。预留 3 天内吃的放冷藏（≤4°C），其余当天冷冻（≤−18°C）。室温最多 2 小时，超过 32°C 时最多 1 小时。",
      "Divide cooked food into shallow, labeled boxes promptly. Refrigerate up to 3 days at 4°C or colder and freeze later portions the same day at −18°C or colder. Limit time out to 2 hours, or 1 hour above 32°C."),
    lang("米饭单独摊薄快冷，1 小时内分装冷冻。前一晚移入冰箱冷藏解冻，解冻后 24 小时内吃完。",
      "Spread rice thinly to cool quickly and freeze in portions within 1 hour. Thaw in the refrigerator overnight and eat within 24 hours of thawing."),
    lang("通勤用带冰袋的保温袋，到公司放冰箱。每次只取一餐，翻拌加热到中心 74°C，只复热一次。酸奶、水果和核桃分开放，不加热。",
      "Carry chilled meals with ice packs and refrigerate at work. Reheat one portion just once, stirring until it reaches 74°C throughout. Keep yogurt, fruit and walnuts separate and cold.")
  ];
  function recipes() {
    return [
      {
        id:"week-oats", short:lang("燕麦烘蛋","Oats & eggs"),
        name:lang("草莓酸奶燕麦配菠菜烘蛋","Berry oats & spinach eggs"),
        subtitle:lang("希腊酸奶 · 核桃 · 鸡蛋","Greek yogurt, walnuts & eggs"),
        steps:lang([
          "先把早餐用的菠菜和正餐用的分开。早餐这份洗净焯软，沥干挤水后切碎，和打匀的鸡蛋混合。",
          "烤盘垫纸，摊成约 2 厘米厚。放入预热至 180°C 的烤箱，约 15–20 分钟后检查，中心凝固且达到 71°C 再取出。按份切块，分盒冷藏或冷冻。",
          "燕麦按份装入干燥密封罐，核桃分小包。草莓保持干燥冷藏，吃前洗切，酸奶按包装要求冷藏。",
          "早上按包装提示加水煮熟一罐燕麦，稍凉后铺酸奶、草莓和核桃。另取一份烘蛋热透至 74°C。"
        ],[
          "Set aside the breakfast share of spinach. Rinse, blanch, squeeze dry and chop. Fold into beaten eggs.",
          "Pour into lined pans about 2 cm deep. Bake at 180°C. Check after 15–20 minutes and cook until the center is set and reaches 71°C. Cut into equal portions and chill or freeze.",
          "Measure dry oats into individual jars. Pack nuts separately. Refrigerate dry berries and wash and slice before serving. Keep yogurt chilled as directed.",
          "In the morning, cook one jar of oats with water as directed. Cool slightly and top with yogurt, berries and walnuts. Reheat the egg squares separately to 74°C."
        ]),
        tip:lang("烘蛋一次做好。燕麦只预分干料，早上再煮，核桃最后撒。","Bake all the eggs together. Portion the oats dry, cook each morning and add nuts last.")
      },
      {
        id:"week-chicken", short:lang("鸡胸糙米饭","Chicken & rice"),
        name:lang("蒜香鸡胸糙米饭","Garlic chicken & brown rice"),
        subtitle:lang("西兰花 · 胡萝卜 · 橄榄油","Broccoli, carrots & olive oil"),
        steps:lang([
          "糙米淘洗后按电饭锅糙米刻度加水煮熟。翻松后分成等份，立刻摊薄快冷，1 小时内分装冷冻。",
          "西兰花切小朵，胡萝卜切薄片。拌入这道餐一半的油和少量黑胡椒，单层摊在烤盘。200°C 烤约 18–22 分钟，中途翻面。",
          "另用生肉刀板把鸡胸剖至厚度均匀，用生抽、蒜末、余油和黑胡椒拌匀，冷藏腌约 15 分钟。生肉和蔬菜用不同烤盘。",
          "鸡肉在 200°C 烤约 18–25 分钟，温度计测最厚处达到 74°C。用干净刀板切片。鸡胸和菜各自等分，与米饭分隔装盒。"
        ],[
          "Rinse the rice and cook using the brown rice setting. Fluff, divide evenly, spread thinly to cool quickly and freeze within 1 hour.",
          "Cut the broccoli into florets and thinly slice the carrots. Toss with half this meal’s oil and some pepper. Roast in a single layer at 200°C for 18–22 minutes, turning halfway.",
          "On a separate board, cut the chicken to an even thickness. Coat with soy sauce, minced garlic, remaining oil and pepper. Marinate in the refrigerator for about 15 minutes. Use a separate tray for chicken.",
          "Roast at 200°C for 18–25 minutes until the thickest part reaches 74°C. Slice on a clean board. Divide chicken and vegetables evenly and pack separately from the rice."
        ]),
        tip:lang("鸡胸切片后把熟肉汁分回餐盒。复热米饭前洒一点水，盖上透气盖。","Divide cooked pan juices among the boxes. Sprinkle rice with water and cover loosely to reheat.")
      },
      {
        id:"week-beef", short:lang("牛肉烤薯","Beef & sweet potato"),
        name:lang("番茄牛肉白豆配烤红薯","Beef & white beans with sweet potato"),
        subtitle:lang("菠菜 · 甜椒 · 番茄","Spinach, bell pepper & tomato"),
        steps:lang([
          "红薯切 2 厘米块，拌这道餐一半的油。平铺烤盘，200°C 烤约 25–35 分钟，中间翻面，至中心软透。可以和烤蔬菜同时入炉。",
          "洋葱、甜椒切丁。用余油炒软洋葱，放入牛肉末，分批炒散至中心达到 71°C。加入蒜末和甜椒粉炒香。",
          "加入罐装碎番茄、甜椒、沥干的熟白芸豆和盐。小火煮约 12–15 分钟，中途搅底，收至酱汁能裹住豆子。",
          "剩余菠菜洗净焯熟，沥干。把牛肉白豆、红薯和菠菜分别等分，分区装盒，复热时拌匀。"
        ],[
          "Dice sweet potatoes into 2 cm cubes and coat with half this meal’s oil. Roast in one layer at 200°C for 25–35 minutes, turning halfway, until tender. Roast alongside the vegetables.",
          "Dice onion and bell pepper. Soften onion in the remaining oil, add ground beef and brown in batches, breaking it up and cooking to 71°C. Stir in garlic and paprika.",
          "Add crushed tomatoes, bell pepper, drained cooked beans and salt. Simmer for 12–15 minutes, stirring along the bottom, until the sauce coats the beans.",
          "Blanch and drain the remaining spinach. Divide stew, potatoes and greens into equal portions. Pack in separate sections and stir during reheating."
        ]),
        tip:lang("用熟白芸豆省去浸泡时间。炖菜略留汤汁，复热时不易干。","Use cooked beans to skip soaking. Leave the stew a little saucy so it reheats well.")
      }
    ];
  }
const instructions = () => lang(
    "先煮糙米，再烤菠菜蛋。烤箱升至 200°C，烤红薯和蔬菜，再烤鸡胸，同时用炉灶炖牛肉。烤盘放不下就分批。每种熟食分别称重等分，按餐表贴标签。",
    "Start the rice and bake the eggs. Raise the oven to 200°C for sweet potatoes and vegetables, then chicken. Simmer the beef on the stove in parallel. Work in batches if needed. Weigh each cooked component, divide evenly and label by meal.");
  const dailyNote = () => lang("每人每天约","Daily estimate per person");
  const amounts = macros => macros.map((n,i) => Math.round(n) + (i ? lang(" 克"," g") : lang(" 千卡"," kcal")));
  const settings = data => ({
    people: Number.isInteger(data?.people) && data.people >= 1 && data.people <= 6 ? data.people : 1,
    size: [0,1,2].includes(data?.size) ? data.size : 1,
    swaps: Number.isInteger(data?.swaps) && data.swaps >= 0 && data.swaps < 32 ? data.swaps : 10
  });
  function readLink(hash) {
    const match = /^#week=([1-6]),([0-2]),(\d{1,2})$/.exec(hash);
    return match && +match[3] < 32 ? {people:+match[1], size:+match[2], swaps:+match[3]} : null;
  }
  const hash = ({people,size,swaps}) => `#week=${people},${size},${swaps}`;
  function build(data) {
    const {people, size, swaps} = settings(data);
    const weekdays = lang(["周一","周二","周三","周四","周五"],["Mon","Tue","Wed","Thu","Fri"]);
    const batch = people * weekdays.length;
    const totals = new Map();
    const daily = [0,0,0,0,0];
    const meals = recipes().map((recipe, i) => {
      const macros = [0,0,0,0,0];
      const rows = Object.entries(portions[i]).map(([name,values]) => {
        const amount = Array.isArray(values) ? values[size] : values;
        const grams = name === "鸡蛋" ? amount * 50 : amount;
        for (let j=0; j<4; j++) macros[j] += grams * foods[name][j+1] / 100;
        if (vegetables.has(name)) macros[4] += grams;
        const row = {name, amount, unit:unit(name), key:name+"-"+unit(name), oil:0, extra:0, group:"food"};
        const total = totals.get(name) || {...row, amount:0};
        total.amount += amount * batch;
        totals.set(name,total);
        return row;
      });
      macros.forEach((n,j) => daily[j] += n);
      return {...recipe, macros, rows, serves:batch};
    });
    const days = weekdays.map((label,i) => ({label, meals: swaps & (1 << i)
      ? [meals[0],meals[2],meals[1]] : [...meals]}));
    const caption = lang(`${people} 人 · ${labels()[size]} · 5 天 15 餐`,`5 days · 15 meals · ${labels()[size]} · For ${people}`);
    return {people, size, swaps, batch, daily, meals, days, caption, rows:[...totals.values()]};
  }
  function cookingSheets(week) {
    const prep = {name:lang("备餐与保存","Prep & storage"), serves:week.batch, steps:[weightNote(),instructions(),...safety()]};
    return [prep, ...week.meals.map(meal => {
      const ingredients = meal.rows.map(row => t(row.name)+" "+dishLanguage.amount(
        dishPlanner.amount({...row,amount:row.amount*week.batch}))).join(lang("、",", "));
      return {...meal, steps:[lang("整批用量 · ","Batch quantities · ")+ingredients,...meal.steps]};
    })];
  }
  return {build, settings, hash, readLink, cookingSheets, safety, instructions, weightNote, title, times, labels, nutrients, dailyNote, amounts, names, unit};
})();
