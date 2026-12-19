// A pin describes the place. The driving destination may instead be a pier,
// trailhead or ticket office. Paired strings are Chinese and English.
const tripDays = [
  {
    title: ['南海滩与装饰艺术街区', 'South Beach & Art Deco'],
    drive: ['在南海滩停好车，沿海滨步道和 Ocean Drive 步行游览。', 'Park once in South Beach and explore on foot along the Beachwalk and Ocean Drive.'],
    places: [
      {
        id: 'south', name: 'South Beach', coords: [25.7775,-80.1302],
        lead: ['踩上南海滩的白沙，找一座最喜欢的彩色救生塔。', 'Walk the white sand in search of your favorite pastel lifeguard tower.'],
        detail: ['从 Lummus Park 穿过棕榈林就能上沙滩。沿着海岸散步，留点时间游泳，或在沙滩排球场边看看当地人打球。', 'Cross the palms at Lummus Park to reach the beach. Leave time for a swim, or take a break by the volleyball courts and watch a local game.'],
        target: 'Lummus Park, Miami Beach, FL', url: 'https://www.miamiandbeaches.com/things-to-do/beaches/south-beach-beaches'
      },
      {
        id: 'artdeco', name: 'Ocean Drive', coords: [25.78031,-80.13076],
        lead: ['沿海洋大道找粉彩酒店、圆弧转角和霓虹招牌。', 'Spot pastel hotels, curved corners and neon signs in the Art Deco district.'],
        detail: ['以 10 街附近的 Art Deco Welcome Center 为起点，看酒店立面上的舷窗和水平线条。想知道这些建筑背后的故事，可以参加当地保护协会的步行导览。', 'Start near the Art Deco Welcome Center at 10th Street. Pick out porthole windows and long horizontal bands on hotel façades, or join a walking tour with the local preservation league.'],
        target: 'Art Deco Welcome Center, 1001 Ocean Drive, Miami Beach, FL', url: 'https://mdpl.org/tours/'
      },
      {
        id: 'pointe', name: 'South Pointe Park', coords: [25.76574,-80.13063],
        lead: ['走到南端公园的栈桥尽头，看邮轮驶过航道。', 'Watch ships pass the pier with the Miami Beach skyline behind you.'],
        detail: ['这里是迈阿密海滩的南端。一侧是大西洋，另一侧能看到 Fisher Island。可以沿防波堤走一小段，或带上野餐垫去草坪乘凉。', 'At the southern tip of Miami Beach, look across the channel to Fisher Island or back up the Atlantic coast. Bring a picnic for the lawn or walk out along the jetty.'],
        target: 'South Pointe Park, 1 Washington Ave, Miami Beach, FL', url: 'https://www.miamiandbeaches.com/l/outdoor-experiences/south-pointe-park/2966'
      }
    ]
  },
  {
    title: ['壁画、古巴咖啡与海湾庄园', 'Murals, Cuban coffee & a bayfront villa'],
    drive: ['三个街区之间开车，各自留出散步时间。想慢慢逛的话，选两站就好。', 'Drive between neighborhoods and walk within each one. Pick two stops for a slower day.'],
    places: [
      {
        id: 'walls', name: 'Wynwood Walls', coords: [25.80102,-80.19938],
        lead: ['在温伍德看巨幅壁画，再逛逛街角的画廊。', 'Take in larger-than-life murals and small galleries around Wynwood.'],
        detail: ['户外博物馆里的作品会轮换，入内需要买票。只想随意拍照的话，NW 2nd Avenue 周边的巷道也有不少公共壁画。', 'The outdoor museum rotates its installations and requires a ticket. For a free ramble with a camera, explore the painted storefronts and side streets off NW 2nd Avenue.'],
        target: 'Wynwood Walls, Miami, FL', url: 'https://www.miamiandbeaches.com/l/arts-and-culture/wynwood-walls/52117'
      },
      {
        id: 'havana', name: 'Little Havana', coords: [25.7657,-80.21945],
        lead: ['在小哈瓦那的街边窗口点杯古巴咖啡，去多米诺公园看牌局。', 'Order a cafecito at a walk-up window and watch a round of dominoes.'],
        detail: ['沿着 Calle Ocho 找彩色公鸡雕塑和老唱片店。午餐可以试试压烤古巴三明治，再把时间留给街边的现场音乐。', 'Look for painted roosters and record shops along Calle Ocho. Try a pressed Cuban sandwich for lunch and listen for live music spilling out onto the street.'],
        target: 'Maximo Gomez Park, Little Havana, Miami, FL', url: 'https://www.miamiandbeaches.com/plan-your-trip/insider-guides/little-havana-guide'
      },
      {
        id: 'vizcaya', name: 'Vizcaya Museum & Gardens', coords: [25.74446,-80.21056],
        lead: ['在维兹卡亚庄园穿过花园，去海边找那艘石雕大船。', 'Explore a waterfront villa, formal gardens and a stone barge in the bay.'],
        detail: ['主楼面向比斯坎湾，花园里藏着小亭、喷泉和几何树篱。这里适合留出一段完整的时间慢慢走，出发前先核对开放日和门票。', 'The main house faces Biscayne Bay. Outside, follow the clipped hedges to fountains and shaded garden rooms. Allow time for both the house and grounds, and check opening days before driving over.'],
        target: 'Vizcaya Museum and Gardens, 3251 S Miami Ave, Miami, FL', url: 'https://vizcaya.org/visit-2/planning-your-visit/'
      }
    ]
  },
  {
    title: ['大沼泽地国家公园', 'Everglades National Park'], park: 'Everglades',
    drive: ['从 Homestead 的 Ernest F. Coe 游客中心一侧入园。三条短步道都在通往 Flamingo 的公路沿线。', 'Use the Homestead entrance near Ernest F. Coe Visitor Center. All three walks are off the main park road toward Flamingo.'],
    places: [
      {
        id:'anhinga', name:'Anhinga Trail', coords:[25.3826,-80.6096],
        lead:['在睡莲和锯草之间找美洲短吻鳄、蛇鹈和白鹭。','Look for alligators, anhingas and egrets among the lily pads.'],
        detail:['从 Royal Palm 游客中心出发，往返约 0.8 英里。木栈道架在湿地上方，适合带望远镜慢慢看水边晒太阳的动物。','This 0.8-mile round trip starts at Royal Palm. Bring binoculars and take your time on the elevated boardwalk, scanning the water’s edge for basking wildlife.'],
        target:'Royal Palm Visitor Center, Everglades National Park, FL', url:'https://www.nps.gov/ever/planyourvisit/anhinga-trail.htm'
      },
      {
        id:'overlook', name:'Pa-hay-okee Overlook', coords:[25.44085,-80.78337],
        lead:['登上观景台，看看一望无际的“草之河”。','Look out across the sweep of the Everglades’ “river of grass.”'],
        detail:['从主入口开约 13 英里，沿约 260 米的环形栈道走到高处。这里视野开阔，尤其适合拍云影掠过锯草湿地的全景。','About 13 miles from the main entrance, a 260-meter loop reaches a raised overlook. Watch cloud shadows move over the sawgrass prairie and try a panoramic shot.'],
        target:'Pa-hay-okee Overlook, Everglades National Park, FL', url:'https://www.nps.gov/ever/planyourvisit/pa-hay-okee-overlook.htm'
      },
      {
        id:'hammock', name:'Mahogany Hammock', coords:[25.32375,-80.83158],
        lead:['从开阔湿地钻进热带硬木林，看古老的桃花心木。','Trade open marsh for a shaded boardwalk through tropical hardwoods.'],
        detail:['距主入口约 20 英里。半英里的木栈道在茂密的树冠下穿行，抬头就能找到附着在树干上的空气凤梨。带好水和防蚊用品。','About 20 miles into the park, a half-mile boardwalk winds under mahogany trees. Look up for air plants clinging to the branches. Pack water and mosquito repellent.'],
        target:'Mahogany Hammock Trail, Everglades National Park, FL', url:'https://www.nps.gov/ever/planyourvisit/mahogany-hammock-trail.htm'
      }
    ]
  },
  {
    title:['比斯坎国家公园','Biscayne National Park'], park:'Biscayne',
    drive:['车停在 Homestead 的游客中心。岸上可以散步，出海建议在海湾游船和潟湖划艇中选一项。','Park at the visitor center in Homestead. Pair the shoreline walk with either a bay cruise or a guided paddle.'],
    places:[
      {
        id:'convoy', name:'Convoy Point', coords:[25.4645,-80.33478],
        lead:['沿着红树林走向栈桥，在岸边就能看见比斯坎湾。','Follow the mangrove shoreline to a jetty overlooking Biscayne Bay.'],
        detail:['到 Dante Fascell 游客中心看展览，沿海湾边的步道走一走。往返约 0.8 英里，即便没订到船，也能在这里近距离看红树林的根系和浅水里的鱼。','Visit the exhibits at Dante Fascell Visitor Center, then take the 0.8-mile round-trip jetty walk. Even without a boat booking you can look for fish among the mangrove roots.'],
        target:'Dante Fascell Visitor Center, 9700 SW 328th St, Homestead, FL', url:'https://www.nps.gov/bisc/planyourvisit/convoy-point-jetty-walk-self-guided.htm'
      },
      {
        id:'boca', name:'Boca Chita Key', coords:[25.5244,-80.1761], transfer:true,
        lead:['乘船横穿海湾，有机会登岛看石砌灯塔。','Look for the stone lighthouse on a cruise across Biscayne Bay.'],
        detail:['从 Homestead 出发的游船根据当天海况选择停靠 Boca Chita、Elliott 或 Adams 岛。若专程去看灯塔，也可以查从 Coconut Grove 出发的专线，两者码头不同。','The Homestead cruise stops at Boca Chita, Elliott or Adams Key depending on conditions. For a trip specifically to the lighthouse, check the dedicated cruise from Coconut Grove. It uses a different dock.'],
        target:'Dante Fascell Visitor Center, 9700 SW 328th St, Homestead, FL', url:'https://www.biscaynenationalparkinstitute.org/island-experiences/heritage-of-biscayne-cruise/', extra:['Coconut Grove 专线','Coconut Grove cruise','https://www.biscaynenationalparkinstitute.org/island-experiences/boca-chita-key-heritage-cruise/']
      },
      {
        id:'lagoon', name:'Jones Lagoon', coords:[25.36928,-80.24339], transfer:true, illustrative:true,
        lead:['跟向导划进红树林围出的浅水潟湖。','Paddle with a guide through shallow water enclosed by mangroves.'],
        detail:['先乘船抵达划艇水域，再换皮划艇或桨板。这条路线需要一定划行经验，预约前看清年龄、体力要求和当天提供的器材。','A boat takes you out to the paddling area. Continue by kayak or paddleboard. Check the operator’s age, experience and equipment requirements for the trip you choose.'],
        target:'Dante Fascell Visitor Center, 9700 SW 328th St, Homestead, FL', url:'https://www.biscaynenationalparkinstitute.org/paddling/jones-lagoon-paddle-eco-adventure/'
      }
    ]
  },
  {
    title:['沿跨海公路开往基韦斯特','The Overseas Highway to Key West'],
    drive:['把南下的 US 1 公路留给这一天。沿途挑一两处停留，抵达 Key West 后停车步行去看日落。','Give the southbound US 1 drive a day of its own. Pick one or two stops along the way, then park in Key West and walk to sunset.'],
    places:[
      {
        id:'bridge', name:'Old Seven Mile Bridge', coords:[24.7071,-81.12458],
        lead:['把车留在马拉松岛一端，走上旧七英里大桥看海。','Walk above the turquoise shallows beside the Overseas Highway.'],
        detail:['新桥通车，旧桥从 Marathon 一端向 Pigeon Key 延伸的路段适合步行或骑车。两边都是海，走到喜欢的角度就可以折返。请在桥头的指定车位停车。','Cars use the newer bridge. The restored stretch of the old bridge from Marathon toward Pigeon Key is for walking and cycling. Use the designated parking area at the bridge approach and turn back whenever you like.'],
        target:'Old Seven Mile Bridge Parking, Marathon, FL', url:'https://visitfloridakeys.com/plan-your-trip/plan-book/itineraries/great-walks/seven-mile-bridge'
      },
      {
        id:'bahia', name:'Bahia Honda State Park', coords:[24.6566,-81.2763],
        lead:['在巴伊亚本田州立公园泡泡海水，眺望旧铁路桥。','Take a swim with the old rail bridge rising over the channel.'],
        detail:['从 US 1 转入公园，Calusa Beach 适合下车伸展和野餐。想多走一段，可以去旧桥观景处，看看两侧不同深浅的蓝色。出发前查看海滩开放情况。','Turn off US 1 for Calusa Beach and a picnic. If you have more time, head for the old bridge overlook to see the water change color on either side. Check beach access before setting out.'],
        target:'Bahia Honda State Park, Big Pine Key, FL', url:'https://visitfloridakeys.com/plan-your-trip/plan-book/itineraries/great-walks/bahia-honda'
      },
      {
        id:'mallory', name:'Mallory Square', coords:[24.55943,-81.8072],
        lead:['到马洛里广场看街头表演，等帆船驶过夕阳。','Join the sunset gathering as sailboats cross the horizon.'],
        detail:['广场位于老城西北角，日落前就有街头艺人和手工艺摊位。把车留在老城停车场，沿海滨散步，天黑后再去 Duval Street 找晚餐。','On the northwest corner of Old Town, performers and craft vendors gather before sunset. Leave the car in an Old Town garage and walk over, then explore Duval Street for dinner.'],
        target:'Mallory Square, 400 Wall Street, Key West, FL', url:'https://www.mallorysquare.com/sunset-celebration/'
      }
    ]
  },
  {
    title:['珊瑚礁、双人跳伞与老城','Reef, freefall & Old Town'],
    drive:['浮潜和跳伞建议二选一，另留时间逛老城。跳伞在 Sugarloaf Key，也可以安排在返程途中。','Choose snorkeling or a tandem jump, then leave time for Old Town. The drop zone on Sugarloaf Key also works as a return-drive stop.'],
    places:[
      {
        id:'snorkel', name:'Key West Reef Snorkeling', coords:[24.55742,-81.808], illustrative:true,
        lead:['坐双体船出海，在珊瑚礁上方寻找热带鱼群。','Sail out by catamaran to snorkel above a coral reef.'],
        detail:['可以选半日浮潜团。地图标出的是 Fury 的 Front Street 集合点，实际登船地点以订单为准。当天去哪片礁区由海况决定，预留一点改期的余地。','A half-day trip leaves room for Old Town. The pin is Fury’s Front Street meeting point. Confirm your departure pier on the booking, as the reef site and outings depend on sea conditions.'],
        target:'Fury Water Adventures, 241 Front Street, Key West, FL', url:'https://www.furycat.com/key-west/snorkeling'
      },
      {
        id:'jump', name:'Skydive Key West', coords:[24.64875,-81.57981], illustrative:true,
        lead:['和教练一起双人跳伞，从空中看群岛与浅滩。','Take in the patchwork of islands and sandbars on a tandem skydive.'],
        detail:['集合点在 Sugarloaf Key 的小机场，离基韦斯特老城还有一段车程。提前看运营方的年龄、体重与健康条件，给天气等待留出时间，别紧接着订船。','The drop zone is at a small airport on Sugarloaf Key, outside Old Town. Check the operator’s age, weight and health requirements and leave a buffer for weather delays before making other bookings.'],
        target:'Skydive Key West, 5 Bat Tower Rd, Sugarloaf Key, FL', url:'https://skydivekeywest.com/tandem-skydiving/'
      },
      {
        id:'hemingway', name:'Hemingway Home', coords:[24.55116,-81.80016],
        lead:['走进海明威故居，看看写作室和花园里的多趾猫。','Visit Hemingway’s writing studio and meet the garden’s many-toed cats.'],
        detail:['在 Whitehead Street 的老宅看看作家的日常生活，沿花园散步。这里与 Key West 灯塔隔街相望，步行就能到 Duval Street，不必为每一站挪车。','Explore the rooms and gardens of the author’s Whitehead Street home. Key West Lighthouse is across the street, and Duval Street is an easy walk from here.'],
        target:'The Hemingway Home and Museum, 907 Whitehead St, Key West, FL', url:'https://www.hemingwayhome.com/'
      }
    ]
  },
  {
    title:['干龟岛国家公园','Dry Tortugas National Park'], park:'Dry Tortugas', optional:true,
    drive:['多留一天就从 Key West 出海。岛上没有公路相连，渡轮往返要留一整天。若当天要开回迈阿密，建议跳过这趟。','With an extra day, head offshore from Key West. There is no road to the islands. Reserve a full day for the ferry and skip this option if you need to drive back to Miami that day.'],
    places:[
      {
        id:'tortugas', name:'Dry Tortugas', coords:[24.56148,-81.80064], transfer:true,
        lead:['提前订好渡轮或水上飞机，去基韦斯特以西约 70 英里的海岛。','Reach the islands nearly 70 miles west of Key West by ferry or seaplane.'],
        detail:['地图标记和驾车导航指向 Yankee Freedom 渡轮码头，车可以留在 Grinnell Street 的停车楼。若选水上飞机，要按订单前往 Key West 机场，两个出发点不同。','The pin and driving directions lead to the Yankee Freedom ferry terminal. The Grinnell Street garage is nearby. Seaplanes leave from Key West airport instead, so use the check-in instructions on your booking.'],
        target:'Key West Ferry Terminal, 100 Grinnell St, Key West, FL', url:'https://www.nps.gov/drto/planyourvisit/guidedtours.htm', extra:['渡轮停车与登船','Ferry parking & check-in','https://www.drytortugas.com/parking-departure/']
      },
      {
        id:'fort', name:'Fort Jefferson', coords:[24.6285,-82.8731], transfer:true,
        lead:['穿过杰斐逊堡的红砖拱廊，看海水环绕的六角要塞。','Explore the brick archways of a six-sided fort surrounded by sea.'],
        detail:['在 Garden Key 上岸后，可以参加讲解或自己逛庭院和拱廊。岛上遮阴有限，带足饮水和防晒用品，先记好返程集合时间。','Once ashore on Garden Key, take a tour or explore the courtyard and casemates on your own. Bring drinking water and sun protection, and note the return boarding time before setting off.'],
        target:'Key West Ferry Terminal, 100 Grinnell St, Key West, FL', url:'https://www.nps.gov/drto/planyourvisit/garden-key.htm'
      },
      {
        id:'garden', name:'Garden Key Beaches', coords:[24.62696,-82.87416], transfer:true,
        lead:['在堡垒旁的白沙滩休息，或从岸边下水浮潜。','Cool off on white sand or snorkel from shore beside the fort.'],
        detail:['和杰斐逊堡在同一座岛，不用再转船。到岛后先问护林员当天适合下水的区域，避开码头和船道。只想放空的话，带张浴巾在沙滩看海就很好。','The beaches share the island with Fort Jefferson, so there is no extra boat transfer. Ask rangers about conditions and designated swim areas, clear of docks and boat channels, or find a quiet spot on the sand.'],
        target:'Key West Ferry Terminal, 100 Grinnell St, Key West, FL', url:'https://www.nps.gov/drto/planyourvisit/swimming-snorkeling-and-diving.htm'
      }
    ]
  }
];
