/**
 * Hogwarts Game · NetEase Cloud Music bridge
 * 网易云 Cookie 仅保存在服务进程内存，绝不返回浏览器或写入仓库。
 */
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const { Pool } = require('pg');
const { createRemoteJWKSet, jwtVerify } = require('jose');
const {
  login_qr_key, login_qr_create, login_qr_check,
  user_account, user_playlist, playlist_track_all, song_url_v1, song_url
} = require('NeteaseCloudMusicApi');

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 3000;
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://lenudx.github.io')
  .split(',').map(v => v.trim()).filter(Boolean);

app.use(cors({
  origin(origin, cb) {
    // Capacitor Android serves the bundled app from this stable WebView origin.
    if (!origin || origin === 'https://localhost' || ALLOWED_ORIGINS.includes('*') || ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
    return cb(new Error('Origin not allowed'));
  },
  methods: ['GET','POST','OPTIONS'],
  allowedHeaders: ['Content-Type','X-HP-Session','Authorization','X-Admin-Secret'],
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


// ==================== Lifetime license system ====================
const DATABASE_URL = process.env.DATABASE_URL || '';
const NEON_AUTH_BASE_URL = String(process.env.NEON_AUTH_BASE_URL || '').replace(/\/+$/,'');
const LICENSE_HMAC_SECRET = process.env.LICENSE_HMAC_SECRET || '';
const ADMIN_SETUP_SECRET = process.env.ADMIN_SETUP_SECRET || '';
const db = DATABASE_URL ? new Pool({
  connectionString: DATABASE_URL,
  max: 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  ssl: { rejectUnauthorized: false }
}) : null;
const authOrigin = NEON_AUTH_BASE_URL ? new URL(NEON_AUTH_BASE_URL).origin : '';
const jwks = NEON_AUTH_BASE_URL ? createRemoteJWKSet(new URL(NEON_AUTH_BASE_URL + '/.well-known/jwks.json')) : null;
const authHits = new Map();

function rateLimit(bucket, max=30, windowMs=60000) {
  const now=Date.now(), key=bucket+':'+(arguments[3]||'');
  let item=authHits.get(key);
  if(!item||now-item.start>windowMs){item={start:now,count:0};authHits.set(key,item);}
  item.count++;
  return item.count<=max;
}
function guardRateLimit(bucket,max,windowMs) {
  return (req,res,next)=>{
    const ip=req.ip||req.socket.remoteAddress||'unknown';
    if(!rateLimit(bucket,max,windowMs,ip))return res.status(429).json({error:'请求过于频繁，请稍后再试。'});
    next();
  };
}
function licenseReady(res) {
  if(!db||!jwks||!LICENSE_HMAC_SECRET){res.status(503).json({error:'买断授权服务尚未完成服务器配置。'});return false;}
  return true;
}
async function requirePlayer(req,res,next) {
  if(!licenseReady(res))return;
  const match=String(req.get('Authorization')||'').match(/^Bearer\s+(.+)$/i);
  if(!match){res.status(401).json({error:'请先登录游戏账号。'});return;}
  try{
    const {payload}=await jwtVerify(match[1],jwks,{algorithms:['EdDSA'],issuer:authOrigin,audience:authOrigin});
    const userId=String(payload.sub||payload.id||'');
    if(!/^[0-9a-f-]{36}$/i.test(userId)){res.status(401).json({error:'登录凭证无效，请重新登录。'});return;}
    req.player={id:userId,email:String(payload.email||'')};
    next();
  }catch(_){res.status(401).json({error:'登录已过期，请重新登录。'});}
}
function requireAdmin(req,res,next) {
  if(!db||!LICENSE_HMAC_SECRET||!ADMIN_SETUP_SECRET){res.status(503).json({error:'管理员服务尚未配置。'});return;}
  const supplied=String(req.get('X-Admin-Secret')||'');
  const a=Buffer.from(supplied), b=Buffer.from(ADMIN_SETUP_SECRET);
  if(!supplied||a.length!==b.length||!crypto.timingSafeEqual(a,b)){res.status(401).json({error:'管理员密钥不正确。'});return;}
  next();
}
function hashLicense(code){
  const normalized=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(!/^[A-Z0-9]{24,64}$/.test(normalized))return null;
  return {normalized,hash:crypto.createHmac('sha256',LICENSE_HMAC_SECRET).update(normalized).digest('hex')};
}
app.get('/api/license/status',guardRateLimit('license-status',60,60000),requirePlayer,async(req,res)=>{
  try{
    const result=await db.query(
      "SELECT e.granted_at, e.entitlement_type, l.code_prefix FROM public.player_entitlements e JOIN public.license_keys l ON l.id=e.license_id WHERE e.user_id=$1 AND l.status='redeemed' LIMIT 1",
      [req.player.id]
    );
    const row=result.rows[0];
    res.json({ok:true,entitled:!!row,entitlement:row?{type:row.entitlement_type,grantedAt:row.granted_at,licensePrefix:row.code_prefix}:null});
  }catch(err){console.error('license status error',err.message);res.status(500).json({error:'暂时无法读取授权状态。'});}
});
app.post('/api/license/redeem',guardRateLimit('license-redeem',8,60000),requirePlayer,async(req,res)=>{
  const parsed=hashLicense(req.body&&req.body.code);
  if(!parsed)return res.status(400).json({error:'卡密格式不正确，请检查后重试。'});
  let client;
  try{
    client=await db.connect();
    await client.query('BEGIN');
    const existing=await client.query("SELECT 1 FROM public.player_entitlements WHERE user_id=$1",[req.player.id]);
    if(existing.rowCount){await client.query('ROLLBACK');return res.status(409).json({error:'这个账号已经拥有永久买断授权。'});}
    const claimed=await client.query(
      "UPDATE public.license_keys SET status='redeemed', redeemed_by=$2, redeemed_at=now() WHERE code_hash=$1 AND status='unused' RETURNING id",
      [parsed.hash,req.player.id]
    );
    if(!claimed.rowCount){await client.query('ROLLBACK');return res.status(400).json({error:'卡密无效、已兑换或已作废。'});}
    await client.query("INSERT INTO public.player_entitlements(user_id,license_id) VALUES($1,$2)",[req.player.id,claimed.rows[0].id]);
    await client.query('COMMIT');
    res.json({ok:true,entitled:true,message:'永久买断授权已绑定到当前账号。'});
  }catch(err){
    if(client)try{await client.query('ROLLBACK')}catch(_){}
    console.error('license redeem error',err.message);res.status(500).json({error:'兑换暂时失败，请稍后重试。'});
  }finally{if(client)client.release();}
});
app.post('/api/admin/licenses/generate',guardRateLimit('admin-generate',10,60000),requireAdmin,async(req,res)=>{
  const count=Math.max(1,Math.min(100,Number.parseInt(req.body&&req.body.count,10)||1));
  const note=String(req.body&&req.body.note||'').trim().slice(0,240);
  try{
    const generated=[];
    const client=await db.connect();
    try{
      await client.query('BEGIN');
      for(let i=0;i<count;i++){
        const raw=crypto.randomBytes(18).toString('hex').toUpperCase();
        const code=raw.match(/.{1,6}/g).join('-');
        const parsed=hashLicense(code);
        const result=await client.query(
          "INSERT INTO public.license_keys(code_hash,code_prefix,status,created_by,note) VALUES($1,$2,'unused','admin',$3) RETURNING id",
          [parsed.hash,parsed.normalized.slice(0,8),note]
        );
        generated.push({id:result.rows[0].id,code});
      }
      await client.query('COMMIT');
    }catch(err){await client.query('ROLLBACK');throw err;}
    finally{client.release();}
    res.json({ok:true,licenses:generated});
  }catch(err){console.error('license generate error',err.message);res.status(500).json({error:'生成卡密失败，请稍后重试。'});}
});
app.get('/api/admin/licenses',guardRateLimit('admin-list',60,60000),requireAdmin,async(req,res)=>{
  try{
    const limit=Math.max(1,Math.min(200,Number.parseInt(req.query.limit,10)||100));
    const result=await db.query(
      "SELECT id,code_prefix,status,created_at,created_by,note,redeemed_at,redeemed_by FROM public.license_keys ORDER BY created_at DESC LIMIT $1",
      [limit]
    );
    res.json({ok:true,licenses:result.rows});
  }catch(err){console.error('license list error',err.message);res.status(500).json({error:'读取卡密列表失败。'});}
});
app.post('/api/admin/licenses/:id/revoke',guardRateLimit('admin-revoke',20,60000),requireAdmin,async(req,res)=>{
  const id=String(req.params.id||'');
  if(!/^[0-9a-f-]{36}$/i.test(id))return res.status(400).json({error:'卡密编号不正确。'});
  try{
    const result=await db.query(
      "UPDATE public.license_keys SET status='revoked',revoked_at=now() WHERE id=$1 AND status='unused' RETURNING id",
      [id]
    );
    if(!result.rowCount)return res.status(409).json({error:'只能作废尚未兑换的卡密。'});
    res.json({ok:true});
  }catch(err){console.error('license revoke error',err.message);res.status(500).json({error:'作废卡密失败。'});}
});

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
  if(!/^\d+$/.test(id))return res.status(400).json({error:'歌曲 ID 不正确。'});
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
