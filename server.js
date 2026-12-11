/**
 * Hogwarts Game · NetEase Cloud Music bridge
 * 网易云 Cookie 仅保存在服务进程内存，绝不返回浏览器或写入仓库。
 */
const express = require('express');
const cors = require('cors');
const NeteaseCloudMusicApi = require('NeteaseCloudMusicApi');
const crypto = require('crypto');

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

function getSession(req, res) {
  const id = String(req.get('X-HP-Session') || '').trim();
  if (!/^[a-zA-Z0-9_-]{20,100}$/.test(id)) {
    res.status(400).json({error:'缺少有效的游戏音乐会话标识。'});
    return null;
  }
  let s = sessions.get(id);
  if (!s) { s = { createdAt:Date.now(), touchedAt:Date.now(), cookie:'', uid:null, nickname:'' }; sessions.set(id,s); }
  s.touchedAt = Date.now();
  return {id, data:s};
}

function apiUrl(path, params={}) {
  const u = new URL('http://127.0.0.1:' + PORT + '/ncm' + path);
  for (const [k,v] of Object.entries(params)) if (v !== undefined && v !== null) u.searchParams.set(k,String(v));
  u.searchParams.set('timestamp',String(Date.now()));
  return u.toString();
}
async function ncm(path, params={}) {
  const response = await fetch(apiUrl(path,params), {headers:{'Accept':'application/json'}});
  const raw = await response.text();
  let data;
  try { data = JSON.parse(raw); } catch { throw new Error('网易云接口返回了无法识别的数据。'); }
  if (!response.ok) throw new Error('网易云接口暂时不可用（HTTP ' + response.status + '）。');
  return data;
}
function requireLogin(session, res) {
  if (!session.data.cookie) { res.status(401).json({error:'请先扫码登录网易云音乐。'}); return false; }
  return true;
}
function safeMessage(err) {
  return String(err && err.message || '服务暂时不可用').slice(0,240);
}

app.get('/api/health', (_req,res) => res.json({ok:true,service:'hogwarts-music-bridge',version:1}));
app.post('/api/login/qr', async (req,res) => {
  const session = getSession(req,res); if (!session) return;
  try {
    const keyData = await ncm('/login/qr/key');
    const key = keyData && keyData.data && keyData.data.unikey;
    if (!key) return res.status(502).json({error:'网易云没有返回二维码密钥，请稍后重试。'});
    const qrData = await ncm('/login/qr/create',{key,qrimg:'true'});
    const payload = qrData && qrData.data || {};
    qrJobs.set(session.id,{key,createdAt:Date.now()});
    res.json({ok:true,qrimg:payload.qrimg || '',qrurl:payload.qrurl || ('https://music.163.com/login?codekey='+encodeURIComponent(key))});
  } catch(err) { res.status(502).json({error:safeMessage(err)}); }
});
app.get('/api/login/status', async (req,res) => {
  const session = getSession(req,res); if (!session) return;
  const job = qrJobs.get(session.id);
  if (!job) return res.json({code:0,status:'idle',message:'请先生成二维码。'});
  if (Date.now()-job.createdAt > 5*60*1000) { qrJobs.delete(session.id); return res.json({code:800,status:'expired',message:'二维码已过期，请重新生成。'}); }
  try {
    const result = await ncm('/login/qr/check',{key:job.key,noCookie:'true'});
    const code = Number(result.code || (result.data && result.data.code) || 0);
    if (code === 803) {
      const cookie = result.cookie || (result.data && result.data.cookie) || '';
      if (cookie) {
        session.data.cookie = cookie;
        qrJobs.delete(session.id);
        const account = await ncm('/user/account',{cookie});
        const profile = account.profile || (account.account && account.account.profile) || {};
        session.data.uid = profile.userId || (account.account && account.account.id) || null;
        session.data.nickname = profile.nickname || '';
        return res.json({code:803,status:'logged_in',nickname:session.data.nickname,uid:session.data.uid});
      }
    }
    const messages = {800:'二维码已过期，请重新生成。',801:'等待使用网易云音乐扫码。',802:'已扫码，请在手机上确认登录。'};
    res.json({code,status:code===800?'expired':code===802?'scanned':'waiting',message:messages[code] || '正在确认登录状态…'});
  } catch(err) { res.status(502).json({error:safeMessage(err)}); }
});
app.get('/api/playlists', async (req,res) => {
  const session = getSession(req,res); if (!session || !requireLogin(session,res)) return;
  try {
    const account = await ncm('/user/account',{cookie:session.data.cookie});
    const profile = account.profile || (account.account && account.account.profile) || {};
    const uid = session.data.uid || profile.userId || (account.account && account.account.id);
    if (!uid) return res.status(502).json({error:'无法读取网易云账号 UID，请重新扫码登录。'});
    session.data.uid = uid;
    session.data.nickname = profile.nickname || session.data.nickname || '';
    const data = await ncm('/user/playlist',{uid,limit:100,offset:0,cookie:session.data.cookie});
    const playlists = (data.playlist || []).map(p => ({
      id:String(p.id),name:p.name,cover:p.coverImgUrl || '',trackCount:p.trackCount || 0,
      creator:(p.creator && p.creator.nickname) || '',subscribed:!!p.subscribed
    }));
    res.json({ok:true,nickname:session.data.nickname,playlists});
  } catch(err) { res.status(502).json({error:safeMessage(err)}); }
});
app.get('/api/playlist/:id/tracks', async (req,res) => {
  const session = getSession(req,res); if (!session || !requireLogin(session,res)) return;
  const id = String(req.params.id || '');
  if (!/^\d+$/.test(id)) return res.status(400).json({error:'歌单 ID 不正确。'});
  try {
    const data = await ncm('/playlist/track/all',{id,limit:500,offset:0,cookie:session.data.cookie});
    const tracks = (data.songs || []).map(song => ({
      id:String(song.id),name:song.name,
      artist:(song.ar || song.artists || []).map(a=>a.name).join(' / '),
      album:(song.al && song.al.name) || (song.album && song.album.name) || '',
      duration:song.dt || song.duration || 0,
      cover:(song.al && song.al.picUrl) || '',
      url:'https://music.163.com/#/song?id='+song.id
    }));
    res.json({ok:true,tracks,returned:tracks.length,more:!!data.more});
  } catch(err) { res.status(502).json({error:safeMessage(err)}); }
});
app.post('/api/logout', (req,res) => {
  const id = String(req.get('X-HP-Session') || '').trim();
  if (id) { sessions.delete(id); qrJobs.delete(id); }
  res.json({ok:true});
});

// Package middleware exposes the upstream NetEase API only on the private loopback path.
app.use('/ncm', NeteaseCloudMusicApi);
app.get('/', (_req,res)=>res.type('text').send('Hogwarts Music Bridge is running.'));
setInterval(() => {
  const now=Date.now();
  for (const [id,s] of sessions) if (now-s.touchedAt>SESSION_TTL) { sessions.delete(id); qrJobs.delete(id); }
}, 30*60*1000).unref();

app.listen(PORT,'0.0.0.0',()=>console.log('Hogwarts Music Bridge listening on '+PORT));
