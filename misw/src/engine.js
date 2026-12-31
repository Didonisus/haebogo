'use strict';
const $=s=>document.querySelector(s), wait=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* 그림: data URI를 blob 주소로 바꿔 전환을 가볍게 */
const URLS={}, KEEP=[];
for(const k in IMG){const b=atob(IMG[k]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
 URLS[k]=URL.createObjectURL(new Blob([a],{type:'image/webp'}));const im=new Image();im.src=URLS[k];im.decode&&im.decode().catch(()=>{});KEEP.push(im);IMG[k]=0}
const CH={M:{n:'결',k:'gyeol'},J:{n:'서우',k:'seowoo'},S:{n:'시온',k:'sion'}};
const EX={d:'default',s:'smile',h:'shy',x:'serious'};
const BG={attic:'bg_attic',cafe:'bg_cafe',alley:'bg_alley',roof:'bg_roof',dawn:'bg_dawn'};
const PLACE={attic:'다락',cafe:'보드게임 카페',alley:'언덕길',roof:'옥상',dawn:'옥상',black:''};
const col=c=>`var(--${c})`, spr=t=>URLS[CH[t[0]].k+'_'+EX[t[1]]];
const ENDS={
 m_h:{c:'M',e:'Ms',happy:1,t:'맨손',d:'좋은 것은 좋다고, 바람을 빌리지 않고 말했다.',hint:'험한 말 뒤에 숨은 말을 끝까지 들으면',at:'m_happy'},
 j_h:{c:'J',e:'Js',happy:1,t:'하다 만 말',d:'여섯 달이 걸려서, 문장이 끝까지 도착했다.',hint:'먼저 말하고, 끝까지 물어보면',at:'j_happy'},
 s_h:{c:'S',e:'Sh',happy:1,t:'퇴근하겠습니다',d:'백 년 만의 퇴근. 다음 날부터는 매일 여덟 시에 만났다.',hint:'웃지 않아도 된다고 알려주면',at:'s_happy'},
 m_b:{c:'M',e:'Mx',t:'아름다운 손',d:'완성된 그림은 아무것도 놓친 적 없는 얼굴이었다.',hint:'괜찮다는 말을 그대로 믿으면',at:'m_bad'},
 j_b:{c:'J',e:'Jx',t:'그리고',d:'쪽지는 접속사에서 끝났다.',hint:'훌륭한 어른처럼만 굴면',at:'j_bad'},
 s_b:{c:'S',e:'Sd',t:'언제든 불러주세요',d:'벽 위의 미소는 단 한 번도 흐트러지지 않았다.',hint:'편한 대답만 골라 들으면',at:'s_bad'}};
const MEET={M:['다락에 올라간다. 촛불이 켜져 있다','결과 편의점까지 걸어본다. 세상의 끝까지','옥상에 결이 먼저 와 있다. 올라간다'],
 J:['서우와 협력 게임을 한다. 같은 편으로','문 닫은 카페에서 서우에게 뜨개질을 배운다','막차가 끊겼다. 서우와 언덕을 걷는다'],
 S:['시온이 저녁을 차렸다고 한다. 가본다','시온과 게임을 한다. 자꾸 져주는 게 수상하다','옥상에서 노랫소리가 들린다. 시온인가?']};
const MEETP={'1/8':'출근한 지 일주일. 오늘 밤은 누구를 만날까?','1/14':'눈이 그쳤다. 오늘 밤은 누구를 만날까?','1/20':'31일까지 열하루. 오늘 밤은 누구 곁에 있을까?'};

/* ───── 대본 읽기 ───── */
const OPS=[],LB={};
(function(){
 let ch=null,cur='';const wh=[];
 const eff=s=>{const o={};(s||'').trim().split(/\s+/).forEach(x=>{const m=x.match(/^([mjsh])([+-]\d+)$/);if(m)o[m[1]]=+m[2]});return o};
 const closeOpt=()=>{if(ch&&ch.o.length){const g={t:'goto',pc:-1};OPS.push(g);ch.g.push(g)}};
 for(const raw of SRC.split('\n')){
  const l=raw.trim(); if(!l)continue; let m;
  if(m=l.match(/^== (\w+)/)){if(/^[mjs][123]$/.test(cur))OPS.push({t:'ret'});cur=m[1];LB[cur]=OPS.length;continue}
  if(l==='??'){const op={t:'choice',opts:[]};OPS.push(op);ch={o:op.opts,g:[]};continue}
  if(l==='??/'){closeOpt();ch.g.forEach(g=>g.pc=OPS.length);ch=null;continue}
  if(l.startsWith('* ')){closeOpt();const [a,b]=l.slice(2).split(' | ');ch.o.push({text:a,eff:eff(b),pc:OPS.length});continue}
  /* 호감도 분기: &when m>=5 / &else / &fi */
  if(m=l.match(/^&when ([mjs])>=(\d+)$/)){const o={t:'when',v:m[1],n:+m[2],pc:-1};OPS.push(o);wh.push(o);continue}
  if(l==='&else'){const g={t:'goto',pc:-1};OPS.push(g);wh.pop().pc=OPS.length;wh.push(g);continue}
  if(l==='&fi'){wh.pop().pc=OPS.length;continue}
  /* 메시지 창: @보낸사람: 내용. T는 시각 */
  if(m=l.match(/^@([MJSNOCDT]): (.+)$/)){OPS.push({t:'msg',w:m[1],x:m[2]});continue}
  if(l[0]==='&'){const [c,...a]=l.slice(1).split(' ');OPS.push({t:c,a});continue}
  if(m=l.match(/^([MJS])([dshx]): (.+)$/)){OPS.push({t:'say',w:m[1],e:m[2],x:m[3]});continue}
  if(m=l.match(/^(\{n\}|원장님): (.+)$/)){OPS.push({t:'say',w:m[1]==='{n}'?'N':'O',x:m[2]});continue}
  OPS.push({t:'say',w:'',x:l});
 }})();


/* Ending CG presentation. Resolve ranges against the original script without
   inserting operations or changing save positions, scores, or branching. */
const CG_CUES={
 m_h:['m_happy','결이 맨손으로 내 손을'],
 m_b:['m_bad','대답이 없었다. 의자에는'],
 j_h:['j_happy','한여름, 언덕 아래로'],
 j_b:['j_bad','창밖으로, 가방을'],
 s_h:['s_happy','시온이 소리 내어'],
 s_b:['s_bad','액자 속에서']
};
const CG_RANGES=Object.entries(CG_CUES).flatMap(([key,[label,cue,stopCue]])=>{
 const from=LB[label];if(from===undefined)return [];
 const start=OPS.findIndex((o,i)=>i>=from&&o.t==='say'&&o.x.startsWith(cue));
 if(start<0)return [];
 const end=OPS.findIndex((o,i)=>i>start&&(o.t==='end'||o.t==='bg'||(stopCue&&o.t==='say'&&o.x.startsWith(stopCue))));
 return end>start?[{key,start,end}]:[];
});
const cgForPC=pc=>CG_RANGES.find(r=>pc>=r.start&&pc<r.end)?.key;
function renderEndingCG(){
 const layer=$('#cg-art');if(!layer)return;
 const key=G&&cgForPC(G.pc),url=key&&URLS['ending_'+key];
 if(url){
  if(layer.dataset.cg!==key){layer.dataset.cg=key;layer.style.backgroundImage=`url("${url}")`}
  layer.hidden=false;$('#game').classList.add('ending-cg-active');
 }else{
  layer.hidden=true;layer.dataset.cg='';layer.style.backgroundImage='';$('#game').classList.remove('ending-cg-active');
 }
}
function clearEndingCG(){
 const layer=$('#cg-art');if(layer){layer.hidden=true;layer.dataset.cg='';layer.style.backgroundImage='';}
 $('#game').classList.remove('ending-cg-active');
}

/* ───── 저장소 ───── */
const mem={};const KEY='misw1.';
const store={get(k,d){try{const v=localStorage.getItem(KEY+k);if(v!=null)return JSON.parse(v)}catch(e){}return k in mem?JSON.parse(mem[k]):d},
 set(k,v){const s=JSON.stringify(v);mem[k]=s;try{localStorage.setItem(KEY+k,s);return true}catch(e){return false}}};
const cfg=Object.assign({bgm:55,sfx:60,spd:6},store.get('cfg',{}));
const read=new Set(store.get('read',[])); let seen=store.get('ends',[]);

/* ───── 상태 ───── */
let G=null, run=0, mode='title', busy=false, typing=null, skip=false, skipAll=false, auto=false, autoT=0, waiting=false, ctrl=false, replay=false;
const fresh=n=>({v:1,name:n,pc:0,m:0,j:0,s:0,h:0,lie:0,cnt:{M:0,J:0,S:0},ret:-1,bg:'black',place:'',date:'12/31',bgm:'none',stage:[],close:false,last:null,log:[],chat:null});
const cho=s=>{const c=(s.trim().split(/\s+/).pop()||'');const o=[...c].map(k=>{const n=k.charCodeAt(0)-0xAC00;return n>=0&&n<11172?'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor(n/588)]:''}).join('');return o||c.slice(0,2).toUpperCase()};
const fill=s=>s.replaceAll('{n}',G.name).replaceAll('{초성}',cho(G.name));
const dstr=d=>{const [a,b]=d.split('/');return `${a}월 ${b}일`};

/* ───── 화면 ───── */
function setBg(k){$('#bg').style.backgroundImage=BG[k]?`url(${URLS[BG[k]]})`:'';petal(k==='alley'||k==='roof'||k==='dawn'?1:k==='black'?.35:0)}
function badge(){$('#date b').textContent=dstr(G.date);$('#date span').textContent=G.place;$('#date span').hidden=!G.place}
function drawCast(talk){
 renderEndingCG();
 const c=$('#cast'),n=G.stage.length;c.className=(n>1?'two ':'')+(G.close?'close':'');
 const portrait=innerHeight>innerWidth;
 for(const k of 'MJS'){
  let el=c.querySelector(`[data-c=${k}]`);const i=G.stage.findIndex(t=>t[0]===k);
  if(i<0){if(el)el.className='ch';continue}
  if(!el){el=document.createElement('div');el.className='ch';el.dataset.c=k;c.append(el);el.offsetWidth}
  const src=spr(G.stage[i]);let im=el.querySelector('img:not(.old)');
  if(!im||im.dataset.t!==G.stage[i]){const was=el.classList.contains('on');if(im){if(was&&!skip){im.className='old';setTimeout(((o)=>()=>o.remove())(im),240)}else im.remove()}
   const nw=new Image();nw.src=src;nw.alt='';nw.dataset.t=G.stage[i];el.prepend(nw)}
  el.style.left=n>1?(portrait?[27,73]:[30,70])[i]+'%':'50%';
  el.className='ch on '+(talk===k?'talk':n>1&&talk&&'MJS'.includes(talk)?'dim':'');
 }}
function hearts(k){const h=$('#hearts');for(let i=0;i<5;i++){const e=document.createElement('i');e.textContent='♥';e.style.cssText=`--c:${col(k)};--x:${(i-2)*34}px;left:${(i-2)*22}px;animation-delay:${i*.07}s`;h.append(e);setTimeout(()=>e.remove(),1700)}sfx('heart')}
let toastT;function toast(s,bond){const t=$('#toast'),d=$('#date');t.textContent=s;t.classList.toggle('bond',!!bond);if(bond){t.style.setProperty('--by',d.offsetTop+d.offsetHeight+10+'px');t.style.setProperty('--bx',d.offsetLeft+'px')}t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}

/* ───── 대사 ───── */
const who={N:()=>G.name,O:()=>'원장님',C:()=>'만두',D:()=>'깻잎',M:()=>'결',J:()=>'서우',S:()=>'시온'};
function showLine(o,instant){
 const nm=$('#name'),tx=$('#text');nm.hidden=!o.w;if(o.w){nm.textContent=who[o.w]();nm.style.setProperty('--c',col(o.w))}
 const s=fill(o.x);clearTimeout(typing&&typing.t);typing=null;tx.scrollTop=0;
 const done=()=>{if(typing)clearTimeout(typing.t);typing=null;tx.textContent=s;waiting=true;$('#next').hidden=false;arm()};
 $('#next').hidden=true;
 if(instant||cfg.spd>=10)return done();
 tx.innerHTML='<span></span><span class="r"></span>';const [a,b]=tx.children;let i=0;const chs=[...s],d=95-cfg.spd*9;
 const tick=()=>{i++;a.textContent=chs.slice(0,i).join('');b.textContent=chs.slice(i).join('');if(i>=chs.length)return done();typing.t=setTimeout(tick,/[.?!…,]/.test(chs[i-1])&&chs[i]===' '?d*4:d)};
 typing={t:0,done};waiting=false;tick();
}
/* ───── 휴대폰 메시지 창 ───── */
function renderPhone(dots){
 const c=G&&G.chat,p=$('#phone');$('#game').classList.toggle('phone-on',!!c);p.hidden=!c;if(!c)return;
 p.querySelector('header b').textContent=c.t;p.querySelector('header span').textContent=c.w==='G'?'3':'';
 const L=p.querySelector('.talk');L.innerHTML=c.m.map((m,i)=>{
  if(m.w==='T')return `<p class="tm">${esc(m.x)}</p>`;
  const x=fill(m.x),md=x.match(/^\[(사진|영상|음성 메시지)\] ?(.*)$/),gone=m.del||x==='[삭제]',me=m.w==='N',pv=c.m[i-1],nm=!me&&(!pv||pv.w!==m.w);
  return `<div class="msg ${me?'me':''}">${nm?`<b style="--c:${col(m.w)}">${esc(who[m.w]())}</b>`:''}<span class="bb ${gone?'gone':md?'media':''}">${gone?'삭제된 메시지입니다':md?`<i>${md[1]}</i>${esc(md[2])}`:esc(x)}</span>${me&&m.u?`<small>${m.u}</small>`:''}</div>`}).join('')+(dots?'<div class="msg"><span class="bb dots" aria-label="입력 중"><i></i><i></i><i></i></span></div>':'');
 fitPhone();
}
function fitPhone(){
 if(!G||!G.chat)return;const p=$('#phone'),g=$('#game'),b=$('#choices'),box=$('#box');let y=box.offsetTop-30;
 const pick=!b.hidden&&b.children.length,tall=g.clientHeight>g.clientWidth;g.classList.toggle('phone-pick',!!pick);
 if(pick&&tall)y=Math.min(y,b.offsetTop+b.firstElementChild.offsetTop-10);
 p.style.height=Math.max(110,y-p.offsetTop)+'px';const L=p.querySelector('.talk');L.scrollTop=L.scrollHeight}
function showMsg(o,instant){
 const c=G.chat;clearTimeout(typing&&typing.t);typing=null;waiting=false;
 const add=()=>{if(c.at===G.pc)return;if(o.w!=='N'&&c.w!=='G')c.m.forEach(m=>m.u=0);c.m.push({w:o.w,x:o.x,u:o.w==='N'?(c.w==='G'?2:1):0});c.at=G.pc;logAdd({w:o.w,x:o.x})};
 const done=()=>{if(typing)clearTimeout(typing.t);typing=null;add();renderPhone();asT=0;autosave();waiting=true;$('#next').hidden=false;arm(o.x)};
 if(o.w==='N'||instant||c.at===G.pc)return done();
 $('#next').hidden=true;renderPhone(true);typing={t:setTimeout(done,420+Math.min(600,o.x.length*22)),done};
}
function arm(msg){clearTimeout(autoT);if(!waiting||modalOpen()||mode!=='play')return;
 if(skip||ctrl)autoT=setTimeout(next,32);else if(auto)autoT=setTimeout(next,900+[...(typeof msg==='string'?msg:$('#text').textContent)].length*62)}
function next(){
 if(mode!=='play'||busy||modalOpen())return;
 if(typing){clearTimeout(typing.t);typing.done();return}
 if(!waiting)return;waiting=false;clearTimeout(autoT);G.pc++;go()}
function stopSkip(){skip=false;skipAll=false;menuState()}
function menuState(){$('[data-m=skip]').classList.toggle('act',skip);$('[data-m=auto]').classList.toggle('act',auto)}
function logAdd(o){G.log.push(o);if(G.log.length>120)G.log.shift()}

async function go(){
 const id=run;busy=true;
 for(;;){
  const o=OPS[G.pc];if(!o){busy=false;return toTitle()}
  if(o.t==='say'){
   if(o.w&&'MJS'.includes(o.w)){const t=o.w+o.e,i=G.stage.findIndex(x=>x[0]===o.w);if(i<0)G.stage=[t];else G.stage[i]=t}
   drawCast(o.w);const was=read.has(G.pc);
   if(skip&&!skipAll&&!was){stopSkip();toast('여기부터 처음 보는 이야기예요. SKIP을 한 번 더 누르면 계속 넘겨요')}
   if(!was){read.add(G.pc);if(read.size%8===0)store.set('read',[...read])}
   G.last={w:o.w,x:o.x};logAdd({w:o.w,x:o.x});busy=false;autosave();showLine(o,skip||ctrl);return}
  if(o.t==='msg'){
   if(o.w==='T'){G.chat.m.push({w:'T',x:o.x});G.pc++;continue}
   const was=read.has(G.pc);if(skip&&!skipAll&&!was){stopSkip();toast('여기부터 처음 보는 이야기예요. SKIP을 한 번 더 누르면 계속 넘겨요')}
   if(!was)read.add(G.pc);busy=false;if(G.last)showStatic();showMsg(o,skip||ctrl);return}
  if(o.t==='chat'){G.chat=o.a[0]==='end'?null:{w:o.a[0],t:o.a.slice(1).join(' '),m:[],at:-1};renderPhone()}
  if(o.t==='name'){G.chat.t=o.a.join(' ');renderPhone()}
  if(o.t==='read'){G.chat.m.forEach(m=>{if(m.w==='N')m.u=+o.a[0]});renderPhone()}
  if(o.t==='del'){const ms=G.chat.m.filter(m=>m.w!=='T').slice(-o.a[0]);(o.a[1]?ms.slice(0,o.a[1]):ms).forEach(m=>m.del=1);renderPhone()}
  if(o.t==='choice'){busy=false;return choose(o.opts.map((p,i)=>({text:fill(p.text),i})),'',i=>{const p=o.opts[i];logAdd({w:'pick',x:p.text});apply(p.eff);G.pc=p.pc;go()})}
  if(o.t==='meet'){busy=false;return choose([...'MJS'].map(c=>({text:MEET[c][G.cnt[c]],c})),MEETP[o.a[0]],i=>{const c='MJS'[i];logAdd({w:'pick',x:MEET[c][G.cnt[c]]});G.date=o.a[0];G.cnt[c]++;G.lm=c;gain(c.toLowerCase(),1);G.ret=G.pc+1;G.pc=LB[c.toLowerCase()+G.cnt[c]];go()})}
  if(o.t==='lead'){const mx=Math.max(G.m,G.j,G.s),top=['m','j','s'].filter(c=>G[c]===mx),l=(G.lm||'M').toLowerCase();G.pc=LB[o.a[0]+'_'+(top.includes(l)?l:top[0])];continue}
  if(o.t==='route'){
   const mx=Math.max(G.m,G.j,G.s),top=[...'MJS'].filter(c=>G[c.toLowerCase()]===mx);
   const lock=c=>{G.pc=LB['lock_'+c.toLowerCase()];G.route=c;if(!replay)store.set('cp',snap());go()};
   if(top.length>1){busy=false;return choose(top.map(c=>({text:CH[c].n,c})),'제일 먼저 눈이 간 사람은',i=>{logAdd({w:'pick',x:CH[top[i]].n});lock(top[i])})}
   lock(top[0]);return}
  if(o.t==='end'){busy=false;return ending(o.a[0])}
  if(o.t==='when'){G.pc=G[o.v]>=o.n?G.pc+1:o.pc;continue}
  if(o.t==='goto'){G.pc=o.a?LB[o.a[0]]:o.pc;continue}
  if(o.t==='ret'){G.pc=G.ret;continue}
  if(o.t==='if'){const lbl=o.a[o.a.length-1],[v,n]=o.a[0].split('<'),c=v==='lie'?G.lie:G[v]<+n;G.pc=c?LB[lbl]:G.pc+1;continue}
  if(o.t==='flag')G.lie=1;
  if(o.t==='date'){G.date=o.a[0];badge()}
  if(o.t==='bgm'){G.bgm=o.a[0];music(G.bgm)}
  if(o.t==='show'){G.stage=[...o.a];drawCast('')}
  if(o.t==='hide'){G.stage=[];drawCast('')}
  if(o.t==='close'){G.stage=[o.a[0]];G.close=true;drawCast('')}
  if(o.t==='bg'){
   const f=$('#fade'),q=skip||ctrl;$('#next').hidden=true;
   if(!q){f.classList.add('on');$('#box').style.opacity=0;await wait(380);if(id!==run)return}
   G.bg=o.a[0];G.place=o.a.slice(1).join(' ')||PLACE[G.bg];G.stage=[];G.close=false;G.chat=null;renderPhone();
   if(OPS[G.pc+1]&&OPS[G.pc+1].t==='date')G.date=OPS[G.pc+1].a[0];
   setBg(G.bg);drawCast('');badge();$('#text').textContent='';$('#name').hidden=true;
   if(!q){await wait(120);if(id!==run)return;f.classList.remove('on');$('#box').style.opacity='';await wait(260);if(id!==run)return}
  }
  G.pc++;
 }}
/* 사이가 한 단계 가까워지면 알려준다 */
const TIER=[[3,'얼굴을 익힌 사이'],[7,'조금 편해진 사이'],[10,'자꾸 신경 쓰이는 사이']];
function gain(k,n){if(k==='h'){G.h+=n;return}const a=G[k];G[k]=Math.max(0,a+n);const t=TIER.filter(x=>a<x[0]&&G[k]>=x[0]).pop();if(t)toast(`${CH[k.toUpperCase()].n} · ${t[1]}`,1)}
function apply(e){for(const k in e){gain(k,e[k]);if(k!=='h'&&e[k]>0)hearts(k.toUpperCase())}}
function choose(opts,prompt,cb){
 waiting=false;stopSkip();ctrl=false;clearTimeout(autoT);$('#next').hidden=true;
 if(!prompt&&G.last)showStatic();else if(prompt){$('#name').hidden=true;$('#text').textContent=prompt}
 autosave();const b=$('#choices');b.innerHTML='';
 const t0=performance.now();
 opts.forEach((p,i)=>{const e=document.createElement('button');e.className='opt';e.textContent=p.text;if(p.c){e.dataset.c=p.c;e.style.setProperty('--c',col(p.c))}
  e.onclick=ev=>{ev.stopPropagation();if(performance.now()-t0<280)return;b.hidden=true;b.innerHTML='';fitPhone();sfx('pick');cb(i)};b.append(e)});
 b.hidden=false;fitPhone();
}
function showStatic(){const o=G.last,nm=$('#name');clearTimeout(typing&&typing.t);typing=null;nm.hidden=!o.w;if(o.w){nm.textContent=who[o.w]();nm.style.setProperty('--c',col(o.w))}$('#text').textContent=fill(o.x)}

/* ───── 저장과 불러오기 ───── */
const snap=()=>JSON.parse(JSON.stringify({...G,at:Date.now()}));
let asT=0;function autosave(){if(replay)return;const n=Date.now();if(n-asT<1500&&OPS[G.pc].t==='say')return;asT=n;store.set('auto',snap())}
function restore(s,rp){
 run++;replay=!!rp;G=JSON.parse(JSON.stringify(s));stopSkip();auto=false;menuState();clearTimeout(typing&&typing.t);typing=null;waiting=false;busy=false;
 closeModal();mode='play';$('#title').hidden=true;$('#ending').hidden=true;$('#play').hidden=false;$('#choices').hidden=true;$('#fade').classList.remove('on');$('#box').style.opacity='';
 $('#cast').innerHTML='';setBg(G.bg);badge();drawCast(G.last?G.last.w:'');renderPhone();music(G.bgm);
 if(OPS[G.pc].t==='say')G.log.pop();go()}
function slots(kind){
 const ss=store.get('slots',[]);const cont=kind==='load';
 const card=(s,i,lab)=>{const has=!!s;const c=has&&s.stage[0];return `<button class="slot" data-i="${i}" ${!has&&cont?'disabled':''} style="${has&&BG[s.bg]?`background-image:url(${URLS[BG[s.bg]]})`:''}"><span class="no">${lab}</span>${c?`<img src="${spr(c)}" alt="">`:''}${has?`<div class="in"><b>${dstr(s.date)}</b> ${esc(s.place||'')}<div>${esc(s.last?s.last.x.replaceAll('{n}',s.name):'')}</div><div>${new Date(s.at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</div></div>`:'<span class="em">비어 있음</span>'}</button>`};
 let h='<div class="grid">';if(cont)h+=card(store.get('auto',null),-1,'자동 저장');for(let i=0;i<(cont?8:9);i++)h+=card(ss[i],i,'No.'+(i+1));if(cont)h+=card(ss[8],8,'No.9');
 modal(cont?'불러오기':'저장하기',h+'</div>',m=>m.querySelectorAll('.slot').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.i;if(cont){restore(i<0?store.get('auto'):ss[i]);return}
  const put=()=>{ss[i]=snap();const ok=store.set('slots',[...Array(9)].map((_,k)=>ss[k]||null));sfx('pick');slots('save');toast(ok?`No.${i+1}에 저장했어요`:'지금은 저장되지만, 창을 닫으면 사라져요. 파일을 내려받아 브라우저로 열어주세요')};
  if(ss[i])ask(`No.${i+1}에 덮어쓸까요?`,'덮어쓰기',put,()=>slots('save'));else put()}))}

/* ───── 창 ───── */
const modalOpen=()=>!!$('#modal').firstChild;let backTo=null;
function modal(t,h,fn,small){backTo=backTo||document.activeElement;clearTimeout(autoT);$('#modal').innerHTML=`<div class="modal"><div class="panel ${small?'s':''}" role="dialog" aria-modal="true" aria-label="${t}"><header><h2>${t}</h2><button class="x" aria-label="닫기">✕</button></header><div class="body">${h}</div></div></div>`;
 const m=$('#modal');m.querySelector('.x').onclick=closeModal;m.firstChild.onclick=e=>{if(e.target===m.firstChild)closeModal()};fn&&fn(m);if(!m.contains(document.activeElement))m.querySelector('.x').focus({preventScroll:true})}
function closeModal(){if(!modalOpen())return;$('#modal').innerHTML='';if(backTo&&document.contains(backTo)&&mode!=='play')backTo.focus({preventScroll:true});else document.activeElement&&document.activeElement.blur();backTo=null;arm()}
function ask(q,yes,fn,no){modal('확인',`<p>${q}</p><div class="bt"><button class="btn" id="n">취소</button><button class="btn p" id="y">${yes}</button></div>`,m=>{m.querySelector('#n').onclick=no||closeModal;m.querySelector('#y').onclick=()=>{closeModal();fn()};m.querySelector('#y').focus()},1)}
function logView(){modal('지난 대화','<div id="log">'+G.log.map(o=>o.w==='pick'?`<p class="pick">▶ ${esc(fill(o.x))}</p>`:`<p>${o.w?`<b style="--c:${col(o.w)}">${esc(who[o.w]())}</b>`:''}${esc(fill(o.x))}</p>`).join('')+'</div>',m=>{const b=m.querySelector('.body');b.scrollTop=b.scrollHeight})}
function sound(){const r=(k,l,a,b)=>`<div class="row"><label for="c_${k}">${l}</label><input id="c_${k}" type="range" min="${a}" max="${b}" value="${cfg[k]}"></div>`;
 modal('소리와 글자',r('bgm','배경 음악',0,100)+r('sfx','효과음',0,100)+r('spd','글자 속도',1,10)+'<p class="hint">글자 속도를 끝까지 올리면 한 번에 나와요.</p>',m=>m.querySelectorAll('input').forEach(i=>{i.oninput=()=>{cfg[i.id.slice(2)]=+i.value;store.set('cfg',cfg);vol()};i.onchange=()=>i.id==='c_sfx'&&sfx('pick')}),1)}
function endsView(){modal(`엔딩 모음 ${seen.length} / 6`,'<div class="grid e">'+Object.entries(ENDS).map(([k,e])=>{const ok=seen.includes(k);return `<button class="slot end ${ok?'':'lock'}" data-k="${k}" ${ok?'':'disabled'} style="background-image:linear-gradient(${e.happy?'#7a3f8c,#c76a93':'#2d2252,#4c4677'})"><img src="${spr(e.e)}" alt=""><div class="in"><b>${ok?e.t:'???'}</b><div style="white-space:normal">${ok?CH[e.c].n+' · '+(e.happy?'해피엔딩':'배드엔딩'):CH[e.c].n+' · '+e.hint}</div></div></button>`}).join('')+'</div><p class="hint" style="margin-top:14px">본 엔딩을 누르면 그 장면을 다시 볼 수 있어요.</p>',m=>m.querySelectorAll('.end').forEach(b=>{const key=b.dataset.k,cg=seen.includes(key)&&URLS['ending_'+key];if(cg){b.classList.add('cg-unlocked');b.style.backgroundImage=`url("${cg}")`;const im=b.querySelector('img');if(im)im.hidden=true}b.onclick=()=>{const g=fresh(store.get('name','지선'));g.pc=LB[ENDS[key].at];g.m=g.j=g.s=99;g.date='1/31';restore(g,true)}}))}
function ending(k){
 const e=ENDS[k];mode='end';stopSkip();auto=false;menuState();store.set('read',[...read]);const first=!seen.includes(k);if(first){seen.push(k);store.set('ends',seen)}
 const el=$('#ending');el.style.setProperty('--c',col(e.c));
 const cg=URLS['ending_'+k];el.classList.toggle('has-cg',!!cg);if(cg)el.style.setProperty('--ending-art',`url("${cg}")`);else el.style.removeProperty('--ending-art');clearEndingCG();
 el.innerHTML=`<div class="k">${CH[e.c].n} · ${e.happy?'해피엔딩':'배드엔딩'}</div><h2>${e.t}</h2><p>${e.d}</p><p class="hint">엔딩 모음 ${seen.length} / 6</p><div class="bt">${!replay&&store.get('cp')?'<button class="btn" id="e1">1월 24일부터 다시</button>':''}<button class="btn" id="e2">엔딩 모음</button><button class="btn p" id="e3">타이틀로</button></div>`;
 el.hidden=false;$('#play').hidden=true;const r=el.querySelector('#e1');if(r)r.onclick=()=>restore(store.get('cp'));el.querySelector('#e2').onclick=endsView;el.querySelector('#e3').onclick=toTitle}
function toTitle(){
 if(G)G.chat=null;renderPhone();
 clearEndingCG();
 run++;mode='title';busy=false;waiting=false;stopSkip();auto=false;menuState();clearTimeout(autoT);clearTimeout(typing&&typing.t);typing=null;closeModal();
 $('#cast').innerHTML='';$('#play').hidden=true;$('#ending').hidden=true;$('#title').hidden=false;$('#fade').classList.remove('on');
 $('#title').style.backgroundImage=`url(${URLS.bg_attic})`;if(URLS.title_cover){$('#title').style.setProperty('--title-keyart',`url("${URLS.title_cover}")`);$('#title').classList.add('keyart')}$('[data-t=cont]').disabled=!store.get('auto',null);petal(1);music('title')}
function newGame(){modal('이름을 알려주세요',`<p>서른 살. 오늘 오후 여섯 시까지 디자이너였습니다.</p><input id="nm" maxlength="8" value="${esc(store.get('name','지선'))}" autocomplete="off" aria-label="주인공 이름"><p class="hint">성을 빼고 이름만 적으면 대사가 자연스러워요.</p><div class="bt"><button class="btn p" id="ok">12월 31일로</button></div>`,m=>{const i=m.querySelector('#nm');i.focus();i.select();const f=()=>{const n=i.value.trim().slice(0,8)||'지선';store.set('name',n);restore(fresh(n))};m.querySelector('#ok').onclick=f;i.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();e.stopPropagation();f()}}},1)}

/* ───── 입력 ───── */
$('#tc').innerHTML=[['Jd','62%','86%','74%','22%'],['Sd','91%','88%','74%','79%'],['Md','77%','97%','82%','50%']].map(a=>`<img class="t" alt="" src="${spr(a[0])}" style="--l:${a[1]};--h:${a[2]};--ph:min(${parseInt(a[3])-14}%,${parseInt(a[3])*1.7}vw);--pl:${a[4]}">`).join('');
$('#game').addEventListener('click',e=>{audio();if(e.target.closest('button,input,.modal,#choices,#title,#ending'))return;if(skip){stopSkip();clearTimeout(autoT);return}next()});
$('#menu').onclick=e=>{const m=e.target.dataset.m;if(!m)return;e.stopPropagation();audio();e.target.blur();
 if(m==='save'){if(replay)return toast('다시 보기에서는 저장하지 않아요');if(busy)return;stopSkip();slots('save')}
 if(m==='load'){stopSkip();slots('load')}
 if(m==='skip'){if(skip){stopSkip();return}if(!$('#choices').hidden)return;skip=true;auto=false;skipAll=!read0();menuState();if(typing)typing.done();else arm()}
 if(m==='auto'){auto=!auto;skip=false;menuState();auto?arm():clearTimeout(autoT)}
 if(m==='log'){stopSkip();logView()} if(m==='sound'){stopSkip();sound()}
 if(m==='title')ask(replay?'타이틀로 돌아갈까요?':'타이틀로 돌아갈까요? 지금 위치는 자동 저장돼요.','타이틀로',()=>{if(!replay&&!busy)store.set('auto',snap());store.set('read',[...read]);toTitle()})};
/* 다음 줄이 처음 보는 글이면 전부 넘기기 */
function read0(){let p=G.pc+1;for(let i=0;i<12&&OPS[p];i++,p++){const o=OPS[p];if(o.t==='say'||o.t==='msg'&&o.w!=='T')return read.has(p);if(o.t==='when'){if(G[o.v]<o.n)p=o.pc-1;continue}if(o.t==='goto'){p=(o.a?LB[o.a[0]]:o.pc)-1;continue}if(o.t==='choice'||o.t==='meet')return true}return true}
$('#tm').onclick=e=>{const t=e.target.dataset.t;audio();if(!t)return;if(t==='new')newGame();if(t==='cont')restore(store.get('auto'));if(t==='load')slots('load');if(t==='ends')endsView();if(t==='sound')sound()};
addEventListener('keydown',e=>{audio();
 if(e.key==='Escape'&&modalOpen()){closeModal();return}
 if(modalOpen()||mode!=='play')return;
 const ch=$('#choices');
 if(!ch.hidden){const o=[...ch.children],i=o.indexOf(document.activeElement);
  if(/^[1-9]$/.test(e.key)&&o[e.key-1])o[e.key-1].click();
  if(e.key==='ArrowDown'){e.preventDefault();o[(i+1)%o.length].focus()}if(e.key==='ArrowUp'){e.preventDefault();o[(i-1+o.length)%o.length].focus()}
  if(e.repeat&&(e.key===' '||e.key==='Enter'))e.preventDefault();return}
 if(document.activeElement.closest&&document.activeElement.closest('#menu')&&(e.key==='Enter'||e.key===' '))return;
 if(e.key===' '||e.key==='Enter'){e.preventDefault();if(e.repeat)return;if(skip)stopSkip();else next()}
 if(e.key==='Control'&&!e.repeat){ctrl=true;if(typing)typing.done();else arm()}});
addEventListener('keyup',e=>{if(e.key==='Control'){ctrl=false;clearTimeout(autoT);arm()}});
addEventListener('blur',()=>{ctrl=false});
addEventListener('resize',()=>{if(G&&mode==='play'){drawCast(G.last?G.last.w:'');fitPhone()}});
addEventListener('pagehide',()=>{if(mode==='play'&&!replay&&!busy)store.set('auto',snap());store.set('read',[...read])});

/* ───── 눈 ───── */
const pc=$('#petals'),px=pc.getContext('2d');let ps=[],pAmt=0,pr=0;
function petal(a){pAmt=a;if(!a)ps=[];if(a&&!pr)pr=requestAnimationFrame(pd)}
let pl=0;function pd(t){const W=pc.clientWidth,H=pc.clientHeight,D=Math.min(devicePixelRatio||1,2);if(pc.width!==Math.round(W*D)||pc.height!==Math.round(H*D)){pc.width=Math.round(W*D);pc.height=Math.round(H*D)}
 const dt=Math.min(50,t-pl||16)/16;pl=t;px.setTransform(D,0,0,D,0,0);px.clearRect(0,0,W,H);const want=Math.round(Math.min(46,W/24)*pAmt);
 while(ps.length<want)ps.push({x:Math.random()*W*1.2,y:Math.random()*H-H*.1,s:4+Math.random()*7,v:.5+Math.random()*.9,a:Math.random()*6,r:.01+Math.random()*.03});
 ps=ps.filter(p=>{p.y+=p.v*dt;p.x-=(.15+Math.sin(p.a)*.45)*dt;p.a+=p.r*dt;if(p.y>H+12||p.x<-20){if(ps.length>want)return false;p.y=-12;p.x=Math.random()*W*1.25}
  px.save();px.globalAlpha=p.s>8?.85:.6;px.fillStyle='#f4f1ff';px.beginPath();px.arc(p.x,p.y,p.s*.33,0,7);px.fill();px.restore();return true});
 if(want||ps.length)pr=requestAnimationFrame(pd);else pr=0}

/* ───── 소리: 파일 없이 브라우저가 직접 연주 ───── */
let AC,mB,mS,rev,cur=null,want='none';
const TR={ // b: 박자, c: 코드(음 번호), m: 한 마디 8칸 멜로디(0은 쉼)
 title:{b:78,v:1,c:[[43,59,62,66],[45,61,64,69],[42,57,61,64],[47,62,66,69],[43,59,62,66],[45,61,64,67],[38,57,62,66],[38,57,60,66]],m:'74 0 0 73 74 0 78 0|76 0 0 74 73 0 69 0|73 0 0 71 73 0 76 0|74 0 0 0 0 0 66 69|71 0 0 73 74 0 78 0|81 0 79 0 78 0 76 0|74 0 0 0 0 0 0 0|0 0 69 0 71 0 73 0',p:'arp'},
 day:{b:104,v:.9,c:[[41,57,60,64],[43,59,62,65],[40,55,59,64],[45,60,64,67],[41,57,60,65],[43,59,62,67],[36,55,60,64],[36,55,58,64]],m:'72 0 76 0 0 77 76 0|74 0 0 72 74 0 79 0|76 0 71 0 0 72 74 0|72 0 0 0 0 0 67 69|72 0 72 0 0 74 76 0|77 0 76 0 74 0 71 0|72 0 0 0 0 0 0 0|0 0 0 0 67 0 70 0',p:'bounce'},
 cafe:{b:116,v:.85,c:[[46,58,62,65],[43,58,62,67],[39,58,63,67],[41,57,60,63],[46,58,62,69],[43,58,62,65],[39,55,58,63],[41,57,63,65]],m:'74 0 77 0 0 74 0 72|70 0 0 70 74 0 0 0|75 0 79 0 0 75 0 74|72 0 0 69 0 0 65 0|74 0 77 0 0 81 0 79|77 0 74 0 70 0 0 0|75 0 74 0 72 0 70 0|72 0 0 0 0 0 0 0',p:'bounce'},
 wine:{b:68,v:.95,c:[[38,53,57,60,64],[43,53,57,59,64],[36,52,55,59,62],[45,55,61,64,70],[38,53,57,60,64],[43,53,59,63,69],[36,52,55,59,64],[36,52,55,58,62]],m:'0 0 69 72 76 0 74 0|0 0 71 0 69 0 64 0|0 0 67 71 74 0 0 0|0 0 73 0 70 0 0 0|0 0 77 76 74 0 72 0|0 0 71 0 75 0 74 0|71 0 0 0 67 0 0 0|0 0 0 0 0 0 0 0',p:'jazz'},
 night:{b:70,v:.9,c:[[38,57,62,66],[38,57,61,66],[43,59,62,66],[45,57,62,64],[47,62,66,69],[42,57,61,64],[43,59,62,66],[45,61,64,67]],m:'0 0 0 0 78 0 76 0|73 0 0 0 0 0 0 0|0 0 0 0 74 0 71 0|69 0 0 0 0 0 0 0|0 0 0 0 78 0 81 0|76 0 0 0 73 0 0 0|74 0 0 0 0 0 71 0|73 0 0 0 0 0 0 0',p:'arp'},
 tense:{b:60,v:.9,c:[[45,57,60,64],[45,57,60,65],[41,57,60,64],[40,56,59,64]],m:'0 0 0 0 76 0 0 0|0 0 0 0 77 0 76 0|0 0 0 0 72 0 0 0|0 0 0 0 71 0 0 0',p:'pad'},
 sad:{b:62,v:1,c:[[40,55,59,64],[36,55,60,64],[43,55,59,62],[42,57,62,66],[40,55,59,66],[36,55,59,64],[45,57,60,64],[47,57,59,63]],m:'71 0 0 0 79 0 78 0|76 0 0 0 0 0 0 0|74 0 0 0 71 0 74 0|69 0 0 0 0 0 0 0|71 0 0 0 78 0 79 0|76 0 0 0 71 0 0 0|72 0 71 0 69 0 0 0|71 0 0 0 0 0 0 0',p:'slow'},
 ending:{b:74,v:1,c:[[43,59,62,66],[45,61,64,69],[42,57,61,64],[47,62,66,69],[43,59,62,69],[45,61,64,67],[38,57,62,66],[38,57,62,66]],m:'78 0 0 76 78 0 81 0|79 0 78 0 76 0 0 0|76 0 0 74 73 0 76 0|74 0 0 0 0 0 0 0|71 0 74 0 78 0 81 0|83 0 81 0 79 0 76 0|78 0 0 0 0 0 0 0|0 0 74 0 76 0 0 0',p:'arp'}};
for(const k in TR)TR[k].m=TR[k].m.split('|').map(b=>b.split(' ').map(Number));
const hz=n=>440*2**((n-69)/12);
function audio(){if(AC){AC.state==='suspended'&&AC.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{AC=new A()}catch(e){return}
 mB=AC.createGain();mS=AC.createGain();const cp=AC.createDynamicsCompressor();mB.connect(cp);mS.connect(cp);cp.connect(AC.destination);
 rev=AC.createConvolver();const L=AC.sampleRate*2.2|0,bf=AC.createBuffer(2,L,AC.sampleRate);for(let c=0;c<2;c++){const d=bf.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*(1-i/L)**3}rev.buffer=bf;const rg=AC.createGain();rg.gain.value=.22;rev.connect(rg);rg.connect(mB);
 vol();music(want);setInterval(sched,120)}
function vol(){if(!AC)return;mB.gain.setTargetAtTime((cfg.bgm/100)**1.6*2,AC.currentTime,.05);mS.gain.setTargetAtTime((cfg.sfx/100)**1.6*.9,AC.currentTime,.02)}
function music(k){want=k;if(!AC||(cur&&cur.k===k))return;if(cur){const o=cur.g;o.gain.cancelScheduledValues(AC.currentTime);o.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(()=>o.disconnect(),2600);cur=null}
 if(!TR[k])return;const g=AC.createGain();g.gain.value=0;g.gain.setTargetAtTime(TR[k].v,AC.currentTime+.1,.5);g.connect(mB);g.connect(rev);cur={k,g,n:0,t:AC.currentTime+.25}}
function note(out,f,t,d,v,type){const o=AC.createOscillator(),g=AC.createGain();o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)}
function pad(out,f,t,d,v){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.35);g.gain.linearRampToValueAtTime(0,t+d*1.1);o.connect(g);g.connect(out);o.start(t);o.stop(t+d*1.15)}
function sched(){if(!cur||AC.state!=='running')return;const T=TR[cur.k],e=30/T.b;if(cur.t<AC.currentTime)cur.t=AC.currentTime+.05;
 while(cur.t<AC.currentTime+.5){const bar=Math.floor(cur.n/8)%T.c.length,s=cur.n%8,c=T.c[bar],t=cur.t+(T.p==='jazz'&&s%2?e*.28:0),g=cur.g,up=c.slice(1);
  const mel=T.m[bar][s];if(mel){note(g,hz(mel),t,e*5,.13);note(g,hz(mel)*2,t,e*2,.025,'sine')}
  if(T.p==='arp'){if(s===0)note(g,hz(c[0]),t,e*8,.17,'sine');note(g,hz(up[[0,1,2,1,2,1,2,1][s]%up.length]),t,e*4,.055)}
  if(T.p==='bounce'){if(s%4===0)note(g,hz(c[0]+(s?7:0)),t,e*2.4,.17,'sine');if(s%2)up.forEach(n=>note(g,hz(n),t,e*1.3,.035))}
  if(T.p==='jazz'){if(s===0||s===4)note(g,hz(c[0]+(s?7:0)),t,e*4,.18,'sine');if(s===1||s===4)up.forEach((n,i)=>note(g,hz(n),t+i*.012,e*4,.036))}
  if(T.p==='pad'&&s===0){note(g,hz(c[0]),t,e*8,.13,'sine');up.forEach(n=>pad(g,hz(n),t,e*8,.035))}
  if(T.p==='slow'){if(s===0)note(g,hz(c[0]),t,e*8,.16,'sine');if(s%2===0)note(g,hz(up[(s/2)%up.length]),t,e*5,.06)}
  cur.t+=e;cur.n++}}
function sfx(k){if(!AC)return;const t=AC.currentTime+.01;if(k==='pick'){note(mS,880,t,.16,.12);note(mS,1318,t+.06,.25,.1)}if(k==='heart')[76,80,83,88].forEach((n,i)=>note(mS,hz(n),t+.12+i*.07,.5,.08,'sine'))}
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
toTitle();
