const EV_URL='https://vcsbvmatfwladerlmqoe.supabase.co/rest/v1/lesson_events',SB_KEY='sb_publishable_ZWbTlSNWe2DoVcG0Ib4BMg_92JCssch';
const LESSON=(function(){var m=location.pathname.match(/lesson(\d+)/);if(m)return parseInt(m[1],10);var r=location.pathname.match(/rev(\d+)/);if(r)return 100+parseInt(r[1],10);return 0;})();
const M6TP={101:{m:['قابلية القسمة','قابلية القسمة','قابلية القسمة','قابلية القسمة','الأعداد الأولية','الأعداد الأولية','تحليل العدد لعوامله الأولية','الأعداد الأولية','ع.م.أ','م.م.أ','ع.م.أ','م.م.أ','ع.م.أ','م.م.أ','ع.م.أ','ع.م.أ','ع.م.أ','م.م.أ','ع.م.أ','م.م.أ'],n:['قابلية القسمة','الأعداد الأولية','تحليل العدد لعوامله الأولية','ع.م.أ','م.م.أ','ع.م.أ']},
 102:{m:['معنى العدد النسبي','معنى العدد النسبي','خط الأعداد','مقارنة الأعداد النسبية','مقارنة الأعداد النسبية','القيمة المطلقة','القيمة المطلقة','القيمة المطلقة','القيمة المطلقة','معنى العدد النسبي','الأعداد المتكافئة','أبسط صورة','ترتيب الأعداد النسبية','مقارنة الأعداد النسبية','القيمة المطلقة','خط الأعداد','خط الأعداد','معنى العدد النسبي','مقارنة الأعداد النسبية','مقارنة الأعداد النسبية'],n:['معنى العدد النسبي','القيمة المطلقة','مقارنة الأعداد النسبية','خط الأعداد','ترتيب الأعداد النسبية','مقارنة الأعداد النسبية']},
 103:{m:['المقادير الجبرية','المقادير الجبرية','حدود المقدار','المعاملات','المعاملات','الحدود المتشابهة','كتابة العبارات','كتابة العبارات','كتابة العبارات','التكافؤ','ترتيب العمليات','ترتيب العمليات','ترتيب العمليات','التعويض','التعويض','التعويض','التوزيع','التكافؤ','التكافؤ','التكافؤ'],n:['المقادير الجبرية','الحدود المتشابهة','التعويض','التوزيع','كتابة العبارات','التكافؤ']},
 104:{m:['معنى المعادلة','حل المعادلات','حل المعادلات','حل المعادلات','حل المعادلات','حل المعادلات','حل المعادلات','حل المعادلات','رموز المتباينات','رموز المتباينات','معنى المتباينة','تمثيل المتباينة على خط الأعداد','تمثيل المتباينة على خط الأعداد','المتباينات','المتباينات','الحدود المتشابهة','التحقق من الحل','حل المعادلات','حل المعادلات','مجموعة الحل'],n:['كتابة المعادلة','كتابة المعادلة','حل المعادلات','حل المعادلات','حل المعادلات','رموز المتباينات']},
 105:{m:['المتغير المستقل والتابع','المتغير المستقل والتابع','المتغير المستقل والتابع','القواعد والمعادلات','القواعد والمعادلات','القواعد والمعادلات','التعويض في المعادلة','المتغير المستقل والتابع','المتغير المستقل والتابع','التعويض في المعادلة','القواعد والمعادلات','القواعد والمعادلات','التعويض في المعادلة','القواعد والمعادلات','الرسم البياني','القواعد والمعادلات','التعويض في المعادلة','كتابة العبارات','استخراج القاعدة من جدول','الرسم البياني'],n:['القواعد والمعادلات','القواعد والمعادلات','القواعد والمعادلات','استخراج القاعدة من جدول','قراءة النقاط','التعويض في المعادلة']},
 106:{m:['السؤال الإحصائي','السؤال الإحصائي','أنواع البيانات','أنواع البيانات','التمثيل بالنقاط','المدرج التكراري','المدرج التكراري','التمثيل بالأعمدة','المدرج التكراري','التمثيل بالنقاط','المدرج التكراري','الوسيط','الوسيط','المخطط الصندوقي','ملخص الأعداد الخمسة','الربيعيات','الربيعيات','اختيار التمثيل المناسب','اختيار التمثيل المناسب','المدرج التكراري'],n:['الوسيط','المدى','المدرج التكراري','المخطط الصندوقي','التمثيل بالنقاط','المدرج التكراري']},
 107:{m:['المتوسط','المتوسط','المتوسط','المتوسط','الوسيط','المنوال','القيمة المتطرفة','المدى','الوسيط','التمثيل بالنقاط','المتوسط','الوسيط','المتوسط','المدى','المتوسط','القيمة المتطرفة','التشتت','اختيار المقياس المناسب','المدى','المدى'],n:['المتوسط','المنوال','الوسيط','المدى','المنوال','المتوسط']}};
function evSend(o){if(!LESSON)return;o.student='ساره';o.lesson=LESSON;var q=[];try{q=JSON.parse(localStorage.getItem('m6_e')||'[]')}catch(e){}q.push(o);try{localStorage.setItem('m6_e',JSON.stringify(q.slice(-200)))}catch(e){}evFlush();}
var _m6busy=0;
function m6warn(msg,on){
 try{
  var d=document.getElementById('m6warn');
  if(!on){if(d&&d.parentNode)d.parentNode.removeChild(d);return;}
  if(!d){d=document.createElement('div');d.id='m6warn';
   d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99;background:#fff3cd;color:#7a5b00;border:2px solid #ffd23f;border-radius:14px;padding:8px 12px;font:15px Tahoma,Arial;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.15)';
   document.body.appendChild(d);}
  d.textContent=msg;
 }catch(e){}
}
function evQueue(){try{return JSON.parse(localStorage.getItem('m6_e')||'[]')}catch(e){return []}}
function evSet(a){try{if(a.length)localStorage.setItem('m6_e',JSON.stringify(a));else localStorage.removeItem('m6_e')}catch(e){}}
function evFlush(){
 if(_m6busy)return;
 var q=evQueue();
 if(!q.length){m6warn('',false);return;}
 var next=0;try{next=+(localStorage.getItem('m6_e_next')||0)}catch(e){}
 if(next>Date.now())return;
 var batch=q.slice(0,20);_m6busy=1;
 fetch(EV_URL,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,Prefer:'return=minimal'},body:JSON.stringify(batch)})
  .then(function(r){
   _m6busy=0;
   if(r.ok){
    try{localStorage.removeItem('m6_e_try');localStorage.removeItem('m6_e_next');}catch(e){}
    evSet(evQueue().slice(batch.length));m6warn('',false);
    if(evQueue().length)setTimeout(evFlush,300);
    return;
   }
   if(r.status===409){evSet(evQueue().slice(batch.length));return;}
   if(r.status===400||r.status===422){
    /* one rejected row must not block the queue: retry row by row, drop what the server refuses */
    var left=batch.slice(),dropped=0;
    (function step(){
     if(!left.length){
      try{localStorage.removeItem('m6_e_try');localStorage.removeItem('m6_e_next');}catch(e){}
      m6warn(dropped?('النتيجة محفوظة على التليفون · '+dropped+' سجل اترفض من السيرفر'):'',!!dropped);
      if(evQueue().length)setTimeout(evFlush,300);
      return;
     }
     var it=left.shift();
     fetch(EV_URL,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,Prefer:'return=minimal'},body:JSON.stringify([it])})
      .then(function(rr){
       if(!(rr.ok||rr.status===409)){dropped++;try{console.warn('[m6] row dropped',rr.status,JSON.stringify(it).slice(0,200));}catch(e){}}
       var cur=evQueue(),k=-1;for(var z=0;z<cur.length;z++){if(JSON.stringify(cur[z])===JSON.stringify(it)){k=z;break;}}
       if(k>=0){cur.splice(k,1);evSet(cur);}
       step();
      })
      .catch(function(){});
    })();
    return;
   }
   var tries=0;try{tries=+(localStorage.getItem('m6_e_try')||0)}catch(e){}
   tries++;
   try{localStorage.setItem('m6_e_try',String(tries));localStorage.setItem('m6_e_next',String(Date.now()+Math.min(600000,60000*tries)));}catch(e){}
   m6warn('النتيجة محفوظة على التليفون وهتتبعت لوحدها · تعذّر الإرسال ('+r.status+')',true);
   try{console.warn('[m6] send rejected',r.status,r.statusText);r.text().then(function(t){console.warn('[m6] body',String(t).slice(0,300));}).catch(function(){});}catch(e){}
  })
  .catch(function(){_m6busy=0;});
}
window.addEventListener('online',function(){try{localStorage.removeItem('m6_e_next');}catch(e){}evFlush();});
window.addEventListener('load',function(){setTimeout(evFlush,1500);});
window.onQuizDone=function(label,score,total,missed,secs){evSend({event:'quiz',score:score,total:total,missed:(missed||[]).join(',').slice(0,200),seconds:secs});};
if(LESSON)evSend({event:'opened'});
document.addEventListener('DOMContentLoaded',function(){
 var v=document.getElementById('vid');if(!v)return;
 var best=0,sent=0;
 v.addEventListener('timeupdate',function(){if(v.duration>0){var p=Math.min(100,Math.round(v.currentTime/v.duration*100));if(p>best)best=p;}});
 function flush(){if(best>=sent+10){sent=best;evSend({event:'video',percent:best});}}
 v.addEventListener('pause',flush);v.addEventListener('ended',function(){best=100;flush();});
 document.addEventListener('visibilitychange',function(){if(document.hidden)flush();});
 window.addEventListener('pagehide',flush);
});
const AR='٠١٢٣٤٥٦٧٨٩';
const ar=s=>String(s).replace(/\d/g,d=>AR[d]);
const en=s=>String(s).replace(/[٠-٩]/g,d=>AR.indexOf(d)).replace(/[^\d]/g,'');
function guide(mood){
 const O='#2b2350',skin='#ffd9b3',hair='#4a2c1a';
 const arms=mood==='cheer'
  ?`<path d="M34 104 L14 72" stroke="${skin}" stroke-width="10" stroke-linecap="round"/><path d="M86 104 L106 72" stroke="${skin}" stroke-width="10" stroke-linecap="round"/><circle cx="13" cy="70" r="7" fill="${skin}"/><circle cx="107" cy="70" r="7" fill="${skin}"/>`
  :mood==='think'
  ?`<path d="M86 106 L80 86" stroke="${skin}" stroke-width="10" stroke-linecap="round"/><circle cx="78" cy="82" r="7" fill="${skin}"/>`
  :`<path d="M34 106 L26 96" stroke="${skin}" stroke-width="10" stroke-linecap="round"/><path d="M86 106 L98 94" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>`;
 const mouth=mood==='cheer'?`<path d="M47 70 Q60 92 73 70Z" fill="#c0392b" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`
  :mood==='think'?`<path d="M52 77 Q60 73 68 78" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`
  :mood==='sad'?`<path d="M50 80 Q60 71 70 80" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`
  :`<path d="M48 72 Q60 86 72 72" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`;
 const brow=mood==='think'?`<path d="M42 49 L54 51 M66 46 L78 43" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`:mood==='sad'?`<path d="M42 50 L54 46 M66 46 L78 50" stroke="${O}" stroke-width="3" stroke-linecap="round"/>`:'';
 const extra=mood==='think'?`<text x="96" y="30" font-size="30" font-weight="800" fill="#e5484d" font-family="Arial">?</text>`:mood==='sad'?`<path d="M90 56 Q94 64 90 68 Q86 64 90 56Z" fill="#6ec1ff"/>`:'';
 return `<svg viewBox="0 0 120 120" aria-hidden="true">
 <circle cx="60" cy="106" r="0"/>${arms}
 <path d="M28 120 Q28 94 60 94 Q92 94 92 120Z" fill="#6c4bd8" stroke="${O}" stroke-width="3"/>
 <path d="M52 96 L60 106 L68 96" fill="#fff" stroke="${O}" stroke-width="2"/>
 <circle cx="26" cy="36" r="13" fill="${hair}" stroke="${O}" stroke-width="3"/><circle cx="94" cy="36" r="13" fill="${hair}" stroke="${O}" stroke-width="3"/>
 <circle cx="60" cy="62" r="36" fill="${skin}" stroke="${O}" stroke-width="3"/>
 <path d="M24 60 A36 36 0 0 1 96 60 Q84 38 60 42 Q36 38 24 60Z" fill="${hair}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
 <ellipse cx="46" cy="60" rx="7" ry="8" fill="#fff" stroke="${O}" stroke-width="2.5"/><ellipse cx="74" cy="60" rx="7" ry="8" fill="#fff" stroke="${O}" stroke-width="2.5"/>
 <circle cx="47" cy="61" r="4" fill="${O}"/><circle cx="73" cy="61" r="4" fill="${O}"/><circle cx="48.5" cy="59" r="1.5" fill="#fff"/><circle cx="74.5" cy="59" r="1.5" fill="#fff"/>
 ${brow}<circle cx="38" cy="73" r="5" fill="#ff9aa8" opacity=".7"/><circle cx="82" cy="73" r="5" fill="#ff9aa8" opacity=".7"/>
 ${mouth}${extra}</svg>`;
}
function say(id,mood,html){document.getElementById(id).innerHTML=guide(mood)+`<div class="bub">${html}</div>`;}

function monster(n,c){
 const O='#2b2350';
 return `<svg viewBox="0 0 80 90" aria-hidden="true">
 <path d="M26 20 L20 6 M54 20 L60 6" stroke="${O}" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="6" r="4" fill="#ffd23f" stroke="${O}" stroke-width="2"/><circle cx="60" cy="6" r="4" fill="#ffd23f" stroke="${O}" stroke-width="2"/>
 <ellipse cx="28" cy="82" rx="10" ry="6" fill="${O}"/><ellipse cx="52" cy="82" rx="10" ry="6" fill="${O}"/>
 <path d="M8 56 L2 66 M72 56 L78 66" stroke="${O}" stroke-width="4" stroke-linecap="round"/>
 <rect x="8" y="16" width="64" height="66" rx="30" fill="${c}" stroke="${O}" stroke-width="3"/>
 <circle cx="30" cy="36" r="8" fill="#fff" stroke="${O}" stroke-width="2.5"/><circle cx="50" cy="36" r="8" fill="#fff" stroke="${O}" stroke-width="2.5"/>
 <circle cx="31" cy="37" r="3.5" fill="${O}"/><circle cx="49" cy="37" r="3.5" fill="${O}"/>
 <path d="M32 48 Q40 56 48 48" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
 <circle cx="40" cy="68" r="12" fill="#fff" stroke="${O}" stroke-width="2.5"/>
 <text x="40" y="75" text-anchor="middle" font-size="19" font-weight="800" fill="${O}" font-family="Arial,Tahoma">${ar(n)}</text></svg>`;
}


function star(on){return `<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="${on?'#ffc42e':'#e6e0f5'}" stroke="#2b2350" stroke-width="1.3" stroke-linejoin="round"/></svg>`;}
function isPrime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i==0)return false;return true;}
function factorize(n){const f=[];let m=n;for(let p=2;p*p<=m;p++){while(m%p==0){f.push(p);m=m/p;}}if(m>1)f.push(m);return f;}
const sup='⁰¹²³⁴⁵⁶⁷⁸⁹';const supn=k=>String(k).split('').map(d=>sup[d]).join('');
function expForm(f){const c={};f.forEach(p=>c[p]=(c[p]||0)+1);return Object.keys(c).map(p=>ar(p)+(c[p]>1?supn(c[p]):'')).join(' × ');}
function facs(n){const r=[];for(let i=1;i<=n;i++)if(n%i==0)r.push(i);return r;}
function gcd(a,b){while(b){[a,b]=[b,a%b];}return a;}
const tx=e=>e.textContent.replace(/[\u2066\u2069]/g,'');
function lcm(a,b){return a/gcd(a,b)*b;}
function mults(n,k){const r=[];for(let i=1;i<=k;i++)r.push(n*i);return r;}
const norm=s=>String(s).replace(/[\u2066\u2069]/g,'').replace(/[٠-٩]/g,d=>AR.indexOf(d)).replace(/٫/g,'.').replace(/[\s،,]/g,'').replace(/[×x]/g,'*');
function isoMath(v){return String(v).replace(/[0-9\u0660-\u0669xXyYtTpP\u00b2\u00b3()+\-\u2212\u00d7\u00f7=\/,.\u060c\u061f\s]+/g,m=>/[0-9\u0660-\u0669]/.test(m)?'\u2066'+m+'\u2069':m);}
(function(){const st=document.createElement('style');st.textContent=`
.tfb{display:flex;gap:10px}.tfb button{flex:1;background:#f2eeff;color:#2b2350;box-shadow:0 4px 0 #cfc3f7}
.tfb button.right{background:#bff0d8;box-shadow:0 4px 0 #1fa971}.tfb button.wrong{background:#ffc9c9;box-shadow:0 4px 0 #e5484d}
.numrow{display:flex;gap:10px;margin:10px 0}.numrow input{flex:1}
.ordpool,.ordsel{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0;min-height:56px}
.ordsel{background:#f2eeff;border-radius:16px;padding:8px;border:3px dashed #cfc3f7}
.ordpool button,.ordsel span{min-width:60px;font-size:24px}
.ordsel span{display:inline-block;background:#fff;border:3px solid #2b2350;border-radius:14px;padding:4px 12px;font-weight:800;text-align:center}
.hq{background:#ffd23f;color:#2b2350;border-radius:10px;padding:2px 10px;font-weight:700;font-size:17px;display:inline-block;margin-bottom:4px}
.minis{border:3px solid #6c4bd8}
.scorecard{background:#fff;border:3px solid #2b2350;border-radius:22px;padding:14px;text-align:center;margin:14px 0;box-shadow:0 6px 0 #cfc3f7}
.bigscore{font-size:36px;font-weight:900;color:#2b2350;line-height:1.2}
.pct{font-size:22px;font-weight:800;color:#6c4bd8;margin-top:2px}
.tpbox{border-radius:18px;padding:10px 14px;margin:12px 0;border:3px solid}
.tpbox.ok{border-color:#1fa971;background:#effaf4}
.tpbox.no{border-color:#e5484d;background:#fff2f2}
.tpbox h3{margin:4px 0 8px;font-size:19px}
.tpbox ul{list-style:none;padding:0;margin:0}
.tpbox li{display:flex;justify-content:space-between;gap:10px;padding:6px 2px;border-bottom:1px dashed #d9d2ef;font-size:17px}
.tpbox li:last-child{border-bottom:0}
`;document.head.appendChild(st);})();
function quiz(boxId,Q,opt){
 opt=opt||{};const key=opt.key,label=opt.label||'';
 const box=document.getElementById(boxId);
 const P=boxId+'_';
 let qi=0,score=0,done=0,missed=[],t0=Date.now();
 const shuffle=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
 const best=()=>{try{return +(localStorage.getItem(key)||0)}catch(e){return 0}};
 function setBar(){const pb=document.getElementById('pb');if(pb)pb.style.width=(qi/Q.length*100)+'%';const pc=document.getElementById('pc');if(pc&&opt.main)pc.innerHTML=star(true)+ar(best());}
 function lvl(q){return q.lv?`<b class="lvl l${q.lv=='سهل'?1:q.lv=='متوسط'?2:3}">${q.lv}</b>`:'';}
 function finish(){
  const n=score>=Q.length*0.8?3:score>=Q.length*0.6?2:1;
  if(score>best()){try{localStorage.setItem(key,score)}catch(e){}}
  try{window.onQuizDone&&window.onQuizDone(label,score,Q.length,missed.slice(),Math.round((Date.now()-t0)/1000));}catch(e){}
  setBar();
  const hi=score>=Q.length*0.8;
  const secs=Math.round((Date.now()-t0)/1000);
  const wrongHtml=missed.map(function(nn){var q=Q[nn-1]||{};var ans=Array.isArray(q.a)?q.a[0]:(q.a===true?'صح':q.a===false?'خطأ':(q.a==null?'':q.a));return '<li data-k="'+m6k(q.q,q.a)+'"><b>سؤال '+ar(nn)+'</b><div class="wq">'+isoMath(q.q||'')+'</div><div class="wa">الإجابة الصحيحة: '+isoMath(String(ans))+'</div><div class="we">'+isoMath(q.e||'')+'</div></li>';}).join('');
  try{m6save({t:new Date().toISOString(),lesson:(typeof LESSON!=='undefined'?LESSON:''),key:key||'',label:label||'',score:score,total:Q.length,missed:missed.slice(),secs:secs});}catch(e){}
  const pct=Math.round(score/Q.length*100);
  const tps=(opt.tp||((typeof M6TP!=='undefined'&&M6TP[LESSON]&&M6TP[LESSON][opt.main?'m':'n'])||[]));
  const stat={},order=[];
  for(let ti=0;ti<Q.length;ti++){const tt=tps[ti];if(!tt)continue;if(!stat[tt]){stat[tt]={ok:0,n:0};order.push(tt);}stat[tt].n++;if(missed.indexOf(ti+1)<0)stat[tt].ok++;}
  const trows=order.map(function(tt){return {t:tt,ok:stat[tt].ok,n:stat[tt].n};});
  const strong=trows.filter(function(x){return x.ok===x.n;});
  const weak=trows.filter(function(x){return x.ok<x.n;}).sort(function(a,b){return a.ok/a.n-b.ok/b.n;});
  const trow=function(x){return `<li><b>${x.t}</b><span>${ar(x.ok)} من ${ar(x.n)} · ${ar(Math.round(x.ok/x.n*100))}٪</span></li>`;};
  const tpHtml=trows.length
   ? ((strong.length?`<div class="tpbox ok"><h3>نقاط قوتك</h3><ul>${strong.map(trow).join('')}</ul></div>`:'')
     +(weak.length?`<div class="tpbox no"><h3>محتاجة تشتغلي عليها</h3><ul>${weak.map(trow).join('')}</ul></div>`:`<div class="tpbox ok"><h3>كله صح — مفيش نقطة ضعف!</h3></div>`))
   : '';
  box.innerHTML=`<div class="scorecard"><div class="bigscore">${ar(score)} من ${ar(Q.length)}</div><div class="pct">${ar(pct)}٪</div><div class="starsvg">${[1,2,3].map(i=>star(i<=n)).join('')}</div><p class="center"><small>الوقت ${ar(secs)} ثانية · النتيجة اتحفظت في «نتائج سارة»</small></p></div>`
   +`<div class="say">${guide(hi?'cheer':score>=Q.length*0.6?'happy':'sad')}<div class="bub">${hi?'برافو! شاطرة جدًا!':score>=Q.length*0.6?'حلو أوي! كرري مرة كمان وهتبقي ممتازة.':'مفيش مشكلة، ارجعي للملخص فوق وجربي تاني، هتتحسني.'}</div></div>`
   +tpHtml
   +(wrongHtml?'<p class="center"><small>الأسئلة اللي محتاجة مراجعة:</small></p><ul class="wrongs">'+wrongHtml+'</ul>':'<p class="center"><small>كل الأسئلة صح. برافو!</small></p>')
   +`<p class="center"><button id="${P}again">ابدئي من جديد</button></p>`;
  const againBtn=box.querySelector('#'+P+'again');if(againBtn)againBtn.onclick=()=>{qi=0;score=0;missed=[];t0=Date.now();show();};
 }
 function feedback(ok,q){
  const fbEl=box.querySelector('#'+P+'fb');if(!fbEl)return;fbEl.innerHTML=`<div class="fbrow">${guide(ok?'cheer':'sad')}<div class="fb ${ok?'ok':'no'}"><b>${ok?'صح! برافو! كمّلي بنفس الحماس.':'مش مشكلة خالص، المحاولة نفسها خطوة. بصي على الشرح، والسؤال اللي بعده ليكي.'}</b><br>${isoMath(q.e)}</div></div><p class="center"><button class="alt" id="${P}nx">${qi==Q.length-1?'شوفي نتيجتك':'السؤال اللي بعده'}</button></p>`;
  const nxBtn=box.querySelector('#'+P+'nx');if(nxBtn)nxBtn.onclick=()=>{qi++;done=0;show();};
  try{setTimeout(function(){var b=box.querySelector('#'+P+'nx');if(b&&b.scrollIntoView)b.scrollIntoView({block:'center',behavior:'auto'});},60);}catch(e){}
 }
 function result(ok,q){if(done)return false;done=1;if(ok)score++;else missed.push(qi+1);try{if(qi<Q.length-1)evSend({event:'quiz',score:score,total:Q.length,missed:missed.join(','),seconds:Math.round((Date.now()-t0)/1000)});}catch(e){}feedback(ok,q);return true;}
 function show(){
  setBar();
  if(qi>=Q.length){finish();return;}
  const q=Q[qi],t=q.t||'mc';
  const head=`<small>سؤال ${ar(qi+1)} من ${ar(Q.length)}${q.lv?' · المستوى: '+lvl(q):''}</small>${q.h?`<div class="hq">${isoMath(q.h)}</div>`:''}<div class="say">${guide('think')}<div class="bub big" style="font-size:21px">${isoMath(q.q)}</div></div>`;
  if(t=='mc'){
   const opts=shuffle([q.a,...q.w]);
   box.innerHTML=head+`<div class="opts">${opts.map(o=>`<button>${isoMath(o)}</button>`).join('')}</div><div id="${P}fb"></div>`;
   box.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{if(done)return;const ok=tx(b)===q.a;box.querySelectorAll('.opts button').forEach(x=>{if(tx(x)===q.a)x.classList.add('right');});if(!ok)b.classList.add('wrong');result(ok,q);});
  }else if(t=='tf'){
   box.innerHTML=head+`<div class="tfb"><button data-v="1">صح</button><button data-v="0">خطأ</button></div><div id="${P}fb"></div>`;
   box.querySelectorAll('.tfb button').forEach(b=>b.onclick=()=>{if(done)return;const v=b.dataset.v=='1';const ok=v===q.a;box.querySelectorAll('.tfb button').forEach(x=>{if((x.dataset.v=='1')===q.a)x.classList.add('right');});if(!ok)b.classList.add('wrong');result(ok,q);});
  }else if(t=='num'){
   box.innerHTML=head+`<div class="numrow"><input type="text" id="${P}ans" inputmode="text" autocomplete="off" placeholder="${q.ph||'اكتبي الإجابة'}"><button id="${P}go">تأكدي</button></div><div id="${P}fb"></div>`;
   const inp=box.querySelector('#'+P+'ans');
   const check=()=>{if(done||!inp.value.trim())return;const accept=[].concat(q.a).map(norm);const ok=accept.includes(norm(inp.value));inp.disabled=true;inp.style.borderColor=ok?'#1fa971':'#e5484d';result(ok,q);};
   box.querySelector('#'+P+'go').onclick=check;inp.addEventListener('keydown',e=>{if(e.key==='Enter')check();});
  }else if(t=='order'){
   const pool=shuffle(q.items.map((x,i)=>({x,i})));let picked=[];
   box.innerHTML=head+`<p><small>${q.hint||'دوسي على الأعداد بالترتيب'}</small></p><div class="ordsel" id="${P}osel"></div><div class="ordpool" id="${P}opool"></div><p class="center"><button class="alt" id="${P}oclr">امسحي وابدئي تاني</button></p><div id="${P}fb"></div>`;
   const sel=box.querySelector('#'+P+'osel'),pl=box.querySelector('#'+P+'opool');
   const draw=()=>{sel.innerHTML=picked.map(p=>`<span>${isoMath(p.x)}</span>`).join('');pl.innerHTML='';pool.forEach(p=>{if(picked.includes(p))return;const b=document.createElement('button');b.innerHTML=isoMath(p.x);b.onclick=()=>{if(done)return;picked.push(p);draw();if(picked.length==pool.length){const ok=picked.every((p,k)=>p.i===k);sel.style.borderColor=ok?'#1fa971':'#e5484d';box.querySelector('#'+P+'oclr').style.display='none';result(ok,q);}};pl.appendChild(b);});};
   box.querySelector('#'+P+'oclr').onclick=()=>{if(done)return;picked=[];draw();};
   draw();
  }
  try{if(qi>0)setTimeout(function(){var el=box.querySelector('.bub')||box;if(el&&el.scrollIntoView)el.scrollIntoView({block:'center',behavior:'auto'});},60);}catch(e){}
 }
 show();
}

(function(){const RX=/[+−]?[٠-٩]+\/[٠-٩]+|[+−][٠-٩]+(?:\.[٠-٩]+)?/g;
function fixNode(n){if(n.nodeType==3){const v=n.nodeValue;if(RX.test(v)){RX.lastIndex=0;const nv=v.replace(/\u2066|\u2069/g,'').replace(RX,m=>'\u2066'+m+'\u2069');if(nv!==v)n.nodeValue=nv;}RX.lastIndex=0;}else if(n.nodeType==1&&!/^(SCRIPT|STYLE|INPUT)$/.test(n.tagName)){n.childNodes.forEach(fixNode);}}
function start(){fixNode(document.body);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(fixNode))).observe(document.body,{childList:true,subtree:true});}
if(document.readyState!='loading')start();else document.addEventListener('DOMContentLoaded',start);})();

/* build + update plumbing (added 2026-12-05) */
(function(){
 var B='20261208-1600';try{window.SITEV=B;}catch(e){}
 var src=(document.currentScript&&document.currentScript.src)||location.href;
 try{
  if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){
   var sw=new URL('../sw.js',src).href;
   navigator.serviceWorker.register(sw,{updateViaCache:'none'}).then(function(r){try{r.update();}catch(e){}}).catch(function(){});
   navigator.serviceWorker.addEventListener('message',function(ev){
     try{if(ev&&ev.data&&ev.data.t==='sw-updated'&&!document.querySelector('.fb')){location.reload();}}catch(e){}
   });
  }
 }catch(e){}
 try{
  var vu=new URL('../version.json',src).href;
  function chk(){
   fetch(vu+'?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){
     if(!j||!j.v||j.v===B)return;
     try{if(document.querySelector('.fb'))return;}catch(e){}
     var k='upd_'+j.v;try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1');}catch(e){}
     var base=location.href.split('?')[0].split('#')[0];
     location.replace(base+'?v='+encodeURIComponent(j.v));
   }).catch(function(){});
  }
  chk();setTimeout(chk,5000);
 }catch(e){}
})();

/* attempt history for the results page */
function m6hist(){try{return JSON.parse(localStorage.getItem('m6_hist')||'[]')}catch(e){return []}}
function m6save(r){try{var a=m6hist();a.push(r);localStorage.setItem('m6_hist',JSON.stringify(a.slice(-300)))}catch(e){}}
try{var st=document.createElement('style');st.textContent='.wrongs{list-style:none;padding:0;margin:8px 0}.wrongs li{background:#fff;border:2px solid #ffd7d7;border-radius:14px;padding:10px 12px;margin:8px 0}.wrongs .wq{font-weight:700;margin:4px 0}.wrongs .wa{color:#1fa971;font-weight:700}.wrongs .we{color:#6b6490;font-size:16px}.wrongs .m6x{margin-top:8px}.wrongs .m6x summary{cursor:pointer;font-weight:700;color:#3b2f8f;background:#f1eeff;border-radius:10px;padding:6px 10px}.wrongs .m6xt{margin-top:6px;color:#2b2450;font-size:17px;line-height:1.7;background:#fbfaff;border-radius:10px;padding:8px 10px}.starsvg{display:flex;gap:8px;justify-content:center;align-items:center;margin:8px 0}.starsvg svg{width:54px;height:54px;flex:0 0 54px}';document.head.appendChild(st);}catch(e){}

/* simple explanations under wrong answers (data: explain.json) */
function m6k(q,a){var s=String(q||'')+'|'+(a===true?'True':a===false?'False':(a==null?'':String(a)));var h=5381;for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(16);}
function m6exApply(map){if(!map)return;try{var ls=document.querySelectorAll('.wrongs li[data-k]');for(var i=0;i<ls.length;i++){var li=ls[i];if(li.querySelector('.m6x'))continue;var t=map[li.getAttribute('data-k')];if(!t)continue;var d=document.createElement('details');d.className='m6x';var sm=document.createElement('summary');sm.textContent='اشرحيها لي ببساطة';var dv=document.createElement('div');dv.className='m6xt';dv.textContent=t;d.appendChild(sm);d.appendChild(dv);li.appendChild(d);}}catch(e){}}
(function(){var map=null;try{var c=localStorage.getItem('m6_exd');if(c)map=JSON.parse(c);}catch(e){}
 if(!map){try{fetch('../explain.json?v='+(window.SITEV||'0'),{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){map=j;try{localStorage.setItem('m6_exd',JSON.stringify(j))}catch(e){}m6exApply(map);}).catch(function(){});}catch(e){}}
 try{var mo=new MutationObserver(function(){if(map)m6exApply(map);});mo.observe(document.body,{childList:true,subtree:true});}catch(e){}
 if(map)m6exApply(map);
})();
