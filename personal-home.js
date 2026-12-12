/* PERSONAL HOME MODULE · Wizarding residence, family life and furnishing */
(function(){
  'use strict';
  const LOCATIONS = [
    {id:'coal-attic',name:'煤灰阁楼',address:'英格兰，伦敦，翻倒巷北段，“旧坩埚杂货店”楼上阁楼',price:500,size:'极窄单间',rooms:'单间阁楼 · 共用冷水龙头与厕所',tag:'贫民阁楼',environment:'翻倒巷白天也昏暗，空气里有硫磺、霉味和旧羊皮纸味。楼下堆满二手坩埚和黑魔法残件，后巷常年积水，邻居多是短期租客和不敢露面的小贩。',layout:'一张床、一个柜子、一个烧木炭的小炉子；没有独立厨房和浴室，要和同层两户共用楼梯口的冷水龙头和厕所。',style:'木板隔出来的阁楼，墙被煤烟熏黑，窗户小且关不严，门板薄得能听见隔壁咳嗽。典型“有顶就算家”的贫民阁楼。',image:'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1000',source:'',imageAlt:'昏暗狭窄的旧阁楼'}, 
    {id:'river-mist',name:'河雾单间',address:'英格兰，科克沃斯镇，蜘蛛尾巷17号顶层单间',price:800,size:'顶层单间',rooms:'卧室兼起居 · 共用厨房与卫生间',tag:'工业区出租屋',environment:'蜘蛛尾巷沿河延伸，鹅卵石路面常年潮湿，河岸杂草和垃圾混在一起，远处是废弃磨粉厂的烟囱。街上雾气重，路灯斑驳，晚上窗户像一个个黑洞。',layout:'三层旧排屋的顶层单间，一间卧室兼起居，共用底层厨房和二层卫生间。房间只放得下一张床、一个五斗柜和一把旧椅子，屋顶有天窗。',style:'砖墙开裂，窗框褪色，门漆剥落。比阁楼多一层正经屋顶，但更阴冷，是工业区工薪租客的典型单间。',image:'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000',source:'',imageAlt:'旧工业区顶层单间'},
    {id:'mill-lane',name:'磨坊工巷9号',address:'英格兰，科克沃斯镇，磨坊工巷9号，废弃磨粉厂后巷',price:1500,size:'一室一厅',rooms:'客厅兼厨房 · 独立卧室 · 小院',tag:'工薪旧砖房',environment:'巷子尽头是旧磨坊的红砖墙，河边长满荨麻，空气潮湿，常有野猫和老鼠。邻居是磨坊退休工人和麻瓜小贩，白天能听见运货马车。',layout:'一室一厅的小旧砖房。底层是客厅兼厨房，后间是卧室，屋后有一个围栏小院和煤棚。没有二楼，但比单间多出独立门户。',style:'旧红砖外墙，石棉瓦屋顶，门窗变形，厨房只有一个水池和旧灶台。工薪阶层刚够糊口的小房子。',image:'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1000',source:'',imageAlt:'旧红砖小屋'},
    {id:'nettle-farm',name:'荨麻坡农舍',address:'英格兰，小汉格顿村南，荨麻坡农舍',price:2500,size:'两卧室农舍',rooms:'两间卧室 · 厨房兼起居室 · 储物阁楼',tag:'偏僻乡村农舍',environment:'在村子南边山坡上，周围是荨麻、树篱和一小片牧草地，能望见村里教堂尖顶。离大宅和村中心都远，安静但偏僻，冬天风大。',layout:'两间卧室加一个厨房兼起居室，屋顶下有一个储物阁楼。屋外有鸡舍、柴堆和一口小井。',style:'石木结构，低屋顶，小窗，烟囱有点歪。墙面刷白灰，部分脱落。麻瓜和穷巫师混居的乡村农舍，比镇上旧砖房宽敞，但设施很旧。',image:'https://images.unsplash.com/photo-1449158743715-0a90와?w=1000',source:'',imageAlt:'乡村石木农舍'},
    {id:'crooked-fence',name:'歪篱笆小屋',address:'英格兰，德文郡，奥特里-圣卡奇波尔村西，歪篱笆路3号',price:4000,size:'一层半乡村小屋',rooms:'主卧 · 小卧室 · 阁楼储物 · 小花园',tag:'舒适乡村住宅',environment:'村外小路旁，门前篱笆歪歪斜斜，草地一直延伸到矮树林。邻居是普通巫师农户，能听见鸡叫、地精在花园里翻土，晚上有猫头鹰飞过。',layout:'进门是客厅兼厨房，后面一间主卧，楼梯上有一间小卧室和阁楼储物。门前有小花园，屋后有柴房。',style:'白墙茅草顶，门框低矮，窗户带木百叶，花园里种着普通草药。乡村中产的舒适小屋，不豪华但完整。',image:'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1000',source:'',imageAlt:'带花园的乡村小屋'},
    {id:'teapot-flat',name:'茶壶公寓',address:'苏格兰，霍格莫德村，高街23号“铜茶壶茶馆”楼上',price:6000,size:'二层公寓',rooms:'客厅 · 厨房 · 小浴室 · 两间卧室 · 屋顶露台',tag:'商业村公寓',environment:'霍格莫德高街中段，楼下是茶馆，隔壁是糖果店和旧扫帚修理铺。冬天下雪时门口积雪很深，街上学生和村民来来往往，热闹但嘈杂。',layout:'入口在店铺侧面小巷。二楼是客厅、厨房和小浴室，三楼两间卧室，屋顶有一个小露台。',style:'木框架老楼，外墙歪斜，窗台摆花箱，门口挂一只会冒热气的铜茶壶招牌。商业村公寓，生活方便，空间不大。',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000',source:'',imageAlt:'温馨的老式公寓'},
    {id:'heather-stone',name:'石南石屋',address:'英格兰，戈德里克山谷，教堂巷5号',price:8000,size:'两层石屋',rooms:'三间卧室 · 客厅 · 厨房 · 小餐厅 · 浴室 · 花园',tag:'乡村巫师住宅',environment:'戈德里克山谷村内安静小巷，周围是石墙、花园和魔法路灯，附近有教堂墓地和一个小广场。邻居多为巫师家庭，晚上很安静。',layout:'一楼客厅、厨房、小餐厅；二楼三间卧室和一间浴室；屋顶下有小阁楼。前花园种着石南和魔法灌木，后屋有小储物间。',style:'石砌外墙，斜屋顶，木门，窗框刷深绿色，墙上爬常春藤。乡村巫师中产住宅，结实、温暖、有花园。',image:'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000',source:'',imageAlt:'石砌乡村住宅'},
    {id:'copper-balance',name:'铜天平公寓',address:'英格兰，伦敦，对角巷南侧，“铜天平旧货店”楼上',price:11000,size:'三层窄高住宅',rooms:'店铺 · 客厅 · 厨房 · 两间卧室 · 屋顶露台',tag:'黄金地段住宅',environment:'对角巷白天非常拥挤，楼下旧货店卖二手天平、坩埚和咒语书，附近有猫头鹰邮局和露天咖啡摊。晚上店铺关门后巷子安静下来，但能听见猫头鹰叫。',layout:'底层是店铺，二层客厅、厨房和餐桌，三层两间卧室，屋顶有一个小露台。楼梯很陡，房间进深窄。',style:'窄高砖楼，铜招牌，橱窗上方是旧式木窗，外墙干净但空间局促。商业街住宅，位置极好，属于“贵在地段”的中上住宅。',image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000',source:'',imageAlt:'伦敦商业街窄高住宅'},
    {id:'grey-rose',name:'灰蔷薇联排',address:'英格兰，伦敦，格里莫广场东侧7号',price:16000,size:'四层联排住宅',rooms:'地下室 · 门厅 · 餐厅 · 客厅 · 书房 · 两间卧室 · 客房 · 窄花园',tag:'城市老钱住宅',environment:'格里莫广场中央有铁栏杆围起来的花园，四周是灰白色联排住宅，麻瓜看不见部分魔法门牌。街上安静，邻居多为老派巫师家庭，门口有铜门环和煤气灯。',layout:'地下室是厨房和储藏间；一层门厅、餐厅；二层客厅和书房；三层两间卧室；四层阁楼和客房；屋后有窄花园。',style:'灰白灰泥立面，黑色铁阳台，窄高窗，门刷深灰色。城市老钱联排，维护良好，空间大但不如乡间庄园开阔。',image:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000',source:'',imageAlt:'典雅的城市联排住宅'},
    {id:'laurel-manor',name:'月桂丘小庄园',address:'英格兰，威尔特郡，月桂丘小庄园，私人车道尽头',price:25000,size:'乡绅级小庄园',rooms:'五间卧室 · 两间浴室 · 地窖 · 马厩 · 温室 · 园丁小屋',tag:'私人小庄园',environment:'威尔特郡起伏绿地中，石墙围出车道和草坪，门前有喷泉和修剪整齐的月桂篱，屋后是果园和温室。远离村庄，安静、私密，能看到大片天空。',layout:'一层门厅、客厅、餐厅、厨房、书房；二层五间卧室和两间浴室；地窖有酒窖和储藏室；屋侧有马厩、温室和园丁小屋。',style:'乔治式石宅，深绿色大门，锻铁门，常春藤爬满侧墙。乡绅级别的小庄园，从贫到富梯度里的最富一档，但不是原著任何角色的庄园。',image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000',source:'',imageAlt:'乔治式乡间小庄园'}
  ];
  const FURNITURE = [
  {
    "id": "furn-001",
    "category": "睡眠类",
    "name": "铁架单人床",
    "desc": "掉漆的铁管床架，床垫塌陷，翻身会吱呀响。",
    "price": 8,
    "icon": "🛏️"
  },
  {
    "id": "furn-002",
    "category": "睡眠类",
    "name": "箱式弹簧床座（divan）",
    "desc": "1990年代英国出租房常见的无床架床座，面料起球。",
    "price": 12,
    "icon": "🛏️"
  },
  {
    "id": "furn-003",
    "category": "睡眠类",
    "name": "松木双人床架",
    "desc": "厚实松木框架，床头有简单车木装饰，用久了会松。",
    "price": 22,
    "icon": "🛏️"
  },
  {
    "id": "furn-004",
    "category": "睡眠类",
    "name": "铸铁床架",
    "desc": "床柱带球形装饰，刷黑漆，冬天碰到会冰手。",
    "price": 28,
    "icon": "🛏️"
  },
  {
    "id": "furn-005",
    "category": "睡眠类",
    "name": "黄铜床架",
    "desc": "擦得发亮的黄铜管床架，床头板有弧形装饰，显得体面。",
    "price": 55,
    "icon": "🛏️"
  },
  {
    "id": "furn-006",
    "category": "睡眠类",
    "name": "四柱床",
    "desc": "红木床柱配亚麻帷幔，帷幔可拉合，挡光也挡风。",
    "price": 130,
    "icon": "🛏️"
  },
  {
    "id": "furn-007",
    "category": "睡眠类",
    "name": "箱式储物床",
    "desc": "床座下带两个大抽屉，塞被褥和换季衣物。",
    "price": 42,
    "icon": "🛏️"
  },
  {
    "id": "furn-008",
    "category": "睡眠类",
    "name": "折叠行军床",
    "desc": "铁架帆布床，收起来靠墙，给临时留宿的人用。",
    "price": 10,
    "icon": "🛏️"
  },
  {
    "id": "furn-009",
    "category": "睡眠类",
    "name": "婴儿摇篮",
    "desc": "编藤篮配木摇架，篮边挂着一串会轻轻响的银铃。",
    "price": 35,
    "icon": "🛏️"
  },
  {
    "id": "furn-010",
    "category": "睡眠类",
    "name": "吊床",
    "desc": "粗棉绳编的网兜床，两头系在墙钩上，夏天搬到窗边睡。",
    "price": 18,
    "icon": "🛏️"
  },
  {
    "id": "furn-011",
    "category": "储物类",
    "name": "松木五斗柜",
    "desc": "五层抽屉，木滑轨拉起来发涩，抽屉底常塞着旧信。",
    "price": 24,
    "icon": "🗄️"
  },
  {
    "id": "furn-012",
    "category": "储物类",
    "name": "两门刨花板衣柜",
    "desc": "白色贴皮，柜门内侧贴一面全身镜。",
    "price": 18,
    "icon": "🗄️"
  },
  {
    "id": "furn-013",
    "category": "储物类",
    "name": "橡木大衣柜",
    "desc": "深色橡木，带雕花顶檐，柜门很重，合上会闷响。",
    "price": 95,
    "icon": "🗄️"
  },
  {
    "id": "furn-014",
    "category": "储物类",
    "name": "木箱",
    "desc": "装货用的旧木箱，盖子合不严，当凳子也当柜子。",
    "price": 5,
    "icon": "🗄️"
  },
  {
    "id": "furn-015",
    "category": "储物类",
    "name": "床尾毯箱",
    "desc": "松木长箱，箱盖内侧贴着一张褪色的种子目录。",
    "price": 22,
    "icon": "🗄️"
  },
  {
    "id": "furn-016",
    "category": "储物类",
    "name": "高窄五斗柜",
    "desc": "白色贴皮配木纹面板，省空间，适合窄墙。",
    "price": 20,
    "icon": "🗄️"
  },
  {
    "id": "furn-017",
    "category": "储物类",
    "name": "床下收纳盒",
    "desc": "带轮扁铁盒，塞在床底，拉出来全是灰。",
    "price": 6,
    "icon": "🗄️"
  },
  {
    "id": "furn-018",
    "category": "储物类",
    "name": "墙角置物架",
    "desc": "四层三角架，塞在墙角放小物件和盆栽。",
    "price": 12,
    "icon": "🗄️"
  },
  {
    "id": "furn-019",
    "category": "储物类",
    "name": "开放式松木搁架",
    "desc": "没背板的松木架，摆陶瓷罐、茶杯和食谱。",
    "price": 16,
    "icon": "🗄️"
  },
  {
    "id": "furn-020",
    "category": "储物类",
    "name": "玻璃门展示柜",
    "desc": "深色木框配玻璃门，里面摆瓷盘和银器。",
    "price": 65,
    "icon": "🗄️"
  },
  {
    "id": "furn-021",
    "category": "储物类",
    "name": "嵌入式书架",
    "desc": "从地板到天花板的木架，塞满旧书和卷轴。",
    "price": 80,
    "icon": "🗄️"
  },
  {
    "id": "furn-022",
    "category": "储物类",
    "name": "门厅边桌",
    "desc": "窄深色木桌，桌面放银托盘和名片碗。",
    "price": 28,
    "icon": "🗄️"
  },
  {
    "id": "furn-023",
    "category": "储物类",
    "name": "伞架",
    "desc": "黄铜或木制圆筒，插着几把旧伞和一根手杖。",
    "price": 15,
    "icon": "🗄️"
  },
  {
    "id": "furn-024",
    "category": "储物类",
    "name": "衣帽架",
    "desc": "木柱带弯钩，挂斗篷、围巾和帽子。",
    "price": 12,
    "icon": "🗄️"
  },
  {
    "id": "furn-025",
    "category": "储物类",
    "name": "鞋柜",
    "desc": "矮木柜，柜门是百叶，里面常有一股皮革味。",
    "price": 18,
    "icon": "🗄️"
  },
  {
    "id": "furn-026",
    "category": "座椅类",
    "name": "温莎椅",
    "desc": "整块厚木坐板，梯背横档，坐久了硌人但结实。",
    "price": 12,
    "icon": "🪑"
  },
  {
    "id": "furn-027",
    "category": "座椅类",
    "name": "梯背椅",
    "desc": "椅背横档磨得发亮，配长餐桌最顺手。",
    "price": 10,
    "icon": "🪑"
  },
  {
    "id": "furn-028",
    "category": "座椅类",
    "name": "车木靠背椅",
    "desc": "细车木腿配软包坐面，1990年代目录款。",
    "price": 22,
    "icon": "🪑"
  },
  {
    "id": "furn-029",
    "category": "座椅类",
    "name": "叠放椅",
    "desc": "轻便木椅，不用时叠起来靠墙，省地方。",
    "price": 8,
    "icon": "🪑"
  },
  {
    "id": "furn-030",
    "category": "座椅类",
    "name": "编藤扶手椅",
    "desc": "藤编靠背配碎花坐垫，放在窗边晒太阳。",
    "price": 24,
    "icon": "🪑"
  },
  {
    "id": "furn-031",
    "category": "座椅类",
    "name": "翼背椅",
    "desc": "高靠背带两侧“耳朵”，挡风，壁炉边标配。",
    "price": 68,
    "icon": "🪑"
  },
  {
    "id": "furn-032",
    "category": "座椅类",
    "name": "仿皮双人沙发",
    "desc": "深棕色仿皮，扶手裂口用胶带粘过。",
    "price": 18,
    "icon": "🪑"
  },
  {
    "id": "furn-033",
    "category": "座椅类",
    "name": "布艺双人沙发",
    "desc": "浅色布套可拆洗，坐垫偏软，下陷明显。",
    "price": 42,
    "icon": "🪑"
  },
  {
    "id": "furn-034",
    "category": "座椅类",
    "name": "深色皮革扶手椅",
    "desc": "厚牛皮配黄铜铆钉，坐下去有皮革味。",
    "price": 88,
    "icon": "🪑"
  },
  {
    "id": "furn-035",
    "category": "座椅类",
    "name": "储物脚凳",
    "desc": "布面方凳，掀开盖子里面塞毯子和杂志。",
    "price": 16,
    "icon": "🪑"
  },
  {
    "id": "furn-036",
    "category": "座椅类",
    "name": "长凳",
    "desc": "厚木板配粗腿，放壁炉边或餐桌旁，能坐也能堆东西。",
    "price": 18,
    "icon": "🪑"
  },
  {
    "id": "furn-037",
    "category": "座椅类",
    "name": "摇椅",
    "desc": "木摇椅配藤编坐面，晚上坐着会自己轻轻晃。",
    "price": 36,
    "icon": "🪑"
  },
  {
    "id": "furn-038",
    "category": "座椅类",
    "name": "蒲团",
    "desc": "厚棉布套填碎泡沫，扔在地上当临时座位。",
    "price": 8,
    "icon": "🪑"
  },
  {
    "id": "furn-039",
    "category": "座椅类",
    "name": "厨房高脚凳",
    "desc": "木圆凳，坐面有烫痕，放在操作台边。",
    "price": 10,
    "icon": "🪑"
  },
  {
    "id": "furn-040",
    "category": "座椅类",
    "name": "花园折叠椅",
    "desc": "铁架帆布椅，夏天搬到院子里，收起来靠墙。",
    "price": 14,
    "icon": "🪑"
  },
  {
    "id": "furn-041",
    "category": "桌几类",
    "name": "厚木板长餐桌",
    "desc": "粗桌腿，表面全是划痕和烫印，传了几代。",
    "price": 48,
    "icon": "🪵"
  },
  {
    "id": "furn-042",
    "category": "桌几类",
    "name": "松木圆餐桌",
    "desc": "桌面可拉开加一块板，来客人时变长桌。",
    "price": 35,
    "icon": "🪵"
  },
  {
    "id": "furn-043",
    "category": "桌几类",
    "name": "折叠餐桌",
    "desc": "浅木色薄桌面，平时靠墙，吃饭时支起来。",
    "price": 14,
    "icon": "🪵"
  },
  {
    "id": "furn-044",
    "category": "桌几类",
    "name": "乔治式长餐桌",
    "desc": "红木桌面配车木腿，可拼拆，正式宴客用。",
    "price": 180,
    "icon": "🪵"
  },
  {
    "id": "furn-045",
    "category": "桌几类",
    "name": "咖啡桌",
    "desc": "深色木厚桌面，边角磕碰后露白。",
    "price": 25,
    "icon": "🪵"
  },
  {
    "id": "furn-046",
    "category": "桌几类",
    "name": "玻璃面咖啡桌",
    "desc": "钢架配厚玻璃，擦起来方便，但容易留指纹。",
    "price": 38,
    "icon": "🪵"
  },
  {
    "id": "furn-047",
    "category": "桌几类",
    "name": "仿木纹贴皮茶几",
    "desc": "边角磕碰后露出刨花板，垫一块布遮丑。",
    "price": 12,
    "icon": "🪵"
  },
  {
    "id": "furn-048",
    "category": "桌几类",
    "name": "边桌",
    "desc": "小圆桌或方桌，放台灯、茶杯和眼镜。",
    "price": 15,
    "icon": "🪵"
  },
  {
    "id": "furn-049",
    "category": "桌几类",
    "name": "书桌",
    "desc": "深色木桌面有墨渍，抽屉里塞着旧羽毛笔。",
    "price": 32,
    "icon": "🪵"
  },
  {
    "id": "furn-050",
    "category": "桌几类",
    "name": "大班台式书桌",
    "desc": "宽桌面铺绿色皮革，配黄铜拉手，坐后面显得有分量。",
    "price": 145,
    "icon": "🪵"
  },
  {
    "id": "furn-051",
    "category": "桌几类",
    "name": "梳妆台",
    "desc": "带三面镜，抽屉里塞着发卡和旧香水瓶。",
    "price": 55,
    "icon": "🪵"
  },
  {
    "id": "furn-052",
    "category": "桌几类",
    "name": "床头柜",
    "desc": "小木柜或小圆桌，放水杯、书和闹钟。",
    "price": 12,
    "icon": "🪵"
  },
  {
    "id": "furn-053",
    "category": "桌几类",
    "name": "缝纫桌",
    "desc": "带踏板的旧木桌，桌面能翻开，里面全是线轴。",
    "price": 42,
    "icon": "🪵"
  },
  {
    "id": "furn-054",
    "category": "桌几类",
    "name": "熨衣板",
    "desc": "折叠铁架配布面，用完靠墙，常被当成临时置物架。",
    "price": 8,
    "icon": "🪵"
  },
  {
    "id": "furn-055",
    "category": "桌几类",
    "name": "折叠牌桌",
    "desc": "绿色绒面方桌，四角有放杯子的凹槽，打牌专用。",
    "price": 30,
    "icon": "🪵"
  },
  {
    "id": "furn-056",
    "category": "厨房与餐厅类",
    "name": "铸铁灶（range cooker）",
    "desc": "老式大铁灶，兼做取暖，灶边常年坐着一把水壶。",
    "price": 110,
    "icon": "🍽️"
  },
  {
    "id": "furn-057",
    "category": "厨房与餐厅类",
    "name": "白色贴皮橱柜",
    "desc": "台面仿石纹，柜门合不严，铰链会松。",
    "price": 25,
    "icon": "🍽️"
  },
  {
    "id": "furn-058",
    "category": "厨房与餐厅类",
    "name": "哑光深色橱柜",
    "desc": "深灰或深木纹柜门，配石材台面，铜锅挂在上方。",
    "price": 95,
    "icon": "🍽️"
  },
  {
    "id": "furn-059",
    "category": "厨房与餐厅类",
    "name": "贝壳边水槽（butler sink）",
    "desc": "白色陶瓷大单槽，嵌在松木台面里。",
    "price": 52,
    "icon": "🍽️"
  },
  {
    "id": "furn-060",
    "category": "厨房与餐厅类",
    "name": "松木搁板",
    "desc": "开放式厚木板，摆陶瓷罐、茶杯和食谱。",
    "price": 12,
    "icon": "🍽️"
  },
  {
    "id": "furn-061",
    "category": "厨房与餐厅类",
    "name": "挂杆",
    "desc": "铁杆配S钩，挂锅铲、杯子和抹布。",
    "price": 8,
    "icon": "🍽️"
  },
  {
    "id": "furn-062",
    "category": "厨房与餐厅类",
    "name": "餐具柜（dresser）",
    "desc": "上层开放式摆盘，下层柜门塞桌布。",
    "price": 65,
    "icon": "🍽️"
  },
  {
    "id": "furn-063",
    "category": "厨房与餐厅类",
    "name": "乔治式餐具柜（sideboard）",
    "desc": "红木长柜，柜面摆银烛台，抽屉里是餐具。",
    "price": 150,
    "icon": "🍽️"
  },
  {
    "id": "furn-064",
    "category": "厨房与餐厅类",
    "name": "酒架",
    "desc": "木格架，斜放在地窖或墙角，塞着落灰的酒瓶。",
    "price": 20,
    "icon": "🍽️"
  },
  {
    "id": "furn-065",
    "category": "厨房与餐厅类",
    "name": "面包箱",
    "desc": "木制翻盖箱，里面常有一块硬面包和一把面包刀。",
    "price": 9,
    "icon": "🍽️"
  },
  {
    "id": "furn-066",
    "category": "厨房与餐厅类",
    "name": "垃圾桶",
    "desc": "铁皮或塑料脚踏桶，盖子合上会“咔”一声。",
    "price": 5,
    "icon": "🍽️"
  },
  {
    "id": "furn-067",
    "category": "厨房与餐厅类",
    "name": "食品柜",
    "desc": "带透气孔的木柜，门上有纱网，防虫也防地精。",
    "price": 30,
    "icon": "🍽️"
  },
  {
    "id": "furn-068",
    "category": "厨房与餐厅类",
    "name": "厨房推车",
    "desc": "三层铁架带轮，放蔬菜、锅和调料罐。",
    "price": 18,
    "icon": "🍽️"
  },
  {
    "id": "furn-069",
    "category": "厨房与餐厅类",
    "name": "茶具托盘",
    "desc": "木托盘上摆茶壶、奶盅和两只杯子，端进客厅用。",
    "price": 14,
    "icon": "🍽️"
  },
  {
    "id": "furn-070",
    "category": "厨房与餐厅类",
    "name": "烛台",
    "desc": "铜或银质，插着用了一半的蜡烛，蜡油滴在桌布上。",
    "price": 18,
    "icon": "🍽️"
  },
  {
    "id": "furn-071",
    "category": "照明与装饰",
    "name": "裸灯泡",
    "desc": "一根电线垂下来，没有灯罩，开关是拉线。",
    "price": 3,
    "icon": "💡"
  },
  {
    "id": "furn-072",
    "category": "照明与装饰",
    "name": "布灯罩台灯",
    "desc": "暖光，灯罩边缘泛黄，放在床头或边桌上。",
    "price": 16,
    "icon": "💡"
  },
  {
    "id": "furn-073",
    "category": "照明与装饰",
    "name": "黄铜壁灯",
    "desc": "小灯罩朝上，光线打在墙上，显得屋子暖和。",
    "price": 32,
    "icon": "💡"
  },
  {
    "id": "furn-074",
    "category": "照明与装饰",
    "name": "水晶吊灯",
    "desc": "成串玻璃坠子，开灯后满屋碎光，擦起来极麻烦。",
    "price": 160,
    "icon": "💡"
  },
  {
    "id": "furn-075",
    "category": "照明与装饰",
    "name": "壁炉围栏",
    "desc": "黄铜细杆围住炉前，防止火星蹦出来。",
    "price": 35,
    "icon": "💡"
  },
  {
    "id": "furn-076",
    "category": "照明与装饰",
    "name": "壁炉台",
    "desc": "石或木制窄台，摆瓷盘、烛台和一张小像。",
    "price": 38,
    "icon": "💡"
  },
  {
    "id": "furn-077",
    "category": "照明与装饰",
    "name": "镀金框镜子",
    "desc": "挂在门厅或客厅，镜面有斑点，框角掉金粉。",
    "price": 42,
    "icon": "💡"
  },
  {
    "id": "furn-078",
    "category": "照明与装饰",
    "name": "肖像画框",
    "desc": "空画框或普通风景画，人物偶尔会打哈欠。",
    "price": 26,
    "icon": "💡"
  },
  {
    "id": "furn-079",
    "category": "照明与装饰",
    "name": "挂钟",
    "desc": "木壳圆钟，指针有时会自己跳一下。",
    "price": 22,
    "icon": "💡"
  },
  {
    "id": "furn-080",
    "category": "照明与装饰",
    "name": "落地钟",
    "desc": "高木壳钟，钟摆很重，整点报时会吓人一跳。",
    "price": 125,
    "icon": "💡"
  },
  {
    "id": "furn-081",
    "category": "照明与装饰",
    "name": "魔法钟",
    "desc": "表盘上多根指针写着“家”“学校”“危险”，不指时间。",
    "price": 190,
    "icon": "💡"
  },
  {
    "id": "furn-082",
    "category": "照明与装饰",
    "name": "盆栽架",
    "desc": "三层木架，摆天竺葵、常春藤和会动的草药。",
    "price": 24,
    "icon": "💡"
  },
  {
    "id": "furn-083",
    "category": "照明与装饰",
    "name": "窗帘",
    "desc": "印花棉布带衬里，拉上后屋里暗一半。",
    "price": 15,
    "icon": "💡"
  },
  {
    "id": "furn-084",
    "category": "照明与装饰",
    "name": "卷帘",
    "desc": "浅色布卷帘，拉绳一拽就上去，省空间。",
    "price": 12,
    "icon": "💡"
  },
  {
    "id": "furn-085",
    "category": "照明与装饰",
    "name": "东方地毯",
    "desc": "深红或深蓝底，花纹磨得发白，边缘起毛。",
    "price": 48,
    "icon": "💡"
  },
  {
    "id": "furn-086",
    "category": "照明与装饰",
    "name": "碎布地毯（rag rug）",
    "desc": "手织长条，铺在床边或灶前，踩上去很软。",
    "price": 14,
    "icon": "💡"
  },
  {
    "id": "furn-087",
    "category": "照明与装饰",
    "name": "剑麻地毯",
    "desc": "浅色粗纤维，耐磨，但扎脚。",
    "price": 22,
    "icon": "💡"
  },
  {
    "id": "furn-088",
    "category": "照明与装饰",
    "name": "门垫",
    "desc": "椰棕粗垫，印着“欢迎”或一只歪扭的猫。",
    "price": 7,
    "icon": "💡"
  },
  {
    "id": "furn-089",
    "category": "照明与装饰",
    "name": "照片墙",
    "desc": "大小不一的木框，挂满楼梯墙，照片里的人偶尔换位置。",
    "price": 35,
    "icon": "💡"
  },
  {
    "id": "furn-090",
    "category": "照明与装饰",
    "name": "标本架",
    "desc": "玻璃罩里摆着甲虫、羽毛和一块“龙鳞”。",
    "price": 65,
    "icon": "💡"
  },
  {
    "id": "furn-091",
    "category": "特殊与杂项",
    "name": "会自己合盖的木箱",
    "desc": "旧木箱，盖子会趁人伸手时“啪”地合上。",
    "price": 28,
    "icon": "✨"
  },
  {
    "id": "furn-092",
    "category": "特殊与杂项",
    "name": "追人茶壶",
    "desc": "陶壶，倒完茶会自己跳回托盘，偶尔追着人倒。",
    "price": 42,
    "icon": "✨"
  },
  {
    "id": "furn-093",
    "category": "特殊与杂项",
    "name": "自卷地毯",
    "desc": "地毯边缘会自己卷起来，绊脚，早上尤其明显。",
    "price": 36,
    "icon": "✨"
  },
  {
    "id": "furn-094",
    "category": "特殊与杂项",
    "name": "打瞌睡提灯",
    "desc": "门口挂灯，没人时会变暗，有人靠近才亮。",
    "price": 32,
    "icon": "✨"
  },
  {
    "id": "furn-095",
    "category": "特殊与杂项",
    "name": "乌鸦门环",
    "desc": "铜制乌鸦头，敲门时它会哑着嗓子问口令。",
    "price": 55,
    "icon": "✨"
  },
  {
    "id": "furn-096",
    "category": "特殊与杂项",
    "name": "魔法穿衣镜",
    "desc": "会点评衣服，心情好夸两句，心情差直接说“换掉”。",
    "price": 115,
    "icon": "✨"
  },
  {
    "id": "furn-097",
    "category": "特殊与杂项",
    "name": "会吵架的肖像",
    "desc": "两幅小肖像挂得太近，半夜会互相指责。",
    "price": 75,
    "icon": "✨"
  },
  {
    "id": "furn-098",
    "category": "特殊与杂项",
    "name": "魁地奇练习桩",
    "desc": "后院木桩，被游走球砸得坑坑洼洼。",
    "price": 30,
    "icon": "✨"
  },
  {
    "id": "furn-099",
    "category": "特殊与杂项",
    "name": "扫帚架",
    "desc": "门后木架，横杆上搁着扫帚和一把旧伞。",
    "price": 15,
    "icon": "✨"
  },
  {
    "id": "furn-100",
    "category": "特殊与杂项",
    "name": "魔宠睡篮",
    "desc": "编藤圆篮，垫旧毯子，篮边有抓痕和几根羽毛。",
    "price": 22,
    "icon": "✨"
  }
];
  const LEGACY_FURNITURE = [{"id":"sofa","name":"旧版天鹅绒双人沙发","category":"旧版家具","icon":"🛋️","desc":"旧存档家具，继续保留。","price":0},{"id":"fireplace","name":"旧版壁炉与壁炉架","category":"旧版家具","icon":"🔥","desc":"旧存档家具，继续保留。","price":0},{"id":"bookshelf","name":"旧版深胡桃木书架","category":"旧版家具","icon":"📚","desc":"旧存档家具，继续保留。","price":0},{"id":"dining","name":"旧版四人餐桌","category":"旧版家具","icon":"🍽️","desc":"旧存档家具，继续保留。","price":0},{"id":"bed","name":"旧版雕花双人床","category":"旧版家具","icon":"🛏️","desc":"旧存档家具，继续保留。","price":0},{"id":"desk","name":"旧版黄铜台灯书桌","category":"旧版家具","icon":"🪑","desc":"旧存档家具，继续保留。","price":0},{"id":"plant","name":"旧版魔法盆栽组合","category":"旧版家具","icon":"🪴","desc":"旧存档家具，继续保留。","price":0},{"id":"petbed","name":"旧版宠物软垫与玩具","category":"旧版家具","icon":"🐾","desc":"旧存档家具，继续保留。","price":0},{"id":"kitchen","name":"旧版铜制魔法炊具","category":"旧版家具","icon":"🥘","desc":"旧存档家具，继续保留。","price":0},{"id":"bath","name":"旧版黄铜泡澡浴缸","category":"旧版家具","icon":"🛁","desc":"旧存档家具，继续保留。","price":0}];
  const RECIPES = [
    {"id":"fish-chips","name":"炸鱼薯条 Fish and Chips","icon":"🐟","price":5,"desc":"裹糊鳕鱼配粗薯条，撒盐和麦芽醋，纸包着吃最像街头货。","menu":"酒馆"},
    {"id":"shepherd-pie","name":"牧羊人派 Shepherd’s Pie","icon":"🥧","price":6,"desc":"羊肉末炖蔬菜铺土豆泥烤到焦黄，农家剩菜改造的经典。","menu":"家庭餐桌"},
    {"id":"cottage-pie","name":"农舍派 Cottage Pie","icon":"🥧","price":5,"desc":"和牧羊人派类似，但用牛肉末，便宜管饱。","menu":"家庭餐桌"},
    {"id":"bangers-mash","name":"香肠土豆泥 Bangers and Mash","icon":"🌭","price":5,"desc":"烤香肠配奶油土豆泥和洋葱肉汁，酒馆常驻。","menu":"酒馆"},
    {"id":"sunday-roast","name":"周日烤肉 Sunday Roast","icon":"🍖","price":12,"desc":"烤牛肉或羊肉配约克郡布丁、烤土豆和肉汁，周末全家菜。","menu":"家庭餐桌"},
    {"id":"yorkshire-pudding","name":"约克郡布丁 Yorkshire Pudding","icon":"🥮","price":3,"desc":"面糊烤成空心小杯，吸肉汁吃，外脆内软。","menu":"家庭餐桌"},
    {"id":"full-english","name":"全套英式早餐 Full English Breakfast","icon":"🍳","price":8,"desc":"培根、香肠、煎蛋、烤番茄、蘑菇、豆子和吐司，一盘顶到下午。","menu":"家庭餐桌"},
    {"id":"black-pudding","name":"黑布丁 Black Pudding","icon":"🍽️","price":3,"desc":"猪血肠切片煎脆，早餐拼盘里最硬核的一件。","menu":"酒馆"},
    {"id":"cornish-pasty","name":"康沃尔馅饼 Cornish Pasty","icon":"🥟","price":4,"desc":"牛肉、土豆、芜菁包进厚面皮烤，一头带褶，矿工便携午餐。","menu":"酒馆"},
    {"id":"scotch-egg","name":"苏格兰蛋 Scotch Egg","icon":"🥚","price":4,"desc":"水煮蛋裹香肠肉再炸，切开断面好看，野餐常客。","menu":"茶馆"},
    {"id":"welsh-rarebit","name":"威尔士兔子 Welsh Rarebit","icon":"🧀","price":4,"desc":"奶酪啤酒芥末酱浇在吐司上烤到冒泡，不是兔子。","menu":"茶馆"},
    {"id":"lancashire-hotpot","name":"兰开夏火锅 Lancashire Hotpot","icon":"🍲","price":7,"desc":"羊肉和土豆片层层叠烤，盖着厚土豆盖，冬天菜。","menu":"家庭餐桌"},
    {"id":"steak-kidney-pie","name":"牛肉腰子派 Steak and Kidney Pie","icon":"🥧","price":8,"desc":"牛肉和腰子浓汁炖好，盖酥皮烤，老式酒馆主菜。","menu":"酒馆"},
    {"id":"fish-pie","name":"海鲜派 Fish Pie","icon":"🐠","price":8,"desc":"鱼块、虾和奶油汁铺土豆泥烤，海边家庭菜。","menu":"家庭餐桌"},
    {"id":"stilton-soup","name":"斯蒂尔顿奶酪汤 Stilton Soup","icon":"🥣","price":4,"desc":"蓝纹奶酪加洋葱土豆煮浓，味道冲，配面包。","menu":"宴会厅"},
    {"id":"mushy-peas","name":"豌豆泥 Mushy Peas","icon":"🫛","price":2,"desc":"干豌豆煮软捣泥，配炸鱼或派，颜色不太好看但很英国。","menu":"酒馆"},
    {"id":"piccalilli","name":"皮卡利利泡菜 Piccalilli","icon":"🥒","price":2,"desc":"花菜、黄瓜、洋葱泡在芥末姜黄醋汁里，黄色酸辣配冷肉。","menu":"茶馆"},
    {"id":"bread-butter-pudding","name":"面包黄油布丁 Bread and Butter Pudding","icon":"🍮","price":4,"desc":"剩面包抹黄油夹葡萄干，蛋奶液烤，淋卡仕达。","menu":"茶馆"},
    {"id":"sticky-toffee","name":"太妃糖布丁 Sticky Toffee Pudding","icon":"🍮","price":5,"desc":"枣泥蛋糕淋热太妃酱，配凝脂奶油，甜到发昏。","menu":"茶馆"},
    {"id":"eton-mess","name":"伊顿麦斯 Eton Mess","icon":"🍓","price":4,"desc":"草莓、蛋白酥和奶油胡乱拌一起，越碎越对。","menu":"茶馆"},
    {"id":"boeuf-bourguignon","name":"红酒炖牛肉 Bœuf Bourguignon","icon":"🍷","price":14,"desc":"牛肉红酒慢炖加蘑菇培根，勃艮第农家菜。","menu":"宴会厅"},
    {"id":"escargots","name":"勃艮第蜗牛 Escargots de Bourgogne","icon":"🐌","price":10,"desc":"蜗牛塞蒜香黄油烤，用专用夹子吃。","menu":"宴会厅"},
    {"id":"onion-soup","name":"法式洋葱汤 Soupe à l’oignon","icon":"🧅","price":5,"desc":"洋葱慢炒焦糖色加牛肉汤，盖面包和奶酪烤。","menu":"宴会厅"},
    {"id":"quiche-lorraine","name":"洛林咸派 Quiche Lorraine","icon":"🥧","price":7,"desc":"酥皮底填蛋奶液、培根和奶酪，切片当午餐。","menu":"茶馆"},
    {"id":"ratatouille","name":"普罗旺斯炖菜 Ratatouille","icon":"🍆","price":7,"desc":"茄子、西葫芦、番茄和香草炖一锅，夏天菜。","menu":"家庭餐桌"},
    {"id":"confit-duck","name":"油封鸭腿 Confit de Canard","icon":"🍗","price":13,"desc":"鸭腿用盐和鸭油慢封，皮煎脆，配土豆。","menu":"宴会厅"},
    {"id":"omelette","name":"法式煎蛋卷 Omelette","icon":"🍳","price":3,"desc":"蛋液半凝固时卷起，内里软嫩，考验火候。","menu":"家庭餐桌"},
    {"id":"creamy-chicken","name":"白汁炖鸡 Poulet à la Crème","icon":"🍗","price":9,"desc":"鸡肉加奶油白汁和蘑菇炖，配米饭或面包。","menu":"家庭餐桌"},
    {"id":"bouillabaisse","name":"马赛鱼汤 Bouillabaisse","icon":"🍲","price":12,"desc":"多种鱼和藏红花番茄汤，汤和鱼分开上，配蒜香面包。","menu":"宴会厅"},
    {"id":"cassoulet","name":"卡苏莱 Cassoulet","icon":"🍲","price":11,"desc":"白豆、鸭腿、香肠和猪肉慢炖，陶罐端上桌。","menu":"宴会厅"},
    {"id":"steak-tartare","name":"鞑靼牛排 Steak Tartare","icon":"🥩","price":12,"desc":"生牛肉末拌酸豆、洋葱和蛋黄，敢吃才点。","menu":"宴会厅"},
    {"id":"crepes","name":"可丽饼 Crêpes","icon":"🥞","price":4,"desc":"薄饼卷糖、柠檬或果酱，街头甜点。","menu":"茶馆"},
    {"id":"souffle","name":"舒芙蕾 Soufflé","icon":"🍮","price":7,"desc":"蛋奶糊烤到高高鼓起，出炉就塌，趁热吃。","menu":"宴会厅"},
    {"id":"creme-brulee","name":"焦糖布丁 Crème Brûlée","icon":"🍮","price":6,"desc":"冷蛋奶羹上脆焦糖壳，敲开吃。","menu":"宴会厅"},
    {"id":"eclair","name":"闪电泡芙 Éclair","icon":"🍫","price":5,"desc":"长条泡芙填奶油，表面淋巧克力或咖啡糖霜。","menu":"茶馆"},
    {"id":"nicoise","name":"尼斯沙拉 Salade Niçoise","icon":"🥗","price":8,"desc":"金枪鱼、番茄、橄榄、鸡蛋和豆角，南法夏天拼盘。","menu":"宴会厅"},
    {"id":"lasagne","name":"意大利千层面 Lasagne","icon":"🍝","price":9,"desc":"肉酱、白汁和面皮层层叠烤，切块拉丝。","menu":"家庭餐桌"},
    {"id":"paella","name":"西班牙海鲜饭 Paella","icon":"🥘","price":13,"desc":"藏红花米饭铺虾、贻贝和鸡肉，大平锅端上桌。","menu":"宴会厅"},
    {"id":"pork-knuckle","name":"德式酸菜猪肘 Schweinshaxe mit Sauerkraut","icon":"🍖","price":12,"desc":"烤猪肘配酸菜和芥末，外皮脆。","menu":"酒馆"},
    {"id":"swedish-meatballs","name":"瑞典肉丸 Köttbullar","icon":"🍡","price":8,"desc":"肉丸配奶油肉汁、土豆泥和越橘酱，自助餐常客。","menu":"家庭餐桌"},
    {"id":"hamburger","name":"美式汉堡 Hamburger","icon":"🍔","price":6,"desc":"牛肉饼夹面包，配芝士、生菜和薯条，麻瓜快餐代表。","menu":"酒馆"},
    {"id":"greek-salad","name":"希腊沙拉 Horiatiki","icon":"🥗","price":7,"desc":"番茄、黄瓜、洋葱、橄榄和菲达奶酪，淋橄榄油，不放假生菜。","menu":"宴会厅"}
  ];
  let activeTab = 'rooms';
  const homeStyle=document.createElement('style');
  homeStyle.textContent='.ph-owned-furniture{display:grid;gap:7px;margin:8px 0 18px}.ph-owned-mark{font-size:10px;color:var(--text-dim);white-space:nowrap}.ph-furniture-category{margin:16px 0}.ph-furniture-category .ph-section-heading h4{margin:0}.ph-furniture-item{min-width:0}.ph-owned-homes{display:flex;gap:7px;align-items:center;flex-wrap:wrap;padding:10px 2px}.ph-owned-homes>b{font-size:12px;color:var(--text-dim);margin-right:4px}.ph-property-detail{display:grid;gap:6px;margin:10px 0;padding:10px 12px;background:rgba(120,110,90,.07);border-radius:10px}.ph-property-detail p{font-size:11px;line-height:1.65;color:var(--text-dim)}.ph-property-detail b{color:var(--text-main)}.ph-house-image small{display:block;max-width:680px;margin-top:8px;color:#fff;line-height:1.6;font-size:11px}#ph-partner-select{min-width:0;flex:1;padding:9px;border:1px solid var(--border-dim);border-radius:9px;background:var(--bg-mid);color:var(--text-main)}';
  if(!document.getElementById('personal-home-extra-style')){homeStyle.id='personal-home-extra-style';document.head.appendChild(homeStyle);}
  const $ = id => document.getElementById(id);
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const save = () => { if (typeof LS !== 'undefined') LS.set('hp_state', gameState); };
  function unlocked(){
    const card = gameState.charCard || {};
    if (card.identityType === 'adult') return true;
    try {
      const stage = typeof wizardStageInfo === 'function' ? wizardStageInfo() : {grade:Number(gameState.year)||1};
      const year = typeof ccGetCurrentYear === 'function' ? ccGetCurrentYear() : 0;
      return Number(stage.grade) >= 7 || (!!Number(card.gradYear) && year >= Number(card.gradYear));
    } catch(e){ return Number(gameState.year) >= 7; }
  }
  function ensure(){
    if (!gameState.home || typeof gameState.home !== 'object') gameState.home = {};
    const h = gameState.home;
    if (!Array.isArray(h.houses)) h.houses = [];
    if (h.owned && h.locationId && !h.houses.some(x=>x.locationId===h.locationId)) h.houses.push({id:'legacy-'+h.locationId,locationId:h.locationId,address:h.address||'',purchasedAt:h.purchasedAt||''});
    if (h.houses.length && !h.activeHouseId) h.activeHouseId=h.houses[0].id;
    if (!Array.isArray(h.furniture)) h.furniture = [];
    if (!Array.isArray(h.children)) h.children = [];
    if (!Array.isArray(h.meals)) h.meals = [];
    if (!Array.isArray(h.memories)) h.memories = [];
    if (typeof h.partner !== 'string') h.partner = '';
    if (typeof h.owned !== 'boolean') h.owned = h.houses.length > 0;
    h.owned = h.houses.length > 0;
    const active=h.houses.find(x=>x.id===h.activeHouseId)||h.houses[0];
    if(active){if(!Array.isArray(active.furniture))active.furniture=Array.isArray(h.furniture)?h.furniture.slice():[];h.activeHouseId=active.id;h.locationId=active.locationId;h.address=active.address||((LOCATIONS.find(p=>p.id===active.locationId)||{}).address||'');}
    if(h.partner && Number((gameState.relations||{})[h.partner])<800)h.partner='';
    return h;
  }
  function gold(){ return Math.max(0,Number(gameState.stats && gameState.stats.galleons)||0); }
  function goldText(){ return gold().toLocaleString('zh-CN')+' 加隆'; }
  window.renderPersonalHomeNav = function(){
    const btn = $('personal-home-nav');
    if (btn) btn.classList.toggle('home-locked',!unlocked());
  };
  window.openPersonalHome = function(){
    if (!unlocked()) { alert('个人住宅将在七年级解锁；成年巫师创建角色后即可使用。'); return; }
    ensure();
    const modal = $('modal-personal-home');
    if (modal) modal.classList.add('show');
    window.renderPersonalHome();
  };
  window.closePersonalHome = function(){ const modal=$('modal-personal-home'); if(modal)modal.classList.remove('show'); };
  window.renderPersonalHome = function(){
    const box=$('personal-home-body'); if(!box)return;
    if(!unlocked()){box.innerHTML='<div class="ph-locked">🔒 个人住宅将在七年级毕业阶段开放。</div>';return;}
    const h=ensure();
    if(!h.owned){box.innerHTML=renderMarket(box);return;}
    renderHouse(box,h);
  };
  function renderMarket(box){
    const cards=LOCATIONS.map((p)=>'<article class="ph-property-card"><div class="ph-plan-wrap"><img src="'+p.image+'" alt="'+esc(p.imageAlt)+'" loading="lazy" onerror="this.style.display=\'none\';this.parentNode.classList.add(\'ph-plan-fallback\')"><span class="ph-plan-label">RESIDENCE · 住宅实景参考</span></div><div class="ph-property-copy"><div class="ph-property-top"><span>'+esc(p.tag)+'</span><b>'+p.price+' G</b></div><h4>'+esc(p.name)+'</h4><p class="ph-address">⌖ '+esc(p.address)+'</p><p>'+esc(p.desc)+'</p><div class="ph-property-detail"><p><b>周边环境</b> '+esc(p.environment)+'</p><p><b>户型结构</b> '+esc(p.layout)+'</p><p><b>建筑样式</b> '+esc(p.style)+'</p></div><div class="ph-property-spec"><span>⌂ '+esc(p.size)+'</span><span>▦ '+esc(p.rooms)+'</span></div><button class="ph-primary" onclick="window.buyPersonalHome(\''+p.id+'\')" '+(gold()<p.price?'disabled':'')+'>购买住宅 · '+p.price+' 加隆</button></div></article>').join('');
    return '<section class="ph-market-hero"><div><span class="ph-eyebrow">THE WIZARDING RESIDENCE · PROPERTY OFFICE</span><h2>挑选你的下一处住所</h2><p>房产独立持有，买下新住宅不会出售或覆盖已有住宅。可随时切换名下房产。</p></div><div class="ph-wallet"><small>可用余额</small><strong>🪙 '+goldText()+'</strong></div></section><div class="ph-section-heading"><div><h3>待售住宅</h3><small>SELECT YOUR ADDRESS</small></div><span>'+LOCATIONS.length+' 个房源</span></div><div class="ph-property-grid">'+cards+'</div><p class="ph-market-note">房源按居住条件、周边环境、户型与建筑维护状况由低到高排列；每处住宅均可独立持有。</p>';
  }
  window.buyPersonalHome = function(id){
    const p=LOCATIONS.find(x=>x.id===id); if(!p)return;
    if(!unlocked())return alert('当前阶段尚未解锁个人住宅。');
    const h=ensure();
    if(h.houses.some(x=>x.locationId===id))return alert('你已经拥有这处住宅了。');
    if(gold()<p.price)return alert('加隆不足。当前余额：'+goldText()+'。');
    if(!confirm('确认购入「'+p.name+'」？\\n地址：'+p.address+'\\n价格：'+p.price+' 加隆\\n这将成为你名下的另一处房产，不会影响已购住宅。'))return;
    gameState.stats.galleons=gold()-p.price;
    const home={id:'home-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),locationId:p.id,address:p.address,purchasedAt:gameState.time||'',furniture:[],meals:[],memories:[]};
    h.houses.push(home);h.activeHouseId=home.id;h.locationId=home.locationId;h.address=home.address;h.owned=true;
    save();if(typeof window.renderStatus==='function')window.renderStatus();window.renderPersonalHome();
  };
  function renderHouse(box,h){
    const p=LOCATIONS.find(x=>x.id===h.locationId)||LOCATIONS[0];
    const tabs=[['rooms','⌂','我的房间'],['family','♡','家人与伴侣'],['pet','🐾','宠物'],['kitchen','♨','厨房'],['market','⌂','购置住宅']];
    const tabHtml=tabs.map(t=>'<button class="ph-tab '+(activeTab===t[0]?'active':'')+'" onclick="window.personalHomeTab(\''+t[0]+'\')"><span>'+t[1]+'</span>'+t[2]+'</button>').join('');
    let body='';
    if(activeTab==='rooms')body=renderRooms(h,p);
    if(activeTab==='family')body=renderFamily(h);
    if(activeTab==='pet')body=renderPet(h);
    if(activeTab==='kitchen')body=renderKitchen(h);
    if(activeTab==='market')body=renderMarket(box);
    const ownedHomes=h.houses.map(x=>{const q=LOCATIONS.find(z=>z.id===x.locationId);return q?'<button class="ph-quiet" style="'+(x.id===h.activeHouseId?'border-color:var(--accent-orange);font-weight:700;':'')+'" onclick="window.switchPersonalHome(\''+x.id+'\')">'+esc(q.name)+(x.id===h.activeHouseId?' · 当前':'')+'</button>':'';}).join('');
    box.innerHTML='<section class="ph-house-hero"><div class="ph-house-image" style="background-image:linear-gradient(90deg,rgba(26,34,27,.86),rgba(26,34,27,.18)),url(\''+p.image+'\')"><span class="ph-eyebrow">YOUR PRIVATE RESIDENCE</span><h2>'+esc(p.name)+'</h2><p>⌖ '+esc(h.address||p.address)+'</p><small>'+esc(p.environment)+'</small></div><div class="ph-house-meta"><span>⌂ '+esc(p.size)+'</span><span>▦ '+esc(p.rooms)+'</span><span>🪙 '+goldText()+'</span></div></section><div class="ph-owned-homes"><b>名下房产</b>'+ownedHomes+'</div><div class="ph-house-sale-list">'+h.houses.map(x=>{const q=LOCATIONS.find(z=>z.id===x.locationId);return q?'<button class="ph-quiet" onclick="window.sellPersonalHome(&quot;'+x.id+'&quot;)">出售 '+esc(q.name)+'</button>':'';}).join('')+'</div><nav class="ph-tabs">'+tabHtml+'</nav><div class="ph-tab-content">'+body+'</div>';
  }
  window.personalHomeTab=function(tab){activeTab=tab;window.renderPersonalHome();};
  window.switchPersonalHome=function(id){const h=ensure(),home=h.houses.find(x=>x.id===id);if(!home)return;h.activeHouseId=home.id;h.locationId=home.locationId;h.address=home.address||((LOCATIONS.find(p=>p.id===home.locationId)||{}).address||'');save();activeTab='rooms';window.renderPersonalHome();};
  window.sellPersonalHome=function(id){
    const h=ensure(),home=h.houses.find(x=>x.id===id);if(!home)return;const p=LOCATIONS.find(x=>x.id===home.locationId);if(!p)return;
    const refund=Math.floor((Number(p.price)||0)*0.7);h.houses=h.houses.filter(x=>x.id!==id);
    if(!h.houses.length){h.activeHouseId='';h.owned=false;h.locationId='';h.address='';h.furniture=[];}
    else if(h.activeHouseId===id){h.activeHouseId=h.houses[0].id;h.locationId=h.houses[0].locationId;h.address=h.houses[0].address||((LOCATIONS.find(x=>x.id===h.locationId)||{}).address||'');}
    gameState.stats.galleons=(Number(gameState.stats.galleons)||0)+refund;save();if(typeof window.renderStatus==='function')window.renderStatus();if(typeof window.renderPersonalHomeNav==='function')window.renderPersonalHomeNav();window.renderPersonalHome();
  };
  function renderRooms(h,p){
    const home=h.houses.find(x=>x.id===h.activeHouseId)||h.houses[0]||h,ids=Array.isArray(home.furniture)?home.furniture:[];
    const all=FURNITURE.concat(LEGACY_FURNITURE),owned=ids.map(id=>all.find(x=>x.id===id)).filter(Boolean),cats=['睡眠类','储物类','座椅类','桌几类','厨房与餐厅类','照明与装饰','特殊与杂项'];
    const ownedHtml=owned.length?'<div class="ph-owned-furniture">'+owned.map(x=>'<div class="ph-furniture-item"><span class="ph-furniture-icon">'+x.icon+'</span><div><b>'+esc(x.name)+'</b><small>'+esc(x.category)+' · '+esc(x.desc)+'</small></div><button class="ph-quiet" onclick="window.sellHomeFurniture(&quot;'+x.id+'&quot;)">出售</button></div>').join('')+'</div>':'<div class="ph-empty">这处住宅还没有添置家具。所有家具都可以自由组合，不限制房型或房间。</div>';
    const catalog=cats.map(c=>{const rows=FURNITURE.filter(x=>x.category===c);return rows.length?'<section class="ph-furniture-category"><div class="ph-section-heading"><div><h4>'+c+'</h4><small>FURNITURE COLLECTION</small></div><span>'+rows.length+' 件</span></div><div class="ph-furniture-grid">'+rows.map(x=>{const has=ids.includes(x.id);return '<div class="ph-furniture-item"><span class="ph-furniture-icon">'+x.icon+'</span><div><b>'+esc(x.name)+'</b><small>'+esc(x.desc)+'</small></div><strong>'+x.price+' G</strong>'+(has?'<span class="ph-owned-mark">已拥有</span>':'<button onclick="window.buyHomeFurniture(&quot;'+x.id+'&quot;)" '+(gold()<x.price||ids.length>=10?'disabled':'')+'>添置</button>')+'</div>';}).join('')+'</div></section>':'';}).join('');
    return '<div class="ph-content-heading"><div><h3>家具与陈设</h3><small>100 PIECES · MIX & MATCH FREELY</small></div><span>'+owned.length+' / 10 件</span></div><div class="ph-layout-card"><img src="'+p.image+'" alt="'+esc(p.imageAlt)+'" loading="lazy"><div><b>自由布置，不限房型</b><p>家具不绑定卧室、客厅或厨房；每栋住宅最多购入十件。出售家具可回收部分加隆，完整目录会一直保留，已购入家具不会消失。</p></div></div><div class="ph-content-heading"><div><h3>当前住宅已拥有</h3><small>YOUR COLLECTION</small></div><button class="ph-quiet" onclick="window.refreshHomeFurniture()">↻ 刷新家具目录</button></div>'+ownedHtml+'<div class="ph-content-heading"><div><h3>全部家具目录</h3><small>100 ITEMS · SEVEN CATEGORIES</small></div><span>余额 '+goldText()+'</span></div>'+catalog;
  }
  window.buyHomeFurniture=function(id){
    const item=FURNITURE.find(x=>x.id===id),h=ensure(),home=h.houses.find(x=>x.id===h.activeHouseId)||h;if(!item||!h.owned)return;
    if(!Array.isArray(home.furniture))home.furniture=[];if(home.furniture.includes(id))return;
    if(home.furniture.length>=10)return alert('每栋住宅最多购入十件家具，请先出售已有家具。');
    if(gold()<item.price)return alert('加隆不足，还差 '+(item.price-gold())+' 加隆。');
    gameState.stats.galleons=gold()-item.price;home.furniture.push(id);save();if(typeof window.renderStatus==='function')window.renderStatus();window.renderPersonalHome();
  };
  window.sellHomeFurniture=function(id){
    const h=ensure(),home=h.houses.find(x=>x.id===h.activeHouseId)||h,item=FURNITURE.concat(LEGACY_FURNITURE).find(x=>x.id===id);
    if(!item||!Array.isArray(home.furniture)||!home.furniture.includes(id))return;
    home.furniture=home.furniture.filter(x=>x!==id);gameState.stats.galleons=(Number(gameState.stats.galleons)||0)+Math.max(1,Math.floor((Number(item.price)||0)*0.5));
    save();if(typeof window.renderStatus==='function')window.renderStatus();window.renderPersonalHome();
  };
  window.refreshHomeFurniture=function(){window.renderPersonalHome();};
  function eligiblePartners(){
    const chars=gameState.characters||{},relations=gameState.relations||{};
    return [...new Set([...Object.keys(chars),...Object.keys(relations)])].filter(name=>name&&name!=='你'&&name!==(gameState.charCard||{}).name&&Number(relations[name])>=800);
  }
  function renderFamily(h){
    const eligible=eligiblePartners();
    const partnerAffinity=Number((gameState.relations||{})[h.partner])||0;
    const partner= h.partner
      ? '<div class="ph-family-card"><span class="ph-family-icon">💍</span><div><b>'+esc(h.partner)+'</b><small>伴侣 · 好感 '+partnerAffinity+'/1000</small></div><button class="ph-quiet" onclick="window.homePartnerAction(\'陪伴\')">一起度过一会儿</button><button class="ph-quiet" onclick="window.homePartnerAction(\'准备一顿惊喜晚餐\')">准备惊喜</button></div>'
      : '<div class="ph-empty">尚未选择伴侣。只有剧情关系中对玩家好感达到 800 的 NPC 才会出现在选择名单里。</div>';
    const partnerPicker= !h.partner ? '<div class="ph-inline-form"><select id="ph-partner-select"><option value="">选择符合条件的角色</option>'+eligible.map(n=>'<option value="'+esc(n)+'">'+esc(n)+' · '+Number((gameState.relations||{})[n])+'/1000</option>').join('')+'</select><button onclick="window.selectHomePartner()">确认伴侣</button></div>' : '';
    const canWelcomeChild=!!h.partner&&partnerAffinity>=1000;
    const kids=h.children.length?h.children.map((name,i)=>'<div class="ph-family-card"><span class="ph-family-icon">🧸</span><div><b>'+esc(name)+'</b><small>家庭成员 · 孩子</small></div><button class="ph-quiet" onclick="window.homeChildAction('+i+',\'陪孩子玩耍\')">一起玩</button><button class="ph-quiet" onclick="window.homeChildAction('+i+',\'陪孩子读睡前故事\')">睡前故事</button></div>').join(''):'<div class="ph-empty">目前还没有孩子。伴侣好感达到 1000 后，才可以在这里迎接孩子。</div>';
    const childAction=canWelcomeChild?'<div class="ph-inline-form"><input id="ph-child-name" maxlength="32" placeholder="为孩子取一个名字"><button onclick="window.addHomeChild()">迎接孩子</button></div>':'<p class="ph-family-note">'+(h.partner?'伴侣当前好感 '+partnerAffinity+'/1000；达到 1000 后才会开放生育/迎接孩子。':'先选择一位好感达到 800 的伴侣。')+'</p>';
    return '<div class="ph-content-heading"><div><h3>伴侣与家庭</h3><small>LOVE · FAMILY · EVERYDAY</small></div></div><section class="ph-family-section"><h4>♡ 伴侣 · 好感门槛 800</h4>'+partner+partnerPicker+'</section><section class="ph-family-section"><h4>✧ 孩子 · 伴侣好感门槛 1000</h4>'+kids+childAction+'</section><p class="ph-family-note">伴侣名单直接读取 NPC 档案与实时好感。登记伴侣不会改写好感数值；孩子仅能在达到门槛后迎接，并记录在当前家庭存档。</p>';
  }
  window.selectHomePartner=function(){
    const select=$('ph-partner-select'),name=select&&select.value;if(!name)return alert('请选择一位符合条件的角色。');
    if(!eligiblePartners().includes(name))return alert('该角色对玩家的好感尚未达到 800。');
    const h=ensure();h.partner=name;save();window.renderPersonalHome();
  };
  window.addHomeChild=function(){
    const input=$('ph-child-name'),name=input&&input.value.trim();if(!name)return alert('先为孩子填写名字。');
    const h=ensure(),affinity=Number((gameState.relations||{})[h.partner])||0;
    if(!h.partner||affinity<1000)return alert('只有伴侣好感达到 1000，才能迎接孩子。');
    if(h.children.includes(name))return alert('这位家庭成员已经登记。');
    h.children.push(name);save();window.renderPersonalHome();
  };
  function homeContext(){
    const h=ensure(),p=LOCATIONS.find(x=>x.id===h.locationId)||LOCATIONS[0];
    const currentHome=h.houses.find(x=>x.id===h.activeHouseId)||h;
    const placed=(currentHome.furniture||h.furniture).map(id=>FURNITURE.find(x=>x.id===id)).filter(Boolean).map(x=>x.room+'：'+x.name).join('、')||'尚未添置家具';
    return '【个人住宅持续设定】住宅地址：'+(h.address||p.address)+'；环境：'+(p.environment||'')+'；户型：'+p.rooms+'；房屋结构：'+(p.layout||'')+'；装修样式：'+(p.style||'')+'；名下房产：'+h.houses.map(x=>(LOCATIONS.find(z=>z.id===x.locationId)||{}).name||x.locationId).join('、')+'；当前住宅：'+p.name+'；伴侣：'+(h.partner||'未登记')+'；孩子：'+(h.children.join('、')||'无')+'；宠物：'+(gameState.pet?(gameState.pet.name+'（'+gameState.pet.type+'）'):'暂无宠物')+'；现有家具：'+placed+'。请保持人物身份、关系、年龄与既有剧情连续，不得凭空增加家庭成员或改变关系。';
  }
  function sendHomeAction(action){
    if(typeof window.sendAction!=='function')return alert('剧情接口尚未准备好，请稍后再试。');
    const text='【个人住宅剧情互动】'+action+'\n'+homeContext()+'\n请围绕这次日常互动自然推进一小段剧情，允许伴侣、孩子或宠物有符合性格的主动反应；不要替玩家决定台词或行动。';
    window.closePersonalHome();window.sendAction(text);
  }
  window.homePartnerAction=function(action){
    const h=ensure();if(!h.partner)return alert('请先登记伴侣姓名。');
    sendHomeAction('玩家想与伴侣「'+h.partner+'」'+action+'。');
  };
  window.homeChildAction=function(index,action){
    const h=ensure(),name=h.children[index];if(!name)return;
    sendHomeAction('玩家想与孩子「'+name+'」'+action+'。');
  };
  function renderPet(h){
    const pet=gameState.pet;
    if(!pet)return '<div class="ph-empty ph-pet-empty"><span>🐾</span><b>家里还没有宠物</b><p>可以先去宠物伙伴模块领养一位伙伴，再回到住宅照顾它。</p><button onclick="window.closePersonalHome();window.openModal(\'modal-pet\')">前往宠物伙伴</button></div>';
    const icons={'猫头鹰':'🦉','猫':'🐈','蟾蜍':'🐸','蛇':'🐍','老鼠':'🐁'};
    const icon=icons[pet.type]||'🐾';
    return '<div class="ph-pet-card"><div class="ph-pet-avatar">'+(pet.image?'<img src="'+pet.image+'" alt="宠物照片">':icon)+'</div><div class="ph-pet-info"><span class="ph-eyebrow">LITTLE HOUSEMATE</span><h3>'+esc(pet.name||'未命名宠物')+'</h3><p>'+esc(pet.type||'魔法宠物')+' · 家庭成员</p><div class="ph-pet-stats"><span>亲密 '+(Number(pet.affinity)||0)+'/100</span><span>饱食 '+(Number(pet.hunger)||0)+'/100</span><span>清洁 '+(Number(pet.cleanliness)||0)+'/100</span></div></div></div><div class="ph-pet-actions"><button onclick="window.homePetCare(\'feed\')">🍖 喂食</button><button onclick="window.homePetCare(\'pat\')">🤚 抚摸</button><button onclick="window.homePetCare(\'clean\')">🛁 清洁</button><button onclick="window.homePetCare(\'talk\')">💬 与它互动</button></div><p class="ph-family-note">宠物的饱食、清洁与亲密度和原有宠物系统共用同一份存档。</p>';
  }
  window.homePetCare=function(action){
    if(!gameState.pet)return;
    if(action==='feed'&&typeof window.feedPet==='function')window.feedPet();
    else if(action==='pat'&&typeof window.petPet==='function')window.petPet();
    else if(action==='clean'&&typeof window.cleanPet==='function')window.cleanPet();
    else if(action==='talk')sendHomeAction('玩家在家中陪伴宠物「'+(gameState.pet.name||'宠物')+'」，观察它的反应并与它互动。');
    if(action!=='talk')window.renderPersonalHome();
  };
  function renderKitchen(h){
    if(!h.mealPeriod)h.mealPeriod='晚餐';if(!h.menuType)h.menuType='家庭餐桌';
    const periodHtml=['早餐','午餐','晚餐'].map(x=>'<button class="ph-quiet '+(h.mealPeriod===x?'active':'')+'" onclick="window.setHomeMealPeriod(&quot;'+x+'&quot;)">'+x+'</button>').join('');
    const menuHtml=['家庭餐桌','茶馆','宴会厅','酒馆'].map(x=>'<button class="ph-quiet '+(h.menuType===x?'active':'')+'" onclick="window.setHomeMenuType(&quot;'+x+'&quot;)">'+x+'</button>').join('');
    const recipes=RECIPES.filter(r=>r.menu===h.menuType).map(r=>'<div class="ph-recipe"><span>'+r.icon+'</span><div><b>'+esc(r.name)+'</b><small>'+esc(r.desc)+'</small><em>'+esc(r.menu)+'</em></div><strong>'+r.price+' G</strong><button onclick="window.cookHomeMeal(&quot;'+r.id+'&quot;)" '+(gold()<r.price?'disabled':'')+'>制作</button></div>').join('');
    const meals=h.meals.slice().reverse().map(m=>'<div class="ph-meal-row"><span>'+esc(m.icon||'🍽️')+'</span><div><b>'+esc(m.name)+'</b><small>'+esc(m.period||'晚餐')+' · '+esc(m.time||'刚刚')+'</small></div><button class="ph-quiet" onclick="window.discardHomeMeal('+Number(m.id)+')">倒掉</button></div>').join('');
    return '<div class="ph-kitchen-hero"><span>♨</span><div><span class="ph-eyebrow">THE LITTLE KITCHEN</span><h3>家庭厨房与欧洲餐桌</h3><p>选择早餐、午餐或晚餐，再挑选适合家庭、茶馆、宴会厅或酒馆的菜品；做好的饭可以邀请家人，也可以倒掉。</p></div></div><div class="ph-content-heading"><div><h3>用餐时段</h3><small>BREAKFAST · LUNCH · DINNER</small></div></div><div class="ph-kitchen-filters">'+periodHtml+'</div><div class="ph-content-heading"><div><h3>菜单场合</h3><small>FOUR TABLES · 42 DISHES</small></div><span>余额 '+goldText()+'</span></div><div class="ph-kitchen-filters">'+menuHtml+'</div><div class="ph-recipe-grid">'+(recipes||'<div class="ph-empty">这个菜单暂时没有菜品。</div>')+'</div><div class="ph-content-heading"><div><h3>餐桌记录</h3><small>MEAL JOURNAL</small></div></div>'+(meals||'<div class="ph-empty">还没有做过饭。</div>')+(h.meals.length?'<button class="ph-primary ph-invite" onclick="window.inviteHomeFamilyToMeal()">邀请家人一起用餐</button>':'');
  }
  window.setHomeMealPeriod=function(period){const h=ensure();if(!['早餐','午餐','晚餐'].includes(period))return;h.mealPeriod=period;save();window.renderPersonalHome();};
  window.setHomeMenuType=function(type){const h=ensure();if(!['家庭餐桌','茶馆','宴会厅','酒馆'].includes(type))return;h.menuType=type;save();window.renderPersonalHome();};
  window.cookHomeMeal=function(id){
    const r=RECIPES.find(x=>x.id===id),h=ensure();if(!r||!h.owned)return;if(gold()<r.price)return alert('加隆不足，还差 '+(r.price-gold())+' 加隆。');
    gameState.stats.galleons=gold()-r.price;h.meals.push({id:Date.now(),name:r.name,icon:r.icon,time:gameState.time||'今日',price:r.price,period:h.mealPeriod||'晚餐',menu:r.menu});h.lastMeal=r.name;save();
    if(typeof window.renderStatus==='function')window.renderStatus();window.renderPersonalHome();
  };
  window.discardHomeMeal=function(id){
    const h=ensure(),before=h.meals.length;h.meals=h.meals.filter(m=>Number(m.id)!==Number(id));if(h.meals.length===before)return;
    if(h.lastMeal&&!h.meals.some(m=>m.name===h.lastMeal))h.lastMeal=h.meals.length?h.meals[h.meals.length-1].name:'';save();window.renderPersonalHome();
  };
  window.inviteHomeFamilyToMeal=function(){
    const h=ensure();sendHomeAction('玩家刚刚做了「'+(h.lastMeal||'一顿家常饭')+'」，准备邀请'+([h.partner].concat(h.children).filter(Boolean).join('、')||'家人')+'一起吃饭。请描写家人如何回应、餐桌上的自然交流。');
  };
  window.addEventListener('DOMContentLoaded',function(){window.renderPersonalHomeNav();});
})();