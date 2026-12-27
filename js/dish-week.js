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
    柠檬汁: [167747,22.0,0.35,6.9,0.24],
    猪里脊: [168249,109.0,20.95,0.0,2.17],
    意面: [168927,371.0,13.04,74.67,1.51],
    姜: [169231,80.0,1.82,17.77,0.75],
    鲜香菇: [169242,34.0,2.24,6.79,0.49],
    西葫芦: [169291,17.0,1.21,3.11,0.32],
    无糖可可粉: [169593,228.0,19.6,57.9,13.7],
    库斯库斯: [169699,376.0,12.76,77.43,0.64],
    大米: [169756,365.0,7.13,79.95,0.66],
    四季豆: [169961,31.0,1.83,6.97,0.22],
    葱: [170005,32.0,1.83,7.34,0.19],
    荷兰豆: [170010,42.0,2.8,7.55,0.2],
    土豆: [170026,77.0,2.05,17.49,0.09],
    番茄: [170457,18.0,0.88,3.89,0.2],
    蓝莓: [171711,57.0,0.74,14.49,0.33],
    鳕鱼柳: [171955,82.0,17.81,0.0,0.67],
    全麦吐司: [172688,252.0,12.45,42.71,3.5],
    火鸡肉末: [172850,150.0,18.73,0.0,8.34],
    香蕉: [173944,89.0,1.09,22.84,0.33],
    虾仁: [175179,85,20.1,0,0.51],
    盐: [173468,0,0,0,0]
  };
  const vegetables = new Set(["菠菜","西兰花","胡萝卜","罐装碎番茄","甜椒","洋葱","四季豆","荷兰豆","西葫芦","番茄","鲜香菇"]);
  // Only original three-field share links use these historic servings.
  const legacyPortions = [
    {燕麦片:[50,65,85], 希腊酸奶:[170,200,250], 草莓:150, 核桃仁:[15,20,25], 鸡蛋:1, 菠菜:60},
    {鸡胸肉:[120,150,180], 糙米:[70,95,120], 西兰花:160, 胡萝卜:80, 橄榄油:[12,14,16], 生抽:10, 蒜:5, 黑胡椒粉:0.5},
    {牛肉末:[90,110,130], 熟白芸豆:100, 红薯:[200,260,330], 菠菜:100, 罐装碎番茄:120, 甜椒:70, 洋葱:50, 橄榄油:[7,8,10], 蒜:5, 甜椒粉:2, 盐:1}
  ];
  const unit = name => name === "鸡蛋" ? "个" : "g";
  const names = Object.keys(foods);
  const labels = () => lang(["小份","标准","加量"], ["Small","Regular","Large"]);
  const title = () => lang("一周工作餐","Weekday meal prep");
  const times = ({perDay,breakfast}) => {
    if (perDay===3) return lang(["早餐","午餐","晚餐"],["Breakfast","Lunch","Dinner"]);
    if (perDay===2) return [breakfast ? lang("早餐","Breakfast") : lang("午餐","Lunch"),lang("晚餐","Dinner")];
    return Array.from({length:perDay},(_,i) => !i && breakfast ? lang("早餐","Breakfast") : lang(`第 ${i+1} 餐`,`Meal ${i+1}`));
  };
  const nutrients = () => lang(["热量","蛋白质","碳水","脂肪","蔬菜"],["Energy","Protein","Carbs","Fat","Veg"]);
  const safety = () => [
    lang("熟食做好就分浅盒，标好餐次。预留 3 天内吃的放冷藏（≤4°C），其余当天冷冻（≤−18°C）。室温最多 2 小时，超过 32°C 时最多 1 小时。",
      "Divide cooked food into shallow, labeled boxes promptly. Refrigerate up to 3 days at 4°C or colder and freeze later portions the same day at −18°C or colder. Limit time out to 2 hours, or 1 hour above 32°C."),
    lang("米饭单独摊薄快冷，1 小时内分装冷冻。前一晚移入冰箱冷藏解冻，解冻后 24 小时内吃完。",
      "Spread rice thinly to cool quickly and freeze in portions within 1 hour. Thaw in the refrigerator overnight and eat within 24 hours of thawing."),
    lang("通勤用带冰袋的保温袋，到公司放冰箱。每次只取一餐，翻拌加热到中心 74°C，只复热一次。冷配料分装，不加热。",
      "Carry chilled meals with ice packs and refrigerate at work. Reheat one portion just once, stirring until it reaches 74°C throughout. Pack cold toppings separately and do not heat them.")
  ];
  function recipes() {
    return [
      {
        id:"week-oats", short:lang("燕麦烘蛋","Oats & eggs"),
        name:lang("草莓酸奶燕麦配菠菜烘蛋","Berry oats & spinach eggs"),
        subtitle:lang("希腊酸奶 · 核桃 · 鸡蛋","Greek yogurt, walnuts & eggs"),
        steps:lang([
          "取早餐用的菠菜，洗净焯软，沥干挤水后切碎，和打匀的鸡蛋混合。",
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
          "菠菜洗净焯熟，沥干。把牛肉白豆、红薯和菠菜分别等分，分区装盒，复热时拌匀。"
        ],[
          "Dice sweet potatoes into 2 cm cubes and coat with half this meal’s oil. Roast in one layer at 200°C for 25–35 minutes, turning halfway, until tender. Roast alongside the vegetables.",
          "Dice onion and bell pepper. Soften onion in the remaining oil, add ground beef and brown in batches, breaking it up and cooking to 71°C. Stir in garlic and paprika.",
          "Add crushed tomatoes, bell pepper, drained cooked beans and salt. Simmer for 12–15 minutes, stirring along the bottom, until the sauce coats the beans.",
          "Blanch and drain the spinach. Divide stew, potatoes and greens into equal portions. Pack in separate sections and stir during reheating."
        ]),
        tip:lang("用熟白芸豆省去浸泡时间。炖菜略留汤汁，复热时不易干。","Use cooked beans to skip soaking. Leave the stew a little saucy so it reheats well.")
      },
      plate("cod", ["柠香鳕鱼","Lemon cod"], ["柠香鳕鱼配烤土豆","Lemon cod & roast potatoes"], ["四季豆 · 胡萝卜 · 米饭","Green beans, carrots & rice"], [
        ["土豆切小块，胡萝卜切条。用一半油、少许盐和黑胡椒拌匀，平铺后以 200°C 烤 25–30 分钟，中途翻面。","Cube the potatoes and slice the carrots. Toss with half the oil, some salt and pepper. Roast at 200°C for 25–30 minutes, turning halfway."],
        ["四季豆去筋切段，投入沸水煮透，捞出沥干。用少量油和蒜末翻炒至软熟。","Trim the beans, cut into lengths and boil until fully cooked. Drain and sauté with a little oil and minced garlic until tender."],
        ["鳕鱼擦干，刷余油，撒剩余盐和黑胡椒。另铺一盘，200°C 烤约 12–16 分钟，最厚处达到 63°C。","Pat cod dry, brush with the remaining oil and season with the rest of the salt and pepper. Bake on a separate tray at 200°C for 12–16 minutes to 63°C in the center."],
        ["鱼肉出炉淋柠檬汁，分大块装盒，土豆和四季豆分区放。","Finish the cod with lemon juice. Portion in large pieces alongside the potatoes and beans."]
      ], ["鱼肉单独放一格，复热时加盖保湿。","Pack the fish separately and cover loosely to keep it moist when reheating."]),
      plate("turkey", ["火鸡肉酱面","Turkey pasta"], ["番茄火鸡肉酱意面","Tomato turkey spaghetti"], ["菠菜 · 洋葱 · 蒜","Spinach, onion & garlic"], [
        ["意面按包装时间少煮约 1 分钟，留一杯面汤。沥干后用少量油拌开。","Boil spaghetti for a minute less than directed. Reserve a cup of cooking water, drain and toss with a little oil."],
        ["余油炒软洋葱丁，分批放火鸡肉末，边炒边压散。肉末中心达到 74°C 后加入蒜末。","Soften diced onion in the remaining oil. Brown ground turkey in batches, breaking up lumps. Once it reaches 74°C, stir in garlic."],
        ["加入碎番茄、甜椒粉和盐，煮开后转小火收汁约 12 分钟。太稠时分次加面汤。","Add crushed tomatoes, paprika and salt. Bring to a boil and simmer for 12 minutes, loosening with pasta water if needed."],
        ["菠菜洗净切段，下锅炒熟。面条、肉酱、菠菜分别等分，肉酱铺在面条上。","Wash and chop spinach and sauté until cooked. Portion the greens, pasta and sauce evenly, spooning sauce over the spaghetti."]
      ], ["肉酱留些汁，复热拌面更均匀。","Leave the sauce a little loose so it coats the pasta on reheating."]),
      plate("shrimp", ["姜香虾仁饭","Ginger shrimp"], ["姜香虾仁荷兰豆饭","Ginger shrimp & snow peas"], ["胡萝卜 · 姜 · 大米","Carrots, ginger & rice"], [
        ["荷兰豆去筋，胡萝卜切片，姜切细丝。虾仁去虾线，吸干表面水分。","String the snow peas, slice carrots and shred ginger. Devein shrimp and pat dry."],
        ["热锅下一半油，先炒胡萝卜，加入荷兰豆和少量水，盖盖焖至熟透，盛出。","Heat half the oil. Stir-fry carrots, then add snow peas and a splash of water. Cover until cooked and set aside."],
        ["余油爆香姜丝，虾仁平铺分批煎，翻面至内部完全不透明、肉质紧实。","Fry ginger in the remaining oil. Sear shrimp in a single layer in batches, turning until firm and opaque throughout."],
        ["把蔬菜倒回锅，淋生抽快速拌匀，立即出锅等分。","Return vegetables to the pan, add soy sauce and toss briefly. Remove from heat and divide immediately."]
      ], ["分小批炒可减少出水。","Cook small batches to prevent water pooling in the pan."]),
      plate("pork", ["里脊烤薯","Roast pork"], ["红椒烤里脊配红薯","Paprika pork & sweet potato"], ["甜椒 · 西兰花 · 米饭","Peppers, broccoli & rice"], [
        ["红薯切约 2 厘米块，甜椒切片，西兰花切小朵。分出一半油拌蔬菜，加少量盐。","Cube sweet potatoes, slice peppers and cut broccoli into florets. Toss with half the oil and some salt."],
        ["200°C 先烤红薯 12 分钟，再加入西兰花和甜椒，继续烤 15–20 分钟至熟软。","Roast sweet potatoes at 200°C for 12 minutes. Add broccoli and peppers, then roast 15–20 minutes more until tender."],
        ["整条里脊去筋膜，抹余油、甜椒粉、蒜泥和余盐。另用烤盘，200°C 烤约 20–30 分钟，最厚处达到 63°C。","Trim the tenderloin and rub with remaining oil, paprika, garlic and salt. Roast on a separate tray at 200°C for 20–30 minutes to 63°C in the thickest part."],
        ["离火静置至少 3 分钟，用干净刀板逆纹切片，连同熟肉汁、蔬菜和红薯等分。","Rest for at least 3 minutes. Slice across the grain on a clean board. Divide with cooked juices, vegetables and sweet potatoes."]
      ], ["整条烤好再切片，更容易保持肉汁。","Roasting the tenderloin whole helps keep the slices juicy."]),
      plate("lemon", ["柠香鸡胸","Lemon chicken"], ["柠香鸡胸库斯库斯","Lemon chicken couscous"], ["西葫芦 · 番茄 · 蒜","Zucchini, tomato & garlic"], [
        ["库斯库斯按包装比例加入沸水，盖严静置至吸水，用叉子拨散后摊开。","Cover couscous with boiling water as directed. Rest covered until absorbed. Fluff with a fork and spread out."],
        ["鸡胸剖至厚度均匀。拌一半油、一半柠檬汁、蒜泥和盐，冷藏腌 15 分钟。","Cut the chicken to even thickness. Marinate in the refrigerator for 15 minutes with half the oil, half the lemon juice, garlic and salt."],
        ["鸡胸单层排在烤盘上，200°C 烤约 18–25 分钟，中心达到 74°C，用干净刀板切片。","Bake in a single layer at 200°C for 18–25 minutes to 74°C in the center. Slice on a clean board."],
        ["余油炒西葫芦丁至软，加入番茄丁翻炒至熟。拌入库斯库斯，淋预留的柠檬汁，等分后铺鸡胸。","Sauté diced zucchini in remaining oil until tender. Add diced tomato and cook through. Fold into couscous with the reserved lemon juice, portion and top with chicken."]
      ], ["拌饭的柠檬汁提前留出，不接触生鸡肉。","Keep the finishing lemon juice separate from the raw chicken."]),
      plate("ginger", ["葱姜鳕鱼饭","Steamed cod"], ["葱姜鳕鱼香菇饭","Ginger cod & shiitake rice"], ["菠菜 · 香菇 · 大米","Spinach, shiitake & rice"], [
        ["香菇去硬蒂切片，菠菜洗净切段，葱姜切丝。锅中烧水，蒸盘铺一半姜丝。","Remove tough mushroom stems and slice the caps. Wash and cut spinach. Shred scallion and ginger. Bring the steamer to a boil and line the dish with half the ginger."],
        ["鳕鱼单层码在姜丝上，上汽后蒸约 8–12 分钟，最厚处达到 63°C。","Lay cod in one layer over ginger. Steam for 8–12 minutes until the thickest part reaches 63°C."],
        ["用一半油炒香菇，待水分收干后加菠菜，翻炒至熟，分装。","Sauté mushrooms in half the oil until their liquid evaporates. Stir in spinach, cook through and divide among boxes."],
        ["余油炒香葱和余下姜丝，加生抽和少许水煮开，等量淋在各份鱼肉上。","Soften scallion and remaining ginger in the rest of the oil. Add soy sauce and a splash of water, boil and spoon evenly over the fish."]
      ], ["选厚度接近的鱼柳，同一锅更容易熟得均匀。","Choose fillets of similar thickness for even steaming."]),
      plate("penne", ["牛肉通心粉","Beef penne"], ["彩椒牛肉通心粉","Beef & pepper penne"], ["西兰花 · 甜椒 · 黑胡椒","Broccoli, peppers & black pepper"], [
        ["通心粉按包装时间少煮约 1 分钟，留面汤，捞出沥干。西兰花切小朵焯至熟。","Boil penne one minute less than directed. Reserve some pasta water and drain. Blanch small broccoli florets until tender."],
        ["甜椒切块，蒜切末。热锅下油，分批炒散牛肉末，中心温度达到 71°C。","Dice peppers and mince garlic. Heat oil and brown beef in batches, breaking it up until it reaches 71°C."],
        ["下蒜末和甜椒，翻炒至熟。加黑胡椒、盐和少许面汤，刮起锅底焦香物。","Stir in garlic and peppers. Cook until tender. Add pepper, salt and a little pasta water, scraping up the browned bits."],
        ["通心粉和西兰花回锅拌匀，汁水刚好裹住面条时关火，趁热分浅盒。","Fold in pasta and broccoli. Once the juices coat the pasta, remove from the heat and divide into shallow containers."]
      ], ["通心粉用干重称量，面汤分次加。","Weigh penne dry and add cooking water gradually."]),
      plate("banana", ["香蕉燕麦","Banana oats"], ["香蕉可可酸奶燕麦","Banana cocoa oats"], ["希腊酸奶 · 核桃 · 可可","Greek yogurt, walnuts & cocoa"], [
        ["燕麦按份分装，拌入无糖可可粉。核桃切碎，单独密封。","Divide oats into jars and stir in unsweetened cocoa. Chop walnuts and seal separately."],
        ["酸奶按包装冷藏。选择成熟度不同的香蕉，熟得快的去皮切片后分袋冷冻。","Keep yogurt chilled as directed. Choose bananas at different stages of ripeness. Slice, portion and freeze ripe ones."],
        ["前晚取一罐燕麦，加水按包装煮熟，放浅盒快速冷藏。冻香蕉也提前一晚移入冰箱冷藏解冻。","The night before, cook one jar of oats with water as directed. Transfer to a shallow container and refrigerate promptly. Thaw any frozen banana overnight in the fridge."],
        ["早上把酸奶拌入燕麦，铺香蕉片，撒核桃。外带时全程保持低温。","Fold yogurt into the oats, add sliced banana and finish with walnuts. Keep chilled in transit."]
      ], ["一次分好全部干料，每次只拌一餐。","Pre-portion dry ingredients. Assemble one serving at a time."]),
      plate("toast", ["蓝莓吐司","Berry toast"], ["蓝莓酸奶法式吐司","Blueberry French toast"], ["全麦吐司 · 鸡蛋 · 核桃","Whole wheat bread, eggs & walnuts"], [
        ["全麦吐司按重量分好。鸡蛋打匀，加少许水调开。烤盘铺烘焙纸，烤箱预热至 180°C。","Divide whole wheat bread by weight. Beat eggs with a splash of water. Line baking trays and preheat to 180°C."],
        ["吐司两面蘸蛋液，单层铺开。烤约 12–18 分钟，中途翻面，中心达到 71°C。","Dip both sides in the egg mixture. Bake in one layer for 12–18 minutes, turning halfway, until the center reaches 71°C."],
        ["分份后及时冷藏，后几天的用烘焙纸隔开冷冻，前晚移至冷藏解冻。","Refrigerate portions promptly. Freeze later servings with parchment between slices and thaw overnight in the refrigerator."],
        ["吃前将吐司复热至中心 74°C。铺原味希腊酸奶，撒洗净的蓝莓和核桃碎。","Reheat toast to 74°C throughout. Top with plain Greek yogurt, rinsed blueberries and chopped walnuts."]
      ], ["酸奶与水果另装，复热后再组合。","Pack fruit and yogurt separately and assemble after reheating."])
    ];
  }

  function plate(id,short,name,subtitle,steps,tip) {
    return {id:"week-"+id,short:lang(...short),name:lang(...name),subtitle:lang(...subtitle),
      steps:steps.map(pair => lang(...pair)),tip:lang(...tip)};
  }

  // Three savory dishes per week. The first one can be replaced with a breakfast.
  const menus = [
    ["cod","chicken","beef","oats"],
    ["pork","shrimp","turkey","banana"],
    ["penne","lemon","ginger","toast"],
    ["chicken","beef","shrimp","oats"],
    ["ginger","turkey","lemon","banana"],
    ["shrimp","pork","penne","toast"]
  ];
  const themes = () => lang(["蒜香烤盘","姜香与番茄","柠香轻食","家常焖炒","地中海风味","甜椒烤蔬"],["Garlic roasts","Ginger & tomato","Lemon & greens","Skillet favorites","Lemon & tomato","Pepper harvest"]);
  // Variable protein, starch and fat sources, followed by fixed ingredients per box.
  const bases = {
    chicken:["鸡胸肉","糙米","橄榄油",{西兰花:160,胡萝卜:80,生抽:10,蒜:5,黑胡椒粉:0.5}],
    beef:["牛肉末","大米","橄榄油",{熟白芸豆:70,红薯:110,菠菜:80,罐装碎番茄:100,甜椒:50,洋葱:40,蒜:5,甜椒粉:2,盐:1}],
    cod:["鳕鱼柳","大米","橄榄油",{土豆:150,四季豆:140,胡萝卜:70,柠檬汁:10,蒜:4,黑胡椒粉:0.5,盐:1}],
    turkey:["火鸡肉末","意面","橄榄油",{菠菜:100,洋葱:40,罐装碎番茄:130,甜椒粉:1,蒜:5,盐:1}],
    shrimp:["虾仁","大米","橄榄油",{荷兰豆:150,胡萝卜:70,姜:6,生抽:10}],
    pork:["猪里脊","大米","橄榄油",{红薯:140,甜椒:80,西兰花:140,蒜:5,甜椒粉:2,盐:1}],
    lemon:["鸡胸肉","库斯库斯","橄榄油",{西葫芦:150,番茄:120,蒜:5,柠檬汁:15,盐:1}],
    ginger:["鳕鱼柳","大米","橄榄油",{菠菜:140,鲜香菇:100,葱:10,姜:6,生抽:10}],
    penne:["牛肉末","意面","橄榄油",{西兰花:150,甜椒:90,蒜:5,黑胡椒粉:1,盐:1}],
    oats:["希腊酸奶","燕麦片","核桃仁",{鸡蛋:1,菠菜:60,草莓:120}],
    banana:["希腊酸奶","燕麦片","核桃仁",{香蕉:90,无糖可可粉:4}],
    toast:["希腊酸奶","全麦吐司","核桃仁",{鸡蛋:1,蓝莓:90}]
  };
  const dailyNote = () => lang("餐表 · 每人每天约","Planned per day");
  const amounts = macros => macros.map((n,i) => Math.round(n) + (i ? lang(" 克"," g") : lang(" 千卡"," kcal")));
  const goals = () => lang(["减脂","维持体重","增肌"],["Fat loss","Maintain","Muscle gain"]);
  const activities = () => lang(
    ["日常走动为主","轻度活动","活跃","非常活跃"],
    ["Inactive","Low active","Active","Very active"]);
  const activityNotes = () => lang(
    ["主要是日常起居和短距离步行。","例如日常活动外，每天约一小时快走。","例如每天快走、骑行，再加一场双打网球。","例如每天骑行、跑步及较长时间的球类运动。"],
    ["Daily tasks and short walks.","For example, about an hour of brisk walking daily on top of routine activity.","For example, brisk walking, cycling and doubles tennis each day.","For example, cycling, jogging and an extended session of sports each day."]);

  // Health Canada, Dietary Reference Intakes, adult EER (19+). Each row uses
  // [intercept, age in years, height in cm, weight in kg]. Activity is included.
  const equations = {
    male:[[753.07,-10.83,6.50,14.10],[581.47,-10.83,8.30,14.94],[1004.82,-10.83,6.52,15.91],[-517.88,-10.83,15.61,19.11]],
    female:[[584.90,-7.01,5.72,11.71],[575.77,-7.01,6.60,12.14],[710.25,-7.01,6.54,12.34],[511.83,-7.01,9.07,12.56]]
  };
  const range = (n,min,max) => Number.isFinite(n) && n >= min && n <= max;
  function estimate({sex,age,height,weight,activity,goal}) {
    if (!["male","female"].includes(sex) || !Number.isInteger(age) || !range(age,19,100) ||
        !range(height,120,230) || !range(weight,35,250) || ![0,1,2,3].includes(activity) ||
        ![0,1,2].includes(goal)) return {error:lang("请检查年龄、身高、体重和活动量。","Check age, height, weight and activity.")};
    const [base,y,h,w] = equations[sex][activity];
    const maintenance = Math.round(base + y*age + h*height + w*weight);
    const bmi = weight / ((height/100)**2);
    if (goal === 0 && bmi < 18.5) return {error:lang("按当前身高体重不建议自动减脂，请先咨询营养师。","This height and weight do not support an automatic cut. Consult a dietitian.")};
    const energy = Math.round(maintenance * [0.9,1,1.05][goal]);
    if (bmi < 15 || bmi > 50 || !range(energy,1400,5000))
      return {error:lang("超出这套餐表的估算范围，请与营养师确认个人需求。","Outside this planner’s range. Check your needs with a dietitian.")};
    const protein = Math.round(Math.min(weight * [1.8,1.6,1.8][goal],energy*0.27/4));
    return {energy, protein, maintenance, goal};
  }
  const targets = (energy,protein) => [energy, protein, (energy*0.72-4*protein)/4, energy*0.28/9];
  const presets = [[1773,111],[2122,131],[2518,153]];
  function settings(data) {
    const dayCount = Number.isInteger(data?.dayCount) && range(data.dayCount,1,7) ? data.dayCount : 5;
    const perDay = Number.isInteger(data?.perDay) && range(data.perDay,1,6) ? data.perDay : 3;
    const auto = data?.auto;
    const valid = auto && Number.isInteger(auto.energy) && range(auto.energy,1400,5000) &&
      Number.isInteger(auto.protein) && range(auto.protein,50,Math.round(auto.energy*0.27/4));
    return {
      people: Number.isInteger(data?.people) && range(data.people,1,6) ? data.people : 1,
      size: [0,1,2].includes(data?.size) ? data.size : 1,
      dayCount,perDay,
      swaps: Number.isInteger(data?.swaps) && range(data.swaps,0,127) ? data.swaps & ((1<<dayCount)-1) : 0,
      plan: Number.isInteger(data?.plan) && range(data.plan,0,menus.length-1) ? data.plan : 0,
      breakfast: data?.breakfast === true && perDay>1,
      auto:valid ? {energy:auto.energy, protein:auto.protein,
        ...([0,1,2].includes(auto.goal) ? {goal:auto.goal} : {})} : null,
      legacy: data?.legacy === true && data?.breakfast === true && !valid && data?.plan === 0 && dayCount===5 && perDay===3
    };
  }
  // Only share portion targets. Never encode the inputs, goal or pantry in a link.
  function readLink(hash) {
    const match = /^#week=([1-6]),([0-2]),(\d{1,3})(?:,(\d),([01])(?:,(\d{4}),(\d{2,3}))?(?:,([1-7]),([1-6]))?)?$/.exec(hash);
    if (!match || +match[3] >= 2**(+(match[8] || 5)) || +match[4] >= menus.length) return null;
    const legacy = match[4] === undefined;
    const result = settings({people:+match[1],size:+match[2],swaps:+match[3],plan:legacy ? 0 : +match[4],
      breakfast:legacy || match[5] === "1",legacy,auto:{energy:+match[6],protein:+match[7]},
      dayCount:+match[8],perDay:+match[9]});
    return match[6] && !result.auto ? null : result;
  }
  function hash({people,size,swaps,plan,breakfast,auto,legacy,dayCount,perDay}) {
    const prefix = `#week=${people},${size},${swaps}`;
    if (legacy) return prefix;
    return prefix + `,${plan},${Number(breakfast)}` + (auto ? `,${auto.energy},${auto.protein}` : "") +
      (dayCount===5 && perDay===3 ? "" : `,${dayCount},${perDay}`);
  }

  // Nutrition and all lists are derived from the same rounded, edible quantities.
  function nutrientsFor(portion) {
    const result = [0,0,0,0,0];
    for (const [name,count] of Object.entries(portion)) {
      const grams = name === "鸡蛋" ? 50*count : count;
      for (let i=0;i<4;i++) result[i] += foods[name][i+1]*grams/100;
      if (vegetables.has(name)) result[4] += grams;
    }
    return result;
  }
  function fit(id, [energy,protein,,fat], perDay) {
    const [meat,grain,oil,vegetablesAndSeasonings] = bases[id];
    const fixed = Object.fromEntries(Object.entries(vegetablesAndSeasonings).map(([name,n]) =>
      [name,name==="鸡蛋" ? Math.max(1,Math.round(3/perDay)) : Math.round(n*30/perDay)/10]));
    const a = foods[meat], b = foods[grain], c = foods[oil];
    const base = nutrientsFor(fixed);
    // Rebalance after accounting for secondary nutrients (e.g. protein in pasta
    // and fat in meat). Keep enough of each ingredient for the written recipe.
    let x = 0, y = 0, z = 0;
    for (let i=0; i<16; i++) {
      x = Math.max(120/perDay, (100*(protein-base[1]) - b[2]*y - c[2]*z) / a[2]);
      z = Math.max(9/perDay, (100*(fat-base[3]) - a[4]*x - b[4]*y) / c[4]);
      y = Math.max(30/perDay, (100*(energy-base[0]) - a[1]*x - c[1]*z) / b[1]);
    }
    // If the fixed starch already meets the energy allocation, reduce the
    // portion of tubers to compensate for the minimum rice portion.
    const portion = {[meat]:Math.round(x),[grain]:Math.round(y),[oil]:Math.round(z),...fixed};
    const balance = energy - nutrientsFor(portion)[0];
    portion[grain] = Math.max(Math.round(30/perDay),portion[grain]+Math.round(balance*100/b[1]));
    const tuber = fixed.红薯 ? "红薯" : fixed.土豆 ? "土豆" : null;
    if (tuber && y === 30/perDay) {
      const excess = nutrientsFor(portion)[0] - energy;
      if (excess > 0) portion[tuber] = Math.max(Math.round(120/perDay),Math.round(fixed[tuber] - 100*excess/foods[tuber][1]));
    }
    return portion;
  }
  function weightNote(week) {
    const keys = new Set(week.rows.map(row => row.name));
    return [
      lang("米、面、谷物按干重，肉类、海鲜和蔬果按生净重，吐司按成品重。","Weigh grains and pasta dry, meat, seafood and produce raw and trimmed, and bread as sold."),
      keys.has("鸡胸肉") && lang("鸡胸去皮。","Use skinless chicken breast."),
      keys.has("牛肉末") && lang("牛肉末选九成瘦。","Use 90% lean beef."),
      keys.has("熟白芸豆") && lang("白芸豆煮熟后沥干称重。","Drain cooked white beans before weighing."),
      keys.has("火鸡肉末") && lang("火鸡肉末选 93% 瘦。","Use 93% lean turkey."),
      keys.has("希腊酸奶") && lang("选原味脱脂希腊酸奶。","Use plain nonfat Greek yogurt."),
      keys.has("鸡蛋") && lang("大鸡蛋去壳约 50 克。","Large eggs weigh about 50 g each without shells.")
    ].filter(Boolean).join(lang(""," "));
  }
  const instructions = week => lang(
    `按各款的整批用量称好食材。先处理蔬菜和主食，再用单独的刀板处理生肉和海鲜。烤盘或炒锅放不下就分批。按各款标明的份数分装，共 ${week.totalBoxes} 盒，贴好餐次标签。`,
    `Weigh out each batch. Prep vegetables and starches first, then use separate boards for raw meat and seafood. Cook in batches as needed. Divide each recipe into its listed number of servings. Label all ${week.totalBoxes} boxes by meal.`);
  function build(data) {
    const options = settings(data);
    const {people,size,swaps,plan,breakfast,auto,legacy,dayCount,perDay} = options;
    const weekdays = lang(["周一","周二","周三","周四","周五","周六","周日"],["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]).slice(0,dayCount);
    const totalBoxes = people*dayCount*perDay;
    const totals = new Map(), daily = [0,0,0,0,0];
    const target = auto ? targets(auto.energy,auto.protein) : targets(...presets[size]);
    const catalog = recipes();
    const [first,second,third,morning] = menus[plan];
    // Keep at most three batches even on a six-meal day. Repeated servings
    // count toward both the day's nutrition and each recipe's batch yield.
    const slots = Array.from({length:perDay},(_,i) => breakfast && i>0 ? 1+(i-1)%2 : i%3);
    const breakfastShare = breakfast ? 0.75/perDay : 0;
    const meals = [breakfast ? morning : first,second,third].slice(0,perDay).map((id,i) => {
      const recipe = catalog.find(item => item.id === "week-"+id);
      const repeats = slots.filter(slot => slot===i).length;
      const batch = repeats*people*dayCount;
      const fraction = breakfast ? i===0 ? breakfastShare : (1-breakfastShare)/(perDay-1) : 1/perDay;
      const portion = legacy ? Object.fromEntries(Object.entries(legacyPortions[i]).map(([key,v]) =>
        [key,Array.isArray(v) ? v[size] : v])) : fit(id,target.map(n => n*fraction),perDay);
      if (portion.大米) recipe.steps.unshift(lang(
        "大米按包装加水煮熟，翻松后立即分份，摊薄快冷，1 小时内分装冷冻，和菜分开存放。",
        "Cook the rice according to the package. Fluff, portion immediately and spread thin to cool quickly. Freeze separately within 1 hour."));
      const rows = Object.entries(portion).map(([name,amount]) => {
        const row = {name,amount,unit:unit(name),key:name+"-"+unit(name),oil:0,extra:0,group:"food"};
        const total = totals.get(name) || {...row,amount:0};
        total.amount += amount*batch;
        totals.set(name,total);
        return row;
      });
      const macros = nutrientsFor(portion);
      macros.forEach((n,j) => daily[j] += n*repeats);
      return {...recipe,macros,rows,serves:batch};
    });
    const canSwap = perDay>=3 || (perDay===2 && !breakfast);
    const days = weekdays.map((label,i) => {
      const shift = breakfast ? 0 : i%perDay;
      const order = slots.map((_,j) => meals[slots[(j+shift)%perDay]]);
      const alternate = breakfast && !legacy && i%2 === 1;
      if (canSwap && Boolean(swaps & (1 << i)) !== alternate) {
        const a = perDay===2 ? 0 : 1;
        const b = order.findIndex((meal,j) => j>a && meal!==order[a]);
        if (b>=0) [order[a],order[b]] = [order[b],order[a]];
      }
      return {label,meals:order};
    });
    const mode = auto ? goals()[auto.goal] || lang("自动","Auto") : labels()[size];
    const caption = lang(`${people} 人 · ${mode} · ${dayCount} 天 ${dayCount*perDay} 餐`,
      `${dishLanguage.count(dayCount,"day")} · ${dishLanguage.count(dayCount*perDay,"meal")} · ${mode} · For ${people}`);
    return {...options,totalBoxes,canSwap,breakfastShare,daily,target:legacy ? daily.slice(0,4) : target,meals,days,caption,rows:[...totals.values()]};
  }
  function cookingSheets(week) {
    const prep = {name:lang("备餐与保存","Prep & storage"), serves:week.totalBoxes, steps:[weightNote(week),instructions(week),...safety()]};
    return [prep,...week.meals.map(meal => {
      const ingredients = meal.rows.map(row => t(row.name)+" "+dishLanguage.amount(
        dishPlanner.amount({...row,amount:row.amount*meal.serves}))).join(lang("、",", "));
      return {...meal,steps:[lang("整批用量 · ","Batch quantities · ")+ingredients,...meal.steps]};
    })];
  }
  return {build,settings,hash,readLink,cookingSheets,safety,instructions,weightNote,title,times,labels,nutrients,
    dailyNote,amounts,names,unit,estimate,targets,goals,activities,activityNotes,themes};
})();
