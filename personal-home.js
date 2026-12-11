/* PERSONAL HOME MODULE · Wizarding residence, family life and furnishing */
(function(){
  'use strict';
  const LOCATIONS = [
    {id:'coal-attic',name:'煤灰阁楼',address:'英格兰，伦敦，翻倒巷北段，“旧坩埚杂货店”楼上阁楼',price:35,size:'极窄单间',rooms:'单间阁楼 · 共用冷水龙头与厕所',tag:'贫民阁楼',environment:'翻倒巷白天也昏暗，空气里有硫磺、霉味和旧羊皮纸味。楼下堆满二手坩埚和黑魔法残件，后巷常年积水，邻居多是短期租客和不敢露面的小贩。',layout:'一张床、一个柜子、一个烧木炭的小炉子；没有独立厨房和浴室，要和同层两户共用楼梯口的冷水龙头和厕所。',style:'木板隔出来的阁楼，墙被煤烟熏黑，窗户小且关不严，门板薄得能听见隔壁咳嗽。典型“有顶就算家”的贫民阁楼。',image:'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1000',source:'',imageAlt:'昏暗狭窄的旧阁楼'}, 
    {id:'river-mist',name:'河雾单间',address:'英格兰，科克沃斯镇，蜘蛛尾巷17号顶层单间',price:55,size:'顶层单间',rooms:'卧室兼起居 · 共用厨房与卫生间',tag:'工业区出租屋',environment:'蜘蛛尾巷沿河延伸，鹅卵石路面常年潮湿，河岸杂草和垃圾混在一起，远处是废弃磨粉厂的烟囱。街上雾气重，路灯斑驳，晚上窗户像一个个黑洞。',layout:'三层旧排屋的顶层单间，一间卧室兼起居，共用底层厨房和二层卫生间。房间只放得下一张床、一个五斗柜和一把旧椅子，屋顶有天窗。',style:'砖墙开裂，窗框褪色，门漆剥落。比阁楼多一层正经屋顶，但更阴冷，是工业区工薪租客的典型单间。',image:'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000',source:'',imageAlt:'旧工业区顶层单间'},
    {id:'mill-lane',name:'磨坊工巷9号',address:'英格兰，科克沃斯镇，磨坊工巷9号，废弃磨粉厂后巷',price:90,size:'一室一厅',rooms:'客厅兼厨房 · 独立卧室 · 小院',tag:'工薪旧砖房',environment:'巷子尽头是旧磨坊的红砖墙，河边长满荨麻，空气潮湿，常有野猫和老鼠。邻居是磨坊退休工人和麻瓜小贩，白天能听见运货马车。',layout:'一室一厅的小旧砖房。底层是客厅兼厨房，后间是卧室，屋后有一个围栏小院和煤棚。没有二楼，但比单间多出独立门户。',style:'旧红砖外墙，石棉瓦屋顶，门窗变形，厨房只有一个水池和旧灶台。工薪阶层刚够糊口的小房子。',image:'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1000',source:'',imageAlt:'旧红砖小屋'},
    {id:'nettle-farm',name:'荨麻坡农舍',address:'英格兰，小汉格顿村南，荨麻坡农舍',price:135,size:'两卧室农舍',rooms:'两间卧室 · 厨房兼起居室 · 储物阁楼',tag:'偏僻乡村农舍',environment:'在村子南边山坡上，周围是荨麻、树篱和一小片牧草地，能望见村里教堂尖顶。离大宅和村中心都远，安静但偏僻，冬天风大。',layout:'两间卧室加一个厨房兼起居室，屋顶下有一个储物阁楼。屋外有鸡舍、柴堆和一口小井。',style:'石木结构，低屋顶，小窗，烟囱有点歪。墙面刷白灰，部分脱落。麻瓜和穷巫师混居的乡村农舍，比镇上旧砖房宽敞，但设施很旧。',image:'https://images.unsplash.com/photo-1449158743715-0a90와?w=1000',source:'',imageAlt:'乡村石木农舍'},
    {id:'crooked-fence',name:'歪篱笆小屋',address:'英格兰，德文郡，奥特里-圣卡奇波尔村西，歪篱笆路3号',price:185,size:'一层半乡村小屋',rooms:'主卧 · 小卧室 · 阁楼储物 · 小花园',tag:'舒适乡村住宅',environment:'村外小路旁，门前篱笆歪歪斜斜，草地一直延伸到矮树林。邻居是普通巫师农户，能听见鸡叫、地精在花园里翻土，晚上有猫头鹰飞过。',layout:'进门是客厅兼厨房，后面一间主卧，楼梯上有一间小卧室和阁楼储物。门前有小花园，屋后有柴房。',style:'白墙茅草顶，门框低矮，窗户带木百叶，花园里种着普通草药。乡村中产的舒适小屋，不豪华但完整。',image:'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1000',source:'',imageAlt:'带花园的乡村小屋'},
    {id:'teapot-flat',name:'茶壶公寓',address:'苏格兰，霍格莫德村，高街23号“铜茶壶茶馆”楼上',price:250,size:'二层公寓',rooms:'客厅 · 厨房 · 小浴室 · 两间卧室 · 屋顶露台',tag:'商业村公寓',environment:'霍格莫德高街中段，楼下是茶馆，隔壁是糖果店和旧扫帚修理铺。冬天下雪时门口积雪很深，街上学生和村民来来往往，热闹但嘈杂。',layout:'入口在店铺侧面小巷。二楼是客厅、厨房和小浴室，三楼两间卧室，屋顶有一个小露台。',style:'木框架老楼，外墙歪斜，窗台摆花箱，门口挂一只会冒热气的铜茶壶招牌。商业村公寓，生活方便，空间不大。',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000',source:'',imageAlt:'温馨的老式公寓'},
    {id:'heather-stone',name:'石南石屋',address:'英格兰，戈德里克山谷，教堂巷5号',price:330,size:'两层石屋',rooms:'三间卧室 · 客厅 · 厨房 · 小餐厅 · 浴室 · 花园',tag:'乡村巫师住宅',environment:'戈德里克山谷村内安静小巷，周围是石墙、花园和魔法路灯，附近有教堂墓地和一个小广场。邻居多为巫师家庭，晚上很安静。',layout:'一楼客厅、厨房、小餐厅；二楼三间卧室和一间浴室；屋顶下有小阁楼。前花园种着石南和魔法灌木，后屋有小储物间。',style:'石砌外墙，斜屋顶，木门，窗框刷深绿色，墙上爬常春藤。乡村巫师中产住宅，结实、温暖、有花园。',image:'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000',source:'',imageAlt:'石砌乡村住宅'},
    {id:'copper-balance',name:'铜天平公寓',address:'英格兰，伦敦，对角巷南侧，“铜天平旧货店”楼上',price:430,size:'三层窄高住宅',rooms:'店铺 · 客厅 · 厨房 · 两间卧室 · 屋顶露台',tag:'黄金地段住宅',environment:'对角巷白天非常拥挤，楼下旧货店卖二手天平、坩埚和咒语书，附近有猫头鹰邮局和露天咖啡摊。晚上店铺关门后巷子安静下来，但能听见猫头鹰叫。',layout:'底层是店铺，二层客厅、厨房和餐桌，三层两间卧室，屋顶有一个小露台。楼梯很陡，房间进深窄。',style:'窄高砖楼，铜招牌，橱窗上方是旧式木窗，外墙干净但空间局促。商业街住宅，位置极好，属于“贵在地段”的中上住宅。',image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000',source:'',imageAlt:'伦敦商业街窄高住宅'},
    {id:'grey-rose',name:'灰蔷薇联排',address:'英格兰，伦敦，格里莫广场东侧7号',price:620,size:'四层联排住宅',rooms:'地下室 · 门厅 · 餐厅 · 客厅 · 书房 · 两间卧室 · 客房 · 窄花园',tag:'城市老钱住宅',environment:'格里莫广场中央有铁栏杆围起来的花园，四周是灰白色联排住宅，麻瓜看不见部分魔法门牌。街上安静，邻居多为老派巫师家庭，门口有铜门环和煤气灯。',layout:'地下室是厨房和储藏间；一层门厅、餐厅；二层客厅和书房；三层两间卧室；四层阁楼和客房；屋后有窄花园。',style:'灰白灰泥立面，黑色铁阳台，窄高窗，门刷深灰色。城市老钱联排，维护良好，空间大但不如乡间庄园开阔。',image:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000',source:'',imageAlt:'典雅的城市联排住宅'},
    {id:'laurel-manor',name:'月桂丘小庄园',address:'英格兰，威尔特郡，月桂丘小庄园，私人车道尽头',price:1000,size:'乡绅级小庄园',rooms:'五间卧室 · 两间浴室 · 地窖 · 马厩 · 温室 · 园丁小屋',tag:'私人小庄园',environment:'威尔特郡起伏绿地中，石墙围出车道和草坪，门前有喷泉和修剪整齐的月桂篱，屋后是果园和温室。远离村庄，安静、私密，能看到大片天空。',layout:'一层门厅、客厅、餐厅、厨房、书房；二层五间卧室和两间浴室；地窖有酒窖和储藏室；屋侧有马厩、温室和园丁小屋。',style:'乔治式石宅，深绿色大门，锻铁门，常春藤爬满侧墙。乡绅级别的小庄园，从贫到富梯度里的最富一档，但不是原著任何角色的庄园。',image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000',source:'',imageAlt:'乔治式乡间小庄园'}
  ];
  const FURNITURE = [
    {id:'sofa',name:'天鹅绒双人沙发',room:'客厅',price:12,icon:'🛋️',desc:'适合两个人并肩坐下。'},
    {id:'fireplace',name:'壁炉与壁炉架',room:'客厅',price:18,icon:'🔥',desc:'冬夜里让整个房间暖起来。'},
    {id:'bookshelf',name:'深胡桃木书架',room:'客厅',price:9,icon:'📚',desc:'可以收纳书籍与纪念品。'},
    {id:'dining',name:'四人餐桌',room:'餐厅',price:14,icon:'🍽️',desc:'留出一起吃饭的位置。'},
    {id:'bed',name:'雕花双人床',room:'卧室',price:20,icon:'🛏️',desc:'柔软床垫与厚实床帐。'},
    {id:'desk',name:'黄铜台灯书桌',room:'卧室',price:8,icon:'🪑',desc:'适合阅读、写信与整理日记。'},
    {id:'plant',name:'魔法盆栽组合',room:'窗边',price:6,icon:'🪴',desc:'会随季节开花的小型植物。'},
    {id:'petbed',name:'宠物软垫与玩具',room:'宠物角',price:7,icon:'🐾',desc:'给小动物留一个专属位置。'},
    {id:'kitchen',name:'铜制魔法炊具',room:'厨房',price:16,icon:'🥘',desc:'能自动搅拌与控温的炊具。'},
    {id:'bath',name:'黄铜泡澡浴缸',room:'浴室',price:22,icon:'🛁',desc:'带有恒温与清洁咒的浴缸。'}
  ];
  const RECIPES = [
    {id:'stew',name:'香草炖菜',icon:'🥘',price:2,desc:'慢火炖煮的蔬菜与香料。'},
    {id:'pie',name:'肉馅派与烤土豆',icon:'🥧',price:3,desc:'适合一家人围桌分享的晚餐。'},
    {id:'tea',name:'蜂蜜花茶与司康饼',icon:'🫖',price:1,desc:'下午茶时间的小小甜点。'},
    {id:'breakfast',name:'煎蛋与烤面包',icon:'🍳',price:1,desc:'简单温暖的早餐。'}
  ];
  let activeTab = 'rooms';
  const homeStyle=document.createElement('style');
  homeStyle.textContent='.ph-owned-homes{display:flex;gap:7px;align-items:center;flex-wrap:wrap;padding:10px 2px}.ph-owned-homes>b{font-size:12px;color:var(--text-dim);margin-right:4px}.ph-property-detail{display:grid;gap:6px;margin:10px 0;padding:10px 12px;background:rgba(120,110,90,.07);border-radius:10px}.ph-property-detail p{font-size:11px;line-height:1.65;color:var(--text-dim)}.ph-property-detail b{color:var(--text-main)}.ph-house-image small{display:block;max-width:680px;margin-top:8px;color:#fff;line-height:1.6;font-size:11px}#ph-partner-select{min-width:0;flex:1;padding:9px;border:1px solid var(--border-dim);border-radius:9px;background:var(--bg-mid);color:var(--text-main)}';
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
    const cards=LOCATIONS.map((p)=>'<article class="ph-property-card"><div class="ph-plan-wrap"><img src="'+p.image+'" alt="'+esc(p.imageAlt)+'" loading="lazy" onerror="this.style.display=\'none\';this.parentNode.classList.add(\'ph-plan-fallback\')"><span class="ph-plan-label">FLOOR PLAN · 户型参考</span></div><div class="ph-property-copy"><div class="ph-property-top"><span>'+esc(p.tag)+'</span><b>'+p.price+' G</b></div><h4>'+esc(p.name)+'</h4><p class="ph-address">⌖ '+esc(p.address)+'</p><p>'+esc(p.desc)+'</p><div class="ph-property-detail"><p><b>周边环境</b> '+esc(p.environment)+'</p><p><b>户型结构</b> '+esc(p.layout)+'</p><p><b>建筑样式</b> '+esc(p.style)+'</p></div><div class="ph-property-spec"><span>⌂ '+esc(p.size)+'</span><span>▦ '+esc(p.rooms)+'</span></div><a href="'+p.source+'" target="_blank" rel="noopener noreferrer">查看平面图来源 ↗</a><button class="ph-primary" onclick="window.buyPersonalHome(\''+p.id+'\')" '+(gold()<p.price?'disabled':'')+'>购买住宅 · '+p.price+' 加隆</button></div></article>').join('');
    return '<section class="ph-market-hero"><div><span class="ph-eyebrow">THE WIZARDING RESIDENCE · PROPERTY OFFICE</span><h2>挑选你的下一处住所</h2><p>房产独立持有，买下新住宅不会出售或覆盖已有住宅。可随时切换名下房产。</p></div><div class="ph-wallet"><small>可用余额</small><strong>🪙 '+goldText()+'</strong></div></section><div class="ph-section-heading"><div><h3>待售住宅</h3><small>SELECT YOUR ADDRESS</small></div><span>3 个房源</span></div><div class="ph-property-grid">'+cards+'</div><p class="ph-market-note">平面图为真实住宅设计图参考，游戏内房屋按对应户型与房间数量进行魔法世界化呈现。</p>';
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
    box.innerHTML='<section class="ph-house-hero"><div class="ph-house-image" style="background-image:linear-gradient(90deg,rgba(26,34,27,.86),rgba(26,34,27,.18)),url(\''+p.image+'\')"><span class="ph-eyebrow">YOUR PRIVATE RESIDENCE</span><h2>'+esc(p.name)+'</h2><p>⌖ '+esc(h.address||p.address)+'</p></div><div class="ph-house-meta"><span>⌂ '+esc(p.size)+'</span><span>▦ '+esc(p.rooms)+'</span><span>🪙 '+goldText()+'</span></div></section><div class="ph-owned-homes"><b>名下房产</b>'+ownedHomes+'</div><nav class="ph-tabs">'+tabHtml+'</nav><div class="ph-tab-content">'+body+'</div>';
  }
  window.personalHomeTab=function(tab){activeTab=tab;window.renderPersonalHome();};
  window.switchPersonalHome=function(id){const h=ensure(),home=h.houses.find(x=>x.id===id);if(!home)return;h.activeHouseId=home.id;h.locationId=home.locationId;h.address=home.address||((LOCATIONS.find(p=>p.id===home.locationId)||{}).address||'');save();activeTab='rooms';window.renderPersonalHome();};
  function renderRooms(h,p){
    const currentHome=h.houses.find(x=>x.id===h.activeHouseId)||h.houses[0]||h;
    const placed=(currentHome.furniture||h.furniture).map(id=>FURNITURE.find(x=>x.id===id)).filter(Boolean);
    const furniture=FURNITURE.filter(x=>!h.furniture.includes(x.id)).map(x=>'<div class="ph-furniture-item"><span class="ph-furniture-icon">'+x.icon+'</span><div><b>'+esc(x.name)+'</b><small>'+esc(x.room)+' · '+esc(x.desc)+'</small></div><strong>'+x.price+' G</strong><button onclick="window.buyHomeFurniture(\''+x.id+'\')" '+(gold()<x.price?'disabled':'')+'>添置</button></div>').join('');
    const roomGroups={};
    placed.forEach(x=>{(roomGroups[x.room]||(roomGroups[x.room]=[])).push(x);});
    const roomHtml=Object.keys(roomGroups).map(room=>'<div class="ph-room"><div class="ph-room-title">'+esc(room)+'</div><div class="ph-room-items">'+roomGroups[room].map(x=>'<span>'+x.icon+' '+esc(x.name)+'</span>').join('')+'</div></div>').join('');
    return '<div class="ph-content-heading"><div><h3>房间与装修</h3><small>MAKE THIS PLACE YOURS</small></div><span>'+placed.length+' 件家具</span></div><div class="ph-layout-card"><img src="'+p.image+'" alt="'+esc(p.imageAlt)+'" loading="lazy"><div><b>住宅平面参考</b><p>'+esc(p.rooms)+'。房间按户型开放，家具可持续添置。</p><a href="'+p.source+'" target="_blank" rel="noopener noreferrer">查看原始户型 ↗</a></div></div><div class="ph-room-preview">'+(roomHtml||'<div class="ph-empty">房间还空着。挑几件家具，让它慢慢有家的样子。</div>')+'</div><div class="ph-content-heading"><div><h3>家具目录</h3><small>FURNITURE & DECOR</small></div><span>购买后永久收纳</span></div><div class="ph-furniture-grid">'+furniture+'</div>';
  }
  window.buyHomeFurniture=function(id){
    const item=FURNITURE.find(x=>x.id===id),h=ensure(),home=h.houses.find(x=>x.id===h.activeHouseId)||h;if(!item||!h.owned||(home.furniture||[]).includes(id))return;
    if(gold()<item.price)return alert('加隆不足，还差 '+(item.price-gold())+' 加隆。');
    gameState.stats.galleons=gold()-item.price;if(!Array.isArray(home.furniture))home.furniture=[];home.furniture.push(id);save();
    if(typeof window.renderStatus==='function')window.renderStatus();
    window.renderPersonalHome();
  };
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
    const meals=h.meals.slice(-5).reverse().map(m=>'<div class="ph-meal-row"><span>'+esc(m.icon)+'</span><div><b>'+esc(m.name)+'</b><small>'+esc(m.time||'刚刚')+'</small></div><em>已完成</em></div>').join('');
    const recipes=RECIPES.map(r=>'<div class="ph-recipe"><span>'+r.icon+'</span><div><b>'+esc(r.name)+'</b><small>'+esc(r.desc)+'</small></div><strong>'+r.price+' G</strong><button onclick="window.cookHomeMeal(\''+r.id+'\')" '+(gold()<r.price?'disabled':'')+'>制作</button></div>').join('');
    return '<div class="ph-kitchen-hero"><span>♨</span><div><span class="ph-eyebrow">THE LITTLE KITCHEN</span><h3>厨房里有家的味道</h3><p>选一道菜，慢慢准备一顿饭。做好后可以邀请家人一起用餐。</p></div></div><div class="ph-content-heading"><div><h3>今日菜单</h3><small>COOK SOMETHING WARM</small></div><span>余额 '+goldText()+'</span></div><div class="ph-recipe-grid">'+recipes+'</div><div class="ph-content-heading"><div><h3>最近做过的饭</h3><small>MEAL JOURNAL</small></div></div>'+(meals||'<div class="ph-empty">还没有留下厨房记录。</div>')+(h.lastMeal?'<button class="ph-primary ph-invite" onclick="window.inviteHomeFamilyToMeal()">邀请家人一起吃饭</button>':'');
  }
  window.cookHomeMeal=function(id){
    const r=RECIPES.find(x=>x.id===id),h=ensure();if(!r||!h.owned)return;
    if(gold()<r.price)return alert('加隆不足，还差 '+(r.price-gold())+' 加隆。');
    gameState.stats.galleons=gold()-r.price;
    const entry={id:Date.now(),name:r.name,icon:r.icon,time:gameState.time||'今日',price:r.price};
    h.meals.push(entry);h.lastMeal=r.name;save();
    if(typeof window.renderStatus==='function')window.renderStatus();
    if(typeof window.pushDisplay==='function')window.pushDisplay('system','🍲 你在自己的厨房做了'+r.name+'。香气慢慢飘满了屋子。');
    window.renderPersonalHome();
  };
  window.inviteHomeFamilyToMeal=function(){
    const h=ensure();sendHomeAction('玩家刚刚做了「'+(h.lastMeal||'一顿家常饭')+'」，准备邀请'+([h.partner].concat(h.children).filter(Boolean).join('、')||'家人')+'一起吃饭。请描写家人如何回应、餐桌上的自然交流。');
  };
  window.addEventListener('DOMContentLoaded',function(){window.renderPersonalHomeNav();});
})();