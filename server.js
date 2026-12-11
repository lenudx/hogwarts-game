/**
 * Hogwarts Game · NetEase Cloud Music bridge
 * 网易云 Cookie 仅保存在服务进程内存，绝不返回浏览器或写入仓库。
 */
const express = require('express');
const cors = require('cors');
const {
  login_qr_key, login_qr_create, login_qr_check,
  user_account, user_playlist, playlist_track_all, song_url_v1, song_url
} = require('NeteaseCloudMusicApi');

const app = express();
const PORT = process.env.PORT || 3000;
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://lenudx.github.io')
  .split(',').map(v => v.trim()).filter(Boolean);

app.use(cors({
  origin(origin, cb) {
    if (!origin || ALLOWED_ORIGINS.includes('*') || ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
    return cb(new Error('Origin not allowed'));
  },
  methods: ['GET','POST','OPTIONS'],
  allowedHeaders: ['Content-Type','X-HP-Session'],
  maxAge: 86400
}));
app.use(express.json({limit:'1mb'}));

const sessions = new Map();
const qrJobs = new Map();
const SESSION_TTL = 24 * 60 * 60 * 1000;

function getSession(req,res) {
  const id=String(req.get('X-HP-Session')||'').trim();
  if(!/^[a-zA-Z0-9_-]{20,100}$/.test(id)){res.status(400).json({error:'缺少有效的游戏音乐会话标识。'});return null;}
  let data=sessions.get(id);
  if(!data){data={createdAt:Date.now(),touchedAt:Date.now(),cookie:'',uid:null,nickname:''};sessions.set(id,data);}
  data.touchedAt=Date.now();
  return {id,data};
}
async function callApi(fn,params={}) {
  const result=await fn({...params,timestamp:Date.now()});
  if(!result || result.status>=400) throw new Error('网易云接口暂时不可用。');
  const body=result.body || {};
  return body;
}
function requireLogin(session,res) {
  if(!session.data.cookie){res.status(401).json({error:'请先扫码登录网易云音乐。'});return false;}
  return true;
}
function safeMessage(err){return String(err&&err.message||'服务暂时不可用').slice(0,240);}

app.get('/api/health',(_req,res)=>res.json({ok:true,service:'hogwarts-music-bridge',version:1}));
app.post('/api/login/qr',async(req,res)=>{
  const session=getSession(req,res);if(!session)return;
  try{
    const keyBody=await callApi(login_qr_key);
    const key=keyBody.data&&keyBody.data.unikey;
    if(!key)return res.status(502).json({error:'网易云没有返回二维码密钥，请稍后重试。'});
    const qrBody=await callApi(login_qr_create,{key,qrimg:true});
    const payload=qrBody.data||{};
    qrJobs.set(session.id,{key,createdAt:Date.now()});
    res.json({ok:true,qrimg:payload.qrimg||'',qrurl:payload.qrurl||''});
  }catch(err){res.status(502).json({error:safeMessage(err)});}
});
app.get('/api/login/status',async(req,res)=>{
  const session=getSession(req,res);if(!session)return;
  const job=qrJobs.get(session.id);
  if(!job)return res.json({code:0,status:'idle',message:'请先生成二维码。'});
  if(Date.now()-job.createdAt>5*60*1000){qrJobs.delete(session.id);return res.json({code:800,status:'expired',message:'二维码已过期，请重新生成。'});}
  try{
    const body=await callApi(login_qr_check,{key:job.key});
    const code=Number(body.code||0);
    if(code===803){
      const cookie=body.cookie||(body.data&&body.data.cookie)||'';
      if(cookie){
        session.data.cookie=cookie;
        qrJobs.delete(session.id);
        const account=await callApi(user_account,{cookie});
        const profile=account.profile||(account.account&&account.account.profile)||{};
        session.data.uid=profile.userId||(account.account&&account.account.id)||null;
        session.data.nickname=profile.nickname||'';
        return res.json({code:803,status:'logged_in',nickname:session.data.nickname,uid:session.data.uid});
      }
    }
    const messages={800:'二维码已过期，请重新生成。',801:'等待使用网易云音乐扫码。',802:'已扫码，请在手机上确认登录。'};
    res.json({code,status:code===800?'expired':code===802?'scanned':'waiting',message:messages[code]||'正在确认登录状态…'});
  }catch(err){res.status(502).json({error:safeMessage(err)});}
});
app.get('/api/playlists',async(req,res)=>{
  const session=getSession(req,res);if(!session||!requireLogin(session,res))return;
  try{
    const account=await callApi(user_account,{cookie:session.data.cookie});
    const profile=account.profile||(account.account&&account.account.profile)||{};
    const uid=session.data.uid||profile.userId||(account.account&&account.account.id);
    if(!uid)return res.status(502).json({error:'无法读取网易云账号 UID，请重新扫码登录。'});
    session.data.uid=uid;session.data.nickname=profile.nickname||session.data.nickname||'';
    const data=await callApi(user_playlist,{uid,limit:100,offset:0,cookie:session.data.cookie});
    const playlists=(data.playlist||[]).map(p=>({id:String(p.id),name:p.name,cover:p.coverImgUrl||'',trackCount:p.trackCount||0,creator:(p.creator&&p.creator.nickname)||'',subscribed:!!p.subscribed}));
    res.json({ok:true,nickname:session.data.nickname,playlists});
  }catch(err){res.status(502).json({error:safeMessage(err)});}
});
app.get('/api/playlist/:id/tracks',async(req,res)=>{
  const session=getSession(req,res);if(!session||!requireLogin(session,res))return;
  const id=String(req.params.id||'');
  if(!/^\d+$/.test(id))return res.status(400).json({error:'歌单 ID 不正确。'});
  try{
    const songs=[];
    let offset=0,more=true;
    while(more && songs.length<5000){
      const page=await callApi(playlist_track_all,{id,limit:500,offset,cookie:session.data.cookie});
      const batch=Array.isArray(page.songs)?page.songs:[];
      songs.push(...batch);
      more=!!page.more && batch.length>0;
      offset+=batch.length;
      if(batch.length===0)break;
    }
    const tracks=songs.map(song=>({id:String(song.id),name:song.name,artist:(song.ar||song.artists||[]).map(a=>a.name).join(' / '),album:(song.al&&song.al.name)||(song.album&&song.album.name)||'',duration:song.dt||song.duration||0,cover:(song.al&&song.al.picUrl)||'',url:'https://music.163.com/#/song?id='+song.id}));
    res.json({ok:true,tracks,returned:tracks.length,more});
  }catch(err){res.status(502).json({error:safeMessage(err)});}
});
app.get('/api/song/:id/url',async(req,res)=>{
  const session=getSession(req,res);if(!session||!requireLogin(session,res))return;
  const id=String(req.params.id||'');
  if(!/^\\d+$/.test(id))return res.status(400).json({error:'歌曲 ID 不正确。'});
  try{
    let body=null, item=null;
    try{
      body=await callApi(song_url_v1,{id,level:'exhigh',cookie:session.data.cookie});
      item=Array.isArray(body.data)?body.data[0]:null;
    }catch(_){}
    if(!item||!item.url){
      try{
        body=await callApi(song_url_v1,{id,level:'standard',cookie:session.data.cookie});
        item=Array.isArray(body.data)?body.data[0]:null;
      }catch(_){}
    }
    if(!item||!item.url){
      body=await callApi(song_url,{id,cookie:session.data.cookie});
      item=Array.isArray(body.data)?body.data[0]:null;
    }
    if(!item||!item.url){
      const reason=item&&item.freeTrialInfo?'该歌曲仅支持试听或当前账号无完整播放权限。':'网易云没有提供这首歌的可用播放地址，可能受版权或会员限制。';
      return res.status(404).json({error:reason,code:item&&item.code||null});
    }
    res.json({ok:true,url:item.url,br:item.br||0,level:item.level||'',type:item.type||''});
  }catch(err){res.status(502).json({error:safeMessage(err)});}
});
app.post('/api/logout',(req,res)=>{
  const id=String(req.get('X-HP-Session')||'').trim();
  if(id){sessions.delete(id);qrJobs.delete(id);}
  res.json({ok:true});
});
app.get('/',(_req,res)=>res.type('text').send('Hogwarts Music Bridge is running.'));
setInterval(()=>{
  const now=Date.now();
  for(const [id,s] of sessions)if(now-s.touchedAt>SESSION_TTL){sessions.delete(id);qrJobs.delete(id);}
},30*60*1000).unref();

app.listen(PORT,'0.0.0.0',()=>console.log('Hogwarts Music Bridge listening on '+PORT));
