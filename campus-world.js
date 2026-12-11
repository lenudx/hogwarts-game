(function(){
'use strict';
var MAX=40;
function state(){try{return window.gameState||gameState}catch(e){return window.gameState||{}}}
function save(){try{localStorage.setItem('hp_state',JSON.stringify(state()))}catch(e){}}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function events(){var s=state();if(!Array.isArray(s.campusEvents))s.campusEvents=[];return s.campusEvents}
function promptAddon(){
 var s=state(),list=events().filter(function(e){return e.status!=='已结束'}).slice(-12);
 return '\n\n【霍格沃茨校园动态与世界事件引擎｜必须遵守】\n'+
 '你是持续运转的校园世界叙事者。不要编写固定NPC行动路线，也不要让NPC像等待玩家的任务道具。你要依据当前时代、人物档案、世界书、角色性格、关系、近期经历、地点和时间，自主判断NPC此刻可能在做什么、想什么、与谁互动；只把符合因果的行动写进剧情。NPC可以在玩家不在场时发生生活、社交、学习、争执、合作、秘密计划等事件，但不能无依据地让所有人都围着玩家转。\n'+
 '【校园事件】让学校保持真实的动态：课程与作业、考试周、魁地奇训练/比赛、学院分数与学院活动、社团、教授公告、图书馆规则、温室与禁林边缘状况、走廊传闻、节日与季节天气、学生纠纷、失物、猫头鹰邮件、临时停课、校规检查等。事件必须符合游戏年份、学期、天气季节、玩家年级和世界观；历史人物不得跨时代出现。不要每轮强塞重大事件，通常每轮最多新增0-2件，安静日子允许没有新事件。事件有起因、参与者、地点、时间、可观察线索和可能后果；后果必须经过玩家行动或剧情发展才能兑现，不得直接替玩家做决定。\n'+
 '【群像与NPC自主性】NPC可以主动找人、拒绝邀约、迟到、忙于自己的事、改变计划、发生误会或形成新的合作；关系变化必须由真实互动支撑。不要擅自改写角色核心人设、血统、学院、年龄、经历和已确立关系。未知信息保持未知，不要为了填字段编造原著角色秘密。\n'+
 '【状态同步】若本轮确实出现新的校园事件，在 state_changes.campus_events 中返回数组，每项格式：{title,category,description,time,location,participants,source,stakes,status}。category可用课程/学院/魁地奇/公告/社团/节日/天气/传闻/人物/校规/其他；description写清可观察事实和线索，不要写成结局；participants为人物名数组；source说明事件起因；stakes写潜在影响；status初始为“进行中”。若事件推进或结束，可在 state_changes.campus_event_updates 中返回[{title,status,update}]，status可为“进行中/已解决/已结束/已错过”。没有变化就省略字段。绝对不要重复已存在的同名事件。\n'+
 '【当前世界快照】游戏时间：'+(s.time||'未知')+'；地点：'+(s.scene||'未知')+'；玩家学院：'+(s.house||'未分院')+'；年级：'+(s.year||'未知')+'。当前未结束事件：'+(list.length?JSON.stringify(list):'无')+'。请在生成时先检查这些事实和最近对话，保持时间、地点、人物出场连续。\n'+
 '【输出约束】继续使用原有 JSON 格式 {"narration":"...","state_changes":{},"options":[]}。校园事件只作为 state_changes 的附加字段，不要输出额外顶层字段，不要在正文外解释系统。';
}
function addEvents(incoming){
 if(!Array.isArray(incoming))return;
 var all=events();
 incoming.forEach(function(raw){
  if(!raw||!raw.title)return;
  var title=String(raw.title).trim();if(!title)return;
  var old=all.find(function(x){return x.title===title&&x.status!=='已结束'&&x.status!=='已解决'});
  if(old){old.description=raw.description||old.description;old.update=raw.update||old.update;return}
  all.push({id:'ce_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7),title:title,category:raw.category||'校园动态',description:raw.description||'',time:raw.time||state().time||'未知',location:raw.location||state().scene||'霍格沃茨',participants:Array.isArray(raw.participants)?raw.participants:[],source:raw.source||'',stakes:raw.stakes||'',status:raw.status||'进行中',createdAt:Date.now(),updates:[]});
 });
 if(all.length>MAX)state().campusEvents=all.slice(-MAX);
 save();
}
function updateEvents(updates){
 if(!Array.isArray(updates))return;
 updates.forEach(function(u){if(!u||!u.title)return;var e=events().find(function(x){return x.title===u.title});if(!e)return;if(u.status)e.status=u.status;if(u.update){e.updates=e.updates||[];e.updates.push({time:state().time||'当前',text:u.update});e.description=u.update}});
 save();
}
var css='#campus-world{position:fixed;inset:0;z-index:1810;display:none;align-items:center;justify-content:center;padding:12px;background:rgba(35,43,36,.48);backdrop-filter:blur(7px)}#campus-world.open{display:flex}.cw-window{width:min(860px,97vw);max-height:94dvh;overflow:auto;background:#f8f6ef;border:1px solid #d8d0bd;border-radius:20px;box-shadow:0 24px 80px rgba(30,38,29,.28);color:#4b5848}.cw-head{display:flex;align-items:center;justify-content:space-between;padding:18px 21px;background:#fffdf7;border-bottom:1px solid #e7e0d2}.cw-head small{font:700 9px Arial;letter-spacing:.2em;color:#a08b62}.cw-head h2{font:600 21px Georgia,serif;margin-top:5px;color:#465b47}.cw-close{width:36px;height:36px;border-radius:50%!important;font-size:19px!important;padding:0!important}.cw-body{padding:18px}.cw-intro{padding:16px 18px;border-radius:14px;background:linear-gradient(120deg,#e9efe5,#f3ead9);border:1px solid #dce3d4;margin-bottom:14px}.cw-intro b{font:600 18px Georgia,serif;color:#52684f}.cw-intro p{font-size:11px;line-height:1.8;color:#788371;margin-top:6px}.cw-tools{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}.cw-tools button{font-size:11px;padding:8px 12px!important}.cw-tools .cw-refresh{background:#70866e!important;color:white!important;border-color:#70866e!important}.cw-list{display:grid;gap:10px}.cw-event{background:#fffdf8;border:1px solid #e7e0d3;border-radius:13px;padding:14px 15px;box-shadow:0 3px 10px rgba(50,50,30,.025)}.cw-event-top{display:flex;align-items:center;gap:8px;justify-content:space-between}.cw-event h3{font:600 15px Georgia,serif;color:#52674f}.cw-tag{font-size:9px;padding:4px 8px;border-radius:20px;background:#edf1e8;color:#73836d;white-space:nowrap}.cw-event p{font-size:11px;line-height:1.8;color:#737d6e;margin:8px 0}.cw-meta{font-size:10px;line-height:1.8;color:#9a927f}.cw-event-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.cw-event-actions button{font-size:10px;padding:6px 9px!important}.cw-event-actions button.primary{background:#718a70!important;border-color:#718a70!important;color:white!important}.cw-empty{padding:36px 15px;text-align:center;border:1px dashed #dcd5c5;border-radius:13px;color:#9a9788;font-size:12px;line-height:2}.cw-empty b{display:block;font:600 17px Georgia,serif;color:#71806b;margin-bottom:6px}.cw-foot{font-size:10px;line-height:1.7;color:#9b9789;margin-top:14px;padding-top:12px;border-top:1px solid #e7e0d3}@media(max-width:600px){.cw-body{padding:11px}.cw-head{padding:14px 16px}.cw-head h2{font-size:18px}.cw-event{padding:12px}}';
function render(){
 var m=document.getElementById('campus-world');if(!m)return;
 var list=events().slice().reverse(),box=m.querySelector('.cw-list');
 if(!list.length){box.innerHTML='<div class="cw-empty"><b>今天的校园暂时平静</b>校园事件会随着AI剧情自然发生。课程、学院活动、魁地奇、天气、公告和学生之间的故事都会在这里留下记录。</div>';return}
 box.innerHTML=list.map(function(e,i){var real=events().indexOf(e);return '<article class="cw-event"><div class="cw-event-top"><h3>'+esc(e.title)+'</h3><span class="cw-tag">'+esc(e.category)+' · '+esc(e.status)+'</span></div><p>'+esc(e.description)+'</p><div class="cw-meta">⌚ '+esc(e.time)+'　⌖ '+esc(e.location)+'<br>参与者：'+esc((e.participants||[]).join('、')||'尚未明确')+(e.source?'<br>起因：'+esc(e.source):'')+(e.stakes?'<br>可能影响：'+esc(e.stakes):'')+'</div><div class="cw-event-actions"><button class="primary" data-act="follow" data-i="'+real+'">围绕此事展开剧情 ↗</button><button data-act="done" data-i="'+real+'">标记已解决</button></div></article>'}).join('');
 box.querySelectorAll('button[data-act]').forEach(function(b){b.addEventListener('click',function(){var e=events()[+b.dataset.i];if(!e)return;if(b.dataset.act==='done'){e.status='已解决';e.updates=e.updates||[];e.updates.push({time:state().time||'当前',text:'玩家在事件板上手动标记为已解决。'});save();render();return}close();var msg='请围绕校园事件【'+e.title+'】继续生成剧情。请先遵守事件已有事实、参与人物与时间地点，不要直接替我完成解决过程；让相关NPC依据人设自主行动，并给我留下可以回应的空间。';if(typeof window.sendAction==='function')window.sendAction(msg)})});
}
function open(){var m=document.getElementById('campus-world');if(m){m.classList.add('open');render()}}
function close(){var m=document.getElementById('campus-world');if(m)m.classList.remove('open')}
function init(){
 if(document.getElementById('campus-world'))return;
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var m=document.createElement('div');m.id='campus-world';m.innerHTML='<div class="cw-window" role="dialog" aria-modal="true"><header class="cw-head"><div><small>HOGWARTS · THE LIVING WORLD</small><h2>校园动态与世界事件</h2></div><button class="cw-close" aria-label="关闭">×</button></header><div class="cw-body"><section class="cw-intro"><b>世界正在继续运转</b><p>事件由AI结合当前时间线、世界书、角色档案和剧情上下文自然生成。后台只负责记录和维持连续性，不会替NPC写死行动路线。</p></section><div class="cw-tools"><button class="cw-refresh">↻ 刷新事件板</button><button class="cw-all">查看全部事件</button></div><div class="cw-list"></div><div class="cw-foot">事件可能随剧情推进而更新、解决或错过。若AI本轮没有生成新事件，事件板会保持安静，不会为了填满页面而凭空制造冲突。</div></div></div>';document.body.appendChild(m);
 m.querySelector('.cw-close').addEventListener('click',close);m.addEventListener('click',function(e){if(e.target===m)close()});
 m.querySelector('.cw-refresh').addEventListener('click',function(){if(typeof window.sendAction==='function')window.sendAction('请检查当前时间线和校园状况，若确有自然发生且值得注意的校园动态，请生成一段简短的校园消息或事件；没有合适事件就保持平静，不要强行制造。若有新事件请按校园事件JSON规则写入 state_changes.campus_events。')});
 m.querySelector('.cw-all').addEventListener('click',render);
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
 var nav=document.querySelector('.side-nav');if(nav&&!document.getElementById('campus-world-nav')){var b=document.createElement('button');b.id='campus-world-nav';b.innerHTML='<span>📜</span> 校园动态与事件 <i>→</i>';b.addEventListener('click',function(){open();if(innerWidth<=820&&typeof window.toggleSidebar==='function')window.toggleSidebar()});nav.insertBefore(b,nav.children[2]||null)}
 var acts=document.querySelector('.welcome-actions');if(acts&&!document.getElementById('campus-world-welcome')){var w=document.createElement('button');w.id='campus-world-welcome';w.innerHTML='<span>📜</span><b>校园动态</b><small>公告、活动与突发事件</small>';w.addEventListener('click',open);acts.appendChild(w)}
 var old=window.buildSystemPrompt;if(typeof old==='function'&&!old._campusWorldWrapped){var wrapped=function(extra){return old.apply(this,arguments)+promptAddon()};wrapped._campusWorldWrapped=true;window.buildSystemPrompt=wrapped}
 window.openCampusWorld=open;window.closeCampusWorld=close;window.addCampusEvents=addEvents;window.updateCampusEvents=updateEvents;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
