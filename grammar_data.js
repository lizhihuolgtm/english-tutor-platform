// =========================================================================
// 超级详尽语法考点宝典（5年级秒懂大白话 + 中考全套高频考点与陷阱）
// =========================================================================

window.TUTOR_DATA.grammar = [
  // =======================================================================
  // 专题 1：名词的单复数
  // =======================================================================
  {
    id: "nouns",
    title: "1. 名词的单复数",
    quizTopic: "nouns",
    level: "小学5年级 ~ 初中中考必考",
    examWeight: "中考高频：单选 / 语法填空 / 完形必占 2~3 分",
    intro: "彻底分清“能数清”和“数不清”的名词，掌握 5 大规则变化、5 大不规则变化、不可数名词量化公式与中考 8 大易错陷阱！",
    cards: [
      {
        type: "kid_intro",
        title: "🌱 5年级秒懂：为什么英语名词要“变身”？",
        text: "在中文里，我们说“1个苹果、3个苹果”，“苹果”长得一模一样；但英语非常在意“是不是超过 1 个”！只要能一个个数的东西（比如苹果 apple、书 book），数量不是 1 个时，词尾就必须“长出小尾巴”（加 -s / -es 或变身）。而像水 water、牛奶 milk、米饭 rice 这种倒在碗里数不清个数的东西，叫做【不可数名词】，它们永远“不长尾巴”，也不能直接说“一个水”！"
      },
      {
        type: "mnemonic",
        title: "★ 三大必背黄金口诀（背熟直接秒杀 90% 填空题）",
        items: [
          "【f / fe 变 ves 口诀】：妻子(wife)持刀(knife)去宰狼(wolf)，小偷(thief)吓得发了慌，躲在架(shelf)后保己(self)命(life)，半(half)片树叶(leaf)遮目光。👉 全部变 f/fe 为 v 加 es！（特例直接+s：roofs 屋顶, beliefs 信念, chiefs 首领, safes 保险箱）",
          "【o 结尾加 -es 口诀】：黑人(Negro)英雄(hero)爱吃土豆(potato)和西红柿(tomato)。👉 初中掌握这 4 个加 -es，其余常见的无生命/外来词几乎全加 -s（photos, pianos, zoos, radios, videos, kangaroos 袋鼠）！",
          "【某国人变复数口诀】：中日不变(Chinese / Japanese)，英法变(Englishmen / Frenchmen)，其余 s 加后面(Americans, Australians)。⚠ 超级大坑：German（德国人）复数是 Germans，不是 Germen！"
        ]
      },
      {
        type: "table",
        title: "📋 可数名词变复数：5 大规则 + 5 大不规则全景速查表",
        headers: ["变化类型", "核心规律", "高频示例（单数 → 复数）", "中考易错特例 ★"],
        rows: [
          ["规则 1：一般情况", "直接加 -s", "book→books, row→rows, wizard→wizards", "最基础规则"],
          ["规则 2：s/x/sh/ch 结尾", "词尾加 -es", "bus→buses, box→boxes, brush→brushes, watch→watches", "★ stomach→stomachs (ch发/k/)"],
          ["规则 3：以 y 结尾", "辅音+y 变 i 加 es；元音+y 直接加 s", "quality→qualities, strawberry→strawberries；boy→boys, toy→toys", "★ 先看 y 前是不是 a/e/i/o/u！"],
          ["规则 4：f / fe 结尾", "变 f/fe 为 v 加 es", "knife→knives, leaf→leaves, wolf→wolves, life→lives", "★ roofs, beliefs 直接加 s"],
          ["规则 5：以 o 结尾", "有生命多加 -es；无生命加 -s", "hero→heroes, tomato→tomatoes, potato→potatoes；photo→photos", "★ kangaroo→kangaroos"],
          ["不规则 1：元音变化", "换中间元音字母", "man→men, woman→women, foot→feet, tooth→teeth, goose→geese", "★ superman→supermen"],
          ["不规则 2：特殊词尾", "固定特殊变化", "child→children, mouse→mice, ox→oxen", "电脑鼠标可用 mouses/mice"],
          ["不规则 3：单复数同形", "口诀：中日瑞，鱼鹿羊", "Chinese, Japanese, Swiss, fish(条数), deer, sheep, means", "★ 绝不能写 sheeps / deers！"],
          ["不规则 4：复合名词", "一般只变主体词", "apple tree→apple trees, boy student→boy students", "★ man/woman作定语全变：men teachers, women doctors！"]
        ]
      },
      {
        type: "normal",
        title: "📦 不可数名词“必背清单” & 量化公式",
        items: [
          "【抽象概念类（绝不加 s / a）】：advice（建议）, information（信息）, news（新闻）, progress（进步）, fun（乐趣）, knowledge（知识）, literature（文学）, weather（天气）, homework（作业）, work（工作）, music, luck, health。",
          "【饮食与总称类】：bread, rice, meat, beef, milk, water, juice, paper（纸）, money（钱）, furniture（家具）, luggage（行李）, traffic（交通）, rubbish（垃圾）。",
          "【量化黄金公式】：数词 + 量词（变复数！） + of + 不可数名词（永不变！）👉 two pieces of advice（两条建议）/ three glasses of milk（三杯牛奶）/ two loaves of bread（两条面包）。",
          "【修饰词分工】：只修可数复数（many, a few, few, several）；只修不可数（much, a little, little）；两者通吃（some, any, a lot of, lots of, plenty of, enough）。"
        ]
      },
      {
        type: "table",
        title: "🔍 中考高频“一词两性”对比表（可数 vs 不可数意思大变！）",
        headers: ["单词", "作不可数名词 (U)", "作可数名词 (C)", "例句对比"],
        rows: [
          ["fish", "鱼肉", "鱼的条数(同形) / 种类(fishes)", "eat some fish / catch two fish"],
          ["chicken", "鸡肉", "小鸡 (chickens)", "have some chicken / feed two chickens"],
          ["room", "空间，余地", "房间 (rooms)", "make room for me / two big rooms"],
          ["paper", "纸张", "试卷 / 报纸 (papers)", "a piece of paper / hand in test papers"],
          ["work", "工作", "作品，著作 (works)", "too much work / works of literature"],
          ["quality", "质量", "品质 (qualities)", "of high quality / good qualities"],
          ["character", "性格，品格", "角色 / 汉字 (characters)", "good character / Chinese characters"]
        ]
      },
      {
        type: "compare",
        title: "⚠ 中考 6 大高频红绿错题对比（一眼避坑！）",
        pairs: [
          { bad: "✗ There are two woman doctors and three Germen here.", good: "✓ There are two women doctors and three Germans here.", why: "woman 作定语前后两词都要变复数；German 不是 man 合成，复数直接加 s！" },
          { bad: "✗ Mr. Li gave me two useful advices.", good: "✓ Mr. Li gave me two pieces of useful advice.", why: "advice 是不可数名词，不能加 s，数量变在量词 piece 上！" },
          { bad: "✗ The news are very exciting. / Physics are difficult.", good: "✓ The news is very exciting. / Physics is difficult.", why: "news、maths、physics 属于“形复意单”，谓语动词必须用单数！" },
          { bad: "✗ This pair of glasses are too expensive.", good: "✓ This pair of glasses is too expensive.", why: "有 pair(s) of 时谓语单复数看 pair！My glasses are... 但 This pair of glasses is..." },
          { bad: "✗ He is an 8-years-old boy.", good: "✓ He is an 8-year-old boy. / He is 8 years old.", why: "带连字符作定语修饰名词时，中间名词必须用单数！" },
          { bad: "✗ My family is watching TV now.", good: "✓ My family are watching TV now. (强调成员)", why: "family/class/team 强调整体用单数（My family is big），强调每个成员的动作时用复数！" }
        ]
      },
      {
        type: "mini_check",
        title: "✍ 小试牛刀（点击展开答案自查）",
        items: [
          { q: "1. 用所给词填空：There are many ______ (leaf) and two ______ (sheep) on the farm.", a: "leaves; sheep（leaf 变 f 为 ves；sheep 单复数同形！）" },
          { q: "2. 单选：There isn't enough ______ in the car for five people. (A. rooms  B. room  C. a room)", a: "选 B（此处 room 表示“空间”，作不可数名词！）" }
        ]
      }
    ]
  },

  // =======================================================================
  // 专题 2：介词的用法
  // =======================================================================
  {
    id: "preps",
    title: "2. 介词的用法",
    quizTopic: "preps",
    level: "小学5年级 ~ 初中中考必考",
    examWeight: "中考高频：单选 / 完形 / 语法填空必占 3~5 分",
    intro: "用口诀和画面感彻底搞懂时间介词、方位与方向介词、交通方式与材料介词，掌握中考终极铁律“介词 + doing”！",
    cards: [
      {
        type: "kid_intro",
        title: "🌱 5年级秒懂：介词到底是什么词？",
        text: "你可以把介词想象成英语里的“小胶水”或“GPS定位器”！名词不能孤零零地挂在句子里表示时间、地点或方式，必须靠介词把它“粘”在动词后面。比如：在早上(in the morning)、在桌子上(on the desk)、用钢笔(with a pen)。而且它有个超级霸道的脾气：只要动词敢站在介词后面，就必须戴上 -ing 的帽子（doing）！"
      },
      {
        type: "mnemonic",
        title: "★ 时间介词 at / on / in 黄金口诀 + 零介词铁律",
        items: [
          "【in 管大时间】：年、月、季节、世纪用 in（in 2027, in July, in winter），泛指早中晚也用 in（in the morning/afternoon/evening）。",
          "【on 管具体某一天】：星期、具体日期、含 Day 的节日用 on（on Monday, on May 1st, on Teachers' Day）；★ 只要具体到“某一天的早中晚”，必须把 in 换成 on（on a cold winter morning / on Sunday evening）！",
          "【at 管小钟点】：具体时刻、午夜、年龄用 at（at 7:30, at noon, at night, at the age of 12）。",
          "⚠ 【零介词陷阱】：时间词前面只要出现 this / that / next / last / every / tomorrow / yesterday，前面绝不加 at / on / in！（✓ last Sunday / this morning ✗ on last Sunday）"
        ]
      },
      {
        type: "table",
        title: "📋 中考高频时间 & 方位介词全景辨析表",
        headers: ["易混组别", "核心区别（大白话秒懂）", "经典例句与中考考点 ★"],
        rows: [
          ["in / for / since", "in+段=将来“……之后”；for+段=持续多久；since+点=自从", "back in 3 days (How soon) / for 5 years (How long) / since 2021"],
          ["until / by / during", "not...until 直到……才；by 不迟于；during 在……期间", "didn't sleep until 11 / hand in by Friday / during the exam"],
          ["地理 in / on / to", "in=包含在内部；on=接壤相连；to=隔海/不接壤", "Taiwan is IN China / Russia is ON the north / Japan is TO the east"],
          ["on / over / above", "on 接触表面；over 垂直正上方(反under)；above 斜上方(反below)", "book on desk / bridge over river / plane above clouds / below zero"],
          ["in front of / in the front of", "无 the 在外部前面；有 the 在内部前面", "tree in front of the house / desk in the front of the classroom"],
          ["in / on the tree & wall", "tree: 外来鸟用in，自身果用on；wall: 嵌里面用in，挂表面用on", "bird in the tree / apples on the tree / window in wall / map on wall"],
          ["across / through / over / past", "across 表面横穿；through 内部穿过；over 翻越；past 路过", "walk across the street / sunlight through the window / jump over wall"],
          ["between / among", "between 两者之间(配and)；among 三者及以上之中", "between you and me / popular among the students"]
        ]
      },
      {
        type: "normal",
        title: "🚗 方式、工具与材料介词（中考完形高频！）",
        items: [
          "【交通方式】：by + 交通工具单数（绝无冠词！by bus / by bike / by subway）；⚠ 步行特例：on foot（✗ by foot）！有冠词/物主代词时换 in/on：小车坐里面用 in（in a car），大车/骑乘用 on（on a bus / on my bike）。",
          "【工具 vs 语言 vs 方式】：with + 具体工具/器官（write with a pen / see with eyes）；in + 语言/颜色/材料（in English / in ink / the girl in red）；by + 方式/doing（learn English by reading aloud）。",
          "【制作材料四连】：be made of（看得出原材料：The ring is made of silver.）；be made from（看不出原材料：Paper is made from wood.）；be made in（产地：made in China）；be made by（制作者）。",
          "【except vs besides】：except 是减法“除了……都不”（Everyone went except Tom.）；besides 是加法“除……之外还有”（Besides English, I learn French.）。"
        ]
      },
      {
        type: "examples",
        title: "🔊 经典中考例句（点击喇叭跟读！）",
        items: [
          { en: "It happened on a cold winter morning.", cn: "这件事发生在一个寒冷的冬日早晨。", note: "具体某天的早晨用 on" },
          { en: "Sunlight came into the room through the window.", cn: "阳光透过窗户照进房间。", note: "内部穿过用 through" },
          { en: "You can't succeed without working hard.", cn: "不努力工作你是无法成功的。", note: "介词 without + doing" },
          { en: "I'm looking forward to seeing you again.", cn: "我期待着再次见到你。", note: "look forward to 中 to 是介词，接 doing！" }
        ]
      },
      {
        type: "compare",
        title: "⚠ 中考介词 5 大红绿错题对比",
        pairs: [
          { bad: "✗ I will call you on next Monday.", good: "✓ I will call you next Monday.", why: "next / last / this / every 前绝不加时间介词！" },
          { bad: "✗ He goes to school by a bike / by foot.", good: "✓ He goes to school by bike / on a bike / on foot.", why: "by 后交通工具零冠词；步行固定用 on foot！" },
          { bad: "✗ Instead of watch TV, he read a book.", good: "✓ Instead of watching TV, he read a book.", why: "终极铁律：介词（of, in, without, for, at, by 等）后面接动词必须变 doing！" },
          { bad: "✗ It is impossible of us to live without water.", good: "✓ It is impossible for us to live without water.", why: "形容事情本身（impossible, important, easy）用 for；形容人的品质（wise, kind, clever）用 of！" },
          { bad: "✗ The temperature is 10 degrees under zero.", good: "✓ The temperature is 10 degrees below zero.", why: "温度、海拔等标准刻度“低于”必须用 below，不能用 under！" }
        ]
      },
      {
        type: "mini_check",
        title: "✍ 小试牛刀（点击展开答案自查）",
        items: [
          { q: "1. 单选：— ______ will your father come back? — In three days. (A. How long  B. How soon  C. How often)", a: "选 B（in + 时间段表将来“……之后”，必须用 How soon 提问！）" },
          { q: "2. 填空：She spoke quietly for fear of ______ (wake) the baby.", a: "waking（介词 of 后面接动名词！）" }
        ]
      }
    ]
  },

  // =======================================================================
  // 专题 3：序数词专题
  // =======================================================================
  {
    id: "ordinals",
    title: "3. 序数词专题",
    quizTopic: "ordinals",
    level: "小学5年级 ~ 初中中考必考",
    examWeight: "中考高频：语法填空 / 单选必占 1~2 分",
    intro: "一口气背熟基变序 28 字口诀、避开 7 大拼写重灾区，彻底攻克零冠词特例、a/the 辨析、分数表达法与主谓一致！",
    cards: [
      {
        type: "kid_intro",
        title: "🌱 5年级秒懂：基数词和序数词有什么区别？",
        text: "基数词（one, two, three）回答“有几个？”——比如“我有 3 个苹果”；序数词（first, second, third）回答“排第几？”——比如“我跑了第 1 名、我家住第 5 楼、今天是 5 月 1 号”。在英语里，给东西排顺序时，前面通常要戴一顶小帽子 the（如 the first, the fifth），表示“就是排第几的那个”！"
      },
      {
        type: "mnemonic",
        title: "★ 基变序 28 字黄金口诀（倒背如流！）",
        items: [
          "基变序，有规律，词尾加上 -th；",
          "一二三，特殊记，词尾字母 t, d, d（first 1st, second 2nd, third 3rd）；",
          "八去 t（eight → eighth），九去 e（nine → ninth），ve 要用 f 替（five → fifth, twelve → twelfth）；",
          "整十变 y 为 ie，再加 -th 莫忘记（twenty → twentieth, forty → fortieth, ninety → ninetieth）；",
          "若是遇到几十几，只变个位就可以（twenty-one → twenty-first, ninety-nine → ninety-ninth）！"
        ]
      },
      {
        type: "table",
        title: "📋 1~100 必背序数词与 7 大拼写重灾区（标红必默！）",
        headers: ["数字", "序数词全拼", "缩写", "拼写避坑提醒"],
        rows: [
          ["1 / 2 / 3", "first / second / third", "1st / 2nd / 3rd", "一二三特殊记，末尾 t, d, d"],
          ["4 / 40", "fourth / fortieth ★", "4th / 40th", "★ four 有 u，但 forty / fortieth 没有 u！"],
          ["5 / 12", "fifth ★ / twelfth ★", "5th / 12th", "★ ve 变 f 加 th；12th 缩写是 th 不是 nd！"],
          ["8", "eighth ★", "8th", "★ eight 去 t 加 th（不要双写 t）"],
          ["9 / 19 / 90", "ninth ★ / nineteenth / ninetieth ★", "9th / 19th / 90th", "★ 只有 9 去 e，19 和 90 都保留 e！"],
          ["11 / 12 / 13", "eleventh / twelfth / thirteenth", "11th / 12th / 13th ★", "★ 缩写全部是 th，绝不是 11st / 12nd / 13rd！"],
          ["20 / 21 / 30", "twentieth ★ / twenty-first / thirtieth", "20th / 21st / 30th", "整十 y 变 ie + th；几十几只变个位"]
        ]
      },
      {
        type: "normal",
        title: "🎯 序数词 6 大中考核心用法",
        items: [
          "【零冠词 4 大特例】：① 前有物主代词/所有格（my twelfth birthday，绝不写 my the twelfth）；② 表比赛名次/作副词（come first / win first prize）；③ 固定短语（at first 起初 / first of all 首先）；④ 编号在后（Lesson Five = the fifth lesson）。",
          "【★ 压轴区分 the + 序数词 vs a/an + 序数词】：the second 表顺序“第二”；a second 表“又一、再一（= another）”，如 He failed once, so he tried a second time.（他决定再试一次）。",
          "【★ 分数表达法】：口诀“子基母序，分子大于 1，分母加 s”！👉 1/3 = one third；2/3 = two thirds；3/5 = three fifths；特例：1/2 = a half，1/4 = a quarter，3/4 = three quarters。",
          "【★ 分数 + of 主谓一致】：谓语单复数完全看 of 后面的名词！Two thirds of the students ARE boys.（复数） / Three fourths of the water IS clean.（不可数→单数）。",
          "【最高级搭配】：the + 序数词 + 形容词最高级 + 单数名词 👉 The Yellow River is the second longest river in China.（中国第二长河）。",
          "【日期 / 楼层 / 生日 / 年龄】：日期楼层用 on（on October 1st / on the fifth floor）；几岁生日用序数词（on his twelfth birthday）；“在某人几十多岁时”用基数词复数（in his twenties，不是 twentieth！）。"
        ]
      },
      {
        type: "compare",
        title: "⚠ 中考序数词 5 大红绿错题对比",
        pairs: [
          { bad: "✗ Today is my the twelfth birthday.", good: "✓ Today is my twelfth birthday.", why: "前面已有物主代词 my，绝不能再加 the！" },
          { bad: "✗ He lives on the nineth / fourtieth floor.", good: "✓ He lives on the ninth / fortieth floor.", why: "nine 去 e 变 ninth；forty 无 u，变 fortieth！" },
          { bad: "✗ Two third of the milk are on the table.", good: "✓ Two thirds of the milk is on the table.", why: "分子 2 > 1 分母加 s（thirds）；milk 不可数，谓语用 is！" },
          { bad: "✗ Please turn to the Lesson Two.", good: "✓ Please turn to Lesson Two / the second lesson.", why: "名词+基数词编号不加 the 且首字母大写！" },
          { bad: "✗ My uncle is in his thirtieth.", good: "✓ My uncle is in his thirties.", why: "“在某人三十多岁时”用基数词复数 thirties，不用序数词！" }
        ]
      },
      {
        type: "mini_check",
        title: "✍ 小试牛刀（点击展开答案自查）",
        items: [
          { q: "1. 单选：Although he failed twice, he wanted to try ______ third time. (A. the  B. a  C. /)", a: "选 B（a third time 表示“再一次，又一次”！）" },
          { q: "2. 填空：September is the ______ (nine) month of a year.", a: "ninth（nine 去 e 加 th！）" }
        ]
      }
    ]
  },

  // =======================================================================
  // 专题 4：人称代词与五格变换
  // =======================================================================
  {
    id: "pronouns",
    title: "4. 人称代词与五格变换",
    quizTopic: "pronouns",
    level: "小学5年级 ~ 初中中考必考",
    examWeight: "中考高频：几乎 100% 必考，占 2~4 分",
    intro: "一张“五格总表”打通主格、宾格、形容词性/名词性物主代词与反身代词，攻克双重所有格与 it / one / that 压轴辨析！",
    cards: [
      {
        type: "kid_intro",
        title: "🌱 5年级秒懂：为什么“我”在英语里有 5 张脸？",
        text: "在中文里，不管“我”站在句子哪里，都只写一个“我”。但在英语里，代词是个“变脸大师”——它站在不同岗位，就要换不同制服！① 当老大做动作（动词前）穿【主格】制服 I；② 当跟班被动作指着（动词/介词后）穿【宾格】制服 me；③ 后面跟着东西说“我的书”穿【形物】my；④ 后面不跟东西单独说“这书是我的”穿【名物】mine；⑤ 动作落回自己身上说“我自己”穿【反身】myself！"
      },
      {
        type: "table",
        title: "📋 代词“五格”变换全景总表（标红为中考最高频失分点！）",
        headers: ["人称", "主格(动前)", "宾格(动/介后)", "形物(+名词)", "名物(单独用)", "反身代词(……自己)"],
        rows: [
          ["我 (单)", "I", "me", "my", "mine ★", "myself"],
          ["你 (单)", "you", "you", "your", "yours", "yourself"],
          ["他 (单)", "he", "him", "his", "his ★", "himself ★"],
          ["她 (单)", "she", "her", "her", "hers ★", "herself"],
          ["它 (单)", "it", "it", "its ★", "its ★", "itself"],
          ["我们 (复)", "we", "us", "our", "ours", "ourselves ★"],
          ["你们 (复)", "you", "you", "your", "yours", "yourselves ★"],
          ["他们 (复)", "they", "them", "their", "theirs", "themselves ★"]
        ]
      },
      {
        type: "mnemonic",
        title: "★ 四大秒杀口诀（做代词题一步到位！）",
        items: [
          "【主宾格位置口诀】：动词前用主格，动词、介词后用宾格！（例：She loves him. / between you and me）",
          "【并列人称礼貌排序】：单数“二、三、一”（you, he and I）；复数“一、二、三”（we, you and they）；承认错误“我排第一”（I and Tom broke the window）！",
          "【物主代词 6 字诀】：“有名则形，无名则名”！空格后有名词用形物（my book），没名词用名物（mine = my book）。",
          "【反身代词构成口诀】：一二人称形物加（my/our/your + self/selves），第三人称宾格加（him/her/it/them + self/selves）！绝没有 hisself / theirselves！"
        ]
      },
      {
        type: "normal",
        title: "🔥 反身代词 8 大必背短语 & 特殊代词 it 压轴辨析",
        items: [
          "【反身代词 8 大短语】：① enjoy oneself（玩得开心） ② help oneself to...（随便吃/喝） ③ teach oneself = learn by oneself（自学） ④ by oneself（独自） ⑤ look after oneself（照顾自己） ⑥ hurt oneself（伤到自己） ⑦ dress oneself（自己穿衣） ⑧ say to oneself（自言自语）。",
          "【双重所有格】：a / this / some + 名词 + of + 名词性物主代词 👉 a friend of mine（我的一位朋友，✗ a friend of me）。",
          "【形式主语 & 形式宾语 it】：It is + adj. + (for/of sb.) + to do sth.；find / think / make + it + adj. + to do sth.（I find it easy to learn English.）。",
          "【★ 中考压轴辨析 it / one / that】：it 指“同名同物”（就是刚才那一个）；one 指“同名异物”泛指（复数 ones，如 buy a new one）；that 常用于比较级特指同类单数/不可数（The weather in Beijing is colder than that in Guangzhou.）。"
        ]
      },
      {
        type: "compare",
        title: "⚠ 中考代词 5 大红绿错题对比",
        pairs: [
          { bad: "✗ Keep the secret between you and I.", good: "✓ Keep the secret between you and me.", why: "介词 between 后面两个代词都必须用宾格！" },
          { bad: "✗ Look at the cat! It's washing it's face.", good: "✓ Look at the cat! It's washing its face.", why: "It's = It is；its（它的）是物主代词，绝不能加撇号！" },
          { bad: "✗ Boys and girls, help yourself to some fruit!", good: "✓ Boys and girls, help yourselves to some fruit!", why: "呼语 Boys and girls 是复数，反身代词必须用 yourselves！" },
          { bad: "✗ Tom taught hisself to play the guitar.", good: "✓ Tom taught himself to play the guitar.", why: "第三人称反身代词用宾格 him + self → himself！" },
          { bad: "✗ This red bike is her, not my.", good: "✓ This red bike is hers, not mine.", why: "后面没有名词（无名则名），必须用名词性物主代词 hers 和 mine！" }
        ]
      },
      {
        type: "mini_check",
        title: "✍ 小试牛刀（点击展开答案自查）",
        items: [
          { q: "1. 填空：Everyone has something they don't like about ______ (they).", a: "themselves（课文 A red, red rose 原句！复数反身代词）" },
          { q: "2. 单选：The population of China is larger than ______ of Japan. (A. it  B. one  C. that)", a: "选 C（比较级特指同类不可数/单数名词 population 用 that！）" }
        ]
      }
    ]
  },

  // =======================================================================
  // 专题 5：疑问句与常见五大提问（新增同步！）
  // =======================================================================
  {
    id: "questions",
    title: "5. 疑问句与五大提问",
    quizTopic: "questions",
    level: "小学5年级 ~ 初中中考必考",
    examWeight: "中考高频：单选 / 句型转换 / 情景交际必占 3~4 分",
    intro: "彻底掌握一般疑问句 3 步口诀、“照妖镜”助动词、Must/May/Could 特例回答、5W 提问与 How 家族 7 兄弟秒杀法！",
    cards: [
      {
        type: "kid_intro",
        title: "🌱 5年级秒懂：英语怎么把普通句子变成“提问句”？",
        text: "把陈述句变成一般疑问句，就像玩“找队长”游戏！① 如果句子里本来就有【三大队长】——be 动词(am/is/are/was/were)、情态动词(can/must/will/should) 或现在完成时 have/has，直接把队长请到最前面站队就行！② 如果句子里没有队长，只有普通动作词（比如 like, play, went），就要从外面请【助动词三兄弟 Do / Does / Did】来当队长。注意：这三兄弟自带“照妖镜”，它们一出场，后面的动词必须立刻现出原形（去 s、去 ed）！"
      },
      {
        type: "steps",
        title: "🚀 一般疑问句 3 步口诀 & 对划线部分提问 4 步法",
        steps: [
          { num: "Step 1 · 一提/借", title: "提队长或请照妖镜", desc: "有 be/情态/完成时have 直接提前；只有实义动词则句首借 Do / Does / Did，且动词回原形！" },
          { num: "Step 2 · 二变词", title: "人称与标志词同步变", desc: "I/we→you，my/our→your，some→any（委婉请求保留some），already→yet放句末！" },
          { num: "Step 3 · 选问词", title: "特殊疑问句加 5W/How", desc: "对划线部分提问：定准疑问词放句首 + 一般疑问句语序 + 删去划线部分！" },
          { num: "Step 4 · 查特例", title: "疑问词作主语不倒装", desc: "Who broke the window? / What happened? 疑问词当主语直接用陈述语序！" }
        ]
      },
      {
        type: "table",
        title: "📋 常见五大提问（5W）+ How 家族 7 兄弟秒杀速查表",
        headers: ["疑问词", "提问内容", "答句“秒杀题眼” ★", "经典例句"],
        rows: [
          ["What", "事物/职业/颜色/星期/时刻", "a teacher / red / 7:30 / Monday", "What does he do? / What time is it?"],
          ["Who / Whose", "谁 / 谁的（所属）", "Miss Wang / It's mine / Lily's", "Who is she? / Whose pen is this?"],
          ["Where", "地点、位置", "in Beijing / on the fifth floor", "Where do you live?"],
          ["When", "宽泛时间（年/月/日）", "in 2021 / on May 1st / yesterday", "When is your birthday?"],
          ["Why", "原因（用 Because 答）", "Because she wanted to...", "Why did Sally keep her hair long?"],
          ["How many / much", "可数数量 / 不可数数量与价格", "Thirty / 50 yuan / two glasses", "How many students? / How much is it?"],
          ["How long ★", "长度 / 持续多久", "for two years / since 2021", "How long have you lived here?"],
          ["How often ★", "频率（多久一次）", "twice a week / every day / never", "How often do you exercise?"],
          ["How soon ★", "多久以后（配将来时！）", "in + 一段时间 (in three days)", "How soon will he come back?"],
          ["How far ★", "距离（多远）", "5 km / ten minutes' walk", "How far is it from home to school?"]
        ]
      },
      {
        type: "normal",
        title: "⚡ 一般疑问句 3 大必考特例回答 & 选择/反意疑问句",
        items: [
          "【★ Must I...? 否定回答】：必须用 No, you needn't. 或 No, you don't have to.（不必）！绝不能用 No, you mustn't（禁止）！",
          "【★ May I...? 否定回答】：肯定 Yes, you may / Sure；否定 No, you can't / mustn't（不用 mayn't）。",
          "【★ Could you please...?】：此处 Could 表委婉请求（不是过去时），回答用 Yes, I can / Sure / Sorry, I can't（不用 could）！",
          "【★ 选择疑问句（A or B）】：绝不能用 Yes 或 No 回答！直接选一个回答（Tea, please. / Both. / Neither.）。",
          "【★ 反意疑问句】：前肯后否、前否后肯；前句含 hardly / never / few / little / nothing 视为前否，后用肯定（He hardly plays games, does he?）。"
        ]
      },
      {
        type: "examples",
        title: "🔊 经典中考例句（点击喇叭跟读！）",
        items: [
          { en: "Does Tom like reading Chinese literature? — Yes, he does.", cn: "汤姆喜欢读中国文学吗？——是的，他喜欢。", note: "Does 后动词 likes 还原为 like" },
          { en: "Would you like some orange juice? — Yes, please.", cn: "你想喝点橙汁吗？——好的，请来一点。", note: "委婉邀请保留 some，不改 any" },
          { en: "How soon will the bridge be finished? — In two months.", cn: "这座桥多久以后建成？——两个月后。", note: "in + 时间段配 How soon" },
          { en: "Who painted a red rose on her face?", cn: "谁在自己脸上画了一朵红玫瑰？", note: "Who 作主语，直接用陈述语序" }
        ]
      },
      {
        type: "compare",
        title: "⚠ 中考疑问句 5 大红绿错题对比",
        pairs: [
          { bad: "✗ Does your brother likes playing basketball?", good: "✓ Does your brother like playing basketball?", why: "助动词 Do / Does / Did 是照妖镜，后面实义动词必须打回原形！" },
          { bad: "✗ — Are you ready?  — Yes, I'm.", good: "✓ — Are you ready?  — Yes, I am.", why: "一般疑问句的肯定简略回答绝不能缩写！" },
          { bad: "✗ — Must I go now?  — No, you mustn't.", good: "✓ — Must I go now?  — No, you needn't / don't have to.", why: "mustn't 意思是“禁止”，表示“不必”要用 needn't / don't have to！" },
          { bad: "✗ — Do you want tea or milk?  — Yes, tea please.", good: "✓ — Do you want tea or milk?  — Tea, please.", why: "选择疑问句绝不能用 Yes 或 No 回答！" },
          { bad: "✗ How long will he come back? — In three days.", good: "✓ How soon will he come back? — In three days.", why: "看到将来时答句 in + 时间段，必须用 How soon，不是 How long！" }
        ]
      },
      {
        type: "mini_check",
        title: "✍ 小试牛刀（点击展开答案自查）",
        items: [
          { q: "1. 改一般疑问句：He has already finished his homework.", a: "Has he finished his homework yet?（注意 already 变 yet 放句末！）" },
          { q: "2. 对划线部分提问：They have English classes [five times a week].", a: "How often do they have English classes?（频率用 How often！）" }
        ]
      }
    ]
  },

  // =======================================================================
  // 专题 6：动词 8 大时态全精讲（新增同步！）
  // =======================================================================
  {
    id: "tenses",
    title: "6. 动词 8 大时态全精讲",
    quizTopic: "tenses",
    level: "小学5年级 ~ 初中中考语法王牌",
    examWeight: "中考第一大考点：单选 / 完形 / 语法填空 / 作文必占 10~15 分！",
    intro: "用“时间相机”大白话秒懂 8 大时态（一般现在/过去/将来、现在/过去进行、现在/过去/将来完成时），一次性打通主将从现、when vs while、been to / gone to 与瞬间动词转延续！",
    cards: [
      {
        type: "kid_intro",
        title: "🌱 5年级秒懂：英语为什么有这么多“时态”？",
        text: "中文说“我昨天吃饭、我每天吃饭、我明天吃饭”，“吃”字从来不变；但英语动词就像一台“时间相机”——它必须换衣服来告诉你两件事：① 动作发生在什么时间（过去 / 现在 / 将来）；② 动作处于什么状态（平时习惯 / 正在进行 / 已经完成）。把【3个时间 × 3种状态】像九宫格一样拼起来，初中全部 8 大时态你 1 分钟就能看透！"
      },
      {
        type: "table",
        title: "📋 全景总表：一张表看清英语 8 大核心时态公式 & 标志词",
        headers: ["时态名称", "核心动词公式", "大白话含义", "时间标志词（秒杀题眼！）"],
        rows: [
          ["1. 一般现在时", "do / does (am/is/are)", "平时习惯、客观真理、主将从现", "every day, always, usually, often, twice a week"],
          ["2. 一般过去时", "did (was / were)", "过去发生并已结束（不谈现在）", "yesterday, ...ago, last week, in 2021, just now"],
          ["3. 一般将来时", "will do / be going to do", "将来打算或即将发生", "tomorrow, next week, in+时间段, soon, in 2030"],
          ["4. 现在进行时", "am / is / are + doing", "此时此刻或现阶段正在做", "now, at the moment, Look!, Listen!, these days"],
          ["5. 过去进行时", "was / were + doing", "过去某一精确时刻正在做", "at 8 last night, at that time, when / while"],
          ["6. 现在完成时 ★", "have / has + done", "过去开始持续至今 / 影响留到现在", "already, yet, ever, never, just, for+段, since+点"],
          ["7. 过去完成时 ★", "had + done", "“过去的过去”（在过去某事之前已完成）", "by the end of last..., by the time+过去时"],
          ["8. 将来完成时 ★", "will have + done", "到将来某一时刻之前“届时已完成”", "by next year, by the end of next..., by+将来时间"]
        ]
      },
      {
        type: "mnemonic",
        title: "★ 中考时态 5 大王牌口诀（考前必背！）",
        items: [
          "【主将从现】：if(如果) / unless(除非) / as soon as(一…就) / until(直到) 引导从句表将来，主句用将来时，从句必须用【一般现在时】！（I will call you as soon as I arrive.）",
          "【一般过去 vs 现在完成】：只要句中出现具体过去时间（yesterday / ago / in 2021 / just now / When did...?），绝不能用现在完成时，必须用【一般过去时】！",
          "【when vs while】：长动作被短动作打断 → 过去进行 + when + 一般过去；两个长动作同时进行 → while + 两个过去进行（while 后必接延续动词）！",
          "【三剑客辨析】：have been to（去过已回）；have gone to（去了未回）；have been in + 地点 + 时间段（在某地待了多久）！",
          "【过去完成 vs 将来完成】：by the time + 过去时 → 主句 had done（过去的过去）；by + 将来时间 / by the time + 一般现在时 → 主句 will have done（届时已完成）！"
        ]
      },
      {
        type: "table",
        title: "🔥 现在完成时第一杀手：瞬间动词 → 延续性动词 12 组必背转换表（配 for / since！）",
        headers: ["瞬间动词（绝不能配 for/since）", "变身延续性状态（可配 for/since）", "瞬间动词", "变身延续性状态"],
        rows: [
          ["buy（买）", "have (had) ★", "begin / start（开始）", "be on ★"],
          ["borrow（借入）", "keep (kept) ★", "finish / end（结束）", "be over ★"],
          ["die（去世）", "be dead ★", "open（打开）", "be open"],
          ["leave（离开）", "be away (from) ★", "close（关闭）", "be closed"],
          ["arrive / reach / come（到达）", "be in / be at / be here ★", "marry（结婚）", "be married ★"],
          ["join（加入组织）", "be in / be a member of ★", "catch a cold（感冒）", "have a cold"]
        ]
      },
      {
        type: "examples",
        title: "🔊 8 大时态经典中考例句（点击喇叭跟读！）",
        items: [
          { en: "Our teacher told us that the earth moves around the sun.", cn: "老师告诉我们地球绕着太阳转。", note: "客观真理永用一般现在时" },
          { en: "If it doesn't rain tomorrow, we will go hiking together.", cn: "如果明天不下雨，我们就一起去徒步。", note: "主将从现：从句用 doesn't rain" },
          { en: "While my mother was cooking, my father was reading a newspaper.", cn: "妈妈做饭的时候，爸爸正在看报纸。", note: "while 连接两个同时进行的过去长动作" },
          { en: "I have kept this library book for two weeks.", cn: "这本图书馆的书我已经借了两周了。", note: "for two weeks，borrow 变延续动词 keep" },
          { en: "By the time I got to the station, the train had already left.", cn: "我到达车站时，火车已经开走了。", note: "过去完成时：先开走 had left，后到达 got" },
          { en: "By the end of next year, we will have learned 3,000 English words.", cn: "到明年年底，我们就已经学完 3000 个英语单词了。", note: "将来完成时：by+将来时间 配 will have done" }
        ]
      },
      {
        type: "compare",
        title: "⚠ 中考时态 6 大红绿错题对比（一眼避坑！）",
        pairs: [
          { bad: "✗ There will have a basketball match tomorrow.", good: "✓ There will be a basketball match tomorrow.", why: "There be 句型的将来时是 There will be / There is going to be，绝不能把 be 变成 have！" },
          { bad: "✗ I have bought this bike for three years.", good: "✓ I have had this bike for three years. / I bought it 3 years ago.", why: "buy 是瞬间动作，不能和 for three years 连用，必须变身为延续动词 have！" },
          { bad: "✗ She has bought this silver ring two days ago.", good: "✓ She bought this silver ring two days ago.", why: "two days ago 是明确的过去时间，只能用一般过去时，不能用现在完成时！" },
          { bad: "✗ — Where is Lily? — She has been to the bookstore.", good: "✓ — Where is Lily? — She has gone to the bookstore.", why: "人不在现场、还没回来，必须用 has gone to（去过已回才用 has been to）！" },
          { bad: "✗ I am knowing the answer to this question.", good: "✓ I know the answer to this question.", why: "表示认知/情感的状态动词（know, like, love, hate, want, believe）通常不用于进行时！" },
          { bad: "✗ By the time you will arrive, I will have cooked dinner.", good: "✓ By the time you arrive, I will have cooked dinner.", why: "将来完成时搭配 by the time 从句时，从句遵循主将从现，用一般现在时！" }
        ]
      },
      {
        type: "mini_check",
        title: "✍ 小试牛刀（点击展开答案自查）",
        items: [
          { q: "1. 填空：His grandpa ______ (die) for three years, and we still miss him.", a: "has been dead（有 for three years，瞬间动词 die 变延续状态 be dead！）" },
          { q: "2. 填空：By the time we arrived, the movie ______ (be) on for 10 minutes.", a: "had been（过去的过去用过去完成时 had + 过去分词 been！）" }
        ]
      }
    ]
  },

  // =======================================================================
  // 专题 7：常用动词变形大全（70+不规则动词表 · 新增同步！）
  // =======================================================================
  {
    id: "verb_forms",
    title: "7. 常用动词变形大全",
    quizTopic: "tenses",
    level: "小学5年级 ~ 初中中考必背工具表",
    examWeight: "所有时态与语态的拼写底座：变错一个字母整题归零！",
    intro: "最全、最细的动词变形手册：三单 (-s/-es)、现在分词 (-ing 与重读闭音节双写清单)、-ed 规则与发音，以及按 AAA / ABA / ABB / ABC 科学分组的 70+ 中考必背不规则动词总表！",
    cards: [
      {
        type: "kid_intro",
        title: "🌱 5年级秒懂：英语每个动词有“5 套衣服”！",
        text: "记住一个动词的 5 种形态，你就打通了初中所有时态和被动语态：① 原形（play / write）；② 第三人称单数（plays / writes，he/she/it 专用）；③ 现在分词 -ing（playing / writing，进行时 & 介词后专用）；④ 过去式（played / wrote，一般过去时专用）；⑤ 过去分词（played / written，完成时 have/had done & 被动语态专用）。规则动词穿 -ed，不规则动词按 AAA / ABA / ABB / ABC 四组背，快 3 倍！"
      },
      {
        type: "table",
        title: "📋 规则动词三大变形速查：三单 (-s/-es) · 现在分词 (-ing) · 过去式 (-ed)",
        headers: ["变形类别", "核心规律", "高频示例", "易错陷阱 ★"],
        rows: [
          ["三单：一般 / s,x,sh,ch,o", "直接 +s；s/x/sh/ch/o 结尾 +es", "works, plays; passes, watches, goes, does", "★ 特殊：have → has"],
          ["三单：以 y 结尾", "辅音+y 变 i 加 es；元音+y 直接 +s", "study→studies, fly→flies; play→plays", "★ 先看 y 前是不是 a/e/i/o/u"],
          ["-ing：去哑e / ie变y", "不发音 e 去 e 加 ing；ie 变 y 加 ing", "write→writing, hate→hating; die→dying, lie→lying, tie→tying ★", "★ see→seeing, agree→agreeing 不去e！"],
          ["-ing：重读闭音节双写 ★", "末尾“辅+元+辅”且重读，双写尾字母+ing", "run→running, swim→swimming, sit→sitting, stop→stopping, begin→beginning, forget→forgetting, plan→planning", "★ 绝不双写大坑：open→opening, listen→listening, visit→visiting, happen→happening！"],
          ["-ed：规则变化", "一般+ed；哑e+d；辅+y变ied；重读闭音节双写+ed", "worked, lived, studied, satisfied; stopped, planned, dropped, preferred ★", "🔊 发音：清后/t/、浊元/d/、t/d后/ɪd/"]
        ]
      },
      {
        type: "table",
        title: "① 不规则动词表（1）：AAA 型（原形=过去式=过去分词） & ABA 型（原形=过去分词）",
        headers: ["分组类型", "动词原形", "过去式", "过去分词", "中文意思 & 提醒"],
        rows: [
          ["AAA (10词)", "cut / put / let", "cut / put / let", "cut / put / let", "切 / 放 / 让（-ing 双写 cutting/putting/letting）"],
          ["AAA", "hit / hurt", "hit / hurt", "hit / hurt", "撞击 / 伤害（hitting）"],
          ["AAA", "cost / set", "cost / set", "cost / set", "花费 / 设立（setting）"],
          ["AAA", "shut / spread", "shut / spread", "shut / spread", "关闭 / 传播（shutting）"],
          ["AAA ★", "read", "read /red/ ★", "read /red/ ★", "读（拼写不变，过去式/过去分词读 /red/！）"],
          ["ABA (3词)", "come", "came", "come ★", "来（coming）"],
          ["ABA", "become", "became", "become ★", "变成，成为"],
          ["ABA", "run", "ran", "run ★", "跑（running）"]
        ]
      },
      {
        type: "table",
        title: "② 不规则动词表（2）：ABB 型大全（过去式 = 过去分词，中考最高频 39 词！）",
        headers: ["分组记忆", "原形", "过去式 / 过去分词（同形！）", "中文意思"],
        rows: [
          ["-aught/-ought ★", "buy / bring / think / fight", "bought / brought / thought / fought", "买 / 带来(有r!) / 思考 / 打架"],
          ["-aught ★", "catch / teach", "caught / taught", "抓住 / 教（注意用 a！）"],
          ["-ept / -elt", "feel / keep / sleep / sweep", "felt / kept / slept / swept", "感觉 / 保持 / 睡 / 扫"],
          ["变 t / d", "leave / meet / lead / feed", "left / met / led / fed", "离开 / 遇见 / 带领 / 喂养"],
          ["-end → -ent ★", "send / spend / lend", "sent / spent / lent", "寄 / 花费 / 借出"],
          ["变 t 组", "build / mean / learn / burn / lose", "built / meant / learnt / burnt / lost", "建造 / 意思是 / 学 / 烧 / 丢失"],
          ["高频元音变", "find / get / have / hear / hold", "found / got / had / heard / held", "找到 / 得到 / 有 / 听见 / 举办"],
          ["高频元音变", "make / pay / say / sell / tell", "made / paid ★ / said ★ / sold / told", "制作 / 支付 / 说(/sed/) / 卖 / 告诉"],
          ["高频元音变", "sit / stand / understand / win", "sat / stood / understood / won ★", "坐 / 站 / 理解 / 赢"],
          ["高频特色组", "stick / shine / dig / hang / shoot / lay", "stuck ★ / shone / dug / hung / shot / laid ★", "坚持粘贴 / 照耀 / 挖 / 悬挂 / 拍摄 / 放置下蛋"]
        ]
      },
      {
        type: "table",
        title: "③ 不规则动词表（3）：ABC 型大全（三个形态全不同，36 词韵律分组！）",
        headers: ["韵律分组", "原形", "过去式", "过去分词", "中文意思"],
        rows: [
          ["i → a → u ★", "begin / drink / ring", "began / drank / rang", "begun / drunk / rung", "开始 / 喝 / 响铃"],
          ["i → a → u ★", "sing / swim / sink", "sang / swam / sank", "sung / swum / sunk", "唱歌 / 游泳 / 下沉"],
          ["ow/aw→ew→n", "blow / draw / fly", "blew / drew / flew ★", "blown / drawn / flown ★", "吹 / 画 / 飞"],
          ["ow→ew→own", "grow / know / throw", "grew / knew / threw", "grown / known / thrown", "生长 / 知道 / 扔"],
          ["超级核心", "be (am/is/are) / do / go", "was, were / did / went", "been / done / gone", "是 / 做 / 去"],
          ["-en 结尾", "eat / fall / give / forgive", "ate / fell / gave / forgave", "eaten / fallen / given / forgiven", "吃 / 落下 / 给 / 原谅"],
          ["-en 结尾", "see / take / mistake", "saw / took / mistook", "seen / taken / mistaken", "看见 / 拿走 / 误解"],
          ["双写 d/t+en ★", "drive / ride / write / rise", "drove / rode / wrote / rose", "driven / ridden ★ / written ★ / risen", "驾驶 / 骑 / 写 / 升起"],
          ["-oken / -osen", "break / speak / choose / steal", "broke / spoke / chose / stole", "broken / spoken / chosen / stolen", "打破 / 说 / 选择 / 偷"],
          ["高频压轴 ★", "wake / wear / forget", "woke / wore / forgot", "woken / worn / forgotten ★", "醒来 / 穿戴 / 忘记"],
          ["高频压轴", "hide / bite / show", "hid / bit / showed", "hidden / bitten / shown", "藏 / 咬 / 展示"]
        ]
      },
      {
        type: "compare",
        title: "⚠ 终极魔王避坑：lie vs lay & 双写陷阱对比",
        pairs: [
          { bad: "✗ He lied on the grass to look at the stars. (想说“躺”)", good: "✓ He lay on the grass to look at the stars.", why: "背熟口诀“规则的撒谎，不规则的躺，躺过就下蛋，下蛋不规则”：lie(撒谎)-lied-lied；lie(躺)-lay-lain；lay(放置/下蛋)-laid-laid！" },
          { bad: "✗ She is openning / listenning / visitting now.", good: "✓ She is opening / listening / visiting now.", why: "双音节词重音在第一音节时绝不双写！只有重音在第二音节（begin→beginning, forget→forgetting, prefer→preferring）才双写！" },
          { bad: "✗ He sticked a photo and teached me English.", good: "✓ He stuck a photo and taught me English.", why: "stick→stuck→stuck，teach→taught→taught（都是 ABB 型不规则动词！）" }
        ]
      },
      {
        type: "mini_check",
        title: "✍ 小试牛刀（点击展开答案自查）",
        items: [
          { q: "1. 写出三单、-ing、过去式、过去分词：swim / stop / forget / write", a: "swim: swims, swimming, swam, swum | stop: stops, stopping, stopped, stopped | forget: forgets, forgetting, forgot, forgotten | write: writes, writing, wrote, written" },
          { q: "2. 辨析填空：The hen ______ (lay 下蛋) an egg, and the dog is ______ (lie 躺) beside it.", a: "laid（lay 过去式）; lying（lie 变现在分词 ie→y+ing）" }
        ]
      }
    ]
  }
];
