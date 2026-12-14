(function(){
'use strict';
var DB_NAME='arcanova_conversation_archive', DB_VERSION=1, CHUNK_SIZE=50, dbPromise=null, writeQueue=Promise.resolve(), cache=Object.create(null);
function openDB(){
 if(dbPromise)return dbPromise;
 dbPromise=new Promise(function(resolve,reject){
  if(!('indexedDB' in window)){reject(new Error('浏览器不支持 IndexedDB'));return;}
  var req=indexedDB.open(DB_NAME,DB_VERSION);
  req.onupgradeneeded=function(){
   var db=req.result;
   if(!db.objectStoreNames.contains('chunks'))db.createObjectStore('chunks',{keyPath:'id'});
   if(!db.objectStoreNames.contains('meta'))db.createObjectStore('meta',{keyPath:'id'});
  };
  req.onsuccess=function(){resolve(req.result);};
  req.onerror=function(){reject(req.error||new Error('IndexedDB 打开失败'));};
  req.onblocked=function(){reject(new Error('IndexedDB 正被其他页面占用'));};
 });
 return dbPromise;
}
function done(tx){return new Promise(function(resolve,reject){tx.oncomplete=resolve;tx.onerror=function(){reject(tx.error||new Error('IndexedDB 事务失败'));};tx.onabort=function(){reject(tx.error||new Error('IndexedDB 事务中止'));};});}
async function readBucket(bucket){
 var db=await openDB(), tx=db.transaction(['chunks','meta'],'readonly'), completed=done(tx), ms=tx.objectStore('meta'), cs=tx.objectStore('chunks');
 var meta=await new Promise(function(resolve,reject){var r=ms.get(bucket);r.onsuccess=function(){resolve(r.result||null);};r.onerror=function(){reject(r.error);};});
 if(!meta){await completed;return null;}
 var all=await new Promise(function(resolve,reject){var r=cs.getAll();r.onsuccess=function(){resolve(r.result||[]);};r.onerror=function(){reject(r.error);};});
 await completed;
 var rows=all.filter(function(x){return x.bucket===bucket;}).sort(function(a,b){return a.index-b.index;});
 var entries=[];rows.forEach(function(x){if(Array.isArray(x.entries))entries=entries.concat(x.entries);});
 if(entries.length!==meta.count)throw new Error('归档校验失败：记录数量不一致');
 cache[bucket]=JSON.parse(JSON.stringify(entries));
 return entries;
}
async function writeBucket(bucket,entries){
 var db=await openDB(), safe=Array.isArray(entries)?entries:[], chunks=[];
 for(var i=0;i<safe.length;i+=CHUNK_SIZE)chunks.push({id:bucket+'::'+(i/CHUNK_SIZE),bucket:bucket,index:i/CHUNK_SIZE,entries:safe.slice(i,i+CHUNK_SIZE)});
 var tx=db.transaction(['chunks','meta'],'readwrite'), completed=done(tx), cs=tx.objectStore('chunks'), ms=tx.objectStore('meta');
 var req=cs.getAll();
 req.onsuccess=function(){
  (req.result||[]).forEach(function(x){if(x.bucket===bucket)cs.delete(x.id);});
  chunks.forEach(function(x){cs.put(x);});
  ms.put({id:bucket,count:safe.length,chunkCount:chunks.length,updatedAt:Date.now(),version:1});
 };
 await completed;
 var check=await readBucket(bucket);
 if(!check||check.length!==safe.length)throw new Error('归档写入后校验失败');
 return check.length;
}
async function writeBucketIncremental(bucket,entries){
 var previous=cache[bucket];
 if(!Array.isArray(previous))return writeBucket(bucket,entries);
 var safe=Array.isArray(entries)?entries:[], oldCount=Math.ceil(previous.length/CHUNK_SIZE), newCount=Math.ceil(safe.length/CHUNK_SIZE), changed=[];
 for(var i=0;i<newCount;i++){
  var nextPart=safe.slice(i*CHUNK_SIZE,(i+1)*CHUNK_SIZE);
  var oldPart=previous.slice(i*CHUNK_SIZE,(i+1)*CHUNK_SIZE);
  if(JSON.stringify(nextPart)!==JSON.stringify(oldPart))changed.push({id:bucket+'::'+i,bucket:bucket,index:i,entries:nextPart});
 }
 var db=await openDB(),tx=db.transaction(['chunks','meta'],'readwrite'),completed=done(tx),cs=tx.objectStore('chunks'),ms=tx.objectStore('meta');
 changed.forEach(function(x){cs.put(x);});
 for(var j=newCount;j<oldCount;j++)cs.delete(bucket+'::'+j);
 ms.put({id:bucket,count:safe.length,chunkCount:newCount,updatedAt:Date.now(),version:1});
 await completed;
 cache[bucket]=JSON.parse(JSON.stringify(safe));
 return safe.length;
}
function enqueue(bucket,entries){
 var copy=Array.isArray(entries)?JSON.parse(JSON.stringify(entries)):[];
 writeQueue=writeQueue.catch(function(){ }).then(function(){return writeBucketIncremental(bucket,copy);});
 return writeQueue;
}
function ownerKey(owner){return 'active:'+String(owner||'default');}
async function init(owner,legacy){
 var bucket=ownerKey(owner);
 try{
  var current=await readBucket(bucket);
  if(current){try{var old=JSON.parse(localStorage.getItem('hp_display')||'null');if(Array.isArray(old)&&JSON.stringify(old)===JSON.stringify(current))localStorage.removeItem('hp_display');}catch(_){}return {entries:current,mode:'indexeddb',migrated:false};}
  var source=Array.isArray(legacy)?legacy:[];
  await enqueue(bucket,source);
  var verify=await readBucket(bucket);
  if(!verify||JSON.stringify(verify)!==JSON.stringify(source))throw new Error('旧聊天记录迁移校验不一致');
  try{localStorage.removeItem('hp_display');}catch(_){}
  return {entries:verify,mode:'indexeddb',migrated:source.length>0};
 }catch(error){
  console.warn('[Arcanova Archive] init fallback:',error);
  return {entries:Array.isArray(legacy)?legacy:[],mode:'localstorage',migrated:false,error:error.message||String(error)};
 }
}
function save(owner,entries){return enqueue(ownerKey(owner),entries);}
function clear(owner){
 var bucket=ownerKey(owner);
 writeQueue=writeQueue.catch(function(){ }).then(async function(){
  var db=await openDB(),tx=db.transaction(['chunks','meta'],'readwrite'),completed=done(tx),cs=tx.objectStore('chunks'),ms=tx.objectStore('meta'),req=cs.getAll();
  req.onsuccess=function(){(req.result||[]).forEach(function(x){if(x.bucket===bucket)cs.delete(x.id);});ms.delete(bucket);};
  await completed;delete cache[bucket];return true;
 });
 return writeQueue;
}
function saveSnapshot(id,entries){return enqueue('snapshot:'+String(id),entries);}
async function loadSnapshot(id){return await readBucket('snapshot:'+String(id));}
async function removeSnapshot(id){
 var bucket='snapshot:'+String(id),db=await openDB(),tx=db.transaction(['chunks','meta'],'readwrite'),completed=done(tx),cs=tx.objectStore('chunks'),ms=tx.objectStore('meta'),req=cs.getAll();
 req.onsuccess=function(){(req.result||[]).forEach(function(x){if(x.bucket===bucket)cs.delete(x.id);});ms.delete(bucket);};
 await completed;delete cache[bucket];return true;
}
window.ArcanovaArchive={init:init,save:save,clear:clear,saveSnapshot:saveSnapshot,loadSnapshot:loadSnapshot,removeSnapshot:removeSnapshot,chunkSize:CHUNK_SIZE};
})();