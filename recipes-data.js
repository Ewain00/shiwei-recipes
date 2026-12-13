/*
 * 拾味扩展菜谱资源
 * 数据由拾味编辑整理，采用原创描述，不复制第三方菜谱平台正文。
 * 字段与 index.html 中的基础菜谱保持一致，方便后续迁移到数据库或接口。
 */
window.SHIWEI_EXTRA_RECIPES = [
  {
    id: "chive-egg",
    title: "韭菜炒鸡蛋",
    subtitle: "韭菜鲜香、鸡蛋柔软，十分钟就能上桌的家常快手菜。",
    emoji: "🌿",
    visual: "#e4ebd3",
    minutes: 10,
    difficulty: "新手友好",
    calories: 252,
    tags: ["快手", "家常"],
    ingredients: [
      { name: "韭菜", amount: "1 把" },
      { name: "鸡蛋", amount: "3 个" }
    ],
    seasonings: ["食用油", "盐"],
    steps: [
      "韭菜洗净沥干，切成约 3 厘米长的段，鸡蛋加少许盐打散。",
      "锅烧热后放油，倒入蛋液炒至刚凝固，盛出备用。",
      "原锅放韭菜，大火快速翻炒至颜色变深。",
      "倒回鸡蛋，补少许盐，翻匀后立刻出锅。"
    ],
    tip: "韭菜容易出水，洗净后一定沥干，全程大火才能保持香气。"
  },
  {
    id: "onion-egg",
    title: "洋葱炒鸡蛋",
    subtitle: "洋葱炒到微甜，和鸡蛋的醇香组合成很稳妥的一盘家常味。",
    emoji: "🧅",
    visual: "#eadfdc",
    minutes: 14,
    difficulty: "新手友好",
    calories: 278,
    tags: ["家常", "下饭"],
    ingredients: [
      { name: "洋葱", amount: "1 个" },
      { name: "鸡蛋", amount: "3 个" }
    ],
    seasonings: ["食用油", "盐", "生抽"],
    steps: [
      "洋葱去皮切丝，鸡蛋加少许盐打散。",
      "热锅放油，将鸡蛋炒到刚凝固后盛出。",
      "原锅放洋葱丝，中火炒到边缘柔软、略带透明。",
      "倒回鸡蛋，加盐和少许生抽快速翻匀。"
    ],
    tip: "紫洋葱偏辛辣、黄洋葱更清甜，可以根据手头品种调整炒制时间。"
  },
  {
    id: "steamed-egg",
    title: "嫩滑鸡蛋羹",
    subtitle: "像布丁一样细嫩的水蒸蛋，老人小孩都能轻松吃。",
    emoji: "🥚",
    visual: "#f2ead7",
    minutes: 18,
    difficulty: "新手友好",
    calories: 176,
    tags: ["清淡", "蒸菜"],
    ingredients: [
      { name: "鸡蛋", amount: "3 个" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["盐", "生抽", "香油"],
    steps: [
      "鸡蛋打散，加入一小撮盐和约为蛋液 1.5 倍的温水。",
      "轻轻搅匀后过筛到浅碗中，撇去表面浮沫。",
      "碗上盖盘子或耐热保鲜膜，水开后中小火蒸 10 分钟。",
      "关火焖 2 分钟，淋少许生抽和香油，撒葱花。"
    ],
    tip: "用温水而不是开水，并保持中小火，蛋羹不容易起蜂窝。"
  },
  {
    id: "tomato-tofu-soup",
    title: "番茄豆腐汤",
    subtitle: "番茄带来清亮酸香，嫩豆腐让这一碗汤轻盈又有饱腹感。",
    emoji: "🍅",
    visual: "#f2ddd4",
    minutes: 18,
    difficulty: "新手友好",
    calories: 188,
    tags: ["热汤", "清淡"],
    ingredients: [
      { name: "番茄", amount: "2 个" },
      { name: "豆腐", amount: "半盒" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["食用油", "盐", "白胡椒"],
    steps: [
      "番茄切小块，豆腐切成大小均匀的小方块。",
      "锅中放少量油，将番茄炒软并压出汤汁。",
      "加入两碗热水煮开，再轻轻放入豆腐。",
      "小火煮 5 分钟，加盐和白胡椒，撒葱花。"
    ],
    tip: "豆腐入锅后尽量少翻动，用锅铲背面轻推即可。"
  },
  {
    id: "tomato-beef-stew",
    title: "番茄炖牛腩",
    subtitle: "番茄的酸甜慢慢渗进软烂牛腩，适合周末耐心炖一锅。",
    emoji: "🥘",
    visual: "#ecd8c8",
    minutes: 85,
    difficulty: "进阶一点",
    calories: 512,
    tags: ["炖菜", "下饭"],
    ingredients: [
      { name: "牛腩", amount: "500 克" },
      { name: "番茄", amount: "3 个" },
      { name: "洋葱", amount: "半个", optional: true },
      { name: "生姜", amount: "3 片" }
    ],
    seasonings: ["料酒", "生抽", "盐", "食用油"],
    steps: [
      "牛腩切块，冷水下锅焯去浮沫，捞出后温水洗净。",
      "番茄一半切块、一半切碎，锅中放油炒香姜片和洋葱。",
      "加入番茄碎炒出红汤，放入牛腩和一半番茄块。",
      "加热水没过牛腩，小火炖 70 分钟，最后加盐并收浓汤汁。"
    ],
    tip: "牛腩焯水后用温水清洗，肉质更不容易骤然收紧。"
  },
  {
    id: "hot-sour-potato",
    title: "酸辣土豆丝",
    subtitle: "酸香开胃、脆爽利落，几分钟的大火快炒就很有锅气。",
    emoji: "🥔",
    visual: "#efe4cb",
    minutes: 16,
    difficulty: "新手友好",
    calories: 206,
    tags: ["酸辣", "下饭"],
    ingredients: [
      { name: "土豆", amount: "2 个" },
      { name: "干辣椒", amount: "2 个" },
      { name: "大蒜", amount: "2 瓣" }
    ],
    seasonings: ["食用油", "盐", "香醋"],
    steps: [
      "土豆切细丝，用清水冲洗两遍后充分沥干。",
      "干辣椒剪段，大蒜切片。",
      "锅烧热后放油，下蒜片和干辣椒炒出香味。",
      "倒入土豆丝大火快炒，沿锅边淋醋，加盐炒匀。"
    ],
    tip: "淀粉洗得越干净，土豆丝越清爽；醋分两次放香气更明显。"
  },
  {
    id: "cumin-potato",
    title: "孜然小土豆",
    subtitle: "外焦里糯的小土豆裹满孜然香，做配菜或追剧小食都合适。",
    emoji: "🥔",
    visual: "#ece3cd",
    minutes: 24,
    difficulty: "新手友好",
    calories: 268,
    tags: ["香辣", "小吃"],
    ingredients: [
      { name: "小土豆", amount: "400 克" },
      { name: "大蒜", amount: "2 瓣" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["孜然粉", "辣椒粉", "食用油", "盐"],
    steps: [
      "小土豆洗净煮熟，稍微放凉后压扁。",
      "平底锅放油，将土豆两面煎到金黄微焦。",
      "加入蒜末、孜然粉、辣椒粉和盐翻炒。",
      "撒上葱花，再翻匀即可出锅。"
    ],
    tip: "土豆煮熟后晾几分钟再压，形状更完整。"
  },
  {
    id: "potato-pancake",
    title: "家常土豆饼",
    subtitle: "外层金黄酥脆、里面绵软，早餐配一杯豆浆刚好。",
    emoji: "🥞",
    visual: "#efe1c5",
    minutes: 25,
    difficulty: "新手友好",
    calories: 342,
    tags: ["早餐", "主食"],
    ingredients: [
      { name: "土豆", amount: "2 个" },
      { name: "鸡蛋", amount: "1 个" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["面粉", "盐", "白胡椒", "食用油"],
    steps: [
      "土豆去皮擦成细丝，加入鸡蛋、葱花和盐。",
      "分次加入面粉，拌到土豆丝能抱团但不过分粘稠。",
      "平底锅刷油，将土豆糊摊成小圆饼。",
      "中小火煎到两面金黄，内部熟透即可。"
    ],
    tip: "土豆丝不要提前加盐太久，现拌现煎可以避免大量出水。"
  },
  {
    id: "braised-tofu",
    title: "红烧豆腐",
    subtitle: "豆腐外层微微焦香、里面柔嫩，裹上咸鲜酱汁很下饭。",
    emoji: "🍲",
    visual: "#ead7c9",
    minutes: 22,
    difficulty: "新手友好",
    calories: 284,
    tags: ["下饭", "家常"],
    ingredients: [
      { name: "豆腐", amount: "1 盒" },
      { name: "大蒜", amount: "2 瓣" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["生抽", "老抽", "蚝油", "淀粉", "食用油"],
    steps: [
      "豆腐切厚片，表面用厨房纸吸干水分。",
      "平底锅放油，将豆腐煎到两面金黄后盛出。",
      "炒香蒜末，加入生抽、老抽、蚝油和半碗水。",
      "放回豆腐焖 3 分钟，淋水淀粉收汁，撒葱花。"
    ],
    tip: "豆腐先煎再烧，外层有支撑力，焖煮时不容易散。"
  },
  {
    id: "pan-tofu",
    title: "香煎豆腐",
    subtitle: "只用一口平底锅，外层焦香、内里滑嫩，调料也很简单。",
    emoji: "🍘",
    visual: "#ece4d3",
    minutes: 16,
    difficulty: "零难度",
    calories: 248,
    tags: ["快手", "素食"],
    ingredients: [
      { name: "豆腐", amount: "1 盒" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["食用油", "盐", "生抽"],
    steps: [
      "豆腐切约 1 厘米厚的片，用厨房纸吸干表面水分。",
      "平底锅刷薄油，将豆腐片平铺放入。",
      "中小火煎至底面金黄后翻面，两面撒少许盐。",
      "沿锅边淋少许生抽，撒葱花即可。"
    ],
    tip: "豆腐下锅后先别急着翻，等底面定型再动会更完整。"
  },
  {
    id: "cabbage-tofu-soup",
    title: "白菜豆腐汤",
    subtitle: "清甜白菜和软嫩豆腐煮成朴素热汤，简单却耐喝。",
    emoji: "🥬",
    visual: "#e3eadb",
    minutes: 20,
    difficulty: "新手友好",
    calories: 162,
    tags: ["清淡", "热汤"],
    ingredients: [
      { name: "白菜", amount: "300 克" },
      { name: "豆腐", amount: "半盒" },
      { name: "生姜", amount: "2 片" }
    ],
    seasonings: ["盐", "白胡椒", "香油"],
    steps: [
      "白菜洗净后菜帮切片、菜叶撕开，豆腐切块。",
      "锅中加水放姜片，水开后先放白菜帮煮 5 分钟。",
      "加入豆腐和白菜叶，继续煮 3 分钟。",
      "加盐和白胡椒调味，出锅前滴几滴香油。"
    ],
    tip: "菜帮和菜叶分开下锅，成熟度会更一致。"
  },
  {
    id: "seaweed-egg-soup",
    title: "紫菜蛋花汤",
    subtitle: "五分钟就能端上桌的清鲜汤水，是家常饭里的万能搭配。",
    emoji: "🥣",
    visual: "#dfe9df",
    minutes: 8,
    difficulty: "零难度",
    calories: 92,
    tags: ["快手", "热汤"],
    ingredients: [
      { name: "紫菜", amount: "一小把" },
      { name: "鸡蛋", amount: "1 个" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["盐", "白胡椒", "香油"],
    steps: [
      "紫菜撕成小片放入碗中，鸡蛋打散，小葱切花。",
      "锅中加两碗水煮开，加盐调味。",
      "保持微沸，将蛋液沿筷子缓缓淋入锅中。",
      "蛋花成形后倒入紫菜碗中，加白胡椒和香油。"
    ],
    tip: "倒蛋液时火不要太大，缓缓转圈淋入，蛋花会更轻盈。"
  },
  {
    id: "pepper-pork",
    title: "青椒肉丝",
    subtitle: "肉丝滑嫩、青椒脆香，经典搭配怎么做都不会过时。",
    emoji: "🫑",
    visual: "#e4e7ce",
    minutes: 20,
    difficulty: "家常",
    calories: 368,
    tags: ["下饭", "家常"],
    ingredients: [
      { name: "猪肉", amount: "180 克" },
      { name: "青椒", amount: "2 个" },
      { name: "大蒜", amount: "2 瓣" }
    ],
    seasonings: ["生抽", "淀粉", "料酒", "食用油", "盐"],
    steps: [
      "猪肉切丝，加生抽、料酒和淀粉抓匀，腌 10 分钟。",
      "青椒去籽切丝，大蒜切片。",
      "热锅放油，将肉丝快速滑炒到变色后盛出。",
      "炒香蒜片和青椒，倒回肉丝，加盐翻匀。"
    ],
    tip: "肉丝下锅后先摊开定型，再快速划散，不容易粘成一团。"
  },
  {
    id: "onion-pork",
    title: "洋葱炒肉片",
    subtitle: "洋葱的甜和猪肉的香很合拍，汤汁拌饭尤其好吃。",
    emoji: "🥩",
    visual: "#eadcd3",
    minutes: 22,
    difficulty: "家常",
    calories: 396,
    tags: ["下饭", "家常"],
    ingredients: [
      { name: "猪肉", amount: "180 克" },
      { name: "洋葱", amount: "1 个" },
      { name: "大蒜", amount: "2 瓣" }
    ],
    seasonings: ["生抽", "蚝油", "淀粉", "食用油"],
    steps: [
      "猪肉切薄片，加少许生抽和淀粉腌制。",
      "洋葱切丝，大蒜拍碎。",
      "锅中放油，将肉片滑炒变色后盛出。",
      "炒香蒜末和洋葱，倒回肉片，加蚝油和少许水翻匀。"
    ],
    tip: "洋葱炒到半透明就可以回肉，保留一点脆甜口感。"
  },
  {
    id: "kungpao-chicken",
    title: "家常宫保鸡丁",
    subtitle: "鸡丁滑嫩、花生酥香，酸甜微辣的酱汁让人胃口打开。",
    emoji: "🍗",
    visual: "#edd8c6",
    minutes: 28,
    difficulty: "进阶一点",
    calories: 486,
    tags: ["下饭", "微辣"],
    ingredients: [
      { name: "鸡胸肉", amount: "250 克" },
      { name: "花生米", amount: "50 克" },
      { name: "黄瓜", amount: "半根", optional: true },
      { name: "干辣椒", amount: "3 个" },
      { name: "大蒜", amount: "2 瓣" }
    ],
    seasonings: ["生抽", "香醋", "白糖", "淀粉", "食用油"],
    steps: [
      "鸡胸切丁，加生抽和淀粉腌 10 分钟；黄瓜切丁。",
      "生抽、醋、糖、淀粉和半碗水调成碗汁。",
      "热锅放油，将鸡丁滑炒至变色，加入蒜末和干辣椒。",
      "放入黄瓜和花生米，淋入碗汁，大火翻匀收浓。"
    ],
    tip: "花生米最后放，才能保持酥脆。"
  },
  {
    id: "braised-chicken-rice",
    title: "香菇鸡腿焖饭",
    subtitle: "鸡腿和香菇的鲜味被米饭完整吸收，一锅就能解决一餐。",
    emoji: "🍛",
    visual: "#e8dcc5",
    minutes: 45,
    difficulty: "家常",
    calories: 568,
    tags: ["一锅出", "主食"],
    ingredients: [
      { name: "鸡腿", amount: "2 个" },
      { name: "香菇", amount: "6 朵" },
      { name: "米饭", amount: "1 杯米" },
      { name: "胡萝卜", amount: "半根", optional: true },
      { name: "生姜", amount: "2 片" }
    ],
    seasonings: ["生抽", "老抽", "料酒", "食用油"],
    steps: [
      "鸡腿去骨切块，用生抽和料酒腌制；香菇、胡萝卜切丁。",
      "锅中放油，将鸡腿煎到表面变色，加入姜片、香菇和胡萝卜。",
      "淘好米放入电饭锅，按正常水量加入炒好的配料和生抽。",
      "启动煮饭程序，煮好后焖 5 分钟，再将米饭翻拌均匀。"
    ],
    tip: "配料有汤汁时要计入加水量，避免米饭过软。"
  },
  {
    id: "teriyaki-chicken",
    title: "照烧鸡腿",
    subtitle: "酱汁油亮、咸甜适口，在家用平底锅也能做出漂亮鸡腿。",
    emoji: "🍗",
    visual: "#e7d3bd",
    minutes: 30,
    difficulty: "家常",
    calories: 452,
    tags: ["咸甜", "下饭"],
    ingredients: [
      { name: "鸡腿", amount: "2 个" },
      { name: "生姜", amount: "2 片" },
      { name: "白芝麻", amount: "少许", optional: true }
    ],
    seasonings: ["生抽", "老抽", "料酒", "蜂蜜", "食用油"],
    steps: [
      "鸡腿去骨，鸡皮用叉子扎几个小孔。",
      "生抽、老抽、料酒、蜂蜜和半碗水调成照烧汁。",
      "鸡皮朝下放入冷平底锅，中小火煎出油脂并煎至金黄。",
      "翻面煎熟，倒入照烧汁，小火收浓后切块装盘。"
    ],
    tip: "冷锅下鸡腿、鸡皮朝下慢煎，更容易逼出油脂且不粘锅。"
  },
  {
    id: "shrimp-broccoli",
    title: "西兰花炒虾仁",
    subtitle: "虾仁弹嫩、西兰花清爽，颜色和口感都很明快。",
    emoji: "🦐",
    visual: "#dcead9",
    minutes: 18,
    difficulty: "新手友好",
    calories: 256,
    tags: ["高蛋白", "低卡"],
    ingredients: [
      { name: "虾仁", amount: "150 克" },
      { name: "西兰花", amount: "1 颗" },
      { name: "大蒜", amount: "2 瓣" }
    ],
    seasonings: ["盐", "淀粉", "食用油", "白胡椒"],
    steps: [
      "虾仁去虾线，加少许盐、白胡椒和淀粉腌制。",
      "西兰花掰小朵，焯水 45 秒后沥干。",
      "热锅放油，先将虾仁炒到卷曲变红后盛出。",
      "炒香蒜末，放入西兰花和虾仁，加盐快速翻匀。"
    ],
    tip: "虾仁焯或炒到刚变红即可，继续加热会变硬。"
  },
  {
    id: "garlic-lettuce",
    title: "蒜蓉生菜",
    subtitle: "大火快炒锁住生菜的水润脆嫩，蒜香清爽不寡淡。",
    emoji: "🥬",
    visual: "#dfead7",
    minutes: 8,
    difficulty: "零难度",
    calories: 108,
    tags: ["素食", "快手"],
    ingredients: [
      { name: "生菜", amount: "1 颗" },
      { name: "大蒜", amount: "4 瓣" }
    ],
    seasonings: ["食用油", "盐", "蚝油"],
    steps: [
      "生菜逐片洗净后充分沥水，大蒜切成细末。",
      "锅烧到足够热，放油和蒜末炒香。",
      "倒入生菜，大火快速翻炒约 40 秒。",
      "加盐和少许蚝油，叶片刚塌软时立即出锅。"
    ],
    tip: "生菜含水量高，锅热、火大、动作快是保持口感的关键。"
  },
  {
    id: "spinach-stirfry",
    title: "清炒菠菜",
    subtitle: "简单的蒜香清炒，保留菠菜柔嫩口感，清新又下饭。",
    emoji: "🌱",
    visual: "#dfe9d7",
    minutes: 9,
    difficulty: "零难度",
    calories: 116,
    tags: ["素食", "快手"],
    ingredients: [
      { name: "菠菜", amount: "1 把" },
      { name: "大蒜", amount: "2 瓣" }
    ],
    seasonings: ["食用油", "盐"],
    steps: [
      "菠菜洗净切段，大蒜拍碎切末。",
      "锅中放油，下蒜末小火炒香。",
      "放入菠菜，转大火快速翻炒。",
      "叶片变软后加盐，翻匀后马上出锅。"
    ],
    tip: "菠菜根部泥沙较多，最好逐棵冲洗。"
  },
  {
    id: "oyster-lettuce",
    title: "蚝油油麦菜",
    subtitle: "油麦菜脆嫩微甜，蚝油带来一层温和鲜味。",
    emoji: "🥬",
    visual: "#dfead2",
    minutes: 10,
    difficulty: "零难度",
    calories: 124,
    tags: ["素食", "快手"],
    ingredients: [
      { name: "油麦菜", amount: "1 把" },
      { name: "大蒜", amount: "3 瓣" }
    ],
    seasonings: ["食用油", "蚝油", "盐"],
    steps: [
      "油麦菜洗净切长段，大蒜切末。",
      "锅中放油，蒜末炒出香味。",
      "放入油麦菜大火翻炒至颜色变亮。",
      "加入蚝油和一小撮盐，快速翻匀出锅。"
    ],
    tip: "蚝油本身有咸味，盐只需要少量。"
  },
  {
    id: "di-san-xian",
    title: "东北地三鲜",
    subtitle: "茄子、土豆和青椒三样家常蔬菜，做成浓郁酱香的一盘。",
    emoji: "🍆",
    visual: "#e9dfcf",
    minutes: 30,
    difficulty: "家常",
    calories: 386,
    tags: ["下饭", "家常"],
    ingredients: [
      { name: "茄子", amount: "1 根" },
      { name: "土豆", amount: "1 个" },
      { name: "青椒", amount: "1 个" },
      { name: "大蒜", amount: "3 瓣" }
    ],
    seasonings: ["生抽", "老抽", "白糖", "淀粉", "食用油"],
    steps: [
      "茄子切滚刀块，土豆切条，青椒切块。",
      "生抽、老抽、糖、淀粉和半碗水调成酱汁。",
      "锅中放油，先将土豆煎熟，再把茄子煎软后盛出。",
      "炒香蒜末和青椒，倒回土豆茄子，淋入酱汁收浓。"
    ],
    tip: "茄子煎之前撒少许盐静置，能减少吸油。"
  },
  {
    id: "braised-eggplant",
    title: "蒜香红烧茄子",
    subtitle: "茄子软糯入味，浓郁的蒜香酱汁特别适合配米饭。",
    emoji: "🍆",
    visual: "#e8dbe6",
    minutes: 25,
    difficulty: "家常",
    calories: 312,
    tags: ["下饭", "家常"],
    ingredients: [
      { name: "茄子", amount: "2 根" },
      { name: "大蒜", amount: "4 瓣" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["生抽", "蚝油", "白糖", "淀粉", "食用油"],
    steps: [
      "茄子切条，撒少许盐静置后挤去水分。",
      "生抽、蚝油、糖、淀粉和半碗水调匀。",
      "锅中放油，将茄子煎到表面微黄且变软。",
      "加入蒜末炒香，倒入酱汁焖 2 分钟，撒葱花。"
    ],
    tip: "挤过水的茄子更容易煎软，也不会把酱汁稀释。"
  },
  {
    id: "corn-rib-soup",
    title: "玉米排骨汤",
    subtitle: "玉米清甜、排骨鲜香，汤色清亮，秋冬喝起来很温暖。",
    emoji: "🌽",
    visual: "#efe5c9",
    minutes: 70,
    difficulty: "家常",
    calories: 438,
    tags: ["热汤", "炖煮"],
    ingredients: [
      { name: "排骨", amount: "400 克" },
      { name: "玉米", amount: "1 根" },
      { name: "胡萝卜", amount: "1 根", optional: true },
      { name: "生姜", amount: "3 片" }
    ],
    seasonings: ["料酒", "盐"],
    steps: [
      "排骨冷水下锅焯去浮沫，洗净后放入汤锅。",
      "加入足量热水和姜片，大火煮开后转小火。",
      "玉米切段，煮 35 分钟后加入玉米和胡萝卜。",
      "继续炖 20 分钟，出锅前再用盐调味。"
    ],
    tip: "盐最后放，排骨更容易炖软，汤味也更清甜。"
  },
  {
    id: "smashed-cucumber",
    title: "蒜香拍黄瓜",
    subtitle: "拍裂的黄瓜更挂汁，蒜香酸爽，是餐桌上的清爽担当。",
    emoji: "🥒",
    visual: "#deecd9",
    minutes: 8,
    difficulty: "零难度",
    calories: 86,
    tags: ["凉菜", "清爽"],
    ingredients: [
      { name: "黄瓜", amount: "2 根" },
      { name: "大蒜", amount: "3 瓣" },
      { name: "小米辣", amount: "1 个", optional: true }
    ],
    seasonings: ["生抽", "香醋", "白糖", "香油"],
    steps: [
      "黄瓜洗净，用刀面拍裂后切成小段。",
      "黄瓜加一小撮盐拌匀，静置 5 分钟后倒掉水。",
      "蒜末、生抽、醋、糖和香油调成料汁。",
      "料汁倒入黄瓜中拌匀，喜欢辣可加小米辣。"
    ],
    tip: "拍比切更容易形成粗糙切面，能留住更多料汁。"
  },
  {
    id: "scallion-noodles",
    title: "葱油拌面",
    subtitle: "小火慢熬的葱油香气浓郁，拌上面条就是简单的一餐。",
    emoji: "🍜",
    visual: "#e9dfc4",
    minutes: 20,
    difficulty: "新手友好",
    calories: 486,
    tags: ["主食", "一人食"],
    ingredients: [
      { name: "面条", amount: "1 人份" },
      { name: "小葱", amount: "1 把" }
    ],
    seasonings: ["生抽", "老抽", "白糖", "食用油"],
    steps: [
      "小葱洗净沥干，葱白和葱绿分开切段。",
      "冷油放入葱白，小火慢炸，再加入葱绿炸到焦黄。",
      "捞出葱段，关火后加入生抽、老抽和糖调成葱油汁。",
      "面条煮熟沥干，淋上葱油汁和炸葱段拌匀。"
    ],
    tip: "全程小火才能把葱香熬出来，火太大会发苦。"
  },
  {
    id: "plain-noodles",
    title: "清汤阳春面",
    subtitle: "清亮的汤底、柔软的面条，一碗朴素热面让人很安心。",
    emoji: "🍜",
    visual: "#e9e3d0",
    minutes: 12,
    difficulty: "零难度",
    calories: 358,
    tags: ["主食", "清淡"],
    ingredients: [
      { name: "面条", amount: "1 人份" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["生抽", "香油", "盐", "白胡椒"],
    steps: [
      "碗中放生抽、盐、白胡椒、香油和葱花。",
      "面条放入沸水中煮到合适软硬度。",
      "先舀一勺面汤冲入碗中，把调料化开。",
      "放入面条，按喜好再加青菜或鸡蛋。"
    ],
    tip: "先冲汤再放面，汤底味道更均匀。"
  },
  {
    id: "chive-pocket",
    title: "韭菜鸡蛋盒子",
    subtitle: "薄皮包住鲜香韭菜鸡蛋，煎到两面金黄就是满足的一餐。",
    emoji: "🥟",
    visual: "#e8e3c6",
    minutes: 38,
    difficulty: "进阶一点",
    calories: 438,
    tags: ["主食", "早餐"],
    ingredients: [
      { name: "韭菜", amount: "1 把" },
      { name: "鸡蛋", amount: "3 个" },
      { name: "面粉", amount: "200 克" }
    ],
    seasonings: ["食用油", "盐", "香油"],
    steps: [
      "面粉加温水和成柔软面团，盖上静置 20 分钟。",
      "鸡蛋炒碎放凉，韭菜切末，拌入鸡蛋、盐和香油。",
      "面团分小份擀成圆皮，包入馅料并对折压紧边缘。",
      "平底锅刷油，中小火煎到两面金黄、饼皮熟透。"
    ],
    tip: "韭菜馅临包前再拌盐，避免过早出水。"
  },
  {
    id: "egg-pancake",
    title: "葱花鸡蛋饼",
    subtitle: "搅一搅、摊一摊，柔软喷香的早餐饼十分钟就能完成。",
    emoji: "🥞",
    visual: "#f1e5c8",
    minutes: 15,
    difficulty: "零难度",
    calories: 296,
    tags: ["早餐", "快手"],
    ingredients: [
      { name: "鸡蛋", amount: "2 个" },
      { name: "面粉", amount: "100 克" },
      { name: "小葱", amount: "2 根" }
    ],
    seasonings: ["盐", "食用油", "白胡椒"],
    steps: [
      "面粉加清水搅成顺滑面糊，再加入鸡蛋。",
      "放入葱花、盐和白胡椒，搅匀到能流动的状态。",
      "平底锅刷薄油，倒入一勺面糊并转锅摊开。",
      "小火煎到边缘翘起后翻面，两面熟透即可。"
    ],
    tip: "面糊像稀酸奶一样流动时最容易摊薄。"
  },
  {
    id: "yangzhou-fried-rice",
    title: "家常什锦炒饭",
    subtitle: "米饭、鸡蛋和几样配菜一起炒，颜色丰富又饱腹。",
    emoji: "🍚",
    visual: "#efe2c2",
    minutes: 18,
    difficulty: "新手友好",
    calories: 496,
    tags: ["主食", "一锅出"],
    ingredients: [
      { name: "米饭", amount: "1 碗" },
      { name: "鸡蛋", amount: "2 个" },
      { name: "火腿", amount: "50 克", optional: true },
      { name: "胡萝卜", amount: "半根" },
      { name: "豌豆", amount: "50 克", optional: true },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["食用油", "盐", "生抽"],
    steps: [
      "隔夜米饭提前拨散，胡萝卜、火腿切丁，鸡蛋打散。",
      "热锅放油，将鸡蛋炒散后盛出。",
      "原锅炒胡萝卜、火腿和豌豆，再加入米饭大火翻炒。",
      "倒回鸡蛋，加盐和少许生抽，撒葱花炒匀。"
    ],
    tip: "每次只炒一到两碗饭，锅里有足够空间才能炒得松散。"
  },
  {
    id: "shrimp-soft-egg",
    title: "虾仁滑蛋",
    subtitle: "虾仁鲜甜、鸡蛋嫩滑，少量调味就能突出食材本味。",
    emoji: "🍤",
    visual: "#eedfca",
    minutes: 14,
    difficulty: "家常",
    calories: 318,
    tags: ["高蛋白", "快手"],
    ingredients: [
      { name: "虾仁", amount: "150 克" },
      { name: "鸡蛋", amount: "3 个" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["盐", "淀粉", "白胡椒", "食用油"],
    steps: [
      "虾仁去虾线，加盐、白胡椒和少许淀粉腌 5 分钟。",
      "鸡蛋加一小撮盐和一勺清水打散。",
      "锅中放油，先将虾仁炒到变色。",
      "倒入蛋液，小火轻推至刚刚凝固，撒葱花出锅。"
    ],
    tip: "蛋液里加一点清水，口感会更蓬松柔嫩。"
  },
  {
    id: "mushroom-chicken-rice",
    title: "香菇滑鸡煲仔饭",
    subtitle: "滑嫩鸡肉与香菇铺在米饭上，酱汁一拌香气十足。",
    emoji: "🍲",
    visual: "#e8dac2",
    minutes: 42,
    difficulty: "进阶一点",
    calories: 586,
    tags: ["主食", "一锅出"],
    ingredients: [
      { name: "鸡腿", amount: "1 个" },
      { name: "香菇", amount: "5 朵" },
      { name: "米饭", amount: "1 杯米" },
      { name: "生姜", amount: "2 片" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["生抽", "老抽", "蚝油", "淀粉", "食用油"],
    steps: [
      "鸡腿去骨切块，香菇切片，加生抽、蚝油、淀粉和姜丝腌制。",
      "大米淘洗后放入砂锅，按正常水量煮到表面出现小孔。",
      "铺上腌好的鸡肉和香菇，盖盖转小火焖 12 分钟。",
      "关火焖 5 分钟，淋少许生抽，撒葱花拌匀。"
    ],
    tip: "鸡肉切小块更容易在米饭焖熟的时间内熟透。"
  },
  {
    id: "century-egg-porridge",
    title: "皮蛋瘦肉粥",
    subtitle: "米粒绵软、皮蛋醇香，一碗热粥能把早晨和深夜都照顾好。",
    emoji: "🥣",
    visual: "#e7e1d0",
    minutes: 48,
    difficulty: "家常",
    calories: 326,
    tags: ["早餐", "软糯"],
    ingredients: [
      { name: "大米", amount: "半杯" },
      { name: "皮蛋", amount: "1 个" },
      { name: "猪肉", amount: "80 克" },
      { name: "生姜", amount: "2 片" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["盐", "白胡椒", "香油", "淀粉"],
    steps: [
      "大米淘洗后浸泡 15 分钟，猪肉切丝加少许盐和淀粉腌好。",
      "皮蛋切丁，锅中加水放大米和姜片煮开。",
      "转小火煮到米粒开花，期间偶尔搅拌。",
      "加入皮蛋和肉丝煮熟，用盐和白胡椒调味，淋香油。"
    ],
    tip: "米提前浸泡并冷冻一会儿，更容易煮出绵密口感。"
  },
  {
    id: "seaweed-rice-ball",
    title: "简易紫菜饭团",
    subtitle: "米饭包进几样小菜和芝麻，随手捏一捏就是方便的一餐。",
    emoji: "🍙",
    visual: "#e6e4d4",
    minutes: 18,
    difficulty: "零难度",
    calories: 368,
    tags: ["便当", "主食"],
    ingredients: [
      { name: "米饭", amount: "1 碗" },
      { name: "紫菜", amount: "2 片" },
      { name: "火腿", amount: "40 克", optional: true },
      { name: "黄瓜", amount: "半根", optional: true },
      { name: "白芝麻", amount: "少许", optional: true }
    ],
    seasonings: ["盐", "香油"],
    steps: [
      "温热米饭加入盐、香油和芝麻拌匀。",
      "火腿和黄瓜切细条，紫菜剪成方便包裹的片。",
      "手上蘸一点水，取米饭压平，放上配料后收口捏紧。",
      "用紫菜包住饭团，收紧定型即可。"
    ],
    tip: "米饭用温热的更好塑形，内馅不要放得太湿。"
  },
  {
    id: "lotus-rib-soup",
    title: "莲藕排骨汤",
    subtitle: "莲藕清甜粉糯，和排骨一起慢慢煨出温润鲜汤。",
    emoji: "🍲",
    visual: "#e9e0d1",
    minutes: 75,
    difficulty: "家常",
    calories: 416,
    tags: ["热汤", "炖煮"],
    ingredients: [
      { name: "排骨", amount: "450 克" },
      { name: "莲藕", amount: "1 节" },
      { name: "生姜", amount: "3 片" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["料酒", "盐", "白胡椒"],
    steps: [
      "排骨冷水下锅焯水，洗净浮沫。",
      "莲藕去皮切滚刀块，放入清水中防止变色。",
      "汤锅加排骨、姜片和足量热水，煮开后小火炖 40 分钟。",
      "加入莲藕再炖 25 分钟，用盐和白胡椒调味。"
    ],
    tip: "想喝粉糯口感，可优先选择颜色偏深、孔洞较小的莲藕。"
  },
  {
    id: "wintermelon-meatballs",
    title: "冬瓜丸子汤",
    subtitle: "清淡冬瓜配上鲜嫩小肉丸，汤鲜不腻，很适合日常。",
    emoji: "🥣",
    visual: "#dfeade",
    minutes: 30,
    difficulty: "家常",
    calories: 328,
    tags: ["热汤", "清淡"],
    ingredients: [
      { name: "冬瓜", amount: "300 克" },
      { name: "肉末", amount: "150 克" },
      { name: "生姜", amount: "2 片" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["盐", "白胡椒", "淀粉", "香油"],
    steps: [
      "肉末加盐、白胡椒、淀粉和少许水，顺一个方向搅上劲。",
      "冬瓜去皮切薄片，锅中加水放姜片煮开。",
      "转小火，用虎口挤出肉丸放入汤中。",
      "丸子定型后加入冬瓜，煮到透明，调味并淋香油。"
    ],
    tip: "挤丸子时保持水面微沸，不要剧烈翻滚，丸子不易散。"
  },
  {
    id: "cabbage-vermicelli",
    title: "白菜炖粉条",
    subtitle: "柔软粉条吸满白菜和肉汤的鲜味，冷天吃着尤其舒服。",
    emoji: "🍲",
    visual: "#e8e3d1",
    minutes: 32,
    difficulty: "家常",
    calories: 362,
    tags: ["炖菜", "家常"],
    ingredients: [
      { name: "白菜", amount: "半颗" },
      { name: "粉条", amount: "1 把" },
      { name: "猪肉", amount: "100 克", optional: true },
      { name: "大蒜", amount: "2 瓣" }
    ],
    seasonings: ["生抽", "老抽", "盐", "食用油"],
    steps: [
      "粉条温水泡软，白菜切段，猪肉切片。",
      "锅中放油，先将肉片炒变色，加入蒜末和白菜帮。",
      "加生抽、老抽和两碗热水，放入粉条煮 10 分钟。",
      "加入白菜叶再煮 5 分钟，按汤汁情况加盐调味。"
    ],
    tip: "粉条不要泡到完全软烂，留一点硬度给炖煮吸收汤汁。"
  },
  {
    id: "ants-tree",
    title: "蚂蚁上树",
    subtitle: "肉末挂在半透明粉丝上，咸香微辣，名字有趣也很下饭。",
    emoji: "🍜",
    visual: "#ead6c9",
    minutes: 24,
    difficulty: "家常",
    calories: 412,
    tags: ["下饭", "微辣"],
    ingredients: [
      { name: "粉丝", amount: "1 把" },
      { name: "肉末", amount: "100 克" },
      { name: "大蒜", amount: "2 瓣" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["豆瓣酱", "生抽", "食用油"],
    steps: [
      "粉丝用温水泡软后剪短，大蒜切末。",
      "锅中放油，将肉末炒散并炒到微微焦香。",
      "加入蒜末和豆瓣酱炒出香味，倒入一小碗热水。",
      "加入粉丝和生抽，中火翻拌到粉丝吸足汤汁，撒葱花。"
    ],
    tip: "粉丝泡软即可，靠后面的汤汁煮熟会更入味。"
  },
  {
    id: "garlic-shrimp",
    title: "蒜香煎虾仁",
    subtitle: "虾仁鲜甜弹嫩，裹着蒜香和一点黑胡椒，简单但够香。",
    emoji: "🍤",
    visual: "#eddccb",
    minutes: 12,
    difficulty: "新手友好",
    calories: 232,
    tags: ["高蛋白", "快手"],
    ingredients: [
      { name: "虾仁", amount: "200 克" },
      { name: "大蒜", amount: "4 瓣" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["食用油", "盐", "黑胡椒"],
    steps: [
      "虾仁去虾线并吸干水分，大蒜切末。",
      "平底锅放油，将虾仁平铺煎到一面变红。",
      "翻面后加入蒜末，继续煎到虾仁卷曲。",
      "撒盐和黑胡椒，翻匀后撒葱花出锅。"
    ],
    tip: "虾仁表面擦干再下锅，才能煎出漂亮的金黄色。"
  },
  {
    id: "steamed-sea-bass",
    title: "清蒸鲈鱼",
    subtitle: "以少量调味突出鱼肉本身的鲜嫩，清清爽爽也有仪式感。",
    emoji: "🐟",
    visual: "#dbe8e3",
    minutes: 28,
    difficulty: "家常",
    calories: 296,
    tags: ["清蒸", "高蛋白"],
    ingredients: [
      { name: "鲈鱼", amount: "1 条" },
      { name: "生姜", amount: "1 块" },
      { name: "小葱", amount: "3 根" }
    ],
    seasonings: ["料酒", "蒸鱼豉油", "食用油", "盐"],
    steps: [
      "鲈鱼处理干净，在鱼身两侧划刀并抹少许盐和料酒。",
      "盘底铺姜片和葱段，放上鱼，鱼腹中也放几片姜。",
      "水开后上锅，大火蒸 8 分钟后关火焖 2 分钟。",
      "倒掉盘中水，铺新鲜葱丝，淋蒸鱼豉油和热油。"
    ],
    tip: "鱼不要提前腌太久，盐会让肉质流失水分；蒸制时间按鱼的大小微调。"
  },
  {
    id: "mushroom-eggs",
    title: "香菇炒鸡蛋",
    subtitle: "菌菇的鲜味遇上半熟鸡蛋，少油也很香，适合快手晚餐。",
    emoji: "🍄",
    visual: "#e6dfd1",
    minutes: 14,
    difficulty: "新手友好",
    calories: 238,
    tags: ["家常", "快手"],
    ingredients: [
      { name: "香菇", amount: "6 朵" },
      { name: "鸡蛋", amount: "3 个" },
      { name: "小葱", amount: "1 根", optional: true }
    ],
    seasonings: ["食用油", "盐", "生抽"],
    steps: [
      "香菇洗净切片，鸡蛋加一小撮盐打散。",
      "锅中放油，将鸡蛋炒到刚凝固后盛出。",
      "原锅放香菇，中火炒到变软并析出香味。",
      "倒回鸡蛋，加盐和少许生抽，撒葱花翻匀。"
    ],
    tip: "香菇先炒干水汽再加盐，鲜味会更集中。"
  },
  {
    id: "cabbage-pork-dumpling",
    title: "白菜猪肉煎饺",
    subtitle: "白菜清甜、肉馅多汁，冷冻起来随时都能煎一盘。",
    emoji: "🥟",
    visual: "#e8e3cf",
    minutes: 50,
    difficulty: "进阶一点",
    calories: 426,
    tags: ["主食", "可冷冻"],
    ingredients: [
      { name: "饺子皮", amount: "30 张" },
      { name: "白菜", amount: "半颗" },
      { name: "肉末", amount: "250 克" },
      { name: "生姜", amount: "1 小块" }
    ],
    seasonings: ["生抽", "盐", "香油", "白胡椒", "食用油"],
    steps: [
      "白菜切碎，加少许盐静置后挤干水分。",
      "肉末加姜末、生抽、盐、白胡椒和香油搅上劲。",
      "将白菜拌入肉馅，用饺子皮包好并捏紧。",
      "平底锅刷油摆入饺子，煎到底部微黄后加少量水，盖盖焖熟。"
    ],
    tip: "白菜挤水后再拌馅，饺子不容易破皮或出水。"
  },
  {
    id: "tomato-cheese-rice",
    title: "番茄芝士焗饭",
    subtitle: "酸甜番茄、米饭和融化芝士，用家常食材做出浓郁口感。",
    emoji: "🧀",
    visual: "#efd7c7",
    minutes: 28,
    difficulty: "新手友好",
    calories: 536,
    tags: ["主食", "一锅出"],
    ingredients: [
      { name: "米饭", amount: "1 碗" },
      { name: "番茄", amount: "2 个" },
      { name: "芝士", amount: "80 克" },
      { name: "鸡蛋", amount: "1 个", optional: true }
    ],
    seasonings: ["食用油", "盐", "黑胡椒"],
    steps: [
      "番茄切丁，锅中放少许油炒软。",
      "加入米饭翻匀，用盐和黑胡椒调味。",
      "米饭装入耐热碗中，表面铺上芝士。",
      "放进烤箱或空气炸锅，烤到芝士融化并微微上色。"
    ],
    tip: "米饭不要炒得太湿，烤后才会粒粒分明。"
  }
];

window.SHIWEI_RECIPE_RESOURCE = {
  version: "2026.12",
  license: "拾味原创整理、用于产品原型演示",
  totalBaseRecipes: 18,
  totalExtraRecipes: window.SHIWEI_EXTRA_RECIPES.length
};
