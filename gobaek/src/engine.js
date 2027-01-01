'use strict';
const $=s=>document.querySelector(s), wait=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* 그림: data URI를 blob 주소로 바꿔 전환을 가볍게 */
const URLS={}, KEEP=[];
for(const k in IMG){const b=atob(IMG[k]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
 URLS[k]=URL.createObjectURL(new Blob([a],{type:'image/webp'}));const im=new Image();im.src=URLS[k];im.decode&&im.decode().catch(()=>{});KEEP.push(im);IMG[k]=0}
const CH={A:{n:'도겸',k:'dogyeom'},Y:{n:'윤슬',k:'yunseul'}};
const EX={d:'default',s:'smile',h:'shy',x:'serious'};
const BG={};for(const k of ['pier','radio','festival','cave','inn','court','lighthouse','beach','dawnpier','seaday','piern','beachn'])BG[k]='bg_'+k;
const PLACE={black:''};
const col=c=>`var(--${c})`, spr=(t,w)=>URLS[CH[t[0]].k+'_'+EX[t[1]]+((w||(G&&G.wear)||1)==2?'2':'')];
const ENDS={
 a_h:{c:'A',e:'Ah',k:'해피엔딩',happy:1,t:'완전히 졌다',d:'11시 48분. 멈춘 시계가 다시 가기 시작했다.',hint:'처음부터 끝까지 한 사람만 따라가면',at:'a_happy'},
 a_n:{c:'A',e:'Ad',k:'노멀엔딩',t:'처음 뵙겠습니다',d:'한 사람은 전부 잊었고, 한 사람은 전부 외우고 있다.',hint:'마음은 닿았지만 놓친 단서가 있으면',at:'a_norm'},
 a_b:{c:'A',e:'Ax',k:'배드엔딩',t:'풀지 않은 매듭',d:'이유를 모르는 채로, 평생 풀지 않기로 했다.',hint:'말하지 못한 것이 많으면',at:'a_bad'},
 y_h:{c:'Y',e:'Yh',k:'해피엔딩',happy:1,t:'내일의 뜻',d:'공책의 마지막 장이 채워졌다.',hint:'단어 하나하나를 궁금해하면',at:'y_happy'},
 y_n:{c:'Y',e:'Ys',k:'노멀엔딩',t:'일 년에 하루',d:'월요일이 쉰두 번 지나면, 만날 수 있다.',hint:'마음이 조금 늦게 닿으면',at:'y_norm'},
 y_b:{c:'Y',e:'Yx',k:'배드엔딩',t:'89.3',d:'파도 소리만 나오는 채널을, 돌리지 않는다.',hint:'웃으면서 보내주면',at:'y_bad'},
 x_b:{c:'N',e:'Ad',k:'배드엔딩',t:'내일도 오늘 같기를',d:'소원은 이루어졌다. 말 그대로.',hint:'내일이 싫다면',at:'stay_end'},
 x_t:{c:'N',e:'As',k:'진엔딩',happy:1,t:'범인은 내일',d:'나는 이 이야기를, 앞에서부터 한 장씩 읽기로 했다.',hint:'두 사람의 해피엔딩을 모두 보면 새 장이 열린다',at:'true_2'}};
const CLUE={
 notebook:['수첩','8월 15일이 반복되어도 이 수첩만은 사라지지 않는다.'],
 bolt:['스물세 번째 볼트','방파제 난간의 볼트가 삭았다. 수리공은 늘 "내일" 온다.'],
 photo:['분식집 사진','작년 축제 사진 속에 도겸이 있다. 그런데 아주머니는 그를 모른다.'],
 sister:['육 년 전 사고','도겸의 누나가 같은 방파제에서 사고를 당했다. 라면을 끓일 때 노래하던 사람.'],
 timepiece:['멈춘 손목시계','11시 47분에서 멈춘 도겸의 시계. 무언가 잊으면 보여주기로 했다.'],
 watch:['11시 47분','도겸은 매일 밤 이 시간에 내가 어디 서 있는지 확인한다.'],
 tub:['창가의 욕조','윤슬은 물속에서 잔다. 피부 아래에 비늘이 반짝인다.'],
 word:['비어 있는 단어','윤슬의 단어 공책. "내일"의 뜻만 비어 있다. 쓰면 와버릴까 봐.'],
 wish:['등불 읽는 일','윤슬은 바다에 띄운 소원을 읽는다. 들어줄 수 있는 건 한 번에 하나.'],
 voice:['갈라지는 목소리','윤슬의 목소리가 날마다 조금씩 사라진다.'],
 forget:['지워지는 사람','섬 사람들이 도겸을 보지 못하기 시작했다.'],
 price:['값','윤슬은 목소리로 무언가를 샀다. "네가 지금 숨 쉬는 거."'],
 victim:['피해자','첫날 밤 11시 47분, 바다에 떨어진 사람은 나였다.'],
 wrapper:['사탕 껍질 기록','하루에 하나씩, 도겸이 잊지 않으려고 적어둔 것.'],
 name:['유리병 속 이름','소리로 된 윤슬의 진짜 이름. 평생 한 사람만 들을 수 있다.']};
const PICK={
 6:['엿새째 8월 15일. 용의자 두 명. 오늘은 누구를 조사할까?'],7:['이레째 8월 15일. 오늘은 누구를 따라가 볼까?'],
 11:['열하루째 8월 15일. 오늘은 누구 곁에 있을까?'],12:['열이틀째 8월 15일. 오늘은 누구 곁에 있을까?']};
const MEET={A:['방파제로 간다. 도겸을 미행한다','도겸을 따라 폐교 농구장에 가본다','비가 올 시간이다. 도겸이 툇마루에서 기다린다','도겸과 등대에 올라 불꽃놀이를 본다'],
 Y:['해무 라디오로 간다. 윤슬을 심문한다','윤슬이 보여줄 곳이 있다고 한다. 썰물 동굴로','윤슬이 새 단어를 배웠다고 한다. 북쪽 해변으로','라디오가 조용하다. 윤슬에게 가본다']};

/* ───── 대본 읽기 ───── */
const OPS=[],LB={};
(function(){
 let ch=null,cur='';const wh=[];
 const eff=s=>{const o={};(s||'').trim().split(/\s+/).forEach(x=>{const m=x.match(/^([ayh])([+-]\d+)$/);if(m)o[m[1]]=+m[2]});return o};
 const closeOpt=()=>{if(ch&&ch.o.length){const g={t:'goto',pc:-1};OPS.push(g);ch.g.push(g)}};
 for(const raw of SRC.split('\n')){
  const l=raw.trim(); if(!l)continue; let m;
  if(m=l.match(/^== (\w+)/)){if(/^[ay][1234]$/.test(cur))OPS.push({t:'ret'});cur=m[1];LB[cur]=OPS.length;continue}
  if(l==='??'){const op={t:'choice',opts:[]};OPS.push(op);ch={o:op.opts,g:[]};continue}
  if(l==='??/'){closeOpt();ch.g.forEach(g=>g.pc=OPS.length);ch=null;continue}
  if(l.startsWith('* ')){closeOpt();const [a,b]=l.slice(2).split(' | ');ch.o.push({text:a,eff:eff(b),pc:OPS.length});continue}
  /* 호감도 분기: &when m>=5 / &else / &fi */
  if(m=l.match(/^&when ([ay])>=(\d+)$/)){const o={t:'when',v:m[1],n:+m[2],pc:-1};OPS.push(o);wh.push(o);continue}
  if(l==='&else'){const g={t:'goto',pc:-1};OPS.push(g);wh.pop().pc=OPS.length;wh.push(g);continue}
  if(l==='&fi'){wh.pop().pc=OPS.length;continue}
  /* 메시지 창: @보낸사람: 내용. T는 시각 */
  if(m=l.match(/^@([MJSNOCDT]): (.+)$/)){OPS.push({t:'msg',w:m[1],x:m[2]});continue}
  if(l[0]==='&'){const [c,...a]=l.slice(1).split(' ');OPS.push({t:c,a});continue}
  if(m=l.match(/^([AY])([dshx]): (.+)$/)){OPS.push({t:'say',w:m[1],e:m[2],x:m[3]});continue}
  if(m=l.match(/^(\{n\}|할머니): (.+)$/)){OPS.push({t:'say',w:m[1]==='{n}'?'N':'O',x:m[2]});continue}
  OPS.push({t:'say',w:'',x:l});
 }})();


/* Ending CG presentation. Resolve ranges against the original script without
   inserting operations or changing save positions, scores, or branching. */
const CG_CUES={
 a_h:['a_happy','아침 아홉 시. 할머니가'],a_n:['a_norm','아침이 왔다. 진짜'],a_b:['a_bad','배가 출발할 때'],
 y_h:['y_happy','아침 바다에 맨발'],y_n:['y_norm','이듬해 8월'],y_b:['y_bad','아침, 해변에 공책이'],
 x_b:['stay_end','등불에 소원을 적었다.'],x_t:['true_3','11시 48분. 그다음 분.'],
 e1:['a2','내가 숙이기도 전에','농담으로 받으려고'],e2:['a4','축제의 불빛이 발밑에','11시 40분.'],
 e3:['y2','썰물 때만 들어갈','동굴 안쪽에는'],e4:['y3','편의점에서 산 아이스크림','돌아오는 길'],
 e5:['mid2','11시 44분. 윤슬이','공범.'],e6:['a_r2','라면을 다 먹고','그가 벌떡'],
 e7:['y_r1','윤슬이 천천히 내 손바닥','그럼 내 소원을']
};
const FX={e1:50,e2:38,e3:38,e4:45,e5:52,e6:48,e7:40,a_h:58,a_n:66,a_b:72,y_h:66,y_n:64,y_b:68,x_b:84,x_t:67};
const fx=k=>{const r=.5;return Math.max(0,Math.min(100,(FX[k]/100-r/2)/(1-r)*100))+'%'};
const CG_RANGES=Object.entries(CG_CUES).flatMap(([key,[label,cue,stopCue]])=>{
 const from=LB[label];if(from===undefined)return [];
 const start=OPS.findIndex((o,i)=>i>=from&&o.t==='say'&&o.x.startsWith(cue));
 if(start<0)return [];
 const end=OPS.findIndex((o,i)=>i>start&&(o.t==='end'||o.t==='bg'||(stopCue&&(o.x||'').startsWith(stopCue))||(o.t==='goto'&&!o.a&&key[0]==='e'&&stopCue)));
 return end>start?[{key,start,end}]:[];
});
const cgForPC=pc=>CG_RANGES.find(r=>pc>=r.start&&pc<r.end)?.key;
function renderEndingCG(){
 const layer=$('#cg-art');if(!layer)return;
 const key=G&&cgForPC(G.pc),url=key&&URLS['ending_'+key];
 if(url){
  if(layer.dataset.cg!==key){layer.dataset.cg=key;layer.style.backgroundImage=`url("${url}")`;layer.style.setProperty('--fx',fx(key))}
  layer.hidden=false;$('#game').classList.add('ending-cg-active');if(!cgs.includes(key)){cgs.push(key);store.set('cgs',cgs)}
 }else{
  layer.hidden=true;layer.dataset.cg='';layer.style.backgroundImage='';$('#game').classList.remove('ending-cg-active');
 }
}
function clearEndingCG(){
 const layer=$('#cg-art');if(layer){layer.hidden=true;layer.dataset.cg='';layer.style.backgroundImage='';}
 $('#game').classList.remove('ending-cg-active');
}

/* ───── 저장소 ───── */
const mem={};const KEY='multtae1.';
const store={get(k,d){try{const v=localStorage.getItem(KEY+k);if(v!=null)return JSON.parse(v)}catch(e){}return k in mem?JSON.parse(mem[k]):d},
 set(k,v){const s=JSON.stringify(v);mem[k]=s;try{localStorage.setItem(KEY+k,s);return true}catch(e){return false}}};
const cfg=Object.assign({bgm:55,sfx:60,spd:6},store.get('cfg',{}));
const read=new Set(store.get('read',[])); let seen=store.get('ends',[]),cgs=store.get('cgs',[]);

/* ───── 상태 ───── */
let G=null, run=0, mode='title', busy=false, typing=null, skip=false, skipAll=false, auto=false, autoT=0, waiting=false, ctrl=false, replay=false;
const fresh=n=>({v:1,name:n,pc:0,a:0,y:0,h:0,cnt:{A:0,Y:0},cl:[],loop:1,wear:1,lm:'A',ret:-1,bg:'black',place:'',date:'8/15',bgm:'none',stage:[],close:false,last:null,log:[],chat:null});
const cho=s=>{const c=(s.trim().split(/\s+/).pop()||'');const o=[...c].map(k=>{const n=k.charCodeAt(0)-0xAC00;return n>=0&&n<11172?'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor(n/588)]:''}).join('');return o||c.slice(0,2).toUpperCase()};
const fill=s=>s.replaceAll('{n}',G.name).replaceAll('{초성}',cho(G.name));
const dstr=d=>{const [a,b]=d.split('/');return `${a}월 ${b}일`};

/* ───── 화면 ───── */
function setBg(k){$('#bg').style.backgroundImage=BG[k]?`url(${URLS[BG[k]]})`:'';petal(k==='festival'||k==='piern'?1:k==='cave'?.8:k==='black'?.35:0)}
function badge(){$('#date b').textContent=dstr(G.date)+(G.loop>1&&G.date==='8/15'?` · ${G.loop}일째`:'');$('#date span').textContent=G.place;$('#date span').hidden=!G.place}
function drawCast(talk){
 renderEndingCG();
 const c=$('#cast'),n=G.stage.length;c.className=(n>1?'two ':'')+(G.close?'close':'');
 const portrait=innerHeight>innerWidth;
 for(const k of 'AY'){
  let el=c.querySelector(`[data-c=${k}]`);const i=G.stage.findIndex(t=>t[0]===k);
  if(i<0){if(el)el.className='ch';continue}
  if(!el){el=document.createElement('div');el.className='ch';el.dataset.c=k;c.append(el);el.offsetWidth}
  const src=spr(G.stage[i]);let im=el.querySelector('img:not(.old)');
  if(!im||im.dataset.t!==G.stage[i]+(G.wear||1)){const was=el.classList.contains('on');if(im){if(was&&!skip){im.className='old';setTimeout(((o)=>()=>o.remove())(im),240)}else im.remove()}
   const nw=new Image();nw.src=src;nw.alt='';nw.dataset.t=G.stage[i]+(G.wear||1);el.prepend(nw)}
  el.style.left=n>1?(portrait?[27,73]:[30,70])[i]+'%':'50%';
  el.className='ch on '+(talk===k?'talk':n>1&&talk&&'AY'.includes(talk)?'dim':'');
 }}
function hearts(k){const h=$('#hearts');for(let i=0;i<5;i++){const e=document.createElement('i');e.textContent='♥';e.style.cssText=`--c:${col(k)};--x:${(i-2)*34}px;left:${(i-2)*22}px;animation-delay:${i*.07}s`;h.append(e);setTimeout(()=>e.remove(),1700)}sfx('heart')}
let toastT;function toast(s,bond){const t=$('#toast'),d=$('#date');t.textContent=s;t.classList.toggle('bond',!!bond);if(bond){t.style.setProperty('--by',d.offsetTop+d.offsetHeight+10+'px');t.style.setProperty('--bx',d.offsetLeft+'px')}t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}

/* ───── 대사 ───── */
const who={N:()=>G.name,O:()=>'할머니',A:()=>'도겸',Y:()=>'윤슬'};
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
   if(o.w&&'AY'.includes(o.w)){const t=o.w+o.e,i=G.stage.findIndex(x=>x[0]===o.w);if(i<0)G.stage=[t];else G.stage[i]=t}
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
  if(o.t==='pick'){busy=false;G.loop=+o.a[0];badge();return choose([...'AY'].map(c=>({text:MEET[c][G.cnt[c]],c})),PICK[o.a[0]][0],i=>{const c='AY'[i];logAdd({w:'pick',x:MEET[c][G.cnt[c]]});G.cnt[c]++;G.lm=c;gain(c.toLowerCase(),1);G.ret=G.pc+1;G.pc=LB[c.toLowerCase()+G.cnt[c]];go()})}
  if(o.t==='route'){
   if(!replay)store.set('cp',snap());
   busy=false;return choose([...'AY'].map(c=>({text:c==='A'?'방파제로 간다. 도겸이 있을 것이다':'북쪽 해변으로 간다. 윤슬이 있을 것이다',c})),'누구에게 갈까?',i=>{const c='AY'[i];logAdd({w:'pick',x:CH[c].n});G.route=c;G.pc=LB['lock_'+c.toLowerCase()];go()})}
  if(o.t==='end'){busy=false;return ending(o.a[0])}
  if(o.t==='when'){G.pc=G[o.v]>=o.n?G.pc+1:o.pc;continue}
  if(o.t==='goto'){G.pc=o.a?LB[o.a[0]]:o.pc;continue}
  if(o.t==='ret'){G.pc=G.ret;continue}
  if(o.t==='has'){G.pc=G.cl.includes(o.a[0])?LB[o.a[1]]:G.pc+1;continue}
  if(o.t==='need'){const l=o.a[o.a.length-1];G.pc=o.a.slice(0,-1).every(c=>G.cl.includes(c))?LB[l]:G.pc+1;continue}
  if(o.t==='if'){const lbl=o.a[o.a.length-1],[v,n]=o.a[0].split('<'),c=G[v]<+n;G.pc=c?LB[lbl]:G.pc+1;continue}
  if(o.t==='clue'&&!G.cl.includes(o.a[0])){G.cl.push(o.a[0]);toast('수첩에 적었다: '+CLUE[o.a[0]][0],1);sfx('pick')}
  if(o.t==='allclue')G.cl=Object.keys(CLUE);
  if(o.t==='loop'){G.loop=+o.a[0];badge()}
  if(o.t==='wear'){G.wear=+o.a[0];drawCast('')}
  if(o.t==='sfx')sfx(o.a[0]);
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
const TIER=[[3,'용의자'],[7,'수사 파트너'],[11,'사건보다 신경 쓰이는 사람']];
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
 const card=(s,i,lab)=>{const has=!!s;const c=has&&s.stage[0];return `<button class="slot" data-i="${i}" ${!has&&cont?'disabled':''} style="${has&&BG[s.bg]?`background-image:url(${URLS[BG[s.bg]]})`:''}"><span class="no">${lab}</span>${c?`<img src="${spr(c,s.wear)}" alt="">`:''}${has?`<div class="in"><b>${dstr(s.date)}</b> ${esc(s.place||'')}<div>${esc(s.last?s.last.x.replaceAll('{n}',s.name):'')}</div><div>${new Date(s.at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</div></div>`:'<span class="em">비어 있음</span>'}</button>`};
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
const EVN={e1:'매듭',e2:'불꽃',e3:'인사하는 빛',e4:'없어지는 것',e5:'11시 44분',e6:'노래가 끝나면',e7:'손바닥'};
function endsView(){modal(`엔딩 모음 ${seen.length} / 8`,'<div class="grid e">'+Object.entries(ENDS).map(([k,e])=>{const ok=seen.includes(k),u=ok&&URLS['ending_'+k];return `<button class="slot end ${u?'cg-unlocked':'lock'}" data-k="${k}" ${ok?'':'disabled'} style="${u?`background-image:url(${u})`:'background-image:linear-gradient(#16405a,#0c2438)'}"><div class="in"><b>${ok?e.t:'???'}</b><div style="white-space:normal">${ok?(CH[e.c]?CH[e.c].n+' · ':'')+e.k:(CH[e.c]?CH[e.c].n+' · ':'')+e.hint}</div></div></button>`}).join('')+'</div><h3 class="sec">추억 '+Object.keys(EVN).filter(k=>cgs.includes(k)).length+' / 7</h3><div class="grid e">'+Object.keys(EVN).map(k=>{const u=cgs.includes(k)&&URLS['ending_'+k];return `<button class="slot end ${u?'cg-unlocked':'lock'}" data-g="${k}" ${u?'':'disabled'} style="${u?`background-image:url(${u})`:'background-image:linear-gradient(#16405a,#0c2438)'}"><div class="in"><b>${u?EVN[k]:'???'}</b></div></button>`}).join('')+'</div><p class="hint" style="margin-top:14px">본 엔딩을 누르면 그 장면을 다시 볼 수 있어요.</p>',m=>{
 m.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,g=fresh(store.get('name','이서'));g.pc=LB[ENDS[k].at];g.a=g.y=g.h=99;g.cl=Object.keys(CLUE);g.loop=k==='x_b'?100:k==='x_t'?31:30;g.wear=k==='x_t'?1:2;restore(g,true)});
 m.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>modal(EVN[b.dataset.g],`<img class="full" src="${URLS['ending_'+b.dataset.g]}" alt="">`,q=>{q.querySelector('.x').onclick=endsView}))})}
function noteView(){modal(`수첩 · 단서 ${G.cl.length} / ${Object.keys(CLUE).length}`,G.cl.length?'<div id="note">'+Object.keys(CLUE).map(k=>G.cl.includes(k)?`<p><b>${CLUE[k][0]}</b>${CLUE[k][1]}</p>`:'<p class="no">아직 적지 못한 단서</p>').join('')+'</div>':'<p>아직 아무것도 적지 않았다.</p>')}
function ending(k){
 const e=ENDS[k];mode='end';stopSkip();auto=false;menuState();store.set('read',[...read]);const first=!seen.includes(k);if(first){seen.push(k);store.set('ends',seen)}
 const el=$('#ending');el.style.setProperty('--c',col(e.c));
 const cg=URLS['ending_'+k];el.classList.toggle('has-cg',!!cg);el.style.setProperty('--fx',fx(k));if(cg)el.style.setProperty('--ending-art',`url("${cg}")`);else el.style.removeProperty('--ending-art');clearEndingCG();
 el.innerHTML=`<div class="k">${CH[e.c]?CH[e.c].n+' · ':''}${e.k}</div><h2>${e.t}</h2><p>${e.d}</p><p class="hint">엔딩 모음 ${seen.length} / 8</p>${k!=='x_t'&&seen.includes('a_h')&&seen.includes('y_h')&&!seen.includes('x_t')?'<p class="hint">타이틀 화면에 새로운 장이 열렸어요.</p>':''}<div class="bt">${!replay&&store.get('cp')?'<button class="btn" id="e1">선택의 밤부터 다시</button>':''}<button class="btn" id="e2">엔딩 모음</button><button class="btn p" id="e3">타이틀로</button></div>`;
 el.hidden=false;$('#play').hidden=true;const r=el.querySelector('#e1');if(r)r.onclick=()=>restore(store.get('cp'));el.querySelector('#e2').onclick=endsView;el.querySelector('#e3').onclick=toTitle}
function toTitle(){
 if(G)G.chat=null;renderPhone();
 clearEndingCG();
 run++;mode='title';busy=false;waiting=false;stopSkip();auto=false;menuState();clearTimeout(autoT);clearTimeout(typing&&typing.t);typing=null;closeModal();
 $('#cast').innerHTML='';$('#play').hidden=true;$('#ending').hidden=true;$('#title').hidden=false;$('#fade').classList.remove('on');
 $('#title').style.backgroundImage=`url(${URLS.bg_festival})`;if(URLS.title_cover){$('#title').style.setProperty('--title-keyart',`url("${URLS.title_cover}")`);$('#title').classList.add('keyart')}$('[data-t=true]').hidden=!(seen.includes('a_h')&&seen.includes('y_h'));$('[data-t=cont]').disabled=!store.get('auto',null);petal(1);music('title')}
function newGame(){modal('이름을 알려주세요',`<p>서른 살 직장인. 여름휴가는 단 하루, 8월 15일입니다.</p><input id="nm" maxlength="8" value="${esc(store.get('name','이서'))}" autocomplete="off" aria-label="주인공 이름"><p class="hint">성을 빼고 이름만 적으면 대사가 자연스러워요.</p><div class="bt"><button class="btn p" id="ok">섬으로 가는 배 타기</button></div>`,m=>{const i=m.querySelector('#nm');i.focus();i.select();const f=()=>{const n=i.value.trim().slice(0,8)||'이서';store.set('name',n);restore(fresh(n))};m.querySelector('#ok').onclick=f;i.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();e.stopPropagation();f()}}},1)}

/* ───── 입력 ───── */
$('#game').addEventListener('click',e=>{audio();if(e.target.closest('button,input,.modal,#choices,#title,#ending'))return;if(skip){stopSkip();clearTimeout(autoT);return}next()});
$('#menu').onclick=e=>{const m=e.target.dataset.m;if(!m)return;e.stopPropagation();audio();e.target.blur();
 if(m==='save'){if(replay)return toast('다시 보기에서는 저장하지 않아요');if(busy)return;stopSkip();slots('save')}
 if(m==='load'){stopSkip();slots('load')}
 if(m==='skip'){if(skip){stopSkip();return}if(!$('#choices').hidden)return;skip=true;auto=false;skipAll=!read0();menuState();if(typing)typing.done();else arm()}
 if(m==='auto'){auto=!auto;skip=false;menuState();auto?arm():clearTimeout(autoT)}
 if(m==='note'){stopSkip();noteView()} if(m==='log'){stopSkip();logView()} if(m==='sound'){stopSkip();sound()}
 if(m==='title')ask(replay?'타이틀로 돌아갈까요?':'타이틀로 돌아갈까요? 지금 위치는 자동 저장돼요.','타이틀로',()=>{if(!replay&&!busy)store.set('auto',snap());store.set('read',[...read]);toTitle()})};
/* 다음 줄이 처음 보는 글이면 전부 넘기기 */
function read0(){let p=G.pc+1;for(let i=0;i<12&&OPS[p];i++,p++){const o=OPS[p];if(o.t==='say'||o.t==='msg'&&o.w!=='T')return read.has(p);if(o.t==='when'){if(G[o.v]<o.n)p=o.pc-1;continue}if(o.t==='goto'){p=(o.a?LB[o.a[0]]:o.pc)-1;continue}if(o.t==='choice'||o.t==='pick'||o.t==='route')return true}return true}
$('#tm').onclick=e=>{const t=e.target.dataset.t;audio();if(!t)return;if(t==='new')newGame();if(t==='true'){const g=fresh(store.get('name','이서'));g.pc=LB.true_start;g.a=g.y=g.h=20;restore(g)}if(t==='cont')restore(store.get('auto'));if(t==='load')slots('load');if(t==='ends')endsView();if(t==='sound')sound()};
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

/* ───── 불씨와 야광충 ───── */
const pc=$('#petals'),px=pc.getContext('2d');let ps=[],pAmt=0,pr=0;
function petal(a){pAmt=a;if(!a)ps=[];if(a&&!pr)pr=requestAnimationFrame(pd)}
let pl=0;function pd(t){const W=pc.clientWidth,H=pc.clientHeight,D=Math.min(devicePixelRatio||1,2);if(pc.width!==Math.round(W*D)||pc.height!==Math.round(H*D)){pc.width=Math.round(W*D);pc.height=Math.round(H*D)}
 const dt=Math.min(50,t-pl||16)/16;pl=t;px.setTransform(D,0,0,D,0,0);px.clearRect(0,0,W,H);const want=Math.round(Math.min(46,W/24)*pAmt);
 while(ps.length<want)ps.push({x:Math.random()*W*1.2,y:Math.random()*H-H*.1,s:4+Math.random()*7,v:.5+Math.random()*.9,a:Math.random()*6,r:.01+Math.random()*.03});
 ps=ps.filter(p=>{p.y-=p.v*.55*dt;p.x+=Math.sin(p.a)*.4*dt;p.a+=p.r*dt;if(p.y<-12){if(ps.length>want)return false;p.y=H+12;p.x=Math.random()*W}
  px.save();px.globalAlpha=(p.s>8?.8:.5)*(.6+.4*Math.sin(p.a*4));px.fillStyle=G&&G.bg==='cave'?'#7ff0ff':'#ffd48a';px.beginPath();px.arc(p.x,p.y,p.s*.33,0,7);px.fill();px.restore();return true});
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
 festival:{b:112,v:.9,c:[[45,57,60,64],[43,55,59,62],[41,57,60,65],[43,55,59,62],[45,57,60,64],[43,55,59,62],[41,57,60,64],[40,56,59,64]],m:'76 0 74 72 74 0 69 0|71 0 0 72 74 0 71 0|72 0 71 69 72 0 77 0|76 0 74 0 71 0 0 0|76 0 79 76 81 0 79 76|74 0 0 76 79 0 74 0|72 0 74 72 69 0 65 0|68 0 71 0 76 0 0 0',p:'bounce'},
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
function sfx(k){if(!AC)return;const t=AC.currentTime+.01;if(k==='pick'){note(mS,880,t,.16,.12);note(mS,1318,t+.06,.25,.1)}if(k==='bell')[0,1.5].forEach(d=>[[220,.3],[440,.16],[554,.1],[880,.06]].forEach(([f,v])=>note(mS,f,t+d,2.8,v,'sine')));if(k==='horn')[[98,.2],[147,.14],[196,.08]].forEach(([f,v])=>pad(mS,f,t,1.8,v));if(k==='heart')[76,80,83,88].forEach((n,i)=>note(mS,hz(n),t+.12+i*.07,.5,.08,'sine'))}
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
toTitle();
