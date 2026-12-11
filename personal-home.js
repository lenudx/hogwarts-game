/* PERSONAL HOME MODULE · Wizarding residence, family life and furnishing */
(function(){
  'use strict';
  const LOCATIONS = [
    {id:'hog',name:'霍格莫德 · 橡木巷',address:'霍格莫德村，橡木巷 7 号',price:75,size:'约 63㎡',rooms:'一室一厅 · 独立厨房',tag:'初次置业',desc:'靠近村庄主街，步行可到蜂蜜公爵与三把扫帚。适合独居或两人生活。',image:'https://www.houseplans.net/uploads/plans/18093/floorplans/18093-1-1200.jpg?v=031622130254',source:'https://www.houseplans.net/floorplans/03401120/cottage-plan-676-square-feet-2-bedrooms-1-bathroom',imageAlt:'紧凑型小屋平面图，含起居室、厨房与卧室'},
    {id:'london',name:'伦敦 · 对角巷静街',address:'伦敦，破釜酒吧后巷 12 号',price:145,size:'约 77㎡',rooms:'两室一厅 · 开放式厨房',tag:'城市生活',desc:'藏在魔法商业街附近的安静公寓，适合伴侣共同生活，也留有一间客房。',image:'https://s3-us-west-2.amazonaws.com/prod.monsterhouseplans.com/uploads/images_plans/1/1-329/1-329m.gif',source:'https://www.monsterhouseplans.com/house-plans/cottage-style/832-sq-ft-home-1-story-2-bedroom-1-bath-house-plans-plan1-329/',imageAlt:'两卧室小屋平面图，含厨房餐厅、客厅与门廊'},
    {id:'cottage',name:'霍格莫德郊外 · 月桂坡',address:'霍格莫德郊外，月桂坡 3 号',price:260,size:'约 98㎡',rooms:'两卧室 · 大客厅 · 双卫浴',tag:'家庭住宅',desc:'带前廊与宽敞起居空间的独立住宅，适合伴侣、孩子与宠物一起生活。',image:'https://www.theplancollection.com/Upload/Designers/196/1069/Plan1961069Image_8_2_2018_635_47.jpg',source:'https://www.theplancollection.com/house-plans/plan-1050-square-feet-2-bedroom-2-bathroom-cottage-style-30570',imageAlt:'家庭住宅平面图，含两间卧室、家庭客厅与厨房'}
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
    if (!Array.isArray(h.furniture)) h.furniture = [];
    if (!Array.isArray(h.children)) h.children = [];
    if (!Array.isArray(h.meals)) h.meals = [];
    if (!Array.isArray(h.memories)) h.memories = [];
    if (typeof h.partner !== 'string') h.partner = '';
    if (typeof h.owned !== 'boolean') h.owned = false;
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
    if(!h.owned){renderMarket(box);return;}
    renderHouse(box,h);
  };
  function renderMarket(box){
    const cards=LOCATIONS.map((p)=>'<article class="ph-property-card"><div class="ph-plan-wrap"><img src="'+p.image+'" alt="'+esc(p.imageAlt)+'" loading="lazy" onerror="this.style.display=\'none\';this.parentNode.classList.add(\'ph-plan-fallback\')"><span class="ph-plan-label">FLOOR PLAN · 户型参考</span></div><div class="ph-property-copy"><div class="ph-property-top"><span>'+esc(p.tag)+'</span><b>'+p.price+' G</b></div><h4>'+esc(p.name)+'</h4><p class="ph-address">⌖ '+esc(p.address)+'</p><p>'+esc(p.desc)+'</p><div class="ph-property-spec"><span>⌂ '+esc(p.size)+'</span><span>▦ '+esc(p.rooms)+'</span></div><a href="'+p.source+'" target="_blank" rel="noopener noreferrer">查看平面图来源 ↗</a><button class="ph-primary" onclick="window.buyPersonalHome(\''+p.id+'\')" '+(gold()<p.price?'disabled':'')+'>购买住宅 · '+p.price+' 加隆</button></div></article>').join('');
    box.innerHTML='<section class="ph-market-hero"><div><span class="ph-eyebrow">THE WIZARDING RESIDENCE · PROPERTY OFFICE</span><h2>给自己一个真正的家</h2><p>先选地址，再决定怎样生活。房屋面积、房间布局与价格各不相同，购入后可继续添置家具。</p></div><div class="ph-wallet"><small>可用余额</small><strong>🪙 '+goldText()+'</strong></div></section><div class="ph-section-heading"><div><h3>待售住宅</h3><small>SELECT YOUR ADDRESS</small></div><span>3 个房源</span></div><div class="ph-property-grid">'+cards+'</div><p class="ph-market-note">平面图为真实住宅设计图参考，游戏内房屋按对应户型与房间数量进行魔法世界化呈现。</p>';
  }
  window.buyPersonalHome = function(id){
    const p=LOCATIONS.find(x=>x.id===id); if(!p)return;
    if(!unlocked())return alert('当前阶段尚未解锁个人住宅。');
    if(gold()<p.price)return alert('加隆不足。当前余额：'+goldText()+'。你可以继续通过剧情与工作积累资金。');
    if(!confirm('确认购买「'+p.name+'」？\n地址：'+p.address+'\n价格：'+p.price+' 加隆\n购买后不可退款。'))return;
    gameState.stats.galleons=gold()-p.price;
    gameState.home={owned:true,locationId:p.id,address:p.address,partner:'',children:[],furniture:[],meals:[],memories:[],purchasedAt:gameState.time||'',lastMeal:''};
    save(); if(typeof window.renderStatus==='function')window.renderStatus();
    if(typeof window.pushDisplay==='function')window.pushDisplay('system','🏡 你买下了位于'+p.address+'的住宅。钥匙已经交到你手中。');
    window.renderPersonalHome();
  };
  function renderHouse(box,h){
    const p=LOCATIONS.find(x=>x.id===h.locationId)||LOCATIONS[0];
    const tabs=[['rooms','⌂','我的房间'],['family','♡','家人与伴侣'],['pet','🐾','宠物'],['kitchen','♨','厨房']];
    const tabHtml=tabs.map(t=>'<button class="ph-tab '+(activeTab===t[0]?'active':'')+'" onclick="window.personalHomeTab(\''+t[0]+'\')"><span>'+t[1]+'</span>'+t[2]+'</button>').join('');
    let body='';
    if(activeTab==='rooms')body=renderRooms(h,p);
    if(activeTab==='family')body=renderFamily(h);
    if(activeTab==='pet')body=renderPet(h);
    if(activeTab==='kitchen')body=renderKitchen(h);
    box.innerHTML='<section class="ph-house-hero"><div class="ph-house-image" style="background-image:linear-gradient(90deg,rgba(26,34,27,.86),rgba(26,34,27,.18)),url(\''+p.image+'\')"><span class="ph-eyebrow">YOUR PRIVATE RESIDENCE</span><h2>'+esc(p.name)+'</h2><p>⌖ '+esc(h.address||p.address)+'</p></div><div class="ph-house-meta"><span>⌂ '+esc(p.size)+'</span><span>▦ '+esc(p.rooms)+'</span><span>🪙 '+goldText()+'</span></div></section><nav class="ph-tabs">'+tabHtml+'</nav><div class="ph-tab-content">'+body+'</div>';
  }
  window.personalHomeTab=function(tab){activeTab=tab;window.renderPersonalHome();};
  function renderRooms(h,p){
    const placed=h.furniture.map(id=>FURNITURE.find(x=>x.id===id)).filter(Boolean);
    const furniture=FURNITURE.filter(x=>!h.furniture.includes(x.id)).map(x=>'<div class="ph-furniture-item"><span class="ph-furniture-icon">'+x.icon+'</span><div><b>'+esc(x.name)+'</b><small>'+esc(x.room)+' · '+esc(x.desc)+'</small></div><strong>'+x.price+' G</strong><button onclick="window.buyHomeFurniture(\''+x.id+'\')" '+(gold()<x.price?'disabled':'')+'>添置</button></div>').join('');
    const roomGroups={};
    placed.forEach(x=>{(roomGroups[x.room]||(roomGroups[x.room]=[])).push(x);});
    const roomHtml=Object.keys(roomGroups).map(room=>'<div class="ph-room"><div class="ph-room-title">'+esc(room)+'</div><div class="ph-room-items">'+roomGroups[room].map(x=>'<span>'+x.icon+' '+esc(x.name)+'</span>').join('')+'</div></div>').join('');
    return '<div class="ph-content-heading"><div><h3>房间与装修</h3><small>MAKE THIS PLACE YOURS</small></div><span>'+placed.length+' 件家具</span></div><div class="ph-layout-card"><img src="'+p.image+'" alt="'+esc(p.imageAlt)+'" loading="lazy"><div><b>住宅平面参考</b><p>'+esc(p.rooms)+'。房间按户型开放，家具可持续添置。</p><a href="'+p.source+'" target="_blank" rel="noopener noreferrer">查看原始户型 ↗</a></div></div><div class="ph-room-preview">'+(roomHtml||'<div class="ph-empty">房间还空着。挑几件家具，让它慢慢有家的样子。</div>')+'</div><div class="ph-content-heading"><div><h3>家具目录</h3><small>FURNITURE & DECOR</small></div><span>购买后永久收纳</span></div><div class="ph-furniture-grid">'+furniture+'</div>';
  }
  window.buyHomeFurniture=function(id){
    const item=FURNITURE.find(x=>x.id===id),h=ensure();if(!item||!h.owned||h.furniture.includes(id))return;
    if(gold()<item.price)return alert('加隆不足，还差 '+(item.price-gold())+' 加隆。');
    gameState.stats.galleons=gold()-item.price;h.furniture.push(id);save();
    if(typeof window.renderStatus==='function')window.renderStatus();
    window.renderPersonalHome();
  };
  function renderFamily(h){
    const partner=h.partner?'<div class="ph-family-card"><span class="ph-family-icon">💍</span><div><b>'+esc(h.partner)+'</b><small>共同生活的伴侣</small></div><button class="ph-quiet" onclick="window.homePartnerAction(\'陪伴\')">一起度过一会儿</button><button class="ph-quiet" onclick="window.homePartnerAction(\'准备一顿惊喜晚餐\')">准备惊喜</button></div>':'<div class="ph-empty">还没有登记共同生活的伴侣。可以填写伴侣姓名，或在剧情中自然发展关系后再回来记录。</div>';
    const kids=h.children.length?h.children.map((name,i)=>'<div class="ph-family-card"><span class="ph-family-icon">🧸</span><div><b>'+esc(name)+'</b><small>家庭成员 · 孩子</small></div><button class="ph-quiet" onclick="window.homeChildAction('+i+',\'陪孩子玩耍\')">一起玩</button><button class="ph-quiet" onclick="window.homeChildAction('+i+',\'陪孩子读睡前故事\')">睡前故事</button></div>').join(''):'<div class="ph-empty">家里还没有孩子。若剧情中已经有孩子，可以把名字登记在这里。</div>';
    return '<div class="ph-content-heading"><div><h3>伴侣与家庭</h3><small>LOVE · FAMILY · EVERYDAY</small></div></div><section class="ph-family-section"><h4>♡ 伴侣</h4>'+partner+'<div class="ph-inline-form"><input id="ph-partner-name" maxlength="32" placeholder="伴侣姓名"><button onclick="window.saveHomePartner()">登记伴侣</button></div></section><section class="ph-family-section"><h4>✧ 孩子</h4>'+kids+'<div class="ph-inline-form"><input id="ph-child-name" maxlength="32" placeholder="孩子姓名"><button onclick="window.addHomeChild()">添加家庭成员</button></div></section><p class="ph-family-note">这里的互动会发送给 AI，结合人物档案、当前关系与住宅环境继续剧情；登记只负责管理家庭成员，不会凭空改变人物关系。</p>';
  }
  window.saveHomePartner=function(){
    const input=$('ph-partner-name'),name=input&&input.value.trim();if(!name)return alert('先填写伴侣姓名。');
    const h=ensure();h.partner=name;save();window.renderPersonalHome();
  };
  window.addHomeChild=function(){
    const input=$('ph-child-name'),name=input&&input.value.trim();if(!name)return alert('先填写孩子姓名。');
    const h=ensure();if(h.children.includes(name))return alert('这位家庭成员已经登记。');
    h.children.push(name);save();window.renderPersonalHome();
  };
  function homeContext(){
    const h=ensure(),p=LOCATIONS.find(x=>x.id===h.locationId)||LOCATIONS[0];
    const placed=h.furniture.map(id=>FURNITURE.find(x=>x.id===id)).filter(Boolean).map(x=>x.room+'：'+x.name).join('、')||'尚未添置家具';
    return '【个人住宅持续设定】住宅地址：'+(h.address||p.address)+'；户型：'+p.rooms+'；伴侣：'+(h.partner||'未登记')+'；孩子：'+(h.children.join('、')||'无')+'；宠物：'+(gameState.pet?(gameState.pet.name+'（'+gameState.pet.type+'）'):'暂无宠物')+'；现有家具：'+placed+'。请保持人物身份、关系、年龄与既有剧情连续，不得凭空增加家庭成员或改变关系。';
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