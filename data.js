// =========================================================================
// 外研版八年级上册 Unit 1 This is me · 系统化英语家教平台核心知识库
// =========================================================================

window.TUTOR_DATA = {
  lessons: [
    {
      id: "L1", date: "2026-11-29", type: "vocab", badge: "词汇课",
      title: "第 1 课：Unit 1 基础核心 17 词",
      summary: "suppose, birthmark, bright, strawberry, crowded, disaster, therefore, cover, instead, although, bathroom, quickly, truly, paint, yet, anyway, already",
      tags: ["17个核心词", "instead of doing", "although 不与 but 连用", "already / yet"],
      targetView: "vocab", filterKey: "L1"
    },
    {
      id: "L2", date: "2026-12-05", type: "vocab", badge: "词汇 + 语法",
      title: "第 2 课：进阶 14 词 + 语法：名词的单复数",
      summary: "difference ~ quality 14词精讲；系统掌握可数/不可数、5大规则与不规则复数、中考8大陷阱。",
      tags: ["14个核心词", "名词单复数", "f/fe & o 口诀", "German→Germans"],
      targetView: "vocab", filterKey: "L2"
    },
    {
      id: "L3", date: "2026-12-20", type: "vocab", badge: "词汇 + 语法",
      title: "第 3 课：突破 7 词 + 语法：介词的用法",
      summary: "impossible ~ fear 7词精讲；全面梳理时间、方位、方向、方式材料介词及“介词+doing”铁律。",
      tags: ["7个核心词", "时间 at/on/in", "零介词陷阱", "介词+doing"],
      targetView: "vocab", filterKey: "L3"
    },
    {
      id: "L4", date: "2026-12-26", type: "vocab", badge: "词汇课",
      title: "第 4 课：苏炳添专题 10 词精讲",
      summary: "succeed, excellent, second, satisfied, risky, zero, Olympics, athlete, stick, superman 深度精讲与旧知联动。",
      tags: ["10个核心词", "stick to doing", "be satisfied with", "below zero"],
      targetView: "vocab", filterKey: "L4"
    },
    {
      id: "G3", date: "2026-12-26", type: "grammar", badge: "语法专题",
      title: "语法专题：序数词的拼写、用法与题型",
      summary: "基变序28字口诀、7大拼写重灾区、零冠词4特例、a/the 辨析、分数“子基母序”与主谓一致。",
      tags: ["fifth/ninth/twelfth", "a second time", "分数主谓一致", "the+序数词+最高级"],
      targetView: "grammar", filterKey: "ordinals"
    },
    {
      id: "R1", date: "2026-12-26", type: "reading", badge: "课文精讲",
      title: "课文精讲：A red, red rose（逐段精读）",
      summary: "6段全文精读、Sally情感变化曲线、天气隐喻赏析、20个必背短语、现在完成时与中考写作模板。",
      tags: ["情感变化主线", "feel sb. doing", "to my surprise", "现在完成时"],
      targetView: "reading", filterKey: "rose"
    },
    {
      id: "G4", date: "2026-12-26", type: "grammar", badge: "语法专题",
      title: "语法专题：人称代词与“五格”变换",
      summary: "主格/宾格/形物/名物/反身代词全景表、礼貌排序、有名则形/无名则名、双重所有格、it/one/that辨析。",
      tags: ["五格总表", "a friend of mine", "反身代词8短语", "it/one/that"],
      targetView: "grammar", filterKey: "pronouns"
    },
    {
      id: "G5", date: "2027-01-01", type: "grammar", badge: "语法专题",
      title: "语法专题：疑问句、五大提问与一般疑问句",
      summary: "一般疑问句3步口诀、照妖镜助动词、Must/May/Could特例、5W提问、How家族7兄弟与划线提问4步法。",
      tags: ["一般疑问句", "5W+How家族", "Must否定用needn't", "划线提问4步法"],
      targetView: "grammar", filterKey: "questions"
    },
    {
      id: "G6", date: "2027-01-01", type: "grammar", badge: "语法王牌",
      title: "语法专题：动词 8 大时态全精讲",
      summary: "一般现在/过去/将来、现在/过去进行、现在/过去/将来完成时全景梳理，攻克主将从现、when/while与瞬间转延续。",
      tags: ["8大时态总表", "主将从现", "瞬间转延续12组", "had done / will have done"],
      targetView: "grammar", filterKey: "tenses"
    },
    {
      id: "G7", date: "2027-01-01", type: "grammar", badge: "核心速查",
      title: "语法专题：常用动词变形大全（70+不规则表）",
      summary: "三单(-s/-es)、现在分词(-ing双写清单与不双写陷阱)、-ed发音，以及按AAA/ABA/ABB/ABC分组的70+不规则动词总表。",
      tags: ["重读闭音节双写", "AAA/ABA/ABB/ABC", "70+不规则动词", "lie vs lay"],
      targetView: "grammar", filterKey: "verb_forms"
    },
    {
      id: "R2", date: "2027-01-01", type: "reading", badge: "课文精讲",
      title: "课文精讲：Impossible → I'm possible（苏炳添）",
      summary: "5段全文精读、苏炳添成长时间轴、过去完成时 had run、stop doing vs to do、the first...to do 与中考写作模板。",
      tags: ["苏炳添时间轴", "hold sb. back", "clocked 熟词生义", "as long as"],
      targetView: "reading", filterKey: "su"
    }
  ],

  vocab: [
    // ===== Lesson 1 (17 words) =====
    { id:"w1", lesson:"L1", word:"suppose", ipa:"/səˈpəʊz/", meaning:"v. 认为；猜想；假设",
      phrases:["I suppose (that)... 我想……", "be supposed to do sth. 应该做某事"],
      example:"I suppose (that) she likes drawing. 我想她喜欢画画。",
      exam:"口语中 that 可省略；拓展中考高频：be supposed to do sth.（按规定/约定应该做某事）。" },
    { id:"w2", lesson:"L1", word:"birthmark", ipa:"/ˈbɜːθmɑːk/", meaning:"n. 胎记（可数）",
      phrases:["a birthmark on her face 她脸上的一块胎记"],
      example:"She has a small birthmark on her arm. 她胳膊上有一小块胎记。",
      exam:"合成词 birth + mark，复数 birthmarks；身体表面用介词 on。" },
    { id:"w3", lesson:"L1", word:"bright", ipa:"/braɪt/", meaning:"adj. 明亮的；鲜艳的；聪明的",
      phrases:["bright red 鲜红色", "a bright student 聪明的学生", "shine brightly 明亮地照耀"],
      example:"She painted the rose bright red. 她把玫瑰涂成了鲜红色。",
      exam:"副词 brightly 修饰动词（shine brightly）；一词多义需结合语境判断。" },
    { id:"w4", lesson:"L1", word:"strawberry", ipa:"/ˈstrɔːbəri/", meaning:"n. 草莓（可数）",
      phrases:["two strawberries 两颗草莓", "the colour of a strawberry 草莓的颜色"],
      example:"We picked many fresh strawberries on the farm.",
      exam:"辅音字母+y 结尾，变复数改 y 为 i 加 es → strawberries！" },
    { id:"w5", lesson:"L1", word:"crowded", ipa:"/ˈkraʊdɪd/", meaning:"adj. 拥挤的",
      phrases:["a crowded bus 拥挤的公交车", "be crowded with... 挤满……"],
      example:"The bus was crowded with students in the morning.",
      exam:"名词 crowd（人群）；拼写注意两个 d（crow-d-e-d）；高频搭配 be crowded with。" },
    { id:"w6", lesson:"L1", word:"disaster", ipa:"/dɪˈzɑːstə(r)/", meaning:"n. 灾难；糟糕的事（可数）",
      phrases:["a natural disaster 自然灾害", "feel like a disaster 感觉像一场灾难"],
      example:"On crowded buses, it felt just like a disaster.",
      exam:"既可指自然灾害，也可在口语/阅读中指“彻底搞砸的事”。" },
    { id:"w7", lesson:"L1", word:"therefore", ipa:"/ˈðeəfɔː(r)/", meaning:"adv. 因此；所以",
      phrases:["... Therefore, ... ……因此，……"],
      example:"The bus was crowded. Therefore, we walked home.",
      exam:"therefore 是副词（不是连词），连接两句时前面常断句（句号/分号），后面加逗号！对比连词 so。" },
    { id:"w8", lesson:"L1", word:"cover", ipa:"/ˈkʌvə(r)/", meaning:"v. 覆盖；遮住 | n. 封面；盖子",
      phrases:["cover A with B 用B盖住A", "be covered with 被……覆盖", "a book cover 书封面"],
      example:"I always kept my hair long to cover my birthmark.",
      exam:"高频句型：cover A with B / A be covered with B。" },
    { id:"w9", lesson:"L1", word:"instead", ipa:"/ɪnˈsted/", meaning:"adv. 代替；反而；却",
      phrases:["instead of + n./doing 代替/而不是……", "do sth. instead 改为做某事"],
      example:"I read a book instead of watching TV.",
      exam:"★ 中考必考：instead 放句末/句首单独用；instead of 是介词短语，后接名词或 doing！" },
    { id:"w10", lesson:"L1", word:"although", ipa:"/ɔːlˈðəʊ/", meaning:"conj. 虽然；尽管",
      phrases:["Although..., ... 虽然……，但是……"],
      example:"Although I was nervous, I spoke in front of the class.",
      exam:"★ 中考第一铁律：although / though 绝不能与 but 连用！" },
    { id:"w11", lesson:"L1", word:"bathroom", ipa:"/ˈbɑːθruːm/", meaning:"n. 浴室；卫生间（可数）",
      phrases:["rush to the bathroom 冲进浴室", "in the bathroom 在卫生间里"],
      example:"When I got home, I rushed to the bathroom.",
      exam:"合成词 bath + room，复数 bathrooms。" },
    { id:"w12", lesson:"L1", word:"quickly", ipa:"/ˈkwɪkli/", meaning:"adv. 快速地",
      phrases:["quickly turn away 迅速移开目光", "answer quickly 很快回答"],
      example:"She quickly covered the picture with a piece of paper.",
      exam:"辨析：quick（形容词修名词）vs quickly（副词修动词）。" },
    { id:"w13", lesson:"L1", word:"truly", ipa:"/ˈtruːli/", meaning:"adv. 真正地；确实；真诚地",
      phrases:["truly happy 真正开心", "truly like a flower 真的像一朵花"],
      example:"The shape of it was truly like a flower.",
      exam:"★ 拼写必考陷阱：形容词 true 变副词必须去 e → truly！" },
    { id:"w14", lesson:"L1", word:"paint", ipa:"/peɪnt/", meaning:"v. 用颜料画；涂色 | n. 油漆；颜料",
      phrases:["paint a picture 画画", "paint the wall blue 把墙涂蓝", "paint A on B 把A画在B上"],
      example:"Maddie painted a red rose on her own face!",
      exam:"paint 强调“用颜料画/涂漆”；draw 强调“用铅笔/钢笔画线条”。" },
    { id:"w15", lesson:"L1", word:"yet", ipa:"/jet/", meaning:"adv. 还；已经（用于否定/疑问）| conj. 然而",
      phrases:["haven't done... yet 还没有做……", "Have you finished yet? 你做完了吗？"],
      example:"I haven't told Maddie the whole story yet.",
      exam:"★ 现在完成时核心标志词：yet 用于否定句和疑问句句末！" },
    { id:"w16", lesson:"L1", word:"anyway", ipa:"/ˈeniweɪ/", meaning:"adv. 反正；不管怎样；无论如何",
      phrases:["Anyway, ... 不管怎样，……（转换话题）"],
      example:"Anyway, she has changed me.",
      exam:"放句末表“尽管有困难还是做了”；放句首表总结或转换话题。" },
    { id:"w17", lesson:"L1", word:"already", ipa:"/ɔːlˈredi/", meaning:"adv. 已经",
      phrases:["have already done 已经做了……"],
      example:"I have already learnt that I am what I am.",
      exam:"★ 对比 yet：already 常用于现在完成时肯定句（have/has 之后）；变否定/疑问通常改 yet！" },

    // ===== Lesson 2 (14 words) =====
    { id:"w18", lesson:"L2", word:"difference", ipa:"/ˈdɪfrəns/", meaning:"n. 差别，差异（复数 differences）",
      phrases:["make a difference (to...) 有影响/起作用", "the difference between A and B", "tell the difference 分辨区别"],
      example:"Every small act of kindness can make a big difference to the world.",
      exam:"词性转换必考：different (adj.) 去 t 加 ce → difference (n.)；be different from..." },
    { id:"w19", lesson:"L2", word:"hate", ipa:"/heɪt/", meaning:"v. 讨厌，憎恨 | n. 憎恨（不可数）",
      phrases:["hate doing sth. 讨厌做某事（习惯）", "hate to do sth. 不愿做某事（某一次）"],
      example:"I hate waiting in a long line on a hot day.",
      exam:"现在分词 hating（去 e 加 ing）；情感动词一般不用于进行时。" },
    { id:"w20", lesson:"L2", word:"successful", ipa:"/səkˈsesfl/", meaning:"adj. 成功的，有成就的",
      phrases:["be successful in (doing) sth. 在某方面成功", "a great success 极大的成功"],
      example:"She was successful in passing the difficult exam.",
      exam:"四大词性辨析：success (n.) / succeed (v.) / successful (adj.) / successfully (adv.)；双c双s单l！" },
    { id:"w21", lesson:"L2", word:"scientific", ipa:"/ˌsaɪənˈtɪfɪk/", meaning:"adj. 科学的，关于科学的",
      phrases:["scientific research 科学研究", "scientific method 科学方法"],
      example:"We should use scientific methods to study English.",
      exam:"三词区分：science（科学）vs scientist（科学家）vs scientific（科学的）。" },
    { id:"w22", lesson:"L2", word:"wise", ipa:"/waɪz/", meaning:"adj. 明智的，有智慧的",
      phrases:["It is wise of sb. to do sth. 某人做某事很明智", "a wise decision 明智的决定"],
      example:"It is wise of you to take an umbrella on a cloudy day.",
      exam:"★ 句型必考：wise 描述人的品质，用 It is wise OF sb. to do sth.！副词 wisely，名词 wisdom。" },
    { id:"w23", lesson:"L2", word:"perfect", ipa:"adj. /ˈpɜːfɪkt/ | v. /pəˈfekt/", meaning:"adj. 完美的，极好的 | v. 使完美",
      phrases:["Practice makes perfect. 熟能生巧", "be perfect for... 非常适合", "Nobody is perfect. 人无完人"],
      example:"Practice makes perfect. Keep practicing speaking English every day!",
      exam:"情景交际必考谚语 Practice makes perfect.；反义词加前缀 im- → imperfect。" },
    { id:"w24", lesson:"L2", word:"row", ipa:"/rəʊ/", meaning:"n. 一排，一行 | v. 划（船）",
      phrases:["in a row 排成一排；连续地", "in Row 3 在第三排", "row a boat 划船"],
      example:"Our school basketball team won three games in a row.",
      exam:"熟词生义：in a row 常考“连续地”；编号 in Row 3 = in the third row。" },
    { id:"w25", lesson:"L2", word:"height", ipa:"/haɪt/", meaning:"n. 身高，高度，高处",
      phrases:["be of medium height 中等身高", "in height 在高度上", "be afraid of heights 恐高"],
      example:"My English teacher is of medium height and wears glasses.",
      exam:"拼写陷阱 h-e-i-g-h-t（对比 high / weight）；be of medium height 不能漏 of！" },
    { id:"w26", lesson:"L2", word:"literature", ipa:"/ˈlɪtrətʃə(r)/", meaning:"n. 文学，文学作品（不可数！）",
      phrases:["Chinese / classic literature 中国/经典文学", "a work of literature 一部文学作品"],
      example:"The Wonderful Wizard of Oz is a famous work of children's literature.",
      exam:"★ 不可数名词！绝不能加 s 或 a，表达“一部文学作品”用 a work of literature。" },
    { id:"w27", lesson:"L2", word:"character", ipa:"/ˈkærəktə(r)/", meaning:"n. ① 人物/角色(C) ② 性格/品格(U) ③ 汉字(C)",
      phrases:["the main character 主角", "Chinese characters 汉字", "build a good character 塑造品格"],
      example:"Foreign students often find it hard to write Chinese characters.",
      exam:"一词多义 + 可数性切换：表角色/汉字可数，表性格常不可数。" },
    { id:"w28", lesson:"L2", word:"brain", ipa:"/breɪn/", meaning:"n. 大脑(C)；智力，头脑（常复数 brains）",
      phrases:["use one's brain(s) 动脑筋", "keep one's brain active 让大脑保持活跃"],
      example:"Come on, use your brain! You can solve this math problem.",
      exam:"单复数语义差：a brain（器官大脑）vs brains（才智/头脑）。" },
    { id:"w29", lesson:"L2", word:"wizard", ipa:"/ˈwɪzəd/", meaning:"n. 男巫，魔法师；奇才，高手",
      phrases:["the Wizard of Oz 奥兹国大巫师", "a computer wizard 电脑奇才"],
      example:"My cousin is a real computer wizard; he can fix any computer.",
      exam:"对应女巫 witch (witches)；阅读中常考引申义“某领域的奇才”。" },
    { id:"w30", lesson:"L2", word:"value", ipa:"/ˈvæljuː/", meaning:"n. 价值(U)；价值观(values) | v. 珍惜，重视",
      phrases:["be of great value = be very valuable 很有价值", "value friendship/time 珍惜友谊/时间"],
      example:"True friendship is of great value to everyone.",
      exam:"黄金同义句：be of great value = be very valuable（value 去 e 加 able → valuable！）。" },
    { id:"w31", lesson:"L2", word:"quality", ipa:"/ˈkwɒləti/", meaning:"n. ① 品质，素质(C) ② 质量(U)",
      phrases:["of high quality 高质量的", "good qualities 优秀品质", "quality of life 生活质量"],
      example:"Kindness and honesty are important qualities of a good friend.",
      exam:"★ 品质可数（变复数 qualities，辅+y→ies）；质量不可数；形近词辨析：quantity（数量）！" },

    // ===== Lesson 3 (7 words) =====
    { id:"w32", lesson:"L3", word:"impossible", ipa:"/ɪmˈpɒsəbl/", meaning:"adj. 不可能的，做不到的",
      phrases:["Nothing is impossible. 没有什么是不可能的", "It is impossible for sb. to do sth."],
      example:"It is impossible for me to finish the work in ten minutes.",
      exam:"描述事情本身，介词必须用 FOR（It is impossible for sb. to do sth.）；前缀 im- 表否定。" },
    { id:"w33", lesson:"L3", word:"nothing", ipa:"/ˈnʌθɪŋ/", meaning:"pron. 没有什么（复合不定代词，表否定）",
      phrases:["nothing wrong / special 没什么毛病/特别的", "have nothing to do with... 与……无关", "nothing but 仅仅"],
      example:"There is nothing wrong with my bike; it works well.",
      exam:"三大铁律：① 形容词后置；② 作主语谓语用单数；③ 本身表否定不与 not 连用。" },
    { id:"w34", lesson:"L3", word:"British", ipa:"/ˈbrɪtɪʃ/", meaning:"adj. 英国的 | n. (the British) 英国人",
      phrases:["British English 英式英语", "the British Museum 大英博物馆"],
      example:"Audrey Hepburn was a famous British actress.",
      exam:"首字母 B 永远大写！名词“英国”是 Britain；the British 作主语谓语用复数。" },
    { id:"w35", lesson:"L3", word:"actress", ipa:"/ˈæktrəs/", meaning:"n. 女演员（复数 actresses）",
      phrases:["an actress 一位女演员", "Best Actress 最佳女主角", "take action 采取行动"],
      example:"Emma Watson is one of my favorite British actresses.",
      exam:"元音音素 /æ/ 开头用 an actress；复数加 -es → actresses；词族 act/actor/action/active。" },
    { id:"w36", lesson:"L3", word:"silver", ipa:"/ˈsɪlvə(r)/", meaning:"n. 银(U)；银牌(C) | adj. 银色的",
      phrases:["win a silver medal 赢得银牌", "silver screen 银幕", "be made of silver 由银制成"],
      example:"She shone on the silver screen for more than thirty years.",
      exam:"看得出原材料用 be made OF silver；奖牌三剑客 gold / silver / bronze。" },
    { id:"w37", lesson:"L3", word:"doubt", ipa:"/daʊt/", meaning:"n. 怀疑，疑惑 | v. 怀疑",
      phrases:["without doubt 毫无疑问", "There is no doubt that... 毫无疑问……", "in doubt 不确定"],
      example:"Without doubt, Su Bingtian is one of the greatest runners in Asia.",
      exam:"★ 字母 b 不发音！肯定句 I doubt 后接 if/whether，否定句 I don't doubt 后接 that。" },
    { id:"w38", lesson:"L3", word:"fear", ipa:"/fɪə(r)/", meaning:"n. 害怕，恐惧 | v. 害怕，担心",
      phrases:["in fear 惊恐地", "for fear of (doing) sth. 唯恐，以免", "overcome one's fear 克服恐惧"],
      example:"She spoke in a low voice for fear of waking the baby.",
      exam:"for fear of 后接动名词 doing；派生词 fearful（害怕的）/ fearless（无畏的）。" },

    // ===== Lesson 4 (10 words) =====
    { id:"w39", lesson:"L4", word:"succeed", ipa:"/səkˈsiːd/", meaning:"v. 成功，达成目标",
      phrases:["succeed in (doing) sth. 成功做成某事"],
      example:"Su Bingtian succeeded in running 100 metres in under 10 seconds.",
      exam:"★ 必考：succeed IN doing sth.（绝不能写 succeed to do）；过去式 succeeded。" },
    { id:"w40", lesson:"L4", word:"excellent", ipa:"/ˈeksələnt/", meaning:"adj. 极好的，优秀的",
      phrases:["an excellent athlete 优秀的运动员", "be excellent at (doing) sth. 非常擅长"],
      example:"She is an excellent athlete who trains hard every single day.",
      exam:"元音音素 /e/ 开头用 an excellent；双写 l；本身表极致一般不用 very/more excellent。" },
    { id:"w41", lesson:"L4", word:"second", ipa:"/ˈsekənd/", meaning:"n. 秒(C)；片刻 | num. 第二(2nd)",
      phrases:["in 9.83 seconds 在9.83秒内", "wait a second 等一下", "a second time 再一次", "the second longest 第二长"],
      example:"He failed once, so he decided to try a second time.",
      exam:"★ 冠词压轴考点：the second（顺序第二）vs a second（再一次/又一个）！" },
    { id:"w42", lesson:"L4", word:"satisfied", ipa:"/ˈsætɪsfaɪd/", meaning:"adj. 满意的（修饰人）",
      phrases:["be satisfied with... 对……感到满意", "a satisfying result 令人满意的结果"],
      example:"My parents are very satisfied with my progress in English.",
      exam:"★ 必考搭配 be satisfied WITH...；satisfied（修饰人）vs satisfying（修饰物）；satisfy 变 y 为 i 加 ed。" },
    { id:"w43", lesson:"L4", word:"risky", ipa:"/ˈrɪski/", meaning:"adj. 有风险的，冒险的",
      phrases:["a risky decision 冒险的决定", "take a risk / take risks 冒险", "risk doing sth. 冒险做某事"],
      example:"Changing his starting leg at 25 was a very risky decision.",
      exam:"名词+y变形容词（risk→risky）；动词搭配 risk doing sth.。" },
    { id:"w44", lesson:"L4", word:"zero", ipa:"/ˈzɪərəʊ/", meaning:"num. / n. 零（复数 zeros/zeroes）",
      phrases:["start from zero 从零开始", "below zero 零下"],
      example:"The temperature dropped to ten degrees below zero last night.",
      exam:"★ 温度“零下”必须用 below zero（不用 under zero！）；start from zero。" },
    { id:"w45", lesson:"L4", word:"Olympics", ipa:"/əˈlɪmpɪks/", meaning:"n. (the Olympics) 奥林匹克运动会",
      phrases:["the Summer / Winter Olympics 夏/冬奥会", "at the Olympics 在奥运会上", "Olympic spirit 奥运精神"],
      example:"Every athlete dreams of winning a gold medal at the Olympics.",
      exam:"首字母 O 大写且前加 the；作定语用形容词 Olympic（不加 s）。" },
    { id:"w46", lesson:"L4", word:"athlete", ipa:"/ˈæθliːt/", meaning:"n. 运动员，田径运动员（复数 athletes）",
      phrases:["an excellent athlete 优秀运动员", "track and field athlete 田径运动员"],
      example:"Su Bingtian is a famous Chinese athlete who never gives up.",
      exam:"元音音素 /æ/ 开头用 an athlete；辨析 athlete（田径/奥运）vs player（球类）。" },
    { id:"w47", lesson:"L4", word:"stick", ipa:"/stɪk/", meaning:"v. 坚持；粘贴；卡住（stuck, stuck）| n. 棍，棒",
      phrases:["stick to (doing) sth. 坚持（做）某事", "get stuck in 困在……中"],
      example:"You should stick to practicing English every day.",
      exam:"★ 两大必考：① stick TO doing（to 是介词！）；② 不规则过去式/过去分词 stuck！" },
    { id:"w48", lesson:"L4", word:"superman", ipa:"/ˈsuːpəmæn/", meaning:"n. 超人（复数 supermen！）",
      phrases:["Asian Superman 亚洲超人", "become a superman 成为超人"],
      example:"Many fans call Su Bingtian the “Asian Superman”.",
      exam:"★ 复数变形：man → men → supermen（对比大坑：German → Germans！）。" }
  ],

  grammar: [
    {
      id: "nouns", title: "名词的单复数", subtitle: "第2课核心语法 · 规则/不规则/量化/8大陷阱",
      cards: [
        { type:"mnemonic", title:"★ 两大必背黄金口诀",
          items:[
            "【f / fe 变 ves 口诀】：妻子(wife)持刀(knife)去宰狼(wolf)，小偷(thief)吓得发了慌，躲在架(shelf)后保己(self)命(life)，半(half)片树叶(leaf)遮目光。（特例直接+s：roofs, beliefs, chiefs, safes）",
            "【o 结尾加 -es 口诀】：黑人(Negro)英雄(hero)爱吃土豆(potato)和西红柿(tomato)。（其余常见多直接+s：photos, pianos, zoos, radios, videos, kangaroos）",
            "【某国人复数口诀】：中日不变(Chinese/Japanese)，英法变(Englishmen/Frenchmen)，其余 s 加后面（⚠ 大坑：German → Germans！）"
          ]
        },
        { type:"normal", title:"可数名词变复数：5大规则 + 不规则核心",
          items:[
            "一般直接 +s（books, rows, wizards）；s/x/sh/ch 结尾 +es（buses, boxes, watches；特例 stomachs）。",
            "辅音+y 变 i 加 es（quality→qualities, strawberry→strawberries）；元音+y 直接+s（toys, boys, days）。",
            "元音变化：man→men, woman→women, foot→feet, tooth→teeth, goose→geese；特殊：child→children, mouse→mice。",
            "单复数同形（口诀：中日瑞，鱼鹿羊）：Chinese, Japanese, Swiss, fish(条数), deer, sheep, means。",
            "复合名词：一般只变主体词（apple trees, boy students）；但 man/woman 作定语前后都变（men teachers, women doctors）！"
          ]
        },
        { type:"trap", title:"⚠ 中考必背高频不可数名词 & 量化公式",
          items:[
            "绝不加 s 或 a/an：advice, information, news, progress, fun, knowledge, literature, weather, homework, work, bread, rice, milk, water, paper, money, furniture, luggage。",
            "量化公式：数词 + 量词(变复数!) + of + 不可数名词(永不变!) → two pieces of advice / three glasses of milk。",
            "形复意单（谓语用单数）：news, maths, physics, politics → The news IS exciting.",
            "成双成对看 pair：My glasses ARE broken. vs This pair of glasses IS expensive.",
            "连字符复合形容词用单数：an 8-year-old boy / a two-hour walk。"
          ]
        },
        { type:"table", title:"一词两性高频对比表（可数 vs 不可数意思不同！）",
          headers:["单词","不可数名词 (U)","可数名词 (C)"],
          rows:[
            ["fish","鱼肉 (some fish)","鱼的条数同形 (two fish)；种类 fishes"],
            ["chicken","鸡肉 (some chicken)","小鸡 (two chickens)"],
            ["room","空间/余地 (make room)","房间 (two rooms)"],
            ["paper","纸张 (a piece of paper)","试卷/报纸 (test papers)"],
            ["work","工作 (much work)","作品 (works of literature)"],
            ["quality","质量 (of high quality)","品质 (good qualities)"],
            ["character","性格/品格 (good character)","角色/汉字 (Chinese characters)"]
          ]
        }
      ]
    },
    {
      id: "preps", title: "介词的用法", subtitle: "第3课核心语法 · 时间/方位/方式材料/介词+doing",
      cards: [
        { type:"mnemonic", title:"★ 时间介词 at / on / in 黄金口诀",
          items:[
            "年月周季前用 in（in 2026 / in July / in summer），泛指早中晚也用 in（in the morning）。",
            "具体某天要用 on（on Monday / on May 1st），具体某天早中晚还用 on（on a cold winter morning）！",
            "钟点午夜须用 at（at 7:30 / at noon / at night / at the age of 12）。",
            "⚠ 零介词原则：this / that / next / last / every 前绝不加 at / on / in！（✓ last Sunday ✗ on last Sunday）"
          ]
        },
        { type:"normal", title:"时间进阶 & 方位方向核心辨析",
          items:[
            "in + 时间段（将来“……之后”，How soon 提问）vs for + 时间段（持续多久，How long 提问）vs since + 时间点（自从，配现在完成时）。",
            "地理位置：包含用 in（Taiwan is in the southeast of China）、接壤用 on（Russia is on the north）、隔海用 to（Japan is to the east）。",
            "上下区分：on（接触表面）、over（正上方）/ under（正下方）、above（斜上方）/ below（低于，如 below zero）。",
            "内外与树墙：in front of（外部前）vs in the front of（内部前）；in the tree（外来鸟/人）vs on the tree（叶/果）；in the wall（窗/洞）vs on the wall（画/地图）。",
            "动态穿过：across（表面横穿：马路/桥）vs through（内部穿过：森林/窗户/隧道）vs over（翻越）vs past（经过）。"
          ]
        },
        { type:"trap", title:"⚠ 方式材料介词 & 介词+doing 终极铁律",
          items:[
            "交通方式：by + 交通工具单数（无冠词：by bus / by bike；步行特例 on foot！）vs 有冠词用 in/on（in a car / on a bus）。",
            "工具/语言：with + 具体工具（with a pen）；in + 语言/颜色/材料（in English / in ink / in red）；by + 方式（by reading）。",
            "制作材料：be made of（看得出原材料：made of silver/wood）vs be made from（看不出：paper is made from wood）。",
            "except（减法：除了……都不）vs besides（加法：除……外还有）。",
            "★ 终极铁律【介词 + doing】：without saying / instead of watching / for fear of waking / succeed in passing / stick to practicing / look forward to seeing！"
          ]
        }
      ]
    },
    {
      id: "ordinals", title: "序数词专题", subtitle: "拼写口诀 / 零冠词4特例 / 分数主谓一致 / 最高级",
      cards: [
        { type:"mnemonic", title:"★ 基变序 28 字黄金口诀",
          items:[
            "基变序，有规律，词尾加上 -th；一二三，特殊记，词尾字母 t, d, d (first, second, third)；",
            "八去 t (eighth)，九去 e (ninth)，ve 要用 f 替 (fifth, twelfth)；",
            "整十变 y 为 ie，再加 -th 莫忘记 (twentieth, thirtieth, fortieth, ninetieth)；",
            "若是遇到几十几，只变个位就可以 (twenty-first, ninety-ninth)！"
          ]
        },
        { type:"trap", title:"⚠ 7 大拼写重灾区 & 缩写陷阱",
          items:[
            "nine → ninth（去 e），但 nineteen → nineteenth、ninety → ninetieth（保留 e！）。",
            "four → fourth（有 u），但 forty → fortieth（无 u！）。",
            "five → fifth，twelve → twelfth（ve 变 f，千万别漏 f！）。",
            "缩写陷阱：1st, 2nd, 3rd, 21st, 22nd, 23rd，但 11th, 12th, 13th 全部是 th！"
          ]
        },
        { type:"normal", title:"6 大核心用法（冠词 / 分数 / 最高级 / 生日）",
          items:[
            "零冠词 4 特例：① 前有物主代词/所有格（my twelfth birthday）；② 表名次作副词（come first / win first prize）；③ 固定短语（at first / first of all）；④ 编号在后（Lesson Five = the fifth lesson）。",
            "★ 压轴区分：the second（顺序第二）vs a second（再一次/又一：try a second time）。",
            "★ 分数表达（子基母序，分子>1分母加s）：1/3 one third；2/3 two thirds；3/4 three quarters。",
            "★ 分数 + of + 名词主谓一致：看 of 后名词！Two thirds of the students ARE boys. / Three fourths of the water IS clean.",
            "序数词 + 最高级：The Yellow River is the second longest river in China.；几十多岁用基数复数：in his twenties。"
          ]
        }
      ]
    },
    {
      id: "pronouns", title: "人称代词与五格变换", subtitle: "主/宾/形物/名物/反身 + it/one/that 辨析",
      cards: [
        { type:"table", title:"代词“五格”变换全景总表（必背！）",
          headers:["人称","主格(动前)","宾格(动/介后)","形物(+名词)","名物(单独用)","反身代词"],
          rows:[
            ["我","I","me","my","mine ★","myself"],
            ["你","you","you","your","yours","yourself"],
            ["他","he","him","his","his ★","himself ★"],
            ["她","she","her","her","hers","herself"],
            ["它","it","it","its ★","its ★","itself"],
            ["我们","we","us","our","ours","ourselves ★"],
            ["你们","you","you","your","yours","yourselves ★"],
            ["他们","they","them","their","theirs","themselves ★"]
          ]
        },
        { type:"normal", title:"主宾格排序 · 物主代词 · 反身代词 8 短语",
          items:[
            "并列礼貌排序：单数“二三一”(you, he and I)；复数“一二三”(we, you and they)；认错“我第一”(I and Tom)。",
            "物主代词口诀：“有名则形，无名则名”（mine = my + n.）；双重所有格：a friend of mine（✗ a friend of me）。",
            "反身代词构成：一二人称形物加 self/selves；第三人称宾格加 self/selves（✗ hisself / theirselves）。",
            "8大必背短语：enjoy oneself / help oneself to / teach oneself / by oneself / look after oneself / hurt oneself / dress oneself / say to oneself。"
          ]
        },
        { type:"trap", title:"⚠ 特殊代词 it & 中考 5 大陷阱",
          items:[
            "形式主语：It is + adj. + for/of sb. + to do sth.；形式宾语：find / think / make + it + adj. + to do sth.。",
            "it / one / that 辨析：it 同名同物；one 同名异物泛指；that 比较级特指同类单数/不可数（The weather in Beijing is colder than that in Guangzhou.）。",
            "拼写大坑：its（它的）绝无撇号，it's = it is；hers/yours/theirs 绝无撇号！",
            "并列宾格：between you and me（✗ I）；Let him and me try!；呼语单复数：Help yourself, Tom. vs Help yourselves, kids."
          ]
        }
      ]
    }
  ],

  readings: [
    {
      id: "rose",
      tabTitle: "🌹 1. A red, red rose（接纳自我）",
      title: "A red, red rose",
      emotions: [
        { stage:"Para 1-2", emo:"自卑 / 遮掩", desc:"讨厌草莓红胎记，留长发遮盖" },
        { stage:"Para 3", emo:"极度紧张", desc:"Maddie 端详脸庞，乌云填满内心" },
        { stage:"Para 4-5", emo:"惊喜 / 放晴", desc:"被赞美像红玫瑰，首次直视镜子" },
        { stage:"Para 6", emo:"自信 / 接纳", desc:"I am what I am，拥抱独特之处" }
      ],
      paragraphs: [
        {
          num:"Para 1",
          en:"I suppose everyone has something they don't like about themselves. For me, it was the birthmark on my face. It was bright red, the colour of a strawberry.",
          cn:"我想每个人身上都有自己不喜欢的地方。对我来说，那就是我脸上的胎记。它是鲜红色的，像草莓的颜色。",
          notes:["I suppose (that)... 我认为/猜想……（口语常省 that）。", "everyone 作主语谓语用单数 has；something (that) they don't like 定语从句。", "the colour of a strawberry 同位语，形象解释 bright red。"]
        },
        {
          num:"Para 2",
          en:"Sometimes, I felt people secretly looking at my face. But when I turned my head, they looked away. On crowded buses and trains, it felt just like a disaster. With so many people around me, my birthmark burnt red hot. Therefore, I always kept my hair long to cover it until that day.",
          cn:"有时，我能感觉到人们在偷偷看我的脸。但当我转过头时，他们就把目光移开了。在拥挤的公交车和火车上，那感觉简直像一场灾难。周围有这么多人，我的胎记发烫得通红。因此，我一直留着长发来遮住它，直到那一天。",
          notes:["feel sb. doing sth. 感官动词，感觉某人正在做某事。", "With so many people around me：with 复合结构作原因/伴随状语。", "keep my hair long（keep + 宾语 + adj.）使保持某种状态；to cover it 表目的。"]
        },
        {
          num:"Para 3",
          en:"It was a cloudy morning. A new student named Maddie arrived in our class. She sat right beside me. Instead of looking away, Maddie studied my face. This made me so nervous. Clouds came through the window and filled my heart. Suddenly, she said something I would never forget.",
          cn:"那是一个多云的早晨。一位名叫麦迪的新同学来到我们班。她就坐在我旁边。麦迪没有把目光移开，而是仔细端详着我的脸。这让我非常紧张。乌云透过窗户飘进来，填满了我的心。突然，她说了一句我永远不会忘记的话。",
          notes:["named Maddie 过去分词短语作后置定语；Instead of looking away（介词+doing）。", "★ 熟词生义：studied 此处意为“仔细端详、审视”（非“学习”）。", "Clouds came through the window and filled my heart：天气隐喻紧张心理！"]
        },
        {
          num:"Para 4",
          en:"“Sally, right?” she said. “You have a red rose on your face. How beautiful!”",
          cn:"“你是萨莉，对吧？”她说。“你脸上有一朵红玫瑰。真美啊！”",
          notes:["How beautiful! 感叹句（How + adj.），对比 What a beautiful rose!", "核心隐喻转折：把胎记比作“红玫瑰”，改变 Sally 的自我认知。"]
        },
        {
          num:"Para 5",
          en:"I looked up and met her smiling eyes. Although I only replied “thank you”, it turned sunny in my heart. When I got home, I rushed to the bathroom and looked in the mirror. For the first time, I could look at my birthmark without quickly turning away. The shape of it was truly like a flower. The next day, to my surprise, Maddie painted a red rose on her own face!",
          cn:"我抬起头，迎上了她微笑的双眼。虽然我只回复了一句“谢谢你”，但我的心里已经放晴了。回到家后，我冲进浴室照了照镜子。这是我第一次能够看着自己的胎记，而没有迅速移开目光。它的形状真的像一朵花。第二天，令我惊讶的是，麦迪竟然在自己脸上也画了一朵红玫瑰！",
          notes:["Although 不与 but 连用；turned sunny 与第3段 cloudy 形成天气隐喻呼应！", "For the first time 第一次（序数词）；without quickly turning away（介词+doing）。", "to my surprise 令我惊讶的是；truly（true 去 e 加 ly）。"]
        },
        {
          num:"Para 6",
          en:"I haven't told Maddie the whole story yet. Anyway, she has changed me. I have already learnt that I am what I am. Everyone has something special and different — that is what's interesting.",
          cn:"我还没有把整件事告诉麦迪。不管怎样，她改变了我。我已经懂得了“我就是我”。每个人都有特别和与众不同的地方——那正是让人觉得有趣的地方。",
          notes:["★ 本单元核心语法——现在完成时：haven't told ... yet（否定句末用 yet）；has changed；have already learnt（肯定句用 already）。", "I am what I am.（我就是我，作文满分升华句）；something special and different（形容词后置）。"]
        }
      ]
    },
    {
      id: "su",
      tabTitle: "🏃 2. Impossible → I'm possible（超越自我）",
      title: "Impossible → I'm possible",
      emotions: [
        { stage:"2006 - 2011", emo:"初露锋芒", desc:"开启运动生涯，跑出 10.16 秒" },
        { stage:"2014 (25岁)", emo:"冒险从零开始", desc:"更换起跑脚，顶住质疑战胜恐惧" },
        { stage:"2015", emo:"9.99 秒创历史", desc:"打破 10 秒大关，创造亚洲历史" },
        { stage:"2021 东京奥运", emo:"9.83 秒进决赛", desc:"首位闯入奥运百米决赛的中国选手" }
      ],
      paragraphs: [
        {
          num:"Para 1",
          en:"“Nothing is impossible; the word itself says ‘I'm possible’.” Audrey Hepburn, the British actress and star of the silver screen, said this. However, doubts and fears often hold us back. How can we face them and succeed?",
          cn:"“没有什么是不可能的；这个词本身就在说‘我可以’。”英国女演员、银幕巨星奥黛丽·赫本曾说过这句话。然而，怀疑和恐惧常常阻碍我们前进。我们该如何面对它们并取得成功呢？",
          notes:["Nothing is impossible（复合不定代词作主语用单数 is）；the word itself 反身代词作同位语强调“本身”。", "★ hold sb. back“阻碍某人前进”，代词必须放中间（hold us back ✗ hold back us）！", "开篇名言 + 设问（How can we...?），中考励志作文高级开头写法！"]
        },
        {
          num:"Para 2",
          en:"The runner Su Bingtian gives an excellent answer to this question. The young man began his sporting life in 2006. At that time, no one from Asia had ever run the 100 m race in less than 10 seconds. Su trained hard and quickly became one of the fastest runners in Asia. In 2011, he ran the race in 10.16 seconds.",
          cn:"短跑运动员苏炳添为这个问题给出了极佳的答案。这位年轻人于 2006 年开启了自己的运动生涯。那时，亚洲还从未有人在 10 秒以内跑完 100 米。苏炳添刻苦训练，很快成为亚洲跑得最快的选手之一。2011 年，他以 10.16 秒的成绩跑完了比赛。",
          notes:["★ the answer TO this question（“……的答案”介词用 to，不用 of！）；an excellent（元音音素）。", "★ 过去完成时：At that time（2006年）之前 → 过去的过去 had ever run（run-ran-run ABA型）。", "one of the fastest runners（one of + the + 最高级 + 可数复数）；不规则动词 began / became / ran。"]
        },
        {
          num:"Para 3",
          en:"However, Su wasn't satisfied. To run in under 10 seconds, in 2014, he changed his starting leg. This was a very risky decision. He had to start from zero. At first, he was slower than before. Also, he was 25 years old. At such an age, many runners choose to stop running. People doubted his decision. However, Su fought his fears and became a sporting hero.",
          cn:"然而，苏炳添并不满足。为了跑进 10 秒以内，2014 年他更换了自己的起跑脚。这是一个非常冒险的决定。他不得不从零开始。起初，他跑得比以前还慢。此外，当时他已经 25 岁了。在这样的年纪，许多短跑运动员都选择停止跑步。人们怀疑他的决定。然而，苏炳添战胜了内心的恐惧，成为了一名体坛英雄。",
          notes:["To run in under 10 seconds：动词不定式放句首作目的状语（“为了……”）；at first 零冠词固定短语。", "★ stop doing vs stop to do：stop running“停止跑步（退役）”；stop to run“停下来去跑”！", "At such an age（such + a/an + 单数名词）；不规则动词 fight → fought；hero 复数 heroes！"]
        },
        {
          num:"Para 4",
          en:"In 2015, he clocked 9.99 seconds and made history. In 2021, he finished in 9.83 seconds at the Tokyo Olympics. He also became the first Chinese athlete to run in the Olympic 100 m final.",
          cn:"2015 年，他跑出了 9.99 秒的成绩并创造了历史。2021 年，他在东京奥运会上以 9.83 秒完赛。他还成为了首位跑进奥运会男子 100 米决赛的中国运动员。",
          notes:["★ 熟词生义：clock 此处作动词，意为“跑出/创下（……时间成绩）”！make history 创造历史。", "★ 中考压轴句型：the first + 名词 + to do sth.（the first Chinese athlete to run...，不定式作后置定语！）。", "at the Tokyo Olympics（大写+the）；Olympic 形容词修名词不加 s。"]
        },
        {
          num:"Para 5",
          en:"Su Bingtian has told youngsters, “Never let your age hold you back. Have a try and try harder. I believe you can write your own story.” Nothing is impossible as long as you try and stick to it. Everyone can be a Su-perman!",
          cn:"苏炳添曾告诉年轻人：“永远不要让年龄阻碍你前进。试一试，并且更加努力地去尝试。我相信你们能书写自己的故事。”只要你去尝试并坚持下去，没有什么是不可能的。每个人都可以成为“苏”式超人！",
          notes:["has told 现在完成时；Never let your age hold you back（let sb. do sth. 动词原形！）。", "★ as long as“只要”，引导条件状语从句（遵循主将从现！）；stick to it 坚持下去。", "双关彩蛋：Su-perman = Su（苏炳添）+ Superman（超人）！"]
        }
      ]
    }
  ],

  quizBank: [
    // Vocab (8)
    { id:"q1", topic:"vocab", q:"Doing sports every day makes a big ______ to my health.", options:["different","difference","differently","differ"], ans:1, exp:"固定短语 make a big difference to...（对……有很大影响），空前有 a big，填名词 difference。" },
    { id:"q2", topic:"vocab", q:"It is very wise ______ you to think twice before making a decision.", options:["for","of","to","with"], ans:1, exp:"wise 描述人的品质，用 It is + adj. + of sb. + to do sth.；若描述事情本身（如 impossible）则用 for。" },
    { id:"q3", topic:"vocab", q:"He has been late for school three times ______ a row this week.", options:["on","at","in","for"], ans:2, exp:"in a row 是中考高频固定短语，意为“连续地”。" },
    { id:"q4", topic:"vocab", q:"My brother is ______ medium height, and he is very strong.", options:["in","at","of","with"], ans:2, exp:"be of medium height 固定搭配，意为“中等身高”，不能漏掉 of。" },
    { id:"q5", topic:"vocab", q:"Kindness is one of the best ______ a person can have.", options:["quality","qualities","quantity","quantities"], ans:1, exp:"one of + 复数；表示“品质”用 qualities（辅音+y 变 i 加 es），注意区分 quantity（数量）。" },
    { id:"q6", topic:"vocab", q:"______ doubt, facing our fears bravely helps us grow stronger.", options:["With","In","Without","For"], ans:2, exp:"Without doubt 固定短语，意为“毫无疑问”（注意 doubt 中字母 b 不发音）。" },
    { id:"q7", topic:"vocab", q:"If you stick to ______ English aloud every morning, you will improve fast.", options:["read","reads","reading","to read"], ans:2, exp:"stick to doing sth. 中 to 是介词，后面必须接动名词 reading！" },
    { id:"q8", topic:"vocab", q:"My parents are very satisfied ______ my progress this term.", options:["with","of","for","to"], ans:0, exp:"be satisfied with... 中考必考固定搭配，意为“对……感到满意”。" },

    // Nouns (6)
    { id:"q9", topic:"nouns", q:"— How many ______ are there in your school?  — About thirty.", options:["woman teacher","women teacher","woman teachers","women teachers"], ans:3, exp:"man / woman 作定语修饰名词变复数时，前后两个词都要变复数：women teachers！" },
    { id:"q10", topic:"nouns", q:"Look! There are some ______ and ______ eating grass on the hill.", options:["sheeps; deers","sheep; deer","sheeps; deer","sheep; deers"], ans:1, exp:"口诀“中日瑞，鱼鹿羊”——sheep 和 deer 都是单复数同形！" },
    { id:"q11", topic:"nouns", q:"Three ______ and two ______ visited our school last week.", options:["Germen; Japanese","Germans; Japaneses","Germans; Japanese","Germen; Japaneses"], ans:2, exp:"中考大坑：German 复数直接加 s（Germans）；Japanese 单复数同形！" },
    { id:"q12", topic:"nouns", q:"Mr. Li gave us ______ on how to learn English well.", options:["some advices","an advice","a piece of advice","many advice"], ans:2, exp:"advice 是不可数名词，绝不加 s 或 an，量化表达用 a piece of advice。" },
    { id:"q13", topic:"nouns", q:"This pair of glasses ______ too expensive. I want to try another pair.", options:["is","are","were","be"], ans:0, exp:"this pair of + 复数名词作主语时，谓语动词单复数看 pair（单数 → is）。" },
    { id:"q14", topic:"nouns", q:"— Do you know the ______ boy over there?  — Yes, he is my cousin.", options:["10-years-old","10-year-old","10 years old","10-year-olds"], ans:1, exp:"数词+连字符+名词作复合形容词修饰名词时，中间名词必须用单数：10-year-old。" },

    // Prepositions (6)
    { id:"q15", topic:"preps", q:"The 2026 school sports meeting will start ______ the morning of October 10th.", options:["in","on","at","for"], ans:1, exp:"泛指上午用 in，但具体某一天的上午/下午/晚上必须用 on！" },
    { id:"q16", topic:"preps", q:"We visited the science museum ______ last Sunday.", options:["on","in","at","/"], ans:3, exp:"零介词陷阱！时间词前有 this / that / next / last / every 时，绝不加 at / on / in！" },
    { id:"q17", topic:"preps", q:"The bright sunlight came into the bedroom ______ the open window.", options:["across","over","through","past"], ans:2, exp:"阳光从窗户内部穿过，用 through；表面横穿（马路/桥）才用 across。" },
    { id:"q18", topic:"preps", q:"Paper is made ______ wood, while this ring is made ______ silver.", options:["of; from","from; of","of; of","from; from"], ans:1, exp:"纸看不出木头（化学变化）用 made from；银戒指看得出银（物理变化）用 made of。" },
    { id:"q19", topic:"preps", q:"In winter, the temperature often drops to 15 degrees ______ zero.", options:["under","down","over","below"], ans:3, exp:"温度“零下”固定用 below zero，不能用 under zero。" },
    { id:"q20", topic:"preps", q:"Everyone in our class passed the exam ______ Jack, because he was ill.", options:["besides","except","with","against"], ans:1, exp:"Jack 没参加（减去），“除了……都不”用 except；besides 表示“除……之外还有”（加法）。" },

    // Ordinals (6)
    { id:"q21", topic:"ordinals", q:"Today is my mother's ______ birthday. I bought her a nice scarf.", options:["forty","fortieth","the fortieth","fourtieth"], ans:1, exp:"前有所有格 my mother's，不加 the；40 的序数词是 fortieth（注意没有 u！）。" },
    { id:"q22", topic:"ordinals", q:"Although he failed twice, he decided to try ______ third time.", options:["the","a","an","/"], ans:1, exp:"a/an + 序数词表示“再一次，又一”（= another），不强调顺序！" },
    { id:"q23", topic:"ordinals", q:"About ______ of the students in our class ______ from the countryside.", options:["two third; is","two thirds; are","two thirds; is","two third; are"], ans:1, exp:"分数“子基母序，分子>1分母加s”→ two thirds；of 后 students 是复数，谓语用 are。" },
    { id:"q24", topic:"ordinals", q:"The Yellow River is ______ longest river in China.", options:["two","second","the second","a second"], ans:2, exp:"the + 序数词 + 形容词最高级 + 单数名词，表示“第几最……”。" },
    { id:"q25", topic:"ordinals", q:"December is the ______ month of a year.", options:["twelve","twelveth","twelfth","twenty"], ans:2, exp:"twelve 变序数词，ve 变 f 加 th → twelfth！" },
    { id:"q26", topic:"ordinals", q:"My grandfather started to learn painting in his ______.", options:["sixty","sixties","sixtieth","the sixtieth"], ans:1, exp:"“在某人几十多岁时”用 in one's + 整十基数词复数 → in his sixties！" },

    // Pronouns (6)
    { id:"q27", topic:"pronouns", q:"— Is this ruler ______?  — No, it isn't ______. It belongs to Lucy.", options:["your; my","yours; mine","your; mine","yours; my"], ans:1, exp:"口诀“有名则形，无名则名”！两空后面都没有名词，均用名词性物主代词 yours 和 mine。" },
    { id:"q28", topic:"pronouns", q:"Please keep this secret between ______.", options:["you and I","I and you","you and me","me and you"], ans:2, exp:"介词 between 后两个代词都必须用宾格，且礼貌排序“你我”→ you and me。" },
    { id:"q29", topic:"pronouns", q:"A friend of ______ came to visit my family last weekend.", options:["me","my","mine","I"], ans:2, exp:"中考压轴双重所有格：a friend of mine（= one of my friends），绝不能用 me 或 my。" },
    { id:"q30", topic:"pronouns", q:"Boys and girls, help ______ to some fruit and cakes!", options:["yourself","yourselves","himself","themselves"], ans:1, exp:"呼语 Boys and girls 是复数，反身代词用复数形式 yourselves！" },
    { id:"q31", topic:"pronouns", q:"I find ______ very interesting to read English stories before bed.", options:["this","that","it","one"], ans:2, exp:"find / think / make + it + adj. + to do sth.，形式宾语只能用 it！" },
    { id:"q32", topic:"pronouns", q:"The population of China is much larger than ______ of Japan.", options:["it","one","that","those"], ans:2, exp:"比较级中替代前面提到的同类单数/不可数名词（population），用 that！" },

    // Reading A red, red rose (4)
    { id:"q33", topic:"reading", q:"In 'A red, red rose', what does “studied” in “Maddie studied my face” mean?", options:["Learned a subject","Looked at carefully","Drew a picture","Turned away"], ans:1, exp:"熟词生义！由上文 Instead of looking away（没有移开目光）可推出是“仔细端详”。" },
    { id:"q34", topic:"reading", q:"______ I only replied “thank you”, it turned sunny in my heart.", options:["Although; but","Although; /","Because; so","But; /"], ans:1, exp:"Although（虽然）绝不能与 but 连用！" },
    { id:"q35", topic:"reading", q:"For the first time, I could look at my birthmark without quickly ______ away.", options:["turn","turned","turning","to turn"], ans:2, exp:"介词 without 后面接动词必须变成动名词 turning！" },
    { id:"q36", topic:"reading", q:"I haven't told Maddie the whole story ______, but I have ______ learnt to accept myself.", options:["already; yet","yet; already","yet; yet","already; already"], ans:1, exp:"现在完成时：否定句句末用 yet，肯定句用 already！" },

    // Questions & 5W & Yes/No (10)
    { id:"q37", topic:"questions", q:"— Must I return the library book today?  — No, you ______. You can keep it until Friday.", options:["mustn't","can't","needn't","shouldn't"], ans:2, exp:"Must I...? 的否定回答必须用 No, you needn't / don't have to（不必）；mustn't 意为“禁止”！" },
    { id:"q38", topic:"questions", q:"— Could you please help me carry this heavy box?  — Yes, ______.", options:["I could","I can","I must","I'm"], ans:1, exp:"Could you please...? 表委婉请求（不是过去时），回答用 can，不用 could！" },
    { id:"q39", topic:"questions", q:"— Would you like ______ orange juice?  — Yes, please.", options:["any","some","many","a"], ans:1, exp:"一般疑问句通常 some 变 any，但表委婉邀请、希望得到肯定回答时保留 some！" },
    { id:"q40", topic:"questions", q:"— Do you prefer reading books ______ watching movies?  — Reading books.", options:["and","but","or","so"], ans:2, exp:"选择疑问句用 or 连接两个选项，答句不能用 Yes/No，直接选其中一项！" },
    { id:"q41", topic:"questions", q:"— ______ is it from your home to school?  — About ten minutes' walk.", options:["How long","How far","How often","How soon"], ans:1, exp:"答句 ten minutes' walk 表示距离，问距离用 How far！" },
    { id:"q42", topic:"questions", q:"— ______ do you visit your grandparents?  — Twice a month.", options:["How long","How soon","How often","How many"], ans:2, exp:"答句 Twice a month 表示频率，问频率用 How often！" },
    { id:"q43", topic:"questions", q:"— ______ will the new bridge be completed?  — In two months.", options:["How soon","How long","How often","How far"], ans:0, exp:"答句是将来时间段 In two months（两个月后），必须用 How soon 提问！" },
    { id:"q44", topic:"questions", q:"— ______ have you lived in this city?  — Since I was five years old.", options:["How soon","How often","How far","How long"], ans:3, exp:"答句见 for / since 表示持续多久，必须用 How long 提问！" },
    { id:"q45", topic:"questions", q:"— ______ broke the classroom window just now?  — Sorry, I don't know.", options:["Who did","Who","Whom","Whose"], ans:1, exp:"疑问词 Who 本身作主语时，直接用陈述语序（Who broke...），不借助动词 did！" },
    { id:"q46", topic:"questions", q:"He hardly ever plays computer games on school nights, ______?", options:["doesn't he","does he","isn't he","is he"], ans:1, exp:"反意疑问句前句含否定词 hardly ever，视为前否后肯；实义动词三单用 does he！" },

    // Verb Tenses & Conjugations (14)
    { id:"q47", topic:"tenses", q:"I will send you a message as soon as I ______ in Shanghai tomorrow.", options:["arrive","will arrive","arrived","have arrived"], ans:0, exp:"中考第一高频【主将从现】：as soon as 引导时间状语从句，主句将来时，从句必须用一般现在时 arrive！" },
    { id:"q48", topic:"tenses", q:"Look! The boys ______ football happily on the playground.", options:["play","played","are playing","will play"], ans:2, exp:"句首提示词 Look! / Listen! 表示动作此刻正在发生，用现在进行时 are playing。" },
    { id:"q49", topic:"tenses", q:"— What were you doing at 8:00 last night?  — I ______ my homework.", options:["did","was doing","am doing","have done"], ans:1, exp:"at 8:00 last night 表示过去某一精确时刻正在做某事，用过去进行时 was doing。" },
    { id:"q50", topic:"tenses", q:"There ______ a wonderful concert in our school hall next Friday.", options:["will have","is going to have","will be","has"], ans:2, exp:"There be 句型的将来时是 There will be 或 There is going to be，绝不能把 be 换成 have！" },
    { id:"q51", topic:"tenses", q:"— Where is Miss Wang?  — She ______ Beijing for a meeting. She will be back tomorrow.", options:["has been to","has gone to","has been in","went to"], ans:1, exp:"“明天才回来”说明人还在北京没回来，用 has gone to（去了未回）；has been to 表示去过已回。" },
    { id:"q52", topic:"tenses", q:"My uncle ______ this car for five years, and it still works very well.", options:["has bought","bought","has had","buys"], ans:2, exp:"句中出现 for five years，瞬间动词 buy 不能延续，必须变身为延续性动词 have → has had！" },
    { id:"q53", topic:"tenses", q:"Our physics teacher told us that the earth ______ around the sun.", options:["moved","moves","is moving","has moved"], ans:1, exp:"客观真理永用一般现在时，不受主句过去时 told 的影响！" },
    { id:"q54", topic:"tenses", q:"By the time I got to the cinema, the movie ______ for ten minutes.", options:["has begun","had begun","had been on","began"], ans:2, exp:"by the time + 过去时用过去完成时（过去的过去），且有 for ten minutes，begin 须变 be on → had been on！" },
    { id:"q55", topic:"tenses", q:"By the end of next year, we ______ more than 3,000 English words.", options:["learn","learned","had learned","will have learned"], ans:3, exp:"by the end of next year（到明年底之前）是将来完成时标志 → will have learned！" },
    { id:"q56", topic:"tenses", q:"While my mother ______ dinner, my father was reading a newspaper.", options:["cooked","cooks","was cooking","has cooked"], ans:2, exp:"While 引导两个同时进行的过去长动作，两个分句都用过去进行时！" },
    { id:"q57", topic:"tenses", q:"Su Bingtian ______ a new Asian record in Tokyo in 2021.", options:["sets","set","has set","had set"], ans:1, exp:"in 2021 是明确的过去时间，必须用一般过去时（set 属于 AAA 型，过去式同形 set）。" },
    { id:"q58", topic:"tenses", q:"His grandpa ______ for three years, and we still miss him very much.", options:["has died","died","has been dead","was dead"], ans:2, exp:"有 for three years，瞬间动词 die 必须变身为延续状态 be dead → has been dead！" },
    { id:"q59", topic:"tenses", q:"Look! The little cat is ______ comfortably under the warm sun.", options:["lieing","lying","laying","lain"], ans:1, exp:"lie（躺）以 ie 结尾，变现在分词要改 ie 为 y 加 ing → lying！（同理 die→dying, tie→tying）" },
    { id:"q60", topic:"tenses", q:"Which group of verb forms is COMPLETELY right?（以下哪组动词变形完全正确？）", options:["swim-swam-swum; begin-began-begun","stop-stoped; open-openning","teach-teached; stick-sticked","fly-flied; forget-forgot-forgot"], ans:0, exp:"swim-swam-swum、begin-began-begun（i→a→u 韵律组）完全正确！其余应为 stopped, opening, taught, stuck, flew-flown, forgotten。" },

    // Reading 2: Impossible -> I'm possible (6)
    { id:"q61", topic:"reading", q:"In 'Impossible → I'm possible', what does “clocked” in “he clocked 9.99 seconds” mean?", options:["Bought a watch","Wasted time","Finished a race in a certain time","Stopped running"], ans:2, exp:"熟词生义！clock 作动词表示“以……时间完成比赛、跑出某成绩”。" },
    { id:"q62", topic:"reading", q:"Su Bingtian gives an excellent answer ______ this question.", options:["of","to","for","with"], ans:1, exp:"固定介词搭配：the answer TO the question（“……的答案”必须用 to，类比 the key to the door）！" },
    { id:"q63", topic:"reading", q:"At such an age, many runners choose to stop ______, but Su fought his fears.", options:["run","to run","running","ran"], ans:2, exp:"stop doing sth. 表示“停止正在做的事（停止跑步/退役）”；stop to do 表示“停下来去做另一件事”！" },
    { id:"q64", topic:"reading", q:"Su Bingtian became the first Chinese athlete ______ in the Olympic 100 m final.", options:["run","running","to run","ran"], ans:2, exp:"中考压轴句型：the + 序数词 + 名词 + to do sth.（“第几个做某事的人”，动词不定式作后置定语）！" },
    { id:"q65", topic:"reading", q:"Never let your doubts and fears ______.", options:["hold back you","hold you back","to hold you back","holding you back"], ans:1, exp:"使役动词 let sb. do sth. 用动词原形 hold；动副短语 hold back 接人称代词必须放中间 → hold you back！" },
    { id:"q66", topic:"reading", q:"Nothing is impossible ______ you try and stick to it.", options:["as long as","as soon as","although","unless"], ans:0, exp:"as long as 意为“只要”，引导条件状语从句（课文原句：只要你尝试并坚持，没有什么不可能）！" }
  ]
};
