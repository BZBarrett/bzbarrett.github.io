// English cooking instructions, indexed by the original recipe name.
const dishEnglish = {
  "鱼香肉丝": {
    name: "Sichuan Shredded Pork",
    steps: [
      "Soak, trim and rinse the wood ears. Cut them, the carrot and green pepper into fine strips. Rub the shredded pork with wine, half the starch and a splash of water. 【要点】Slice along the grain, then cut into 2 mm strips and marinate for 10 minutes.",
      "Dissolve the sugar in light soy, vinegar and two spoonfuls of water. Stir in the remaining starch. Mince the pickled chili, ginger and garlic, keeping the chopped scallions separate.",
      "Spread the pork in hot oil, separate the strands as they turn pale and cook through. Set aside. Fry the chili, ginger and garlic until the oil turns red, then add carrot and wood ears. 【要点】Add the green pepper once the carrot bends easily.",
      "Return the pork, stir the sauce again and pour it in. Toss over high heat until glossy and finish with scallions. 【要点】Stop as soon as the sauce turns translucent and clings to the pork."
    ],
    tip: "Taste before adding salt as the pickled chili is salty. Refrigerate wood ears for a long soak."
  },
  "锅包肉": {
    name: "Crispy Guo Bao Rou",
    steps: [
      "Trim the silverskin from the tenderloin. Slice across the grain into 6 mm sheets, tap thick spots with the back of a knife and pat dry.",
      "Mix starch with water and let settle for 10 minutes. Pour off the clear liquid and coat the pork in the thick sediment.",
      "Slice the garlic, shred the large scallion and carrot, and cut the cilantro into short lengths. Mix sugar, vinegar, salt and dark soy until dissolved.",
      "Fill a deep pot no more than one-third full of oil. Heat to 165°C and have a skimmer ready. 【要点】Stretch each slice flat and lower it away from you close to the oil surface.",
      "Fry in batches until cooked through, letting each piece float before adding the next. Drain on a rack for 2 minutes.",
      "Heat the oil to 185°C. Briefly fry a few pieces at a time until crisp. 【要点】Remove when bubbles subside and the crust stiffens. Keep the slices in a single layer.",
      "In a clean wok, fry the scallion and garlic in a little oil. Bubble the sauce until foamy, add pork, carrot and cilantro and toss briefly to coat."
    ],
    tip: "The frying oil is for a small deep pot. Use equal weights of sugar and white vinegar and add the sauce gradually to keep the crust crisp."
  },
  "糖醋里脊": {
    name: "Sweet and Sour Pork",
    steps: [
      "Score the tenderloin lightly, cut into 1 cm strips and rub with rice wine. Mix three parts sweet potato starch with one part flour, enough water for a thick batter and a little oil.",
      "Combine vinegar, sugar, dark soy and a splash of water. Add ketchup for a red glaze. 【要点】Mix the cornstarch separately with cold water.",
      "Coat the pork in batter and fry in batches at 165°C until cooked through. Increase the heat and fry again briefly until golden.",
      "Sauté minced ginger in a film of oil. Bring the sauce to a boil, stir in the slurry gradually and toss in the pork when the sauce lightly coats a spoon."
    ],
    tip: "Prepare the glaze before the pork leaves the fryer. Thin it with a splash of water if needed."
  },
  "甜椒木耳肉末": {
    name: "Pork with Peppers and Wood Ears",
    steps: [
      "Soak, rinse and trim the wood ears. Blanch until cooked, drain and chop. Seed the peppers and cut into 1 cm dice.",
      "Break up the ground pork in a hot oiled wok. Once the moisture evaporates, add minced ginger, garlic and wine and cook through.",
      "Toss in wood ears and light soy, then stir-fry the pepper over high heat for 1 minute. Drizzle thin starch slurry around the edge and fold through until shiny."
    ],
    tip: "Drain wood ears well to prevent splattering. Add the pepper last to keep it crisp."
  },
  "红烧排骨": {
    name: "Red-Braised Pork Ribs",
    steps: [
      "Season rib pieces with salt and wine. Cover with cold water, bring to a boil, skim and drain. Hard-boil, peel and dry the eggs, then pan-fry until blistered.",
      "Fry sliced ginger and whole garlic until fragrant. Brown the ribs and add both soy sauces, star anise, cinnamon and dried chilies.",
      "Cover with boiling water and add scallions, rock sugar and eggs. Cook on medium for 5 minutes, then cover and simmer gently for about 40 minutes.",
      "Add optional potato and carrot for the final 15 minutes. Taste, adjust with sugar and chicken bouillon if needed and reduce over high heat."
    ],
    tip: "Dry eggs thoroughly before frying. Stir gently along the bottom as the glaze thickens."
  },
  "糖醋排骨": {
    name: "Sweet and Sour Ribs",
    steps: [
      "Cover the ribs, sliced ginger and rice wine with cold water. Bring to a boil, skim and drain. 【要点】Choose evenly cut 3–4 cm pieces.",
      "Brown the ribs in a single layer in a little oil. Add scallions, rock sugar, light soy and two-thirds of the vinegar. Barely cover with boiling water.",
      "Cover and simmer gently for about 35 minutes until tender. Remove the aromatics and reduce over medium-high heat, turning constantly.",
      "Once the sauce clings to the ribs, swirl in the rest of the vinegar and sprinkle with toasted sesame seeds."
    ],
    tip: "Reserve the last splash of vinegar for aroma. Lower the heat as the bubbles get smaller so the sugar stays sweet."
  },
  "珍珠圆子": {
    name: "Pearl Rice Meatballs",
    steps: [
      "Soak glutinous rice in the refrigerator for 3 hours. Drain and spread it out. Peel and finely dice water chestnuts and mince the scallion and ginger.",
      "Season ground pork with salt, light soy and pepper. Stir in two spoonfuls of water gradually in one direction until sticky, then fold in the vegetables, starch and sesame oil.",
      "With damp hands form 3 cm balls. Roll lightly in rice, pressing gently to adhere, and space them apart on a lined steamer tray.",
      "Steam over boiling water for about 25 minutes until the pork reaches 71°C and the rice is tender. Garnish with scallions. 【要点】If the rice is firm, sprinkle with hot water and steam another 5 minutes."
    ],
    tip: "Use parchment to prevent sticking. A thin, even layer of rice steams best."
  },
  "红烧琵琶鸡腿": {
    name: "Soy-Braised Drumsticks",
    steps: [
      "Pat the drumsticks dry and make two shallow cuts in the thickest part. Slice ginger and cut scallions into lengths.",
      "Brown the skin in a film of oil over medium heat, rotating the drumsticks for even color. Add scallions, ginger, garlic and star anise.",
      "Pour in wine and soy sauce, then add rock sugar and hot water to cover most of the meat. Cover and simmer gently for about 25 minutes, turning halfway.",
      "Check that the thickest part away from the bone reaches 74°C. Uncover, turn and baste as the sauce reduces to a flowing glaze."
    ],
    tip: "Adjust the water to the width of your pan. Taste for salt after reducing the sauce."
  },
  "宫保鸡丁": {
    name: "Kung Pao Chicken",
    steps: [
      "Pat chicken dry and cut into 1.5 cm cubes. Rub with salt, pepper, scallion-ginger water and half the starch. Coat with a few drops of oil and rest for 10 minutes.",
      "Mix both soy sauces, sugar, vinegar, wine, remaining starch and a splash of water, adding MSG if desired.",
      "Infuse warm oil with Sichuan peppercorns and remove them. Fry the dried chilies until deep red and set aside. Sear chicken for 20–30 seconds before stirring, then cook through and add ginger, garlic, chili powder and scallions.",
      "Stir the sauce and pour around the hot edge of the wok. As soon as the chicken glistens, toss in the peanuts and fried chilies."
    ],
    tip: "Pat raw chicken dry with paper towels to avoid splashing. Cook the center to 74°C."
  },
  "番茄炒鸡蛋": {
    name: "Tomato and Egg Stir-Fry",
    steps: [
      "Beat the eggs with a little salt, white vinegar and a drop or two of dark soy. Score the tomatoes, blanch, peel and cut into chunks.",
      "Heat oil in the wok and pour in the eggs. Push the set edges toward the center and lift out in large soft curds.",
      "Sauté ginger and garlic, then cook the tomatoes with the remaining salt until saucy. Add ketchup, light soy, pepper, sugar to taste and optional chicken bouillon. 【要点】For firm tomatoes, add a spoonful of water and cover for a minute.",
      "Thicken watery juices with a little starch slurry. Fold the eggs back in, cook until fully set and finish with chopped scallions."
    ],
    tip: "Finely chop half the tomatoes for a juicy sauce and leave the rest in larger pieces for texture."
  },
  "罐焖牛肉": {
    name: "Beef and Potato Stew",
    steps: [
      "Cut the beef into 4 cm cubes and season with salt and cooking wine. Start in cold water, bring to a boil, skim and drain. Chunk the carrots and potatoes and chop the tomatoes.",
      "Sauté scallions and ginger, then brown the beef until it releases fat. Transfer to a pressure cooker with carrots, some celery and onion, bay and star anise. Add water according to the cooker instructions and cook at pressure for about 30 minutes.",
      "Release the pressure according to the manual. Reserve the beef and carrots and strain the broth. Sauté the remaining onion in butter with tomatoes and ketchup.",
      "Add the broth, potatoes, beef, carrots and sugar. Simmer until the potatoes are tender, season with celery, salt and a little chicken bouillon and finish with cilantro."
    ],
    tip: "Straining the broth gives a smoother sauce. Adding the potatoes later helps them hold their shape."
  },
  "煎牛排": {
    name: "Butter-Basted Steak",
    steps: [
      "Cook pasta according to the package and reserve some cooking water. Pat the steak dry, season with pepper and sear the fat edge first in a hot heavy skillet. 【要点】Choose an evenly marbled steak about 3 cm thick. Halve the tomatoes, dry the herbs and crush the unpeeled garlic.",
      "Lay the steak flat once the fat turns golden. Flip when the crust releases cleanly, checking after 1–2 minutes. 【要点】Press down only on curling edges.",
      "Reduce to medium, add butter, garlic and herbs and tilt the pan. Spoon foaming butter over the steak and flip every 30 seconds. 【要点】Take the pan off the heat briefly if the butter starts to smoke.",
      "Cook to at least 63°C in the center and rest for at least 3 minutes. Sear tomatoes cut side down and toss with pasta and reserved water. Slice the steak across the grain and finish with sea salt and resting juices."
    ],
    tip: "Insert a thermometer horizontally from the side into the center, avoiding fat pockets. Thickness and starting temperature affect timing."
  },
  "油焖大虾": {
    name: "Oil-Braised Prawns",
    steps: [
      "Trim the feelers, legs and sharp tips. Remove the head sacs, slit the backs, devein and pat dry.",
      "Sear the prawns in a single layer until red on both sides. Add shredded scallion, ginger and ketchup, pressing the heads gently to release their oils.",
      "Splash in cooking wine, add hot water halfway up the prawns and season with sugar and salt. Cover for 1 minute.",
      "Uncover and reduce over high heat. Turn to coat and check that the centers are fully opaque."
    ],
    tip: "If the prawns cook before the sauce thickens, lift them out and reduce the sauce separately."
  },
  "蒜蓉粉丝虾": {
    name: "Garlic Shrimp with Glass Noodles",
    steps: [
      "Soak the noodles in warm water until pliable, snip, drain and spread thinly on a plate. Devein and butterfly the shrimp, keeping the bellies attached, and lay them open on top.",
      "Mince the garlic and gently fry half until pale gold. Off the heat add the rest, light soy, oyster sauce, sugar and two spoonfuls of warm water.",
      "Spoon sauce over the shrimp and noodles. Steam over boiling water on high for 6–8 minutes until the shrimp are opaque throughout.",
      "Scatter with scallion and fresh chili and spoon the hot juices back over the shrimp. 【要点】If noodles are still firm, add a splash of hot water and steam another minute or two."
    ],
    tip: "Soak the noodles thoroughly. Using both fried and fresh garlic gives a deeper flavor."
  },
  "干捞海皇粉丝煲": {
    name: "Seafood Glass Noodle Pot",
    steps: [
      "Soak glass noodles in warm water for 30 minutes, drain well and toss with egg yolk. Score the squid, devein shrimp, rinse sprouts and shred the pepper.",
      "Scrub and boil the clams, cooking for 3–5 minutes after they open. Discard closed shells and strain half a bowl of broth.",
      "Fry scallion, ginger and garlic, then cook the shrimp and squid through. Add a little baijiu off the heat if desired. Add clams, broth, soy and oyster sauce and season to taste.",
      "Add sprouts, pepper and noodles. Lift and separate continuously with chopsticks until the yolk is cooked and the liquid absorbed. Serve in a hot pot with scallions."
    ],
    tip: "Keep some broth back to add a spoonful at a time. The seafood and vegetables will release moisture too."
  },
  "桂花酒酿汤圆": {
    name: "Osmanthus Rice Dumplings",
    steps: [
      "Gently separate the frozen dumplings. Bring water to a boil in a deep pot with room for them to circulate.",
      "Add the dumplings and stir gently along the bottom to prevent sticking.",
      "Once they float, cook for the package time until soft in the center. Add rock sugar to taste.",
      "Gently break up the fermented rice in the soup. Return to a boil, turn off the heat and spoon osmanthus syrup over each serving."
    ],
    tip: "The fermented rice is sweet and may contain alcohol. Leave it out for an alcohol-free osmanthus soup."
  },
  "芒果糯米饭": {
    name: "Mango Sticky Rice",
    steps: [
      "Soak the rice in the refrigerator for at least 4 hours. Drain for 5 minutes and spread 2 cm deep on a damp steamer cloth. Steam over boiling water for 25 minutes or until tender, fluffing halfway.",
      "Warm two-thirds of the coconut milk with sugar and half the salt until dissolved. Fold into the hot rice in two additions, cover and rest for 15 minutes, fluffing halfway.",
      "Stir the remaining coconut milk, salt and starch together while cold. Heat gently until thickened.",
      "Peel and slice the mango. Arrange alongside the rice, drizzle with the salted sauce and sprinkle with crisp mung beans."
    ],
    tip: "Mix the sweet coconut milk into hot rice and save the salty topping for serving."
  },
  "马拉糕": {
    name: "Steamed Brown Sugar Sponge",
    steps: [
      "Whisk eggs with brown sugar until a ribbon of batter stays visible for 2–3 seconds. Mix in evaporated milk, oil and vanilla.",
      "Sift cake flour and double-acting baking powder together. Fold in two batches, turning the bowl and scraping the bottom until no dry streaks remain.",
      "Pour into a lined 15 cm round pan, filling at most 70%. Tap out air bubbles and rest for 10 minutes as the steamer heats.",
      "Steam over medium-high heat for about 30 minutes until a skewer comes out clean. Turn off the heat and wait 3 minutes before uncovering and slicing. 【要点】Keep the lid closed for the first 25 minutes. If needed, steam 3–5 minutes longer."
    ],
    tip: "Start with enough water for the full cooking time. Lift the lid at an angle so condensation misses the cake."
  },
  "炒饭": {
    name: "Egg Fried Rice",
    steps: [
      "Separate the rice grains. Dice the carrot, blanch with peas and drain. Chop the scallion and beat the eggs.",
      "Scramble eggs in hot oil, break into pieces and remove. Fry carrots and peas in the remaining oil until dry.",
      "Add rice, break up clumps with the back of a spatula and stir-fry over high heat until hot throughout. Return eggs, splash light soy around the rim and finish with salt and scallions."
    ],
    tip: "Spread fresh rice thinly to release steam. Refrigerate leftovers promptly and reheat to 74°C. Discard rice left out overnight."
  },
  "米饭": {
    name: "Steamed White Rice",
    steps: [
      "Rinse the rice gently twice and drain thoroughly.",
      "Add the measured water and level the rice. Soak for 10 minutes and start the rice cooker on its white rice setting.",
      "Rest covered for 10 minutes after cooking. Fluff from the edges toward the center to release steam."
    ],
    tip: "Adjust water for your rice variety and cooker, following the package or the markings inside the pot."
  },
  "蒸玉米": {
    name: "Steamed Corn",
    steps: [
      "Remove tough husks and silk and rinse the corn. Leave one tender layer if desired and halve long ears.",
      "Bring plenty of water to a boil below a steamer basket. Space the ears apart so steam can circulate.",
      "Steam on high for about 15 minutes and test a kernel for tenderness. Extend in 3-minute intervals as needed."
    ],
    tip: "Waxy corn often takes longer than sweet corn. Follow the package for frozen corn."
  },
  "热干面": {
    name: "Wuhan Sesame Noodles",
    steps: [
      "Steep minced garlic in a little warm boiled water. Loosen sesame paste with sesame oil and gradually stir in warm water until pourable.",
      "Cook alkaline noodles until just tender. Drain, toss with a little sesame oil and shake apart to cool.",
      "Dip back into boiling water to finish cooking and drain. Toss with both soy sauces, vinegar and garlic water, then spoon over the sesame sauce.",
      "Top with dried radish, diced pickled beans, scallions and chili oil. Toss while hot."
    ],
    tip: "Keep the sauce slightly thinner than a dip. Add hot noodle water a spoonful at a time if it thickens."
  },
  "炒粉": {
    name: "Stir-Fried Rice Noodles",
    steps: [
      "Soak rice noodles as directed until flexible, drain and snip shorter. Season shredded pork with light soy and starch.",
      "Scramble the eggs and set aside. Cook the pork through and remove, then sauté minced garlic with shredded carrot.",
      "Add the noodles and drizzle in soy sauce in two batches. Lift and separate with chopsticks, adding a splash of water as needed until tender.",
      "Cook the sprouts, then return the pork and eggs with scallion lengths. Toss over high heat."
    ],
    tip: "Drain noodles well and prepare the toppings first. Work in batches in a small wok to avoid breaking the strands."
  },
  "臊子面": {
    name: "Shaanxi Pork Noodle Soup",
    steps: [
      "Dice pork belly and slowly render the fat. Add ginger, light soy, five-spice and half the vinegar and simmer until cooked. Stir in chili powder off the heat.",
      "Cook a thin omelet and cut into diamonds. Dice soaked wood ears, carrot and tofu and stir-fry until cooked.",
      "Heat the remaining vinegar until fragrant. Add water, salt and the seasoned pork and bring to a boil. Stir in the vegetables and keep the broth hot.",
      "Cook noodles separately and divide into small portions. Ladle plenty of broth over each and garnish with egg and chopped garlic chives."
    ],
    tip: "Boil the noodles separately to keep this Qishan-style sour and spicy broth clear."
  },
  "凉拌皮蛋": {
    name: "Century Eggs in Chili Dressing",
    steps: [
      "Boil the eggs in their shells for 8 minutes. Cool, peel and cut into wedges with a wet knife, wiping between cuts.",
      "Put minced scallion, garlic and sliced chili in a heatproof bowl. Pour hot oil over them in two batches, stirring between pours.",
      "Stir in light soy, vinegar, sugar, sesame oil and chili oil. Adjust with dark soy, salt and chicken bouillon as needed.",
      "Spoon over the eggs just before serving and add toasted sesame seeds if desired."
    ],
    tip: "Cotton thread cuts neat wedges. Taste the dressing before adding extra salt."
  },
  "红烧肉": {
    name: "Red-Braised Pork Belly",
    steps: [
      "Cut skin-on pork belly into 3 cm cubes. Start in cold water with half the ginger and wine, bring to a boil, skim, drain and pat dry.",
      "Render the pork slowly until golden at the edges. Pour off all but a film of fat, melt the rock sugar until light amber and coat the pork.",
      "Add scallions, remaining ginger, spices and soy sauces. Cover with hot water and simmer gently for about an hour.",
      "When a chopstick pierces the skin easily, remove the spices. Turn the meat over high heat until glossy, reducing heat as the liquid runs low."
    ],
    tip: "Keep the caramel light and deepen the color with dark soy if needed. Serve hot."
  },
  "回锅肉": {
    name: "Twice-Cooked Pork",
    steps: [
      "Bring skin-on pork, scallions, ginger and Sichuan peppercorns to a boil in water. Simmer until cooked through, cool slightly and slice 2 mm thick across the grain.",
      "Slice the green garlic diagonally, separating whites and greens. Render pork gently in a hot wok until the edges curl. Spoon off excess fat.",
      "Push the pork aside. Fry chili bean paste and fermented black beans until fragrant, then stir in sweet bean sauce and sugar.",
      "Add the whites first, followed by the greens. Remove as soon as the leaves soften."
    ],
    tip: "Use skin-on pork belly if pork leg is unavailable. The pastes usually supply enough salt."
  },
  "麻婆豆腐": {
    name: "Mapo Tofu",
    steps: [
      "Cut tofu into 2 cm cubes and simmer gently in hot water for 2 minutes. Drain. Finely chop the bean paste, black beans, ginger and garlic.",
      "Fry the ground meat in hot oil until cooked and lightly crisp. Lower the heat and fry the aromatics, bean paste, black beans and chili powder.",
      "Add water and bring to a boil. Slide in the tofu and simmer for 4–5 minutes, nudging with the back of a spoon.",
      "Mix starch with cold water and add in two stages, boiling after each to check thickness. Finish with ground Sichuan pepper and scallions."
    ],
    tip: "Push gently along the bottom to keep the tofu intact. Grind or sprinkle the pepper just before serving."
  },
  "肉末蒸蛋": {
    name: "Steamed Eggs with Pork",
    steps: [
      "Whisk eggs with salt and warm water. Strain into a shallow bowl and cover with a small plate.",
      "Once the steamer is producing steam, reduce to medium-low. Steam for 10–12 minutes until the center sets.",
      "Sauté minced ginger in oil and break up the pork as it cooks through. Add light soy and starch mixed with two spoonfuls of cold water. Simmer until glossy.",
      "Uncover the custard, spoon over the pork and sauce and sprinkle with scallions."
    ],
    tip: "Use about 1.5 times the weight of the shelled eggs in water. Cook the pork while the eggs steam."
  },
  "豆豉蒸排骨": {
    name: "Black Bean Steamed Ribs",
    steps: [
      "Pat 2–3 cm rib pieces dry. Briefly rinse the fermented black beans and mince with garlic and ginger.",
      "Rub the ribs with the aromatics, light soy and sugar, followed by starch and oil. Cover and marinate in the refrigerator for 15 minutes.",
      "Arrange in one layer on a shallow plate and add chili rings. Steam over boiling water on high for about 25 minutes or until cooked through at the bone. 【要点】Allow another 5 minutes for firmer pieces.",
      "Toss with the collected juices and garnish with scallions."
    ],
    tip: "Small pieces in a single layer heat evenly. Use two plates if necessary."
  },
  "香菇蒸鸡": {
    name: "Steamed Shiitake Chicken",
    steps: [
      "Cut boneless chicken thigh into 2 cm pieces. Stem and slice the mushrooms and shred the ginger. Season chicken with ginger, light soy, oyster sauce and wine.",
      "Rub in starch and sesame oil and refrigerate for 10 minutes. Spread mushrooms on a plate and loosely arrange chicken on top.",
      "Steam over boiling water on high for about 15 minutes, until the thickest piece reaches 74°C. Toss with chopped scallions."
    ],
    tip: "Mushrooms release moisture, so keep the marinade light. Put thicker pieces near the rim."
  },
  "白切鸡": {
    name: "Poached Chicken with Ginger",
    steps: [
      "Slice half the ginger and grate the rest. Knot half the scallions and boil with the sliced ginger and a little salt in enough water to submerge the chicken.",
      "Lower the chicken legs in thick end first, covering the joints. Reduce the heat once small bubbles return so the skin stays intact.",
      "Cover and poach at a bare simmer for about 25 minutes. Check for at least 74°C in the thickest meat away from the bone.",
      "Transfer with clean tongs to ice water made with drinking water for 2–3 minutes. Drain and chop.",
      "Put chopped scallions, grated ginger and remaining salt in a heatproof bowl. Pour hot oil over in two stages and stir to make a dip."
    ],
    tip: "Go by internal temperature as legs vary in size. Use a clean knife and board for the cooked chicken."
  },
  "豉油鸡": {
    name: "Soy Sauce Chicken",
    steps: [
      "In a deep narrow pot combine water, soy, rock sugar, sliced ginger, knotted scallions, wine and star anise. Simmer until the sugar dissolves.",
      "Add the chicken legs and baste the skin. Cover and simmer gently for about 30 minutes, turning and basting every 5 minutes.",
      "Once the thickest meat away from the bone reaches 74°C, rest for 5 minutes and chop with a sharp knife.",
      "Boil a ladleful of cooking liquid until slightly reduced and drizzle lightly over the chicken."
    ],
    tip: "Keep the skin intact and the simmer gentle for even color. Serve extra sauce separately."
  },
  "咖喱鸡": {
    name: "Coconut Chicken Curry",
    steps: [
      "Cut chicken into 3 cm pieces and potatoes and carrots into slightly smaller chunks. Slice the onion.",
      "Brown chicken in hot oil and push aside. Gently fry onion, ginger, garlic and curry powder until fragrant.",
      "Add potatoes, carrots, salt and water. Cover and simmer for about 20 minutes, stirring along the bottom occasionally.",
      "When the potatoes are tender and the chicken reaches 74°C, stir in coconut milk. Simmer gently until the sauce coats a spoon."
    ],
    tip: "Avoid scorching the spices. Mash a couple of potato pieces for a thicker sauce."
  },
  "西兰花牛肉": {
    name: "Beef and Broccoli",
    steps: [
      "Slice beef 2–3 mm thick across the grain. Rub in light soy, half the starch and a spoonful of water, then oil. Rest for 10 minutes and cut broccoli into florets.",
      "Blanch broccoli for about a minute, starting sliced stems 20–30 seconds earlier. Drain and mix oyster sauce with the remaining starch and a little water.",
      "Sear beef in a single layer in a hot wok and remove as it changes color. Sauté ginger and garlic, then toss in broccoli.",
      "Return beef and cook through. Stir the sauce again, pour it in and toss to coat each floret lightly."
    ],
    tip: "Peel thick stems and slice thinly. Thorough draining helps the sauce cling."
  },
  "黑椒牛柳": {
    name: "Black Pepper Beef",
    steps: [
      "Cut beef across the grain into thick strips. Marinate with half the light soy, starch, water and oil. Slice onion and pepper into strips.",
      "Coarsely crush the peppercorns with the flat of a knife. Allow enough room in the wok to sear the beef in batches.",
      "Mix the remaining light soy with oyster sauce, sugar, half the pepper and two spoonfuls of water. Sear the beef in a single layer until browned outside and remove.",
      "Sauté sliced garlic and onion, then add bell pepper. Return the beef with the sauce and stir-fry over high heat until cooked.",
      "Once glazed, grind over the remaining pepper and serve. Add a spoonful of hot water if the sauce gets too thick."
    ],
    tip: "Even strips cook quickly. Adding freshly ground pepper twice gives both depth and aroma."
  },
  "蚝油牛肉": {
    name: "Oyster Sauce Beef",
    steps: [
      "Thinly slice beef across the grain. Work in light soy, wine, half the starch and a splash of water, then a few drops of oil. Slice the scallion diagonally.",
      "Mix oyster sauce, sugar and remaining starch with three spoonfuls of water. Sear beef in hot oil until the outside changes color and remove.",
      "Fry sliced ginger and scallion whites. Return beef and cook through. Add the stirred sauce and toss quickly with scallion greens."
    ],
    tip: "Dilute the oyster sauce before it hits the hot wok. Serve as soon as it coats the beef."
  },
  "清蒸鲈鱼": {
    name: "Cantonese Steamed Sea Bass",
    steps: [
      "Scale and gut a 450 g bass, remove the gills and clean the cavity. Pat dry and score the thick flesh shallowly.",
      "Lay the fish on scallion lengths and ginger slices. Steam over boiling water on high for 9–12 minutes.",
      "Remove when the thickest part reaches 63°C and flakes easily. Discard the steaming juices and cooked aromatics.",
      "Top with freshly shredded ginger and scallions. Pour seasoned soy around the plate and drizzle hot oil over the aromatics."
    ],
    tip: "Cooking time depends on thickness. For larger groups, steam similar-sized fish on separate plates."
  },
  "豉汁炒花甲": {
    name: "Black Bean Clams",
    steps: [
      "Scrub live, purged clams and discard damaged shells or those that stay open when tapped. Chop the black beans.",
      "Boil clams for 3–5 minutes after opening. Discard unopened shells. Let the broth settle for 2 minutes and strain a little.",
      "Fry ginger, garlic, black beans and pepper in hot oil. Splash in cooking wine, strained broth and a little light soy.",
      "Thicken lightly with starch slurry. Add clams and scallions and toss over high heat until the sauce clings to the shells."
    ],
    tip: "Taste the salty broth before adding soy. Line a fine sieve with filter paper to catch grit."
  },
  "荷兰豆炒虾仁": {
    name: "Shrimp with Snow Peas",
    steps: [
      "Devein and dry shrimp. Toss with pepper, half the salt and starch. String both sides of the snow peas.",
      "Blanch the peas until cooked and drain. Thinly slice ginger and garlic.",
      "Fry the aromatics in hot oil. Spread out the shrimp, turn once the color rises halfway up the sides and cook until opaque throughout.",
      "Add peas and remaining salt. Splash a little hot water around the edge and toss quickly to glaze."
    ],
    tip: "Dry shrimp before coating them. A thin film of starch is enough."
  },
  "姜葱蒸三文鱼": {
    name: "Ginger Scallion Salmon",
    steps: [
      "Remove pin bones, pat the fish dry and cut into evenly thick portions. Shred ginger and scallion greens and cut the whites into lengths.",
      "Lay fish on the scallion whites with half the ginger. Steam over boiling water on medium-high for about 8 minutes to 63°C in the center.",
      "Drain excess liquid and add light soy and sesame oil. Top with remaining ginger and scallion greens and drizzle with hot oil."
    ],
    tip: "Allow extra time for thick pieces. Remove promptly as residual heat continues cooking the fish."
  },
  "腰果虾仁": {
    name: "Cashew Shrimp",
    steps: [
      "Devein and dry shrimp, then mix with half the salt, pepper and half the starch. Seed the cucumber and dice into 1 cm cubes.",
      "Dry-toast cashews over low heat until crisp and set aside. Mix remaining salt and starch with two spoonfuls of water.",
      "Sauté sliced ginger and scallion whites in oil. Cook shrimp until opaque throughout, toss in cucumber and stir in the slurry in two additions.",
      "Turn off the heat, fold in cashews and scallion greens and serve immediately."
    ],
    tip: "Keep cashews out of the sauce until the end. Reduce the salt for salted nuts."
  },
  "葱油拌面": {
    name: "Scallion Oil Noodles",
    steps: [
      "Dry and cut scallions into long pieces, separating whites and greens. Start sliced ginger and whites in cold oil and infuse over low heat.",
      "Add the greens and remove when the edges turn golden. Take the oil off the heat and cool slightly before adding premixed soy sauces and sugar. Simmer gently until dissolved.",
      "Boil noodles separately, drain well and toss hot with the seasoned oil in stages. Top with crisp scallions and loosen with noodle water if needed."
    ],
    tip: "Remove scallions a shade early as they keep browning. Cool the oil a little before adding soy."
  },
  "干炒牛河": {
    name: "Beef Chow Fun",
    steps: [
      "Slice beef across the grain and season with light soy, starch, water and oil. Gently separate rice noodles and mix soy sauces with sugar.",
      "Stir-fry beef in hot oil until cooked and remove. Cook sliced onion and bean sprouts, then lift out and drain.",
      "Spread noodles in a lightly oiled wok and sear briefly before turning. Pour the sauce around the rim and lift with chopsticks and a spatula.",
      "Return the beef, onion and sprouts. Add yellow chives cut into 5 cm lengths and toss over high heat."
    ],
    tip: "Lift fresh noodles from below to keep them intact. Cook one or two servings per batch."
  },
  "鸡丝粥": {
    name: "Shredded Chicken Congee",
    steps: [
      "Rinse the rice and add to boiling water. Return to a boil, then simmer with the lid ajar, stirring the bottom occasionally. 【要点】Watch for foaming during the first 10 minutes.",
      "Shred chicken breast and season with half the salt, pepper, starch and a little water. Shred ginger finely.",
      "When the grains have bloomed and the porridge is smooth, add ginger. Raise to medium heat and stir in separated chicken strands. Cook to 74°C.",
      "Adjust with remaining salt. Turn off the heat and finish with sesame oil and scallions."
    ],
    tip: "Thin thick congee with boiling water before adding the chicken to keep the strands separate."
  },
  "拍黄瓜": {
    name: "Smashed Cucumber Salad",
    steps: [
      "Wash, dry and trim the cucumbers. Crack gently with the flat of a knife and cut diagonally into chunks.",
      "Toss with salt, rest for 5 minutes and drain. Crush garlic and slice fresh chili into rings.",
      "Combine garlic, sugar, vinegar, light soy and sesame oil. Toss just before serving and finish with chili and toasted sesame."
    ],
    tip: "Stop smashing as soon as the skin cracks. Chilled cucumbers stay crisp."
  },
  "蒜蓉西兰花": {
    name: "Garlic Broccoli",
    steps: [
      "Cut the broccoli into even florets, peel and slice stems 2 mm thick and rinse. Mince garlic finely.",
      "Warm two-thirds of the garlic in oil until translucent. Add just under half a bowl of hot water and salt and boil for 30 seconds.",
      "Add stems first, then florets. Cover and simmer for about 3 minutes until cooked. Uncover, add remaining garlic and toss until excess water evaporates."
    ],
    tip: "Add water before the garlic browns for a fresher flavor. Cut similar-sized florets for even cooking."
  },
  "香菇油菜": {
    name: "Shiitake and Bok Choy",
    steps: [
      "Split and rinse the bok choy bases. Stem and score the mushrooms lightly. Blanch the stems first, then submerge the leaves until cooked. Drain and arrange around a plate.",
      "Fry ginger and garlic in hot oil, then brown the mushrooms at the edges. Add oyster sauce, light soy and a little under half a bowl of water.",
      "Cover and simmer for 5–8 minutes until tender. Thicken lightly with starch slurry and spoon mushrooms and sauce into the center of the greens."
    ],
    tip: "Rinse grit from between the stems. Add sauce just before serving to keep the leaves green."
  },
  "白灼芥蓝": {
    name: "Chinese Broccoli in Oyster Sauce",
    steps: [
      "Trim woody ends, peel and split thick stems lengthwise. Finely shred the ginger.",
      "Add a little oil to boiling water. Hold the leaves above the water and blanch the stems first for about 40 seconds. Submerge the greens and cook until crisp-tender, then drain and plate.",
      "Fry ginger in remaining oil and add oyster sauce, light soy, sugar and two spoonfuls of hot water. Pour over the greens when the sauce bubbles."
    ],
    tip: "Split thick stems for even cooking. Serve sauce on the side to control the seasoning."
  },
  "蒜蓉蒸茄子": {
    name: "Steamed Garlic Eggplant",
    steps: [
      "Cut unpeeled eggplant into long strips. Steam over boiling water on high for 8–12 minutes until easily pierced.",
      "Drain the plate and cool slightly. Tear thick strips open and arrange cut side up. Combine light soy, vinegar and sugar.",
      "Gently fry minced garlic and chili in oil. Cool briefly off the heat, stir in the sauce and spoon over the eggplant. Scatter with scallions and rest for 2 minutes."
    ],
    tip: "Face the cut surfaces up to catch the dressing. Avoid squeezing the tender flesh."
  },
  "清炒上海青": {
    name: "Stir-Fried Bok Choy",
    steps: [
      "Separate, wash and dry the leaves. Split thick stems lengthwise and keep them apart from the greens. Slice ginger and garlic.",
      "Fry the aromatics in a hot oiled wok. Toss in stems for about a minute and splash a spoonful of hot water around the rim.",
      "Add greens and stir-fry over high heat until the stems turn translucent and the leaves wilt. Season with salt and serve immediately."
    ],
    tip: "Dry the leaves and cook small batches to keep the wok hot."
  },
  "蒜蓉菜心": {
    name: "Garlic Choy Sum",
    steps: [
      "Trim tough stems and cut into 4–5 cm lengths. Separate stems and leaves and mince garlic.",
      "Fry half the garlic in hot oil until fragrant. Add stems and a splash of hot water, cover and cook for about a minute.",
      "Add tender leaves and remaining garlic. Stir-fry over high heat until the stems are tender and the leaves wilt. Toss with salt."
    ],
    tip: "Split thicker stems lengthwise. Cook the second addition of garlic until it loses its raw edge."
  },
  "手撕包菜": {
    name: "Wok-Fried Torn Cabbage",
    steps: [
      "Wash and dry cabbage, tear into large bites and thinly slice thick ribs on the diagonal. Crush garlic and snip dried chilies.",
      "Gently infuse oil with Sichuan peppercorns and remove them. Fry garlic and chilies until lightly colored.",
      "Turn the heat to high. Add ribs first, then leaves, tossing until the edges char lightly. Season with light soy and salt and splash vinegar around the rim before serving."
    ],
    tip: "Add vinegar last for aroma. Fry in batches so the cabbage stays crisp."
  },
  "酸辣土豆丝": {
    name: "Hot and Sour Potato Strips",
    steps: [
      "Peel potatoes and slice into 2 mm matchsticks. Rinse twice to remove starch and drain. Shred green pepper and slice garlic.",
      "Fry garlic and chilies in hot oil. Stir-fry potatoes over high heat and add half the vinegar.",
      "When the strips turn translucent, add green pepper. Fry until cooked but crisp, season with salt and toss with the remaining vinegar just before serving."
    ],
    tip: "Rinsing helps prevent sticking. Serve with a smaller portion of rice if desired."
  },
  "地三鲜": {
    name: "Di San Xian",
    steps: [
      "Chunk potatoes and eggplant and tear green pepper into pieces. Steam the potatoes until easily pierced and spread out to dry.",
      "Dust eggplant lightly with half the starch and pan-fry in batches until soft. Brown potatoes and blister peppers separately.",
      "Mix soy sauces, sugar and remaining starch with a little under half a bowl of water. Fry scallion and half the garlic, stir the sauce again and bring to a boil.",
      "Return the three vegetables and toss until the sauce clings. Add remaining garlic and fry until fragrant."
    ],
    tip: "Steaming the potatoes first reduces the oil needed. Check that the eggplant is soft inside."
  },
  "干煸四季豆": {
    name: "Sichuan Dry-Fried Green Beans",
    steps: [
      "Trim and string the beans, snap into lengths and rinse. Boil for about 10 minutes or until fully cooked, then drain.",
      "Pan-fry in oil over medium heat, turning until the skins wrinkle. Set aside.",
      "Gently fry Sichuan peppercorns, chilies, ginger and garlic in the remaining oil. Return beans, season with light soy and salt and toss until dry."
    ],
    tip: "This version leaves out the pork. Allow longer for thick beans and check that they are cooked right through."
  },
  "香菇豆腐煲": {
    name: "Braised Tofu with Shiitakes",
    steps: [
      "Slice tofu 1 cm thick, pat dry and pan-fry until golden on both sides. Thickly slice the mushrooms and blanch halved bok choy.",
      "Sauté ginger, garlic and scallion whites. Lightly brown the mushrooms and add water, light soy and oyster sauce. Bring to a boil.",
      "Place tofu in a clay pot, pour over the mushroom sauce and simmer for 8–10 minutes.",
      "Add thin starch slurry and gently swirl the pot. Arrange the greens and finish with scallion tops."
    ],
    tip: "A covered skillet also works. Let a crust form before flipping the tofu."
  },
  "虾仁滑蛋": {
    name: "Silky Eggs with Shrimp",
    steps: [
      "Devein and dry shrimp and season with salt, pepper and half the starch. Dissolve remaining starch in a spoonful of water and beat with eggs, scallions and salt.",
      "Sear shrimp in a little oil until opaque throughout and set aside.",
      "Add more oil and reduce to medium-low. Pour in eggs and push each set layer gently toward the center.",
      "Fold the shrimp back in and continue pushing until no liquid egg remains. Plate immediately."
    ],
    tip: "Tilt the pan so uncooked egg flows underneath and the curds stay large."
  },
  "水蒸蛋": {
    name: "Steamed Egg Custard",
    steps: [
      "Gently beat eggs with salt. Add warm water equal to about 1.5 times the weight of the shelled eggs and stir in one direction.",
      "Strain into a wide shallow bowl, skim off foam and cover with a heatproof plate.",
      "Steam over medium-low heat for about 12 minutes until fully set in the center. Recheck after 2 more minutes if needed. Finish with light soy, sesame oil and scallions."
    ],
    tip: "Divide larger batches among shallow bowls of equal depth for even steaming."
  },
  "番茄豆腐汤": {
    name: "Tomato Tofu Soup",
    steps: [
      "Chop half the tomatoes finely and cut the rest into chunks. Cut tofu into 2 cm cubes.",
      "Sauté sliced ginger in a little oil. Cook chopped tomato with half the salt until thick and juicy. Add water and boil for 2 minutes.",
      "Slip in the tomato chunks and tofu. Simmer gently for about 6 minutes, adjust with salt and white pepper and finish with scallions."
    ],
    tip: "Use ripe tomatoes. Cooking them in two stages gives both a rich broth and tender pieces."
  },
  "菠菜豆腐汤": {
    name: "Spinach Tofu Soup",
    steps: [
      "Wash the spinach, blanch for 30 seconds, drain and cut into lengths. Cube the tofu.",
      "Boil fresh water with shredded ginger. Add tofu, simmer gently for 4 minutes and season with salt.",
      "Return spinach and turn off the heat as the soup boils again. Finish with white pepper and sesame oil."
    ],
    tip: "Add spinach last to keep it green. Move tofu gently with the back of a spoon."
  },
  "西湖牛肉羹": {
    name: "West Lake Beef Soup",
    steps: [
      "Finely dice shiitakes and mince ginger. Loosen ground beef with cold water in two additions. Beat egg white and make a separate cold starch slurry.",
      "Simmer ginger and mushrooms in water for 5 minutes. Lower the heat and stir in beef gradually, breaking up clumps. Cook to 71°C and skim.",
      "Season with salt and pepper. Stir in the slurry in two or three additions until the soup coats a spoon.",
      "Over low heat pour egg white down the back of a spoon. Pause, then stir gently until the strands are cooked. Add cilantro and sesame oil."
    ],
    tip: "Thicken before adding the white so the ribbons stay suspended. Save the yolk for fried rice."
  },
  "紫菜蛋花汤": {
    name: "Seaweed Egg Drop Soup",
    steps: [
      "Tear dried seaweed and rinse as directed on the package. Beat eggs until smooth and shred ginger finely.",
      "Boil the water with ginger, add seaweed and cook for 2 minutes. Season with salt and pepper.",
      "Reduce to a simmer and drizzle in a fine stream of egg. Wait a few seconds and gently stir until cooked. Add sesame oil and scallions."
    ],
    tip: "Stir slowly for broad ribbons or stir continuously as you pour for finer threads."
  },
  "鸡蓉玉米羹": {
    name: "Chicken and Corn Soup",
    steps: [
      "Finely mince chicken breast and loosen with cold water. Crush half the corn, keep the rest whole and beat the egg.",
      "Simmer corn and minced ginger in water for about 8 minutes. Turn to low and gradually stir in chicken until thoroughly cooked.",
      "Season with salt and pepper and stir in a starch slurry until thickened. Drizzle egg in circles over low heat, cook the ribbons through and add sesame oil."
    ],
    tip: "Loosening the chicken first prevents lumps. Sweet corn needs no extra sugar."
  },
  "酸辣汤": {
    name: "Hot and Sour Soup",
    steps: [
      "Soak and rinse wood ears, then cut into fine strips with shiitakes, cooked bamboo shoots and tofu. Blend vinegar and white pepper in a bowl.",
      "Boil mushrooms, wood ears and bamboo for about 6 minutes. Add tofu, soy and salt and gently simmer until cooked.",
      "Thicken lightly with starch slurry. Once bubbling, reduce the heat, stream in beaten egg and stir gently until cooked.",
      "Off the heat, loosen the vinegar and pepper with a spoonful of broth and stir into the soup. Add scallions and sesame oil."
    ],
    tip: "Add half the vinegar and white pepper first, taste and adjust just before serving."
  },
  "糙米饭": {
    name: "Steamed Brown Rice",
    steps: [
      "Rinse brown rice gently and drain. Add water to the brown rice mark on your cooker or use the recipe amount.",
      "Soak in the refrigerator for 2 hours unless the cooker includes a soak cycle.",
      "Cook on the brown rice setting. Rest covered for 10 minutes and fluff from the bottom. If dry, add one or two spoonfuls of hot water."
    ],
    tip: "Brown rice takes more water and time than white. For a half-and-half mix, use the mixed rice setting and water level."
  },
  "香菇鸡肉煲仔饭": {
    name: "Chicken and Mushroom Clay Pot Rice",
    steps: [
      "Rinse rice and soak in the measured water for 20 minutes. Dice chicken thigh into 1.5 cm pieces and refrigerate with ginger, half the light soy, oyster sauce and starch.",
      "Stir-fry chicken and sliced mushrooms in a little oil until the chicken reaches 74°C. Blanch greens separately.",
      "Oil a flameproof clay pot and add rice with its soaking water. Boil over medium heat, then reduce to low. When the rice surface emerges, add chicken and mushrooms and cover for about 10 minutes.",
      "Once tender, rest off the heat for 5 minutes. Add greens, remaining soy and scallions and mix."
    ],
    tip: "Keep the heat even. Alternatively, lay the cooked chicken and mushrooms over rice near the end of a rice cooker cycle."
  },
  "蒸红薯": {
    name: "Steamed Sweet Potatoes",
    steps: [
      "Scrub sweet potatoes of similar thickness and trim the ends. Split very thick ones lengthwise.",
      "Bring plenty of water to a boil below the steamer. Space the potatoes apart and steam over medium-high heat for 25–35 minutes.",
      "Check the thickest part with a chopstick and extend in 5-minute intervals until it slips through easily. Rest covered for 2–3 minutes and cool slightly."
    ],
    tip: "Steaming whole with the skin on preserves sweetness. Serve smaller portions alongside rice."
  },
  "陈皮红豆沙": {
    name: "Red Bean and Tangerine Soup",
    steps: [
      "Rinse adzuki beans, soak in the refrigerator for 4 hours and drain. Soften dried tangerine peel in water, scrape off some white pith and shred finely.",
      "Boil beans in water for 10 minutes. Simmer gently for about an hour, stirring the bottom and topping up with boiling water as needed.",
      "Once the beans split, add the peel and simmer for 15 minutes. Mash about a third of the beans with a ladle of broth and stir back in.",
      "When centers are completely soft, stir in rock sugar until dissolved."
    ],
    tip: "Too much peel can taste bitter. Leave some beans whole for texture."
  },
  "黑芝麻汤圆": {
    name: "Black Sesame Tangyuan",
    steps: [
      "Grind toasted sesame and sugar finely, mix with melted butter and chill until firm. Roll into equal balls.",
      "Gradually knead warm water into glutinous rice flour, holding back a fifth initially. When soft and smooth, divide into one piece per filling ball and cover with a damp cloth.",
      "Cup each piece around a filling ball, pinch closed and roll smooth. Boil plenty of extra water with ginger and rock sugar.",
      "Add dumplings and stir gently to prevent sticking. Simmer over medium heat for 2–3 minutes after they float. Cut one open to check for raw flour."
    ],
    tip: "The listed water is for the dough. Knead with damp hands if it cracks and keep the filling cold while shaping. The centers will be hot."
  },
  "香煎三文鱼": {
    name: "Pan-Seared Salmon",
    steps: [
      "Remove pin bones, pat the salmon dry and season with salt and black pepper.",
      "Heat oil over medium and lay the salmon skin side down. Press gently at first to prevent curling and cook until crisp.",
      "Flip, reduce to medium-low and add butter. Baste until the center reaches 63°C and transfer to a plate.",
      "Finish with lemon juice and optional dill just before serving."
    ],
    tip: "Add lemon at the last moment to keep the skin crisp. Use lower heat for thick fillets."
  },
  "蒜香黄油蘑菇": {
    name: "Garlic Butter Mushrooms",
    steps: [
      "Clean and dry the mushrooms. Halve small ones and quarter larger ones. Chop garlic and parsley separately.",
      "Heat olive oil in a wide pan and spread mushrooms cut side down. Leave for 1–2 minutes until golden, then turn and cook off the moisture.",
      "Reduce to medium-low. Add butter and garlic and toss until the mushrooms are tender and the garlic fragrant.",
      "Season with salt and pepper and fold in parsley off the heat."
    ],
    tip: "Brown mushrooms in batches to prevent steaming. Add garlic toward the end to avoid scorching."
  },
  "番茄罗勒烤面包": {
    name: "Tomato Basil Bruschetta",
    steps: [
      "Halve ripe, firm tomatoes and scoop out watery seeds. Rinse basil and dry on paper towels.",
      "Core and dice the tomatoes. Salt lightly and drain in a sieve for 5 minutes.",
      "Slice baguette thickly on the diagonal, brush with oil and toast at 200°C for 5–7 minutes. Rub the hot toast with a cut garlic clove.",
      "Toss tomatoes with freshly torn basil, remaining oil and black pepper. Spoon onto the toast just before serving."
    ],
    tip: "Keep the tomatoes and toast separate until ready to serve."
  },
  "卡普里沙拉": {
    name: "Caprese Salad",
    steps: [
      "Drain mozzarella for 5 minutes and pat dry. Core tomatoes and slice both into rounds about 5 mm thick.",
      "Alternate overlapping slices of tomato and mozzarella, tucking fresh basil between them.",
      "Drizzle with extra virgin olive oil and finish with sea salt and freshly ground black pepper just before serving."
    ],
    tip: "Fresh mozzarella packed in whey or brine gives a soft, creamy texture."
  },
  "希腊沙拉": {
    name: "Greek Salad",
    steps: [
      "Thinly slice onion into rings, soak in cold water for 5 minutes and drain. Cut cucumber, tomato and bell pepper into chunks and pit the olives.",
      "Whisk red wine vinegar with oregano and black pepper. Drizzle in olive oil while whisking.",
      "Toss the vegetables and olives lightly in the dressing. Plate and top with a thick piece of feta, breaking it up slightly."
    ],
    tip: "Taste before salting as feta and olives both add salt."
  },
  "凯撒沙拉": {
    name: "Caesar Salad",
    steps: [
      "Wash and spin the romaine dry. Tear into bite-size pieces and chill. Cube the baguette and crush garlic.",
      "Infuse oil with garlic, then remove the garlic. Toast 1.5 cm bread cubes over low heat until golden on all sides and cool in a single layer.",
      "Coat the sides of a bowl with Caesar dressing and toss in romaine and half the cheese. Top with croutons, remaining shaved cheese and black pepper."
    ],
    tip: "Cool croutons completely. Check bottled dressing for fish, egg and dairy if relevant."
  },
  "华尔道夫沙拉": {
    name: "Waldorf Salad",
    steps: [
      "Dry-toast walnuts gently, cool and chop coarsely. Halve and seed grapes. Remove tough strings from celery and slice thinly.",
      "Core and dice unpeeled apple and immediately toss with half the lemon juice. Whisk yogurt, mayonnaise, honey, salt and remaining juice together.",
      "Fold the fruit and celery into the dressing. Spoon onto clean, dry lettuce leaves and sprinkle with toasted walnuts."
    ],
    tip: "Chill the dressed fruit ahead if needed. Add walnuts at the table to keep them crisp."
  },
  "蒜香黄油虾": {
    name: "Garlic Butter Shrimp",
    steps: [
      "Devein shrimp, pat dry and season lightly with salt and pepper. Mince garlic and chop parsley.",
      "Heat olive oil in a wide skillet and spread shrimp in a single layer. Sear about a minute per side, turning when halfway opaque.",
      "Lower to medium-low, add butter and garlic and swirl to coat. Once the centers are fully opaque, take off the heat and add lemon juice and parsley."
    ],
    tip: "Use batches for a large quantity. Add garlic after the shrimp to keep it from burning."
  },
  "法式洋葱汤": {
    name: "French Onion Soup",
    steps: [
      "Slice onions lengthwise about 3 mm thick. Melt butter in a heavy pot and cook onions over medium-low heat for about 40 minutes, stirring often, until deep amber.",
      "Loosen the browned bits with a splash of broth. Add remaining broth, thyme and bay leaf and simmer for 20 minutes.",
      "Toast baguette slices until crisp. Cover with grated cheese and toast again until bubbling.",
      "Remove the herbs, season with pepper and ladle into bowls. Float cheese toast on each serving."
    ],
    tip: "Add a spoonful of water if the onions catch. Toasting the bread separately lets you use ordinary soup bowls."
  },
  "奶油蘑菇汤": {
    name: "Cream of Mushroom Soup",
    steps: [
      "Slice mushrooms 4 mm thick and brown in butter in batches. Reserve a few slices for garnish.",
      "Soften chopped onion, garlic and thyme with the mushrooms. Sprinkle in flour and stir for 1 minute.",
      "Gradually stir in the broth, starting with a quarter. Simmer for 15 minutes, remove from heat and purée with an immersion blender.",
      "Stir in cream and warm gently. Season with salt and pepper and top with reserved mushrooms."
    ],
    tip: "Let moisture evaporate so the mushrooms brown and develop a deeper flavor."
  },
  "番茄罗勒浓汤": {
    name: "Tomato Basil Soup",
    steps: [
      "Cut tomatoes into 2 cm chunks. Gently soften onion and garlic in olive oil. Fry tomato paste for about a minute until brick red.",
      "Add tomatoes and broth and bring to a boil. Simmer gently for 20 minutes until completely soft.",
      "Add half the basil. Off the heat, purée with an immersion blender. Season with salt and pepper, swirl in cream and finish with remaining basil."
    ],
    tip: "Strain for a silkier texture. Keep the heat gentle after adding cream."
  },
  "南瓜浓汤": {
    name: "Creamy Pumpkin Soup",
    steps: [
      "Peel and seed the pumpkin before weighing, then cut into 3 cm cubes. Sauté chopped onion and garlic in olive oil until translucent.",
      "Add pumpkin and broth. Bring to a boil, cover and simmer for 15–20 minutes, stirring halfway, until easily mashed.",
      "Blend off the heat and stir in cream. Season with salt and pepper and scatter with toasted pumpkin seeds."
    ],
    tip: "Reserve some broth to adjust the consistency after blending."
  },
  "意式蔬菜汤": {
    name: "Minestrone",
    steps: [
      "Cut onion, celery and carrot into 5 mm dice and soften gently in oil. Add minced garlic and oregano and cook until fragrant.",
      "Cook chopped tomatoes for 2 minutes, then add broth and simmer for 15 minutes. Stir in short pasta.",
      "Cook for the package time, adding diced zucchini and drained cooked white beans for the last 5 minutes. Heat through and season with salt and pepper."
    ],
    tip: "If saving for later, cook pasta separately and add just before serving so it keeps its bite."
  },
  "柠檬香草烤鸡腿": {
    name: "Lemon Herb Roast Chicken",
    steps: [
      "Heat the oven to 205°C. Pat chicken legs dry. Zest and juice half the lemon and slice the rest.",
      "Mix minced garlic, rosemary, zest, oil, salt and pepper and rub under the skin. Arrange skin side up with lemon slices around the chicken.",
      "Roast for 35–45 minutes until the thickest part away from the bone reaches 74°C. Rest for 5 minutes and finish with the reserved juice."
    ],
    tip: "Keep the skin dry and tuck garlic underneath so the skin crisps and the garlic stays tender."
  },
  "柠檬酸豆煎鸡胸": {
    name: "Chicken Piccata",
    steps: [
      "Slice chicken breast horizontally into 1 cm cutlets and pound to an even thickness. Season with salt and pepper, lightly flour and shake off excess.",
      "Brown both sides in olive oil and remove. Add broth, scrape up browned bits and stir in rinsed capers and lemon juice.",
      "Simmer the chicken gently in the sauce to 74°C and remove. Off the heat, swirl in cold butter, spoon over the cutlets and scatter with parsley."
    ],
    tip: "Use brined caper buds for this Italian dish. Rinse them first to balance the salt."
  },
  "香煎厚切猪排": {
    name: "Pan-Seared Pork Chops",
    steps: [
      "Pat 2 cm boneless chops dry. Snip the fat edge every 2–3 cm and season with salt and pepper.",
      "Heat oil in a heavy skillet. Stand the chops on the fat edge to sear, then lay flat and brown for 2–3 minutes per side.",
      "Lower the heat and baste with crushed garlic, thyme and butter. Remove when the center reaches 63°C and rest at least 3 minutes before slicing."
    ],
    tip: "Insert a thermometer from the side into the thickest part. Snip just through the membrane to prevent curling."
  },
  "勃艮第红酒炖牛肉": {
    name: "Beef Bourguignon",
    steps: [
      "Cut chuck into 4 cm cubes, pat dry and season with salt and pepper. Render bacon in a heavy pot and remove. Brown the beef on all sides in single-layer batches.",
      "Sauté diced onion, carrots, garlic and tomato paste in the same pot. Stir in flour, deglaze with red wine and simmer for a few minutes.",
      "Return beef and bacon, add broth, thyme and bay leaf and cover. Simmer very gently for about 2 hours until fork-tender, stirring after an hour.",
      "Add halved mushrooms and peeled pearl onions for the final 30 minutes. Remove bay leaf and reduce uncovered."
    ],
    tip: "Keep the stew at a bare simmer. For an alcohol-free version, replace wine with the same volume of beef broth and finish with a few drops of vinegar."
  },
  "意式番茄肉丸": {
    name: "Italian Meatballs in Tomato Sauce",
    steps: [
      "Soak breadcrumbs in milk for 5 minutes. Gently combine with ground meat, beaten egg, grated cheese, garlic, parsley, salt and pepper.",
      "Oil your hands and roll 3 cm meatballs. Space 2 cm apart on a tray and bake at 200°C for about 15 minutes.",
      "Warm the tomato sauce and simmer the meatballs in it for 5–10 minutes until the center reaches 71°C."
    ],
    tip: "Mix just until the meat holds together for a tender texture. Keep extra sauce for pasta."
  },
  "柠檬香草烤鳕鱼": {
    name: "Lemon Herb Baked Cod",
    steps: [
      "Heat the oven to 200°C. Remove pin bones and pat cod dry. Divide into even portions and fold thin tails underneath.",
      "Mix olive oil, minced garlic, lemon zest, salt and pepper. Coat the tops and sides and arrange in a shallow baking dish.",
      "Bake for 10–15 minutes until the thickest part reaches 63°C and flakes easily. Finish with parsley and lemon juice."
    ],
    tip: "Thaw frozen fish in the refrigerator and dry thoroughly before baking."
  },
  "香煎扇贝柱": {
    name: "Seared Scallops",
    steps: [
      "Pull off tough side muscles. Blot scallops twice with fresh paper towels and lightly season both sides with salt and pepper.",
      "Heat oil in a wide skillet and space scallops apart. Leave undisturbed for 1–2 minutes and turn when golden and easily released.",
      "Baste with butter and garlic until firm and opaque throughout. Add lemon juice and parsley off the heat."
    ],
    tip: "A dry surface, hot pan and plenty of space help the scallops brown quickly."
  },
  "番茄肉酱意面": {
    name: "Spaghetti Bolognese",
    steps: [
      "Finely dice onion, carrot and celery and soften gently in olive oil. Add ground beef, break it up and brown the edges.",
      "Fry the tomato paste briefly. Add crushed tomatoes, milk, salt and pepper. Simmer for 45 minutes, scraping the bottom every 10 minutes.",
      "Boil pasta separately in salted water. Drain a minute before the suggested time and reserve half a cup of pasta water.",
      "Finish the pasta in the meat sauce, adding a spoonful or two of pasta water to coat. Grate cheese on top."
    ],
    tip: "Add hot water during simmering if the pan gets dry. Keep the sauce thick until tossing with pasta."
  },
  "罗勒青酱意面": {
    name: "Basil Pesto Pasta",
    steps: [
      "Wash and dry basil. Toast pine nuts gently and cool. Pulse with garlic, olive oil and basil in batches, 2–3 seconds at a time.",
      "Stir in grated cheese and lemon juice. Cook pasta in salted boiling water as directed and reserve a cup of cooking water.",
      "Transfer pasta to a large bowl. Loosen pesto with a spoonful of warm cooking water, toss off the heat and add water gradually until smooth."
    ],
    tip: "Keep pesto away from high heat. Short pulses keep the blades cool and the basil bright green."
  },
  "奶油鸡肉宽面": {
    name: "Creamy Chicken Fettuccine",
    steps: [
      "Pound chicken breast evenly, season with salt and pepper and sear in olive oil to 74°C. Rest and slice.",
      "Boil fettuccine in salted water until al dente. Reserve a cup of pasta water.",
      "In the same skillet, melt butter gently and sauté garlic. Add cream and lower the heat as the first bubbles appear.",
      "Toss in pasta. Off the heat, add cheese in three batches with enough pasta water to coat. Top with chicken and parsley."
    ],
    tip: "Finely grate cheese just before using. Leave the sauce a little loose as it thickens on the plate."
  },
  "鲜蘑菇烩饭": {
    name: "Mushroom Risotto",
    steps: [
      "Keep the broth warm in a small pot. Slice mushrooms 5 mm thick, brown in olive oil in batches and set aside.",
      "Soften minced onion in half the butter. Add unrinsed risotto rice and toast over medium heat for about 2 minutes until the edges turn translucent.",
      "Stir in hot broth a ladleful at a time, letting each addition absorb almost completely. Taste after about 18 minutes for a slight bite at the center.",
      "Return the mushrooms. Off the heat stir in remaining butter, cheese and pepper. Taste for salt and serve immediately."
    ],
    tip: "Use only as much broth as needed. The risotto should spread slowly when the plate is shaken."
  },
  "玛格丽特披萨": {
    name: "Margherita Pizza",
    steps: [
      "Preheat the oven and baking tray to 250°C for 30 minutes. Bring risen dough to room temperature and tear and drain the mozzarella.",
      "Combine crushed tomatoes with garlic, salt and half the olive oil. On a floured surface press out the dough from the center, leaving a 2 cm rim. 【要点】Rest for 5 minutes if the dough springs back.",
      "Transfer to a pizza peel, spread sauce thinly and scatter cheese on top. Slide onto the hot tray and bake 8–12 minutes until the base is cooked and the crust browned.",
      "Add fresh basil and remaining oil. Rest on a rack for 1–2 minutes before slicing."
    ],
    tip: "Without a peel, shape directly on a room-temperature metal tray and allow a little extra time for the base."
  },
  "蒜香法棍": {
    name: "Garlic Bread",
    steps: [
      "Soften the butter and blend with crushed garlic, chopped parsley and salt. Preheat the oven to 190°C.",
      "Cut baguette diagonally into 2 cm slices. Spread garlic butter evenly on one side and arrange on a tray.",
      "Bake on the middle rack for about 8 minutes until golden at the edges. For extra crunch, move to the top rack for a final minute. Cool on a rack for a minute."
    ],
    tip: "Watch for pale golden garlic. Leave the center soft for dipping into soup."
  },
  "奶油土豆泥": {
    name: "Creamy Mashed Potatoes",
    steps: [
      "Peel potatoes and cut into even 3 cm chunks. Start in cold water and boil until tender throughout, checking after 15 minutes.",
      "Drain and return to the pot. Shake over low heat for about 30 seconds to steam dry, then mash while hot.",
      "Stir in butter first and add warm milk gradually. Season with salt and pepper and stop mixing when fluffy."
    ],
    tip: "Choose floury potatoes and mash by hand. High-speed blending makes potatoes gluey."
  },
  "迷迭香烤土豆": {
    name: "Rosemary Roast Potatoes",
    steps: [
      "Heat the oven to 220°C. Scrub potatoes, cut into 3 cm chunks and parboil for about 8 minutes until the edges soften.",
      "Drain, steam dry for 1–2 minutes and shake in the colander to roughen the edges. Toss with olive oil, salt and pepper and arrange cut side down.",
      "Roast for 20 minutes and turn. Add crushed unpeeled garlic and rosemary and roast about 15 minutes longer until golden and crisp."
    ],
    tip: "Space pieces apart so steam escapes. Add fresh rosemary later to prevent burning."
  },
  "蒜烤芦笋": {
    name: "Garlic Roasted Asparagus",
    steps: [
      "Preheat the oven to 215°C. Trim woody ends, peel the lower halves of thick spears, rinse and dry.",
      "Toss with olive oil, salt and pepper. Spread in one layer and roast for 7 minutes.",
      "Toss with minced garlic and roast another 3–5 minutes until crisp-tender. Drizzle with lemon juice."
    ],
    tip: "Group spears by thickness and check thin ones early."
  },
  "帕玛森烤西兰花": {
    name: "Parmesan Roasted Broccoli",
    steps: [
      "Preheat the oven to 220°C. Cut broccoli into 4 cm florets, peel and slice thick stems and dry thoroughly after washing.",
      "Season with oil, salt and pepper. Roast flat sides down for 12 minutes, then turn and toss with minced garlic.",
      "Roast 5–8 minutes longer until the edges char slightly and stems soften. Sprinkle the hot broccoli with cheese and add lemon juice."
    ],
    tip: "Leave space between florets. Let residual heat melt the cheese."
  },
  "普罗旺斯炖菜": {
    name: "Ratatouille",
    steps: [
      "Cut eggplant, zucchini and bell pepper into even 2 cm chunks. Brown eggplant and zucchini separately in half the oil in a wide pan and remove.",
      "Soften onion and bell pepper in remaining oil. Add garlic, thyme and chopped tomatoes and simmer until juicy.",
      "Return eggplant and zucchini, season with salt and pepper and cover for 15 minutes. Stir gently halfway, adding hot water if dry. Reduce uncovered and fold in basil."
    ],
    tip: "Browning separately keeps the vegetables intact. Rest until warm to let the flavors mingle."
  },
  "蜂蜜百里香烤胡萝卜": {
    name: "Honey Thyme Carrots",
    steps: [
      "Preheat the oven to 200°C. Scrub the carrots and split thick ones into finger-width strips. Leave small carrots whole.",
      "Toss with olive oil, thyme, salt and black pepper. Spread out and roast for about 18 minutes, turning halfway.",
      "Brush lightly with honey. Roast 5–8 minutes longer until tender and golden and finish with lemon juice."
    ],
    tip: "Apply honey late to prevent burning. These carrots can share the oven with the baked cod."
  },
  "地中海藜麦沙拉": {
    name: "Mediterranean Quinoa Salad",
    steps: [
      "Rinse quinoa in a fine sieve and drain. Bring to a boil with water, cover and simmer for 15 minutes until absorbed. Rest off the heat for 5 minutes.",
      "Fluff with a fork and spread out to cool. Remove watery seeds from cucumber and tomato, dice the flesh and chop parsley.",
      "Whisk lemon juice, salt, pepper and oil. Toss with the warm quinoa in two additions. Cool before folding in vegetables and parsley."
    ],
    tip: "Weigh quinoa dry. For advance prep, pack dressing and vegetables separately and mix just before serving."
  },
  "草莓法式吐司": {
    name: "Strawberry French Toast",
    steps: [
      "Beat eggs, milk, sugar and vanilla in a shallow dish. Rinse, hull and slice strawberries.",
      "Dip each side of the bread for a few seconds and let excess drip off. Melt butter over medium-low heat.",
      "Cook 2–3 minutes per side until the egg is set throughout. Cut diagonally and top with strawberries and a dusting of powdered sugar."
    ],
    tip: "Thick day-old bread holds together well. Dip fresh, soft bread very briefly."
  },
  "美式松饼": {
    name: "Buttermilk Pancakes",
    steps: [
      "Whisk flour, baking powder, sugar and salt together. Separately beat egg with buttermilk and most of the melted, slightly cooled butter.",
      "Fold wet ingredients into dry just until no dry flour remains. Rest for 5 minutes. Preheat a skillet over medium-low heat and lightly coat with remaining butter.",
      "Ladle small pancakes into the skillet. Flip when the edges set and bubbles burst on top. Cook another 1–2 minutes until done in the center and serve with maple syrup."
    ],
    tip: "Small lumps are fine. Let pancakes rise freely after flipping without pressing them down."
  },
  "提拉米苏": {
    name: "Tiramisu",
    steps: [
      "Cool the coffee and stir mascarpone until smooth. Whip chilled cream with sugar to soft peaks. Lighten the cheese with a third of the cream, then fold in the rest in two batches.",
      "Dip ladyfingers briefly in coffee and line a small dish. Spread a layer of mascarpone cream and repeat both layers.",
      "Cover and refrigerate for at least 4 hours. Dust with cocoa before serving and slice with a cold knife, wiping between cuts."
    ],
    tip: "This version omits raw eggs and alcohol. A quick dip is enough as the biscuits soften while chilling."
  },
  "覆盆子意式奶冻": {
    name: "Raspberry Panna Cotta",
    steps: [
      "Sprinkle gelatin evenly over cold water and let bloom for 5 minutes. Heat milk, cream and two-thirds of the sugar gently until steaming. Remove from the heat.",
      "Stir in gelatin and vanilla until completely dissolved. Strain into glasses, cool slightly, cover and refrigerate for at least 4 hours.",
      "Reserve a few raspberries. Cook the rest with remaining sugar and lemon juice until soft and mash to a light sauce. Cool and spoon onto the set cream, then garnish with whole berries."
    ],
    tip: "Avoid boiling after adding gelatin. Dip the base briefly in warm water to unmold."
  },
  "巧克力布朗尼": {
    name: "Chocolate Brownies",
    steps: [
      "Heat the oven to 175°C and line a 12 cm square pan, leaving paper handles. Melt chopped chocolate and butter over warm water and cool slightly. 【要点】Keep the bowl above the water. Remove when mostly melted and stir until smooth.",
      "Whisk egg, sugar and salt until slightly thickened. Mix in the warm chocolate, sift in flour and cocoa and fold until no dry streaks remain.",
      "Spread into the corners and tap the pan twice. Bake 18–23 minutes until set in the center and a skewer comes out with moist crumbs and no wet batter.",
      "Cool in the pan on a rack, lift out by the paper and cut into squares. Wipe the knife between cuts."
    ],
    tip: "When doubling, increase the pan area to maintain the same batter depth. Check doneness rather than relying on time alone."
  },
};
