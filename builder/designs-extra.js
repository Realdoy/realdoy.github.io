// The twelve designs that move. They belong to the plan "Extra", and the server knows them by their name: it starts with "x-".
// Same rules as in designs.js, plus:
//  words  small texts that belong to the design itself, in all four languages: h.say('key') and w.key in js
//  js     what makes the page move. It runs in the finished website, in the editor and in the small pictures, so it may
//         only use its arguments: the .site element, the words and the colours. It returns a function that stops it.
(()=>{
const S=seekDesigns,D=S.all,{on,safe}=S,{mix,light,legible,fit,rnd}=S.tools
const ROOM=`h3{hyphens:auto;hyphenate-limit-chars:12 5 5}.in{padding:clamp(56px,8cqw,130px) 4cqw}.bar{display:flex;justify-content:space-between;align-items:center;gap:20px}.bar>.top{flex:none}.site button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}.site button,.site input{margin:0}`
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
// Several photos: first the ones of the customer, then those of the example
const shot=(h,i,name)=>h.d.gallery[i]||h.asset(name)
const end=h=>h.quote('quote in')

/* A lamp you can dim. The whole first screen goes with it. */
D['x-lamp']={kind:'florists',fonts:{Inter:'inter'},photo:'x-lamp-dark',colors:['#000000','#f5f5f7','#0071e3'],
 more:[['#0c1430','#f1f3ff','#ff8a3c'],['#1d0f0a','#fff1e6','#d8442a'],['#10201c','#eefaf4','#ffcf6b']],
 label:['Lamp to dim','Lampe zum Dimmen','Lampe à régler','Luucht fir ze dimmen'],
 words:{dim:['Dim the lamp','Lampe dimmen','Régler la lumière','D’Luucht dimmen']},
 css:c=>{const dark=light(c.paper)<.2,ground=dark?c.paper:'#000000',ink=dark?c.ink:'#f5f5f7';return `${ROOM}
.site{background:${ground};color:${ink};font-family:Inter,"Segoe UI",Arial,sans-serif;font-size:19px;letter-spacing:-.012em;line-height:1.45}
h1,h2,h3,blockquote{font-weight:600;letter-spacing:-.035em;line-height:1.05;text-wrap:balance}
.nav{position:sticky;top:0;z-index:20;padding:7px max(5cqw,calc(50cqw - 520px));background:${mix(ground,'#ffffff',.09)}e8;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}.nav b{font-weight:600;font-size:20px}
.go{border-radius:99px;background:${c.accent};color:${on(c.accent)};font-weight:500!important}.nav .go{min-height:42px;padding:4px 18px;font-size:15px}
.hero{--d:0;position:relative;height:clamp(640px,58cqw,900px);overflow:hidden;text-align:center;background:color-mix(in srgb,#f4f4f6 calc(var(--d)*100%),${ground});color:color-mix(in srgb,#1d1d1f calc(var(--d)*100%),${ink})}
.hero img{position:absolute;left:0;bottom:78px;width:100%;height:calc(100% - 78px - clamp(200px,22cqw,300px));object-fit:contain;object-position:50% 100%}
.hero .lit{opacity:calc(1 - var(--d));mix-blend-mode:lighten}.hero .off{opacity:var(--d);mix-blend-mode:darken}
.own img{opacity:1!important;mix-blend-mode:normal!important;filter:brightness(calc(1 - var(--d)*.72)) saturate(calc(1 - var(--d)*.4));object-fit:cover;object-position:50% 50%;inset:0;height:100%}.own.hero{color:#fff}.own:after{content:'';position:absolute;inset:0;background:linear-gradient(#000b,#0000 55%,#0008)}
.tx{position:relative;z-index:2;padding:clamp(34px,4.4cqw,64px) 5cqw 0}.tx p{font-size:clamp(20px,2cqw,27px);margin:12px auto 0;max-width:27em;text-wrap:balance}
.dim{position:absolute;z-index:3;left:50%;bottom:22px;transform:translateX(-50%);width:min(340px,88%);display:flex;align-items:center;gap:14px;padding:4px 20px;border-radius:99px;background:#7f7f8455;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}.dim svg{flex:none}
.dim input{appearance:none;-webkit-appearance:none;width:100%;height:46px;background:none;cursor:pointer}.dim input::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:currentColor}.dim input::-moz-range-track{height:6px;border-radius:3px;background:currentColor}
.dim input::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;margin-top:-12px;border-radius:50%;background:#fff;box-shadow:0 2px 8px #0008}.dim input::-moz-range-thumb{width:30px;height:30px;border:0;border-radius:50%;background:#fff;box-shadow:0 2px 8px #0008}
.words{padding:clamp(90px,14cqw,220px) max(5cqw,calc(50cqw - 490px))}.words h2{font-size:clamp(20px,2cqw,26px);letter-spacing:-.015em;margin-bottom:24px;color:#ffcf87}.words p{font-weight:600;font-size:clamp(32px,5.2cqw,68px);line-height:1.13;letter-spacing:-.03em}
.words p span{transition:opacity .35s}.words p span.dark{opacity:.2}
.close img{display:block;width:100%;height:clamp(280px,50cqw,760px);object-fit:cover}
.facts{background:#f5f5f7;color:#1d1d1f;padding:clamp(60px,9cqw,120px) max(5cqw,calc(50cqw - 540px))}.facts>h2{font-size:clamp(36px,5cqw,64px);margin-bottom:36px}
.facts ul{display:grid;grid-template-columns:repeat(6,1fr);gap:18px}.facts li{grid-column:span 2;background:#fff;border-radius:26px;padding:30px;min-height:250px;display:flex;flex-direction:column;gap:10px}.facts li:nth-child(4n+1){grid-column:span 4;background:${ground};color:${ink}}.facts li:nth-child(4n+4){grid-column:span 4}.facts li:last-child:nth-child(4n+1),.facts li:last-child:nth-child(4n+3){grid-column:span 6}
.facts h3{font-size:clamp(28px,3.2cqw,46px)}.facts .detail{max-width:20em}.facts .price{margin-top:auto;font-weight:600;font-size:clamp(28px,3.4cqw,50px);letter-spacing:-.04em}
.gal{--gap:18px;padding:0 max(5cqw,calc(50cqw - 540px));background:#f5f5f7;padding-bottom:60px}.gal img{border-radius:26px}
.quote{background:#f5f5f7;color:#1d1d1f;text-align:center}.quote blockquote{font-size:clamp(28px,4cqw,56px)}.quote p{margin-top:20px}
.contact{background:#fff;color:#1d1d1f;text-align:center}.contact h2{font-size:clamp(36px,5cqw,72px)}.contact .lines{justify-items:center;margin-top:20px;font-size:21px}.contact .go{margin-top:18px}
@container (max-width:700px){.hero:not(.own) img{object-fit:cover}.facts ul{gap:12px}.facts li,.facts li:nth-child(n){grid-column:span 6;min-height:190px;padding:24px}}`},
 body:h=>`<header class="nav bar">${h.t('name','b')}${h.top()}</header>
<main><section class="hero${h.own?' own':''}"><img class="lit" src="${h.photo}" alt="${safe(h.d.alt)}">${h.own?'':`<img class="off" src="${h.asset('x-lamp-light')}" alt="">`}<div class="tx"><h1 style="${fit(h.d.heading,{max:7.6,width:86,lines:1,ratio:.54,cap:104,phone:11.5,phoneLines:2})}">${h.t('heading','span')}</h1>${h.t('intro','p')}</div>
<label class="dim"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.400"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/></svg><input type="range" min="0" max="100" value="100" aria-label="${h.say('dim')}"></label></section>
${h.about('words')}${h.own&&!h.d.gallery.length?'':h.d.gallery.length?h.gallery():`<div class="close"><img src="${h.asset('x-lamp-detail')}" alt=""></div>`}
${h.items(li=>`<li><h3>${li.name}</h3>${li.detail}${li.price}</li>`,'facts',h.t('action','h2'))}${end(h)}</main>${h.contact('contact in',h.t('location','p'))}`,
 js(site){
  const ac=new AbortController(),o={signal:ac.signal},q=s=>site.querySelector(s),r=q('.dim input'),p=q('.words p')
  r.addEventListener('input',()=>q('.hero').style.setProperty('--d',1-r.value/100),o)
  if(p){
   const text=p.textContent;p.textContent=''
   for(const [i,w] of text.split(/(\s+)/).entries())if(i%2)p.append(w);else{const s=document.createElement('span');s.textContent=w;p.append(s)}
   const lamp=()=>{const b=p.getBoundingClientRect(),n=(innerHeight*.78-b.top)/(b.height+innerHeight*.3);[...p.children].forEach((s,i,a)=>s.classList.toggle('dark',i>n*a.length))}
   document.addEventListener('scroll',lamp,{...o,capture:true,passive:true});lamp()
  }
  return()=>ac.abort()
 }}

/* A slate roof with holes in it. Close them all and it starts to rain. */
D['x-roof']={kind:'construction',fonts:{Big:'bigshoulders',Barlow:'barlow'},photo:null,colors:['#262a35','#ffffff','#ffc21f'],
 more:[['#4a2018','#fff4e6','#ffb27a'],['#143a42','#f2fbfa','#ff7a45'],['#23301f','#f6fbee','#d9ef5a']],
 label:['Roof to repair','Dach zum Reparieren','Toit à réparer','Daach fir ze flécken'],
 words:{many:['{n} slates are missing. Tap the holes to close them.','Es fehlen {n} Schieferplatten. Tippen Sie auf die Löcher.','Il manque {n} ardoises. Touchez les trous pour les fermer.','Et feelen {n} Leeën. Tippt op d’Lächer fir se zouzemaachen.'],
  one:['One slate missing. Tap the last hole.','Eine Platte fehlt noch. Tippen Sie auf das letzte Loch.','Encore une ardoise. Touchez le dernier trou.','Nach eng Lee feelt. Tippt op dat lescht Lach.'],
  shut:['Closed. Now it can rain as much as it likes.','Dicht. Jetzt darf es regnen, so viel es will.','C’est fermé. Il peut pleuvoir tant qu’il veut.','Zou. Elo däerf et reenen, sou vill et wëllt.'],
  all:['Close them all','Alle schließen','Tout fermer','All zoumaachen'],again:['Storm again','Nochmal Sturm','Encore une tempête','Nach e Stuerm']},
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Barlow,Arial,sans-serif;font-weight:500;font-size:20px}
h1,h2,h3,.brand,.price,blockquote{font-family:Big,Impact,sans-serif;font-weight:900;text-transform:uppercase;line-height:.86;letter-spacing:-.01em}
.roof{position:relative;height:clamp(640px,58cqw,960px);overflow:hidden;background:${mix(c.paper,'#05060c',.5)}}canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:pointer}
.txt{position:absolute;inset:0;padding:22px 4cqw 34px;display:flex;flex-direction:column;pointer-events:none}.txt a,.txt button,.txt [data-e]{pointer-events:auto}
.brand{font-size:38px}.txt h1{margin-top:auto;text-shadow:0 4px 24px ${c.paper}}.go,.shut{background:${c.accent};color:${on(c.accent)};font:900 25px/1 Big,Impact,sans-serif!important;text-transform:uppercase}
.sub{display:flex;flex-wrap:wrap;gap:14px 34px;align-items:center;margin-top:20px;font-size:21px;line-height:1.4}.sub p{max-width:29em;background:${c.paper}d8;box-shadow:0 0 0 8px ${c.paper}d8}.shut{border:0;min-height:54px;padding:0 26px;color:${on(c.accent)}!important}.shut:hover{background:${c.ink};color:${c.paper}!important}
.job{background:${c.accent};color:${on(c.accent)}}.job>h2{font-size:30px;margin-bottom:24px}.job li{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) auto;gap:4px 34px;align-items:center;padding:16px 0 13px;border-top:5px solid}.job li:last-child{border-bottom:5px solid}
.job h3{font-size:min(clamp(46px,8cqw,136px),92cqw/var(--w))}.job .detail{max-width:24em}.job .price{font-size:clamp(32px,3.6cqw,60px)}
.pic{height:clamp(320px,54cqw,860px)}.first,.contact{display:grid;grid-template-columns:1fr 1fr;gap:26px 5cqw}.first h2,.contact h2{font-size:clamp(50px,7cqw,120px);text-wrap:balance}.first p{font-size:clamp(20px,1.9cqw,27px);line-height:1.45}
.first{background:${c.paper}}.lead{padding-bottom:0;font-size:clamp(22px,2.2cqw,32px);line-height:1.4}.lead p{max-width:32em}
.quote,.contact{border-top:5px solid}.quote blockquote{font-size:clamp(40px,6.4cqw,110px)}.quote p{margin-top:22px}.contact .lines{font-size:clamp(21px,2.1cqw,32px);line-height:1.35}.contact .go{margin-top:16px}
@container (max-width:700px){.roof{height:max(620px,168cqw)}.sub{font-size:18px}.job li{grid-template-columns:1fr auto}.job .detail{grid-column:1/-1;grid-row:2}.job h3{font-size:min(14cqw,140cqw/var(--w))}.first,.contact{grid-template-columns:1fr}.go{font-size:21px!important;padding:8px 16px!important}}`,
 body:h=>`<header class="roof"><canvas aria-hidden="true"></canvas><div class="txt"><div class="bar">${h.t('name','b','brand')}${h.top()}</div><h1 style="${fit(h.d.heading,{max:14.6,width:92,lines:2,ratio:.4,cap:230,phone:25})}">${h.t('heading','span')}</h1><div class="sub"><p class="told" aria-live="polite"></p><button class="shut" type="button">${h.say('all')}</button></div></div></header>
<main>${h.has('intro')?`<section class="lead in">${h.t('intro','p')}</section>`:''}${h.about('first in')}${h.items(li=>`<li><h3>${li.name}</h3>${li.detail}${li.price||'<span></span>'}</li>`,'job in',h.t('action','h2'))}${h.pic()}${h.gallery()}${end(h)}</main>${h.contact('contact in',h.t('location','p'))}`,
 js(site,w,c){
  const ac=new AbortController(),o={signal:ac.signal},q=s=>site.querySelector(s),cv=q('canvas'),x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches
  const rnd=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)},part=(h,i)=>parseInt(h.slice(1+i*2,3+i*2),16),tone=(h,k)=>'rgb('+[0,1,2].map(i=>Math.round(part(h,i)*k)).join()+')'
  const pale=[0,1,2].reduce((a,i)=>a+part(c.paper,i),0)>420,line=pale?.7:.42
  let W,H,s,cols,rows,holes=new Map(),rain=0,drops=[],run=false,dead=false,round=0
  const at=(i,j)=>[(i-1)*s+(j%2?s/2:0)+(rnd(i,j)-.5)*3,(j-1)*s*.62+(rnd(j,i)-.5)*4]
  function size(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);s=Math.max(74,Math.min(118,W/12));cols=Math.ceil(W/s)+2;rows=Math.ceil(H/(s*.62))+2}
  function slate(i,j,dy,turn,hole){
   const [px,py]=at(i,j),k=rnd(i+9,j+3),a=s-2,h=s*1.18
   x.save();x.translate(px+a/2,py+dy);x.rotate(turn+(rnd(i,j+50)-.5)*.018);x.beginPath();x.moveTo(-a/2,0);x.lineTo(a/2,0);x.lineTo(a/2,h*.62);x.lineTo(a/4+(k-.5)*4,h*.97);x.lineTo(-a/4,h*(.97+k*.03));x.lineTo(-a/2,h*.62);x.closePath()
   if(hole){x.fillStyle=c.accent;x.fill();x.clip();x.fillStyle=tone(c.accent,.82);for(let n=-2;n<3;n++)x.fillRect(n*s*.3,0,s*.1,h);x.restore();return}
   x.save();x.lineWidth=7;x.strokeStyle=tone(c.paper,line);x.stroke();x.restore()
   x.fillStyle=tone(c.paper,pale?.84+rnd(j,i+7)*.16:1.02+rnd(j,i+7)*.75);x.fill();x.clip();x.lineWidth=1
   for(let n=0;n<4;n++){const yy=h*(.35+.17*n+rnd(i*n,j)*.1);x.strokeStyle=n%2?'#ffffff16':'#00000030';x.beginPath();x.moveTo(-a/2,yy);x.lineTo(-a*.1,yy+(rnd(n,i)-.5)*9);x.lineTo(a/2,yy+(rnd(n,j)-.5)*10);x.stroke()}
   x.restore()
  }
  function paint(){
   x.fillStyle=tone(c.paper,line);x.fillRect(0,0,W,H)
   for(let j=rows;j>=0;j--)for(let i=0;i<cols;i++){const v=holes.get(i+','+j);if(v!==undefined)slate(i,j,0,0,true);if(v===undefined)slate(i,j,0,0);else if(v>0)slate(i,j,-(v**2)*120,v*.5)}
   if(rain>0){x.strokeStyle='#dfe8f8';x.lineWidth=1.4;x.globalAlpha=.55*Math.min(1,rain);x.beginPath();for(const d of drops){x.moveTo(d.x,d.y);x.lineTo(d.x-3,d.y+d.l)}x.stroke();x.globalAlpha=1}
  }
  function tick(){
   if(dead)return
   let busy=false
   for(const [k,v] of holes)if(v>0){const n=v-.06;if(n<=0)holes.delete(k);else holes.set(k,n);busy=true}
   if(rain>0){rain-=.012;busy=true;for(const d of drops){d.y+=d.v;d.x-=d.v*.1;if(d.y>H){d.y=-40;d.x=Math.random()*(W+80)}}}
   paint();if(busy)requestAnimationFrame(tick);else run=false
  }
  const open=()=>[...holes.values()].filter(v=>v===0).length
  function tell(){const n=open();q('.told').textContent=n>1?w.many.replace('{n}',n):n?w.one:w.shut;q('.shut').textContent=n?w.all:w.again}
  function storm(){
   holes.clear();rain=0;round++
   // Holes stay clear of the words: only in the upper part of the roof
   const top=1+Math.ceil(62/(s*.62)),last=Math.max(top,1+Math.floor((q('h1').offsetTop-s*1.25)/(s*.62))),n=W<700?3:5
   for(let g=0;holes.size<n&&g<200;g++){const i=1+Math.floor((holes.size+.15+rnd(g+1,round)*.7)*(cols-2)/n),j=top+Math.floor(rnd(round+3,g+2)*(last-top+1)),px=at(i,j)[0];if(px>4&&px+s<W-4)holes.set(i+','+j,0)}
   tell();paint()
  }
  function fix(k){if(dead)return;holes.set(k,still?.01:1);tell();if(!open()){rain=still?0:4;drops=Array.from({length:Math.min(260,W/5)},()=>({x:Math.random()*(W+80),y:Math.random()*H-H,l:14+Math.random()*20,v:13+Math.random()*9}))}if(!run){run=true;requestAnimationFrame(tick)}}
  cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),k=W/r.width,mx=(e.clientX-r.left)*k,my=(e.clientY-r.top)*k;for(const [key,v] of holes)if(v===0){const [px,py]=at(...key.split(',').map(Number));if(mx>px-8&&mx<px+s+8&&my>py-8&&my<py+s*1.25)return fix(key)}},o)
  q('.shut').addEventListener('click',()=>{const l=[...holes].filter(([,v])=>v===0).map(([k])=>k);if(!l.length)storm();else l.forEach((k,i)=>setTimeout(()=>fix(k),still?0:i*160))},o)
  const boot=()=>{if(!dead&&cv.clientWidth){size();storm()}}
  const ro=new ResizeObserver(()=>{if(cv.clientWidth!==W)boot()});ro.observe(cv);document.fonts?.ready.then(boot)
  return()=>{dead=true;ac.abort();ro.disconnect()}
 }}

/* A pile of receipts that sorts itself */
D['x-receipts']={kind:'construction',fonts:{News:'newsreader',Public:'publicsans',Plex:'plexmono'},photo:null,colors:['#1d4ed0','#ffffff','#ffe36e'],
 more:[['#c9391f','#fff6ea','#ffd3b8'],['#2b2a33','#f4f1ea','#a9c4ff'],['#0f5a52','#f2fbf6','#ffc9a3']],
 label:['Receipts to sort','Belege zum Sortieren','Tickets à trier','Ticketen zortéieren'],
 words:{sort:['Sort it out','Sortieren','Tout ranger','Zortéieren'],back:['Throw them back in','Wieder durcheinander','Tout remélanger','Nees duerjerneen'],
  done:['Sixteen receipts, {s} in total. All sorted.','Sechzehn Belege, zusammen {s}. Alles sortiert.','Seize tickets, {s} au total. Tout est rangé.','Siechzéng Ticketen, zesummen {s}. Alles zortéiert.'],
  c0:['Tools','Werkzeug','Outils','Geschir'],c1:['Fuel','Tanken','Carburant','Tanken'],c2:['Phone','Telefon','Téléphone','Telefon'],c3:['Lunch','Essen','Repas','Iessen']},
 css:c=>`${ROOM}
.site{background:#fff;color:#141a2b;font-family:Public,Arial,sans-serif}
h1,h2,h3,blockquote,.brand{font-family:News,Georgia,serif;font-weight:400;letter-spacing:-.03em;line-height:.98;text-wrap:balance}
.desk{position:relative;background:${c.paper};color:${c.ink};height:clamp(700px,58cqw,920px);overflow:hidden}
.desk .bar{padding:22px 4cqw;position:relative;z-index:3}.brand{font-size:32px;font-weight:500}.top{padding:8px 0!important;text-decoration:underline!important}
.say{position:relative;z-index:3;padding:clamp(8px,1.6cqw,28px) 4cqw;width:max(48cqw,560px);max-width:100%;display:grid;gap:20px;justify-items:start;pointer-events:none}.say>*{pointer-events:auto}.say p{font-size:20px;max-width:28em}
.sort{border:0;background:${c.accent};color:${on(c.accent)}!important;font-weight:700!important;font-size:18px!important;padding:0 26px;min-height:56px}.sort:hover{background:#fff;color:#141414!important}.told{min-height:1.6em;font-size:18px!important}
.slip,.sum{position:absolute;left:0;top:0;width:158px;visibility:hidden}.set .slip,.set .sum{visibility:visible}.site .still .slip{transition:none}
.slip{background:#fff;color:#222;font:500 13px/1.45 Plex,monospace;padding:14px 13px 18px;box-shadow:0 5px 14px #0005;transition:transform .95s cubic-bezier(.16,1,.3,1);clip-path:polygon(0 0,100% 0,100% calc(100% - 6px),92% 100%,84% calc(100% - 6px),76% 100%,68% calc(100% - 6px),60% 100%,52% calc(100% - 6px),44% 100%,36% calc(100% - 6px),28% 100%,20% calc(100% - 6px),12% 100%,4% calc(100% - 6px),0 100%)}
.slip span,.slip b{display:block}.slip b{font-weight:500;font-size:17px;text-align:right;margin-top:14px;border-top:1px dashed #777;padding-top:5px}.slip:nth-child(3n) b{margin-top:34px}.slip:nth-child(4n) b{margin-top:52px}.done .slip b{margin-top:4px!important}
.sum{opacity:0;transition:opacity .4s;pointer-events:none}.sum strong{display:block;font:400 29px/1.1 News,Georgia,serif;letter-spacing:-.02em}.done .sum{opacity:1;transition-delay:.55s}
.two{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:36px 5cqw}.two>h2,.two h2{font-size:clamp(38px,5cqw,76px)}
.led li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) auto;gap:6px 28px;padding:20px 0;border-top:1px solid;align-items:baseline}.led li:last-child{border-bottom:1px solid}.led h3{font-weight:500;font-size:min(27px,480px/var(--w));line-height:1.2}.led .price{font:500 20px/1.2 Plex,monospace}
.note{background:${c.accent};color:${on(c.accent)}}.note p{font-size:clamp(20px,2cqw,27px);line-height:1.4;max-width:30em}.pic{height:clamp(300px,46cqw,720px)}
.quote blockquote{font-size:clamp(32px,4.8cqw,80px);max-width:16em}.quote p{margin-top:22px}
.contact{background:${c.paper};color:${c.ink}}.contact .lines{font-size:21px}.contact .go{background:${c.accent};color:${on(c.accent)};margin-top:18px}
@container (max-width:1080px){.desk{height:880px}.say{width:100%;gap:14px}}
@container (max-width:640px){.slip{width:104px;font-size:9.5px;padding:9px 8px 14px}.slip b{font-size:13px;margin-top:8px}.slip:nth-child(3n) b{margin-top:18px}.slip:nth-child(4n) b{margin-top:26px}.done .slip span+span{display:none}.sum{width:86px;font-size:13px;line-height:1.3}.sum strong{font-size:19px}}
@container (max-width:900px){.two,.contact{grid-template-columns:1fr}.led li{grid-template-columns:1fr auto}.led .detail{grid-column:1/-1;grid-row:2}}`,
 body:h=>`<main><section class="desk"><div class="bar">${h.t('name','b','brand')}${h.top()}</div><div class="say"><h1 style="${fit(h.d.heading,{max:6.6,width:46,lines:3,ratio:.46,cap:112,phone:13,phoneLines:2})}">${h.t('heading','span')}</h1>${h.t('intro','p')}<button class="sort" type="button">${h.say('sort')}</button><p class="told" aria-live="polite"></p></div><div class="slips" aria-hidden="true"></div></section>
${h.items(li=>`<li><h3>${li.name}</h3>${li.detail}${li.price}</li>`,'two led in',`<div>${h.t('action','h2')}${h.t('location','p')}</div>`)}${h.pic()}${h.about('note two in')}${h.gallery()}${end(h)}</main>${h.contact('contact two in')}`,
 js(site,w){
  const ac=new AbortController(),o={signal:ac.signal},q=s=>site.querySelector(s),desk=q('.desk'),box=q('.slips');let done=false,wide=0
  const R=[[0,84.9],[1,62.15],[3,14.5],[0,219],[2,39],[1,71.4],[3,18.2],[0,12.75],[2,39],[1,58.3],[3,11.9],[0,46.6],[3,23.4],[1,66.85],[2,39],[0,129.95]]
  let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,spots=R.map(()=>[rnd(),rnd(),rnd()])
  const eur=n=>new Intl.NumberFormat({en:'en-IE',fr:'fr-FR'}[w.lang]||'de-DE',{style:'currency',currency:'EUR'}).format(n),sum=l=>eur(l.reduce((a,r)=>a+r[1],0))
  box.innerHTML=R.map(([c,v],i)=>'<div class="slip"><span>'+w['c'+c]+'</span><span>'+String(i*5%28+1).padStart(2,'0')+'.'+String(i%3+1).padStart(2,'0')+'</span><b>'+eur(v)+'</b></div>').join('')+[0,1,2,3].map(c=>'<div class="sum">'+w['c'+c]+'<strong>'+sum(R.filter(r=>r[0]===c))+'</strong></div>').join('')
  function place(){
   const W=wide=desk.clientWidth,H=desk.clientHeight;if(!W)return
   const small=W<=1080,tiny=W<=640,n=[0,0,0,0],text=q('.say'),low=Math.min(H-330,text.offsetTop+text.offsetHeight)
   desk.classList.add('set');desk.classList.toggle('done',done)
   const left=small?14:Math.max(W*.53,600),col=small?Math.min(tiny?130:230,(W-28)/4):Math.min(190,(W-left-24)/4),gap=small?Math.min(tiny?58:84,(H-low-95)/5):Math.min(92,(H-190)/5),y0=tiny?low+62:small?low+80:150
   box.querySelectorAll('.slip').forEach((e,i)=>{
    const c=R[i][0],[a,b,r]=spots[i];let x,y,t=0
    if(done){x=left+c*col;y=y0+n[c]++*gap;e.style.zIndex=n[c]}
    else{if(small){x=-20+(i%4)*(W-60)/3.4+a*24;y=low-6+Math.floor(i/4)*(H-low-60)/4.2+b*34}else{x=W*.5+(i%4)*(W*.5-90)/3.7+a*40;y=20+Math.floor(i/4)*(H-120)/4+b*70}t=(r-.5)*70;e.style.zIndex=1}
    e.style.width=done?Math.min(tiny?122:small?200:158,col-4)+'px':'';e.style.transform='translate('+x+'px,'+y+'px) rotate('+t+'deg)';e.style.transitionDelay=i*22+'ms'
   })
   box.querySelectorAll('.sum').forEach((e,c)=>e.style.transform='translate('+(left+c*col)+'px,'+(y0-(tiny?46:66))+'px)')
  }
  q('.sort').addEventListener('click',()=>{done=!done;q('.sort').textContent=done?w.back:w.sort;q('.told').textContent=done?w.done.replace('{s}',sum(R)):'';place()},o)
  // The first time the slips lie there at once, later they fly
  const lay=()=>{desk.classList.add('still');place();void desk.offsetWidth;desk.classList.remove('still')}
  const ro=new ResizeObserver(()=>{if(desk.clientWidth!==wide)lay()});ro.observe(desk);document.fonts?.ready.then(lay)
  return()=>{ac.abort();ro.disconnect()}
 }}

// Light in the windows of the cabin. The same size as the photo, so it is cut in the same way
const GLOW='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="1024"><defs><radialGradient id="g"><stop stop-color="#ffb452" stop-opacity=".85"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient></defs><ellipse cx="1008" cy="742" rx="190" ry="100" fill="url(#g)"/></svg>')
/* One day in big photos. A sun to drag turns day into night. */
D['x-day']={kind:'restaurants',fonts:{Tenor:'tenor',Mulish:'mulish'},photo:'x-cabin-hero',colors:['#eceae2','#141a12','#e2c08a'],
 more:[['#f6efe9','#33180f','#f0a566'],['#e2e9ee','#0f2433','#f4c86a'],['#ebe6f0','#231534','#ffb38a']],
 label:['From day to night','Vom Tag zur Nacht','Du jour à la nuit','Vum Dag bis an d’Nuecht'],
 words:{sun:['Make it day or night','Tag oder Nacht machen','Passer du jour à la nuit','Dag oder Nuecht maachen']},
 css:c=>`${ROOM}
.site{background:${c.ink};color:#fff;font-family:Mulish,Arial,sans-serif;line-height:1.6}
h1,h2,h3,blockquote,.brand,.price{font-family:Tenor,Georgia,serif;font-weight:400;line-height:1.04;letter-spacing:-.02em;text-wrap:balance}
.hero{--n:0;position:relative;height:clamp(660px,60cqw,1000px);overflow:hidden;background:#0c1220}.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:60% 50%;filter:brightness(calc(1 - var(--n)*.66)) saturate(calc(1 - var(--n)*.35)) contrast(calc(1 + var(--n)*.1))}
.night{position:absolute;inset:0;opacity:var(--n);background:radial-gradient(circle at 20% 14%,#fff 0 1px,#0000 1.8px),radial-gradient(circle at 64% 9%,#fff 0 1.3px,#0000 2.2px),radial-gradient(circle at 42% 21%,#fff 0 1px,#0000 1.7px),radial-gradient(circle at 83% 17%,#fff 0 1.4px,#0000 2.3px),radial-gradient(circle at 8% 30%,#fff 0 1px,#0000 1.8px),linear-gradient(#0a1440b0,#0a144038 60%,#0a0f1c80);pointer-events:none}
.hero>.glow{opacity:var(--n);filter:none;mix-blend-mode:screen}
.hero:after{content:'';position:absolute;inset:0;background:linear-gradient(#0a0f0c99,#0a0f0c00 42%,#0a0f0c00 60%,#0a0f0cc0);pointer-events:none}
.hero .bar,.hero h1,.hero .low{position:relative;z-index:2}.hero .bar{padding:22px 4cqw}.brand{font-size:28px}.top{border:1px solid #ffffffb0;border-radius:40px}.hero h1{text-align:center;margin:clamp(16px,3cqw,60px) auto 0;padding:0 4cqw}
.hero .low{position:absolute!important;left:4cqw;right:4cqw;bottom:32px;display:flex;justify-content:space-between;align-items:end;gap:18px 40px;font-size:20px}.low p{max-width:28em}
.sun{flex:none;width:min(330px,100%);display:block;border-radius:99px;background:#0008;padding:4px 14px;border:1px solid #ffffff60}
.sun input{appearance:none;-webkit-appearance:none;width:100%;height:46px;background:none;cursor:pointer;display:block}.sun input::-webkit-slider-runnable-track{height:3px;background:linear-gradient(90deg,#ffe9a8,#5a6bb8);border-radius:3px}.sun input::-moz-range-track{height:3px;background:linear-gradient(90deg,#ffe9a8,#5a6bb8)}
.sun input::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:34px;margin-top:-16px;border-radius:50%;background:#ffdf7e;box-shadow:0 0 22px #ffdf7e;border:0}.sun input::-moz-range-thumb{width:34px;height:34px;border-radius:50%;background:#ffdf7e;box-shadow:0 0 22px #ffdf7e;border:0}
.dark .sun input::-webkit-slider-thumb{background:#f4f4ff;box-shadow:inset -9px -3px 0 #a9afc9,0 0 16px #cfd6ff}.dark .sun input::-moz-range-thumb{background:#f4f4ff;box-shadow:inset -9px -3px 0 #a9afc9,0 0 16px #cfd6ff}
.day>h2{padding:clamp(50px,7cqw,110px) 4cqw 0;font-size:clamp(34px,4.4cqw,68px)}.day>h2+ul{margin-top:clamp(36px,5cqw,80px)}
.day li{display:grid;grid-template-columns:1fr 1fr;min-height:clamp(420px,50cqw,820px)}.day li>div{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:18px;padding:40px 6cqw}.day li:nth-child(2n) .ph{order:2}
.ph{overflow:hidden;position:relative}.ph img{position:absolute;left:0;top:-9%;width:100%;height:118%;object-fit:cover;transform:translateY(var(--y,0))}
.day h3{font-size:min(clamp(36px,4.8cqw,78px),100% + 0px)}.day h3{font-size:min(clamp(34px,4.6cqw,74px),52cqw/var(--w))}.day .detail{font-size:20px;max-width:26em;opacity:.88}.day .price{font-size:24px;color:${legible(c.accent,c.ink,'#ffffff')}}
.day li.plain{grid-template-columns:1fr;min-height:0;border-top:1px solid #fff4}
.stay{background:${c.paper};color:${c.ink};display:grid;grid-template-columns:1fr 1fr;gap:26px 5cqw}.stay h2{font-size:clamp(38px,5cqw,84px)}.stay p{font-size:clamp(19px,1.7cqw,25px)}
.quote{text-align:center}.quote blockquote{font-size:clamp(28px,3.8cqw,60px);line-height:1.2;max-width:20em;margin:auto}.quote p{margin-top:24px}
.contact{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1fr 1fr;gap:26px 5cqw}.contact h2{font-size:clamp(38px,5cqw,84px)}.contact .lines{font-size:20px}.contact .go{border:1px solid;border-radius:40px;margin-top:20px}
@container (max-width:760px){.hero{height:max(660px,172cqw)}.hero>img{object-position:82% 50%}.hero .low{flex-direction:column;align-items:flex-start;font-size:18px}.day li{grid-template-columns:1fr;min-height:0}.day li .ph{order:0!important;aspect-ratio:1}.day li>div:not(.ph){padding:34px 5cqw 54px}.day h3{font-size:min(38px,120cqw/var(--w))}.stay,.contact{grid-template-columns:1fr}}`,
 body:h=>{const pics=['x-cabin-breakfast','x-cabin-room','x-cabin-bath'];let k=0
  // With own photos only own photos are shown
  const pic=i=>h.d.gallery.length||h.own?h.d.gallery[i]:pics[i]&&h.asset(pics[i])
  return `<header class="hero"><img src="${h.photo}" alt="${safe(h.d.alt)}"><div class="night"></div>${h.own?'':`<img class="glow" src="${GLOW}" alt="">`}<div class="bar">${h.t('name','b','brand')}${h.top()}</div><h1 style="${fit(h.d.heading,{max:7.2,width:84,lines:2,ratio:.55,cap:116,phone:12.5})}">${h.t('heading','span')}</h1><div class="low">${h.t('intro','p')}<label class="sun"><input type="range" min="0" max="100" value="0" aria-label="${h.say('sun')}"></label></div></header>
<main>${h.items(li=>{const p=pic(k++);return `<li${p?'':' class="plain"'}>${p?`<div class="ph"><img src="${p}" alt=""></div>`:''}<div>${li.price}<h3>${li.name}</h3>${li.detail}</div></li>`},'day',h.t('action','h2'))}${h.about('stay in')}${end(h)}</main>${h.contact('contact in',h.t('location','p'))}`},
 js(site){
  const ac=new AbortController(),o={signal:ac.signal},q=s=>site.querySelector(s),hero=q('.hero'),r=q('.sun input'),still=matchMedia('(prefers-reduced-motion:reduce)').matches
  r.addEventListener('input',()=>{hero.style.setProperty('--n',r.value/100);hero.classList.toggle('dark',r.value>50)},o)
  const drift=()=>{for(const e of site.querySelectorAll('.ph')){const b=e.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight)e.style.setProperty('--y',(((b.top+b.height/2)/innerHeight-.5)*-12).toFixed(2)+'%')}}
  if(!still)document.addEventListener('scroll',drift,{...o,capture:true,passive:true})
  return()=>ac.abort()
 }}

/* A house. The red dot walks from room to room with the visitor. */
D['x-house']={kind:'construction',fonts:{Albert:'albert'},photo:null,colors:['#ffffff','#000000','#e5231b'],
 more:[['#10316b','#eaf2ff','#ffd34a'],['#f3ead9','#2a1a12','#1f58d8'],['#161616','#f3f3ee','#ff7a2a']],
 label:['House to walk through','Haus zum Durchlaufen','Maison à visiter','Haus fir duerchzegoen'],
 words:{tip:['The dot is you. Walk through the house.','Der Punkt sind Sie. Gehen Sie durchs Haus.','Le point, c’est vous. Promenez-vous dans la maison.','De Punkt, dat sidd Dir. Gitt duerch d’Haus.']},
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Albert,Arial,sans-serif;padding:clamp(14px,2.4cqw,34px)}
.plan{position:relative;border:14px solid ${c.ink};display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-template-rows:auto auto auto}
.room{position:relative;padding:24px 26px 84px;border:0 solid ${c.ink}}.a{grid-column:1/8;border-right-width:8px;border-bottom-width:8px;min-height:clamp(380px,34cqw,560px)}.a,.c{padding-right:88px}.b{grid-column:8/13;border-bottom-width:8px}.c{grid-column:1/6;border-right-width:8px;border-bottom-width:14px;min-height:250px}.d{grid-column:6/13;border-bottom-width:14px}
.f{grid-column:1/13;background-image:radial-gradient(${c.ink} 1px,#0000 1.4px);background-size:19px 19px}.f>div{background:${c.paper};display:inline-grid;grid-template-columns:auto auto;gap:14px 50px;padding:22px 26px}
h1{font-weight:300;line-height:.96;letter-spacing:-.05em}h2{font-weight:600;font-size:19px;line-height:1.3;margin-bottom:14px}.big{font-size:clamp(21px,1.9cqw,28px);line-height:1.32;font-weight:300;letter-spacing:-.015em;max-width:26em}.brand{display:block;font-weight:600;font-size:23px;padding-right:44px;margin-bottom:clamp(20px,3cqw,54px)}
.b ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:24px 18px}.b svg.draw{width:100%;height:auto}.b h3{font-weight:600;font-size:18px;line-height:1.3;margin-top:8px}.b .detail{font-size:16px;line-height:1.4}.b .price{font-weight:600}
.door{position:absolute;width:74px;height:74px;overflow:visible;pointer-events:none;z-index:2}.door rect{fill:${c.paper}}.door path{fill:none;stroke:${c.ink};stroke-width:1.5}
.you{position:absolute;left:-15px;top:-15px;width:30px;height:30px;border-radius:50%;background:${c.accent};z-index:6;pointer-events:none;transition:transform .55s cubic-bezier(.3,.1,.2,1)}.tip{padding:12px 2px 0;font-size:17px}
.lines{font-size:19px}.go{background:${c.accent};color:${on(c.accent)};margin-top:14px}.pic{height:clamp(300px,46cqw,720px);margin-top:26px}.gal{margin-top:26px;--gap:14px}.quote{padding:clamp(40px,6cqw,90px) 0}.quote blockquote{font-weight:300;font-size:clamp(30px,4.4cqw,70px);line-height:1.08;letter-spacing:-.04em;max-width:18em}.quote p{margin-top:18px}
@container (max-width:900px){.plan{display:block;border-width:10px}.room{border-width:0 0 10px!important;padding:22px 18px 84px!important;min-height:0!important}.f{border:0!important}.f>div{display:grid;grid-template-columns:1fr;padding:16px}}`,
 body:h=>{let k=0
  const tree=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/><path d="M${x} ${y}V104"/>`
  const P=[`<path d="M6 104V70L112 40V104M22 104V78H50V104M60 104V72H100V104M22 91H50M80 72V104"/>`+tree(126,74,13),`<path d="M12 104V62L62 24 112 62V104M34 104V72H90V104M62 72V104M2 104M12 62H112M50 46H74V62H50Z"/>`+tree(128,82,9),`<path d="M52 104V22L88 12V104M58 34H82V48H58ZM58 56H82V70H58ZM64 104V80H78V104M20 104V46H52M88 40H122V104M28 58H44V72H28ZM96 54H114V70H96Z"/>`,`<path d="M8 104V58H70V104M70 104V36L124 58V104M16 68H38V84H16ZM46 104V70H60V104M80 66H112V88H80Z"/>`+tree(136,86,6)]
  return `<main><div class="plan"><section class="room a" tabindex="0">${h.t('name','b','brand')}<h1 style="${fit(h.d.heading,{max:6.4,width:50,lines:3,ratio:.5,cap:108,phone:12.5})}">${h.t('heading','span')}</h1></section>
${h.items(li=>`<li><svg class="draw" viewBox="0 0 142 106" fill="none" stroke="${h.c.ink}" stroke-width="1.6" aria-hidden="true">${P[k++%4]}<path d="M0 104H142"/></svg><h3>${li.name}</h3>${li.detail}${li.price}</li>`,'room b',h.t('action','h2'),'tabindex="0"')||'<section class="room b" tabindex="0"></section>'}
<section class="room c" tabindex="0">${h.t('location','h2')}${h.t('intro','p','big')}</section><section class="room d" tabindex="0">${h.t('aboutTitle','h2')}${h.t('story','p','big')}</section>
<section class="room f" id="contact" tabindex="0"><div><h2>${h.word('contact')}</h2><div>${h.lines()}</div></div></section><span class="you" aria-hidden="true"></span></div><p class="tip">${h.say('tip')}</p>${h.pic()}${h.gallery()}${end(h)}</main>`},
 js(site){
  const ac=new AbortController(),o={signal:ac.signal},q=s=>site.querySelector(s),plan=q('.plan'),you=q('.you'),rooms=[...plan.querySelectorAll('.room')]
  // Doors: the room, the wall it sits on, and where along it
  const D=[[0,'r',.3],[0,'b',.3],[1,'b',.5],[2,'r',.35],[2,'g',.6]],G={'0-1':0,'0-2':1,'1-3':2,'2-3':3,'2-4':4},next=[[1,2],[0,3],[0,3,4],[1,2],[2]];let here=0,timer,was=0
  const small=()=>plan.offsetWidth<=890
  function doors(){
   plan.querySelectorAll('.door').forEach(e=>e.remove())
   if(small()){rooms.slice(0,4).forEach(r=>r.insertAdjacentHTML('beforeend','<svg class="door" style="right:26px;bottom:-10px" viewBox="0 0 74 74"><rect x="8" y="64" width="58" height="10"/><path d="M8 64V6A58 58 0 0 1 66 64"/></svg>'));return}
   for(const [i,s,p] of D){const W=s==='g'?14:i===1?8:8
    rooms[i].insertAdjacentHTML('beforeend',s==='r'?'<svg class="door" style="right:-8px;top:'+p*100+'%" viewBox="0 0 74 74"><rect x="66" y="8" width="8" height="58"/><path d="M66 8H8A58 58 0 0 0 66 66"/></svg>':'<svg class="door" style="bottom:-'+W+'px;left:'+p*100+'%" viewBox="0 0 74 74"><rect x="8" y="'+(74-W)+'" width="58" height="'+W+'"/><path d="M8 '+(74-W)+'V'+(16-W)+'A58 58 0 0 1 66 '+(74-W)+'"/></svg>')}
  }
  const pos=p=>you.style.transform='translate('+p[0]+'px,'+p[1]+'px)',box=e=>[e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight]
  const spot=i=>{const [x,y,w,h]=box(rooms[i]);return small()?[x+w-34,y+34]:[x+w-46,y+h-44]}
  function path(a,b){const l=[[a]],seen=new Set([a]);while(l.length){const p=l.shift(),e=p.at(-1);if(e===b)return p;for(const n of next[e])if(!seen.has(n)){seen.add(n);l.push([...p,n])}}}
  function walk(to){
   if(to===here)return;clearTimeout(timer);const steps=[]
   if(!small()){const p=path(here,to);for(let k=1;k<p.length;k++){const [r,s,at]=D[G[[p[k-1],p[k]].sort().join('-')]],[x,y,W,H]=box(rooms[r]);steps.push(s==='r'?[x+W-4,y+H*at+37]:[x+W*at+37,y+H-4])}}
   steps.push(spot(to));here=to;const go=()=>{const s=steps.shift();if(!s)return;pos(s);timer=setTimeout(go,480)};go()
  }
  rooms.forEach((r,i)=>{r.addEventListener('click',()=>walk(i),o);r.addEventListener('focus',()=>walk(i),o);r.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')walk(i)},o)})
  const settle=()=>{doors();you.style.transition='none';pos(spot(here));void you.offsetWidth;you.style.transition=''},ro=new ResizeObserver(()=>{const n=plan.offsetWidth*1e4+plan.offsetHeight;if(n!==was){was=n;settle()}});ro.observe(plan);document.fonts?.ready.then(settle)
  return()=>{clearTimeout(timer);ac.abort();ro.disconnect()}
 }}

/* Before and after: wipe the dirt off the photo */
D['x-wipe']={kind:'garages',fonts:{Krona:'krona',Barlow:'barlow'},photo:'x-car-clean',colors:['#060606','#eeeeee','#ffffff'],
 more:[['#0c1a2e','#eef4ff','#ffb020'],['#2a0b0b','#fff0ec','#ff5a3c'],['#e9e6df','#141414','#d8321e']],
 label:['Before and after','Vorher und nachher','Avant et après','Virdrun an duerno'],
 words:{drag:['Drag across the photo.','Ziehen Sie über das Foto.','Glissez sur la photo.','Zitt iwwer d’Foto.']},
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Barlow,Arial,sans-serif;font-weight:500;font-size:20px}
h1,h2,h3,.brand,.price,blockquote{font-family:Krona,Arial,sans-serif;font-weight:400;letter-spacing:-.045em;line-height:1.05}
.wash{--x:50%;position:relative;height:clamp(620px,58cqw,960px);overflow:hidden;touch-action:pan-y;cursor:ew-resize;user-select:none;-webkit-user-select:none;color:#fff;background:#111}
.wash img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}.dirt{position:absolute;inset:0;clip-path:inset(0 0 0 var(--x));pointer-events:none}
.mud img{filter:sepia(.75) brightness(.62) contrast(.86) saturate(.75)}.mud:after{content:'';position:absolute;inset:0;background:radial-gradient(circle at 20% 30%,#6b533a88 0 6px,#0000 9px) 0 0/71px 83px,radial-gradient(circle at 60% 70%,#4c3a2799 0 9px,#0000 13px) 0 0/127px 109px,radial-gradient(circle at 40% 50%,#8a6d4b66 0 3px,#0000 5px) 0 0/37px 43px}
.edge{position:absolute;z-index:3;top:0;bottom:0;left:var(--x);width:2px;margin-left:-1px;background:#fff;pointer-events:none}.edge:after{content:'';position:absolute;top:50%;left:50%;width:64px;height:64px;margin:-32px;border-radius:50%;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2'%3E%3Cpath d='M9 7l-5 5 5 5M15 7l5 5-5 5'/%3E%3C/svg%3E") center/30px no-repeat}
.wash input{position:absolute;width:1px;height:1px;opacity:0;bottom:40px;left:50%}.wash:has(input:focus-visible) .edge:after{outline:4px solid #fff;outline-offset:5px}
.shade{position:absolute;inset:0;z-index:2;background:linear-gradient(#000a,#0000 34%,#0000 56%,#000d);pointer-events:none}
.wash .bar,.wash .low{position:absolute;z-index:4;left:4cqw;right:4cqw;pointer-events:none}.wash .bar{top:20px}.wash .bar>*,.wash .low [data-e]{pointer-events:auto}.brand{font-size:24px}.top{padding:8px 0!important;text-decoration:underline!important}.low{bottom:32px}.low p{margin-top:14px;font-size:21px;max-width:30em}.low .hint{opacity:.8;font-size:18px;margin-top:8px}
.jobs>h2{font-size:24px;margin-bottom:12px}.jobs li{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1.2fr) auto;gap:8px 34px;align-items:baseline;padding:30px 0;border-bottom:1px solid ${mix(c.paper,c.ink,.3)}}.jobs h3{font-size:min(clamp(26px,3.7cqw,60px),64cqw/var(--w))}.jobs .detail{max-width:26em;color:${mix(c.ink,c.paper,.18)}}.jobs .price{font-size:clamp(21px,2cqw,32px);color:${legible(c.accent,c.paper,c.ink)}}
.beads{position:relative;min-height:clamp(460px,54cqw,860px);display:grid;align-items:end;overflow:hidden;color:#fff;background:#000}.beads>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.beads:after{content:'';position:absolute;inset:0;background:linear-gradient(#0000 25%,#000d)}.beads>div{position:relative;z-index:2}.beads h2{font-size:clamp(30px,4.8cqw,80px);max-width:13em}.beads p{font-size:21px;max-width:32em;margin-top:18px}
.quote blockquote{font-size:clamp(28px,4cqw,66px);line-height:1.12}.quote p{margin-top:22px}
.contact{display:grid;grid-template-columns:1fr 1fr;gap:26px 5cqw}.contact h2{font-size:clamp(30px,4.8cqw,80px)}.contact .lines{font-size:22px}.contact .go{background:${c.accent};color:${on(c.accent)};margin-top:16px}
@container (max-width:760px){.wash{height:max(620px,165cqw)}.wash img{object-position:72% 50%}.jobs li{grid-template-columns:1fr auto}.jobs .detail{grid-row:2;grid-column:1/-1}.jobs h3{font-size:min(27px,96cqw/var(--w))}.contact{grid-template-columns:1fr}}`,
 body:h=>{const g=h.d.gallery,before=h.own?g[0]||h.photo:h.asset('x-car-dirty'),wet=h.own||g.length?g[1]:h.asset('x-car-beads')
  return `<header class="wash"><img src="${h.photo}" alt="${safe(h.d.alt)}"><div class="dirt${h.own&&!g[0]?' mud':''}"><img src="${before}" alt=""></div><input type="range" min="0" max="100" value="50" aria-label="${h.say('drag')}"><span class="edge"></span><span class="shade"></span><div class="bar">${h.t('name','b','brand')}${h.top()}</div><div class="low"><h1 style="${fit(h.d.heading,{max:6.8,width:88,lines:2,ratio:.72,cap:116,phone:10.5})}">${h.t('heading','span')}</h1>${h.t('intro','p')}<p class="hint">${h.say('drag')}</p></div></header>
<main>${h.items(li=>`<li><h3>${li.name}</h3>${li.detail}${li.price||'<span></span>'}</li>`,'jobs in',h.t('action','h2'))}${h.has('aboutTitle')||h.has('story')?`<section class="beads in">${wet?`<img src="${wet}" alt="">`:''}<div>${h.t('aboutTitle','h2')}${h.t('story','p')}</div></section>`:''}${g.length>2?`<div class="gal" style="--n:${Math.min(4,g.length-2)}">${g.slice(2).map(x=>`<img src="${x}" alt="">`).join('')}</div>`:''}${end(h)}</main>${h.contact('contact in',h.t('location','p'))}`},
 js(site){
  const ac=new AbortController(),o={signal:ac.signal},w=site.querySelector('.wash'),r=w.querySelector('input');let held=false
  const set=v=>{r.value=v;w.style.setProperty('--x',v+'%')},at=e=>{const b=w.getBoundingClientRect();set(Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100)))}
  w.addEventListener('pointerdown',e=>{if(e.target.closest('a,[data-e]'))return;held=true;at(e)},o)
  addEventListener('pointermove',e=>{if(held)at(e)},o);for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>held=false,o)
  r.addEventListener('input',()=>set(r.value),o)
  return()=>ac.abort()
 }}

/* Every service is a scoop. The cone holds five. */
D['x-scoops']={kind:'restaurants',fonts:{Bagel:'bagel',Nunito:'nunito'},photo:null,colors:['#ffb3cf','#4a0722','#ffe04a'],
 more:[['#8fdceb','#0b3440','#ffd23f'],['#ffe766','#4a3200','#ff7aa8'],['#d6f08a','#22350a','#ff9d5c']],
 label:['Scoops to stack','Kugeln zum Stapeln','Boules à empiler','Bulle fir ze stapelen'],
 words:{s0:['Pick one. Then another one.','Such dir etwas aus. Dann noch etwas.','Choisis. Puis encore une.','Sich dir eppes eraus. An dann nach eppes.'],s1:['Good choice. It looks lonely, though.','Gute Wahl. Sieht aber einsam aus.','Bon choix. Mais elle est un peu seule.','Gutt gewielt. Mee si ass eleng.'],
  s2:['Two is a normal amount.','Zwei ist eine normale Menge.','Deux, c’est raisonnable.','Zwou ass eng normal Portioun.'],s3:['Three. Hold it straight.','Drei. Gerade halten.','Trois. Tiens-la bien droite.','Dräi. Hal se riicht.'],s4:['Four. People are looking.','Vier. Die Leute schauen schon.','Quatre. Les gens regardent.','Véier. D’Leit kucke schonn.'],
  s5:['Five. Please stop.','Fünf. Bitte aufhören.','Cinq. Arrête, s’il te plaît.','Fënnef. Hal op, wann ech gelift.'],s6:['We told you. Here is a new cone.','Wir haben es gesagt. Hier ist eine neue Waffel.','On t’avait prévenu. Voilà un nouveau cornet.','Mir hunn et gesot. Hei ass en neie Cornet.'],add:['One scoop','Eine Kugel','Une boule','Eng Bull']},
 css:c=>`${ROOM}
.site{--bg:${c.paper};--ink:${c.ink};background:var(--bg);color:var(--ink);font-family:Nunito,Arial,sans-serif;font-weight:700;transition:background .45s}
h1,h2,h3,.brand,blockquote,.price{font-family:Bagel,sans-serif;font-weight:400;letter-spacing:-.02em;line-height:1}
.head{padding:16px 4cqw;position:relative;z-index:2}.brand{font-size:34px}.top{padding:8px 0!important;text-decoration:underline!important}
.stand{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:0 3cqw;padding:0 4cqw}.fl{padding:clamp(8px,2cqw,40px) 0 clamp(36px,5cqw,80px);position:relative;z-index:1}.fl>p{font-size:20px;margin:18px 0 0;max-width:26em}
.fl h2{font-size:24px;margin:clamp(24px,3.4cqw,50px) 0 6px}.fl li{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:0 16px;align-items:center;padding:12px 0;border-top:3px solid;cursor:pointer}.fl li:last-child{border-bottom:3px solid}
.fl h3{font-size:max(24px,min(clamp(28px,4.2cqw,66px),62cqw/var(--w)))}.fl .price{font-size:clamp(20px,2cqw,30px)}.fl .detail{grid-column:1;font-size:17px;line-height:1.35}.plus{grid-column:3;grid-row:1/span 2;width:52px;height:52px;border:0;border-radius:50%;background:var(--ink);color:var(--bg)!important;font:400 34px/1 Bagel,sans-serif!important;transition:transform .25s}.plus:hover{transform:scale(1.14)}.fl .price{grid-column:2;grid-row:1/span 2}
.told{min-height:3em}
.cone{position:sticky;top:10px;width:100%;height:clamp(560px,56cqw,860px);overflow:visible;align-self:start}
.sc{animation:plop .5s cubic-bezier(.2,1.1,.3,1)}@keyframes plop{from{transform:translateY(-190px) scale(.96,1.06)}65%{transform:translateY(0) scale(1.05,.93)}}
.tower{transform-origin:200px 600px;transition:transform .6s cubic-bezier(.16,1,.3,1)}.tower.fall{transform:rotate(100deg) translate(40px,120px)!important;transition:transform .9s cubic-bezier(.6,0,.9,.5)}
.van{background:var(--ink);color:var(--bg);display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.van h2,.contact h2{font-size:clamp(42px,7cqw,112px)}.van p{font-size:clamp(20px,1.9cqw,26px);align-self:end}.pic{height:clamp(300px,50cqw,800px)}
.quote blockquote{font-size:clamp(34px,5cqw,84px)}.quote p{margin-top:20px}
.contact{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.contact .lines{font-size:21px}.contact .go{background:${on(c.accent)};color:${c.accent};border-radius:40px;margin-top:16px}
@container (max-width:760px){.stand{grid-template-columns:1fr}.fl{display:contents}.cone{height:88cqw;position:relative;top:0;order:1}.fl h2,.fl ul,.fl .told{order:2}.fl .told{order:1;text-align:center;margin:12px auto 0;min-height:1.5em}.fl ul{margin-bottom:44px}.fl .price{grid-row:1}.fl .detail{grid-column:1/3}.van,.contact{grid-template-columns:1fr}.fl{padding-bottom:0}}
@media(prefers-reduced-motion:reduce){.sc{animation:none}.tower{transition:none}}`,
 body:h=>`<header class="head bar">${h.t('name','b','brand')}${h.top()}</header><main><div class="stand"><div class="fl"><h1 style="${fit(h.d.heading,{max:6.4,width:50,lines:3,ratio:.56,cap:100,phone:12.5})}">${h.t('heading','span')}</h1>${h.t('intro','p')}${h.t('action','h2')}${h.list(li=>`<li><h3>${li.name}</h3>${li.price}${li.detail}<button class="plus" type="button" aria-label="${h.say('add')}">+</button></li>`)}<p class="told" aria-live="polite"></p></div>
<svg class="cone" viewBox="0 0 400 860" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g class="tower"><g class="scoops"></g><g class="waffle"></g></g></svg></div>${h.about('van in')}${h.pic()}${h.gallery()}${end(h)}</main>${h.contact('contact in',h.t('location','p'))}`,
 js(site,w,c){
  // Scoop, darker, light, colour of the page, colour of the text
  const F=[['#ee3e78','#c9205a','#ff7fa8','#ffb3cf','#4a0722'],['#a9cc62','#84a83f','#cde796','#d6f08a','#22350a'],['#7a46b4','#5b2c93','#a277d6','#cbb0ff','#2a0e4d'],['#b57a48','#8e5829','#d5a475','#f3b67c','#3e1e08'],['#ffdc3c','#e6b90f','#fff08e','#ffe766','#4a3200'],['#fff4e0','#ebd8b6','#ffffff','#8fdceb','#0b3440']]
  const ac=new AbortController(),o={signal:ac.signal},q=s=>site.querySelector(s),tower=q('.tower'),timers=[];let stack=[],busy=false
  const scoop=(f,k)=>{const c=F[f],y=560-k*94,x=200+(k%2?9:-7)*(k?1:0),m=k%2?-1:1
   return '<g transform="translate('+x+' '+y+') scale('+m+' 1)"><g class="sc" style="transform-origin:0 60px'+(k<stack.length-1?';animation:none':'')+'"><path fill="'+c[0]+'" d="M-96 22C-104-52-52-98 4-97 66-96 104-46 95 24 108 30 106 50 91 50 82 50 80 44 72 46 62 49 64 82 51 82 38 82 42 50 29 49 16 48 16 60 4 60-9 60-9 47-22 48-34 49-32 68-45 68-58 68-54 46-66 46-76 47-79 52-90 50-107 47-108 28-96 22Z"/><path fill="'+c[1]+'" opacity=".55" d="M95 24C106 30 106 50 91 50 82 50 80 44 72 46 62 49 64 82 51 82 47 82 44 78 43 72 50 60 48 36 66 28 78 22 88 0 88-28 95-10 97 8 95 24Z"/><path fill="none" stroke="'+c[2]+'" stroke-width="13" stroke-linecap="round" d="M-66-18C-60-46-42-64-20-70M4-75 6-75"/><path fill="none" stroke="'+c[1]+'" opacity=".6" stroke-width="4" stroke-linecap="round" d="M-60 14C-40 24-14 26 8 18M-30-24C-10-14 20-14 44-26M14 2C30 4 44 0 56-8"/></g></g>'}
  let l='';for(const [x,y] of [[150,646],[200,646],[250,646],[165,700],[215,700],[175,754],[210,754],[190,806]])l+='M'+(x-20)+' '+(y-34)+'l40 44M'+(x+20)+' '+(y-34)+'l-40 44'
  q('.waffle').innerHTML='<path fill="#e9a24b" d="M112 600H288L212 846Q200 864 188 846Z"/><path d="'+l+'" stroke="#b86e20" stroke-width="5" fill="none"/><path d="M288 600 212 846 200 860 250 600Z" fill="#8a4a10" opacity=".28"/><path fill="#f4b768" d="M100 584Q200 604 300 584L296 616Q200 640 104 616Z"/><path fill="none" stroke="#b86e20" stroke-width="4" d="M104 616Q200 640 296 616"/>'
  function paint(page){
   q('.scoops').innerHTML=stack.map(scoop).join('')
   if(page){const f=F[stack.at(-1)];site.style.setProperty('--bg',f[3]);site.style.setProperty('--ink',f[4])}
   tower.style.transform='rotate('+[0,0,1,-2,3.5,-6][Math.min(5,stack.length)]+'deg)'
  }
  const tell=n=>q('.told').textContent=w['s'+n]
  function add(f){
   if(busy)return;stack.push(f);paint(true);tell(stack.length)
   if(stack.length<6)return
   busy=true;tower.classList.add('fall')
   timers.push(setTimeout(()=>{tower.style.transition='none';tower.classList.remove('fall');stack=[];q('.scoops').innerHTML='';tower.getBoundingClientRect();tower.style.transition='';busy=false},1100))
  }
  site.querySelectorAll('.fl li').forEach((e,i)=>e.addEventListener('click',()=>add(i%6),o))
  stack=[3,5,0];paint(false);tell(3)
  return()=>{timers.forEach(clearTimeout);ac.abort()}
 }}

/* An old computer with windows that move */
D['x-windows']={kind:'garages',fonts:{Pixelify:'pixelify',VT:'vt323'},photo:null,colors:['#1f7f7a','#000000','#14207a'],
 more:[['#3a5fa8','#000000','#7a1450'],['#55406e','#000000','#1c5a3a'],['#c56a3a','#000000','#2c2c2c']],
 label:['Computer that works','Computer zum Bedienen','Ordinateur qui marche','Computer, dee geet'],
 words:{x:['Close','Schließen','Fermer','Zoumaachen'],no:['Do not click','Nicht klicken','Ne pas cliquer','Net klicken'],clean:['Remove virus','Virus entfernen','Enlever le virus','Virus ewechmaachen'],oh:['Oh no','Oh nein','Oh non','O nee'],about:['About us','Über uns','À propos','Iwwer eis'],
  v0:['You clicked. Everybody clicks.','Sie haben geklickt. Alle klicken.','Vous avez cliqué. Tout le monde clique.','Dir hutt geklickt. Jiddereen klickt.'],v1:['Your computer has a cold.','Ihr Computer hat Schnupfen.','Votre ordinateur est enrhumé.','Äre Computer huet de Schnapp.'],v2:['There is nothing to win here.','Hier gibt es nichts zu gewinnen.','Il n’y a rien à gagner ici.','Hei gëtt et näischt ze gewannen.']},
 css:c=>`${ROOM}
.site{color:#000;font:400 23px/1.18 VT,monospace;font-variant-ligatures:none;background:${c.paper}}
.desk{--g:#c9c5bc;position:relative;height:clamp(800px,62cqw,980px);overflow:hidden;background:${c.paper} radial-gradient(${mix(c.paper,'#000000',.14)} 1px,#0000 1.2px) 0 0/4px 4px}
.icons{position:absolute;left:14px;top:18px;display:grid;gap:14px}.icons button{width:116px;border:0;background:none;color:${on(c.paper)}!important;display:grid;justify-items:center;gap:4px;font:400 21px/1 VT,monospace!important;padding:6px 2px}.icons span{padding:2px 5px}.icons button:hover span,.icons button:focus-visible span{background:${c.accent};color:${on(c.accent)}}.icons svg{width:54px;height:54px;shape-rendering:crispEdges}
.win{position:absolute;left:170px;top:40px;background:var(--g);border:2px solid;border-color:#fff #000 #000 #fff;box-shadow:inset -2px -2px 0 #6d6a63;padding:4px;width:min(480px,calc(100cqw - 24px))}.win[hidden]{display:none}.w-hello{width:min(620px,calc(100cqw - 24px))}
.tit{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#8a877f;color:#f3f1ea;font:600 21px/1.1 Pixelify,monospace;padding-left:9px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}.win.up .tit{background:${c.accent};color:${on(c.accent)}}
.tit button{flex:none;width:44px;height:40px;font:700 20px/1 Pixelify,monospace!important;padding:0}.b,.tit button,.task button,.go{background:var(--g)!important;color:#000!important;border:2px solid;border-color:#fff #000 #000 #fff!important;box-shadow:inset -2px -2px 0 #6d6a63}.b:active,.tit button:active,.on>.b{border-color:#000 #fff #fff #000!important;box-shadow:none}
.b{min-height:46px;padding:4px 16px}.go{font-weight:400!important}.cont{padding:18px 16px;display:grid;gap:16px;max-height:clamp(560px,48cqw,760px);overflow:auto}.cont>*{min-width:0}h1{font-family:Pixelify,monospace;font-weight:700;line-height:.97;letter-spacing:-.02em}.row{display:flex;flex-wrap:wrap;gap:10px}
.pick{display:grid;gap:8px}.pick .b{width:100%;text-align:left;display:flex;justify-content:space-between;gap:14px;align-items:center}.pick h3{font:inherit}.pick .price{font-weight:400;flex:none}.pick .more{display:none;background:#fff;border:2px solid;border-color:#6d6a63 #fff #fff #6d6a63;padding:10px 12px;margin-top:4px}.pick .on .more{display:block}
.well{background:#fff;border:2px solid;border-color:#6d6a63 #fff #fff #6d6a63;padding:12px 14px}.win .pic{height:260px}.win .gal{--gap:6px}
.pop{width:min(340px,calc(100cqw - 30px))}.task{position:absolute;z-index:900;left:0;right:0;bottom:0;height:54px;background:var(--g);border-top:2px solid #fff;display:flex;align-items:center;gap:8px;padding:0 6px}.task button{min-height:44px;padding:0 14px;font:700 21px/1 Pixelify,monospace!important}.task output{margin-left:auto;border:2px solid;border-color:#6d6a63 #fff #fff #6d6a63;padding:6px 12px}
@container (max-width:760px){.site{font-size:21px}.desk{height:940px}.icons{grid-auto-flow:column;left:4px;right:4px;top:8px;gap:0}.icons button{width:auto}.icons svg{width:44px;height:44px}.win{left:12px;top:100px}.cont{max-height:560px}}`,
 body:h=>{
  const px=l=>`<svg viewBox="0 0 18 18" aria-hidden="true">${l.map(([c,x,y,a,b])=>`<rect fill="${c}" x="${x}" y="${y}" width="${a}" height="${b}"/>`).join('')}</svg>`
  const I=[[['#000',1,2,16,12],['#C9C5BC',2,3,14,10],['#14207A',3,4,12,8],['#fff',5,6,2,2],['#fff',11,6,2,2],['#fff',6,10,6,1],['#000',6,14,6,1],['#C9C5BC',4,15,10,2]],[['#000',2,3,14,12],['#F4D35E',3,4,12,10],['#000',5,6,8,1],['#000',5,8,8,1],['#000',5,10,5,1]],[['#000',4,1,10,10],['#E4572E',5,2,8,8],['#fff',7,4,4,4],['#000',6,11,6,2],['#E4572E',7,11,4,1],['#000',8,13,2,4]]]
  const win=(id,title,inside,at,hide)=>`<section class="win w-${id}" data-win="${id}" data-at="${at}"${hide?' hidden':''}><div class="tit"><span>${title}</span><button type="button" aria-label="${h.say('x')}">×</button></div><div class="cont">${inside}</div></section>`
  const about=h.has('aboutTitle')||h.has('story')||h.photo||h.d.gallery.length||h.has('quote'),action=h.has('action')?safe(h.d.action):'…'
  return `<main class="desk"><div class="icons">${h.d.items.length?`<button type="button" data-open="ask">${px(I[0])}<span>${action}</span></button>`:''}${about?`<button type="button" data-open="about">${px(I[1])}<span>${h.say('about')}</span></button>`:''}<button type="button" data-open="contact">${px(I[2])}<span>${h.word('contact')}</span></button></div>
${win('contact',h.word('contact'),`<div class="well">${h.t('location','p')}${h.lines()}</div>`,'.14,.6')}
${about?win('about',h.t('aboutTitle','span')||h.say('about'),`${h.t('story','p','well')}${h.pic()}${h.gallery()}${h.has('quote')?`<div class="well">${h.t('quote','blockquote')}${h.t('author','p')}</div>`:''}`,'.5,.08',true):''}
${h.d.items.length?win('ask',h.t('action','span')||'…',h.list((li)=>`<li><div class="b" role="button" tabindex="0"><h3>${li.name}</h3>${li.price}</div>${li.detail?`<div class="more">${li.detail}</div>`:''}</li>`).replace('<ul>','<ul class="pick">'),'.6,.32'):''}
${win('hello',h.t('name','span'),`<h1 style="${fit(h.d.heading,{max:4.8,width:42,lines:4,ratio:.56,cap:66,phone:11.5})}">${h.t('heading','span')}</h1>${h.t('intro','p')}<div class="row"><button class="b" type="button" data-open="contact">${h.word('contact')}</button><button class="b no" type="button">${h.say('no')}</button></div>`,'.16,.05')}
<div class="pops"></div><div class="task"><button type="button" data-open="hello">Start</button><button type="button" class="clean" hidden>${h.say('clean')}</button><output></output></div></main>`},
 js(site,w){
  const ac=new AbortController(),o={signal:ac.signal},q=s=>site.querySelector(s),desk=q('.desk'),pops=q('.pops'),timers=[];let z=10,drag,wide=0
  const up=e=>{site.querySelectorAll('.win').forEach(x=>x.classList.remove('up'));e.classList.add('up');e.style.zIndex=++z}
  const put=(e,x,y)=>{const W=desk.clientWidth,H=desk.clientHeight-54;e.style.left=Math.max(4-e.offsetWidth*.5,Math.min(W-e.offsetWidth*.5,x))+'px';e.style.top=Math.max(0,Math.min(H-44,y))+'px'}
  function place(){
   const W=wide=desk.clientWidth,H=desk.clientHeight;if(!W)return
   let y=100
   for(const n of W>760?['contact','about','ask','hello']:['hello','ask','about','contact']){const e=q('.w-'+n);if(!e||e.moved)continue
    if(W<=760){if(n==='contact'&&!e.asked)e.hidden=true;put(e,12,n==='about'||n==='contact'?130:y);if(n==='hello')y+=e.offsetHeight-6}
    else{if(n==='contact'&&!e.asked)e.hidden=W<1100;const [a,b]=e.dataset.at.split(',');put(e,Math.min(Math.max(136,a*W),W-e.offsetWidth-14),Math.min(b*H,Math.max(8,H-64-e.offsetHeight)))}}
  }
  const open=n=>{const e=q('.w-'+n);if(!e)return;e.hidden=false;e.asked=true;up(e);place()}
  function pop(i){pops.insertAdjacentHTML('beforeend','<section class="win pop"><div class="tit"><span>'+w.oh+'</span><button type="button" aria-label="'+w.x+'">×</button></div><div class="cont"><p>'+w['v'+i%3]+'</p></div></section>');const e=pops.lastElementChild;up(e);put(e,20+(i*61)%Math.max(60,desk.clientWidth-340),20+(i*47)%Math.max(60,desk.clientHeight-260));q('.clean').hidden=false}
  desk.addEventListener('pointerdown',e=>{const n=e.target.closest('.win');if(!n)return;up(n);const b=e.target.closest('.tit');if(b&&!e.target.closest('button,[data-e]')){const r=desk.getBoundingClientRect(),k=desk.clientWidth/r.width;drag=[n,e.clientX*k-n.offsetLeft,e.clientY*k-n.offsetTop,k];b.setPointerCapture(e.pointerId)}},o)
  desk.addEventListener('pointermove',e=>{if(drag){drag[0].moved=true;put(drag[0],e.clientX*drag[3]-drag[1],e.clientY*drag[3]-drag[2])}},o);for(const n of ['pointerup','pointercancel'])desk.addEventListener(n,()=>drag=null,o)
  const pick=e=>{const l=e.target.closest('.pick li');if(l)l.parentNode.querySelectorAll('li').forEach(x=>x.classList.toggle('on',x===l));return l}
  desk.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.pick .b')){e.preventDefault();pick(e)}},o)
  desk.addEventListener('click',e=>{
   if(pick(e))return
   const b=e.target.closest('button');if(!b)return
   if(b.dataset.open)open(b.dataset.open)
   else if(b.closest('.tit')){const n=b.closest('.win');if(n.classList.contains('pop')){n.remove();q('.clean').hidden=!pops.children.length}else n.hidden=true}
   else if(b.classList.contains('no'))for(let i=1;i<12;i++)timers.push(setTimeout(pop,i*110,i))
   else if(b.classList.contains('clean')){pops.innerHTML='';b.hidden=true}
  },o)
  const tell=()=>q('output').textContent=new Date().toLocaleTimeString('de',{hour:'2-digit',minute:'2-digit'}),clock=setInterval(()=>site.isConnected?tell():clearInterval(clock),5000);tell()
  q('.pick li')?.classList.add('on');up(q('.w-hello'));const ro=new ResizeObserver(()=>{if(desk.clientWidth!==wide)place()});ro.observe(desk);document.fonts?.ready.then(place)
  return()=>{clearInterval(clock);timers.forEach(clearTimeout);ac.abort();ro.disconnect()}
 }}

/* A magazine with three covers */
D['x-covers']={kind:'barbers',fonts:{Gloock:'gloock',Albert:'albert'},photo:'x-hair-cover',colors:['#ffffff','#141414','#e4002b'],
 more:[['#f3efe7','#23180f','#b8460e'],['#101010','#f6f2ea','#d99a1c'],['#e9eef6','#101c3a','#1f43d1']],
 label:['Three covers','Drei Cover','Trois couvertures','Dräi Coveren'],
 words:{next:['Next cover','Nächstes Cover','Couverture suivante','Nächste Cover']},
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Albert,Arial,sans-serif}
h1,h2,h3,.mast,blockquote{font-family:Gloock,Georgia,serif;font-weight:400;letter-spacing:-.03em;line-height:.96;text-wrap:balance}
.cover{position:relative;height:clamp(680px,58cqw,980px);overflow:hidden;background:#b9b1a8;color:#fff}.cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%;opacity:0;transition:opacity .5s}.cover img.on{opacity:1}.cover .front{z-index:3;pointer-events:none}
.shade{position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,#0009,#0000 46%);pointer-events:none}.cover.own .shade{background:linear-gradient(#0006,#0000 40%,#0000 50%,#000b)}
.mast{position:absolute;z-index:2;left:0;right:0;top:0;padding:max(12px,.05em) 2cqw 0;text-align:center;white-space:nowrap;font-size:var(--f);line-height:1.05}
.say{position:absolute;z-index:4;left:4cqw;bottom:38px;width:min(36%,440px)}.say>div{display:none}.say>.on{display:grid;gap:12px;justify-items:start}.say h1,.say h2{font-size:max(30px,var(--f))}.say p{font-size:19px}
.act{position:absolute;z-index:4;right:4cqw;bottom:38px;display:flex;gap:10px}.act .go,.next{background:#fff;color:#141414!important;border:0;min-height:54px;padding:8px 24px;font-weight:600!important}.act .go{background:#0006;color:#fff!important;border:1px solid #fff}.next:hover{background:#141414;color:#fff!important}
.essay{display:grid;grid-template-columns:5fr 7fr;gap:34px 5cqw}.essay.bare{grid-template-columns:1fr}.essay>img{width:100%;height:auto;aspect-ratio:4/5;max-height:900px;object-fit:cover}.essay h2{font-size:clamp(42px,6.6cqw,112px)}.essay>div{display:flex;flex-direction:column;justify-content:space-between;gap:40px}.essay p{font-size:clamp(19px,1.6cqw,24px);max-width:32em}.essay p:first-letter{font:400 3.5em/.8 Gloock,Georgia,serif;float:left;padding:.08em .1em 0 0}
.list{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1fr 1.1fr;gap:40px 5cqw;align-items:center}.list.bare{grid-template-columns:1fr}.list>img{width:100%;height:auto;aspect-ratio:4/5;max-height:900px;object-fit:cover}.list h2{font-size:clamp(46px,6.4cqw,104px);margin-bottom:28px}.list li{display:grid;grid-template-columns:1fr auto;gap:2px 20px;padding:15px 0;border-top:1px solid}.list h3{font:600 23px/1.25 Albert,Arial,sans-serif;letter-spacing:0}.list .price{font-size:23px;font-weight:600}.list .detail{grid-column:1}.list .loc{margin-top:26px}
.quote{text-align:center}.quote blockquote{font-size:clamp(34px,5.6cqw,96px);max-width:15em;margin:auto}.quote p{margin-top:24px}
.contact{display:grid;grid-template-columns:5fr 7fr;gap:30px 5cqw}.contact h2{font-size:clamp(38px,5cqw,80px)}.contact .lines{font-size:clamp(20px,2cqw,30px)}.contact .go{background:${c.ink};color:${c.paper};margin-top:16px}
@container (max-width:760px){.cover{height:max(620px,170cqw)}.shade,.cover.own .shade{z-index:3;background:linear-gradient(#0002,#0000 45%,#000c 82%)}.mast{font-size:var(--m)}.say{width:auto;right:4cqw;bottom:112px}.say h1,.say h2{font-size:max(30px,var(--m))}.act{left:4cqw;right:4cqw;bottom:28px}.act>*{flex:1;padding:8px 12px!important}.essay,.list,.contact{grid-template-columns:1fr}.list>img{order:2}}`,
 body:h=>{const g=h.d.gallery,own=h.own||g.length>0,names=['cover','man','back'],pics=own?[...(h.own?[h.photo]:[]),...g].slice(0,3):names.map(n=>h.asset('x-hair-'+n)),line=pics.map((_,i)=>i?h.d.items[i-1]:null)
  const rest=own?g.slice(h.own?0:1):pics.slice(1)
  return `<header class="cover${own?' own':''}">${pics.map((p,i)=>`<img class="${i?'':'on'}" data-k="${i}" src="${p}" alt="">`).join('')}<div class="mast" style="${fit(h.d.name,{max:25,width:96,lines:1,ratio:.5,cap:900,phone:30,phoneLines:1,phoneWidth:94})}">${h.t('name','span')}</div>${own?'':names.map((n,i)=>`<img class="front${i?'':' on'}" data-k="${i}" src="${h.asset('x-hair-'+n+'-cut')}" alt="">`).join('')}<span class="shade"></span>
<div class="say"><div class="on" data-k="0"><h1 style="${fit(h.d.heading,{max:4.2,width:34,lines:3,phone:11,phoneLines:3})}">${h.t('heading','span')}</h1>${h.t('intro','p')}</div>${line.map((x,i)=>x&&x.name?`<div data-k="${i}"><h2 style="${fit(x.name,{max:4.2,width:34,lines:3,phone:11,phoneLines:3})}">${safe(x.name)}</h2><p>${safe(x.detail)}</p></div>`:'').join('')}</div>
<div class="act">${h.top()}${pics.length>1?`<button class="next" type="button">${h.say('next')}</button>`:''}</div></header>
<main>${h.has('aboutTitle')||h.has('story')?`<section class="essay in${rest[0]?'':' bare'}">${rest[0]?`<img src="${rest[0]}" alt="">`:''}<div>${h.t('aboutTitle','h2')}${h.t('story','p')}</div></section>`:''}
${h.list(li=>`<li><h3>${li.name}</h3>${li.price}${li.detail}</li>`,x=>`<section class="list in${rest[1]?'':' bare'}">${rest[1]?`<img src="${rest[1]}" alt="">`:''}<div>${h.t('action','h2')}${x}${h.t('location','p','loc')}</div></section>`)}${rest.length>2?`<div class="gal" style="--n:${Math.min(4,rest.length-2)}">${rest.slice(2).map(x=>`<img src="${x}" alt="">`).join('')}</div>`:''}${end(h)}</main>${h.contact('contact in')}`},
 js(site){
  const ac=new AbortController(),cover=site.querySelector('.cover'),n=cover.querySelectorAll('img:not(.front)').length;let k=0
  cover.querySelector('.next')?.addEventListener('click',()=>{
   k=(k+1)%n;const text=cover.querySelector('.say>[data-k="'+k+'"]')||cover.querySelector('.say>div')
   for(const e of cover.querySelectorAll('img'))e.classList.toggle('on',+e.dataset.k===k)
   for(const e of cover.querySelectorAll('.say>div'))e.classList.toggle('on',e===text)
  },{signal:ac.signal})
  return()=>ac.abort()
 }}

/* Marker drawings. The letters of the name jump when they are touched. */
const WAVE=f=>`<svg class="wv" viewBox="0 0 1440 22" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12${each(24,i=>`Q${i*60+30} ${(4+rnd(i+f.length)*14).toFixed(1)} ${i*60+60} ${(7+rnd(i*3+7)*9).toFixed(1)}`)}V22H0Z" fill="${f}"/><path d="M0 12${each(24,i=>`Q${i*60+30} ${(4+rnd(i+f.length)*14).toFixed(1)} ${i*60+60} ${(7+rnd(i*3+7)*9).toFixed(1)}`)}" fill="none" stroke="#111" stroke-width="6" vector-effect="non-scaling-stroke"/></svg>`
D['x-drawn']={kind:'florists',fonts:{Titan:'titan',Figtree:'figtree'},photo:null,colors:['#8cd3ff','#111111','#ff3b1f'],
 more:[['#ffd31a','#111111','#1546ff'],['#ff9bd0','#111111','#ffd31a'],['#b8ec8a','#111111','#ff5b38']],
 label:['Hand-drawn','Handgezeichnet','Dessiné à la main','Handgezeechent'],
 words:{tap:['Touch the letters!','Tippen Sie die Buchstaben an!','Touchez les lettres !','Tippt d’Buschtawen un!']},
 css:c=>{const b=['#ffd31a','#ff9bd0','#5bc236','#8cd3ff'].filter(x=>x!==c.paper);return `${ROOM}
.site{background:${c.paper};color:#111;font-family:Figtree,Arial,sans-serif;font-weight:600;font-size:20px;line-height:1.4}
h1,h2,h3,blockquote{font-weight:800;letter-spacing:-.045em;line-height:1;text-wrap:balance}.brand{font-weight:800;font-size:22px;letter-spacing:-.02em}
.go{background:#111;color:#fff;border:4px solid #111;border-radius:14px;font-weight:800!important}.sky .bar{padding:22px 4cqw}
.sky{position:relative;overflow:hidden;padding-bottom:clamp(150px,33cqw,480px)}.intro{display:grid;grid-template-columns:1.2fr 1fr;gap:14px 5cqw;align-items:end;padding:10px 4cqw 0}.intro p{font-size:clamp(20px,1.8cqw,25px)}
.big{position:relative;z-index:2;text-align:center;font:400 var(--f)/1.05 Titan,Impact,sans-serif;letter-spacing:.005em;color:${c.accent};-webkit-text-stroke:.055em #111;paint-order:stroke fill;padding:.12em 0 .05em;user-select:none;-webkit-user-select:none}
.big u{display:inline-block;white-space:nowrap;text-decoration:none}.big i{display:inline-block;font-style:normal;cursor:pointer;transform-origin:50% 100%}.big i:nth-child(3n+1){transform:rotate(-3deg)}.big i:nth-child(3n){transform:rotate(2.5deg) translateY(-.03em)}.big i:hover{animation:wig .4s}
@keyframes wig{30%{transform:rotate(-7deg)}70%{transform:rotate(6deg)}}@keyframes hop{0%{transform:scale(1.1,.8)}40%{transform:translateY(-.62em) rotate(var(--t,180deg)) scale(.96,1.06)}80%{transform:translateY(0) rotate(calc(var(--t,180deg)*2)) scale(1.12,.84)}100%{transform:rotate(calc(var(--t,180deg)*2))}}.big i.hop{animation:hop .75s cubic-bezier(.3,.1,.3,1)}
.town{position:absolute;left:0;right:0;bottom:-6px;width:100%;max-width:none;height:auto}.tap{position:absolute;z-index:3;right:7cqw;bottom:-34px;transform:rotate(-5deg);background:#fff;border:4px solid #111;border-radius:14px;padding:5px 14px;font-weight:800;font-size:17px}
.s{position:relative;padding:clamp(56px,7.4cqw,120px) 4cqw}.wv{position:absolute;left:0;top:-20px;width:100%;height:22px}.y{background:${b[0]}}.p{background:${b[1]}}.g{background:${b[2]}}
.s h2{font-size:clamp(42px,6.4cqw,100px)}.goods{display:grid;grid-template-columns:1.15fr 1fr;gap:30px 5cqw;align-items:center}.goods li{display:grid;grid-template-columns:1fr auto;gap:2px 22px;padding:16px 0;border-top:5px solid #111}.goods li:last-child{border-bottom:5px solid #111}.goods h3{font-size:max(22px,min(clamp(26px,3cqw,46px),52cqw/var(--w)))}.goods .price{font-weight:800;font-size:clamp(24px,2.6cqw,38px);letter-spacing:-.03em}.goods .detail{grid-column:1}.goods h2{margin-bottom:28px}
.art{width:100%;height:auto;max-width:620px;margin:auto}.who{display:grid;grid-template-columns:1fr 1.15fr;gap:30px 5cqw;align-items:center}.who p{margin-top:20px;font-size:clamp(20px,1.9cqw,26px);max-width:28em}
.pic{height:clamp(300px,48cqw,760px);border-block:6px solid #111}.gal{--gap:6px;background:#111;border-block:6px solid #111}.quote{background:#fff}.quote blockquote{font-size:clamp(34px,5cqw,82px)}.quote p{margin-top:20px}
.contact{position:relative;background:#fff;display:grid;grid-template-columns:1.1fr 1fr;gap:30px 5cqw;align-items:center}.contact h2{font-size:clamp(42px,6.4cqw,100px);margin-bottom:18px}.contact .lines{font-size:22px}.contact .go{margin-top:16px}
@container (max-width:760px){.intro,.goods,.who,.contact{grid-template-columns:1fr}.big{font-size:var(--m)}.town{width:190%;left:-45%}.sky{padding-bottom:64cqw}.goods h3{font-size:max(22px,min(30px,90cqw/var(--w)))}.tap{right:4cqw;bottom:-36px}}@media(prefers-reduced-motion:reduce){.big i{animation:none!important}}`},
 body:h=>{const b=['#ffd31a','#ff9bd0','#5bc236','#8cd3ff'].filter(x=>x!==h.c.paper),art=n=>`<img class="art" src="${h.asset('x-'+n)}" alt="" loading="lazy">`,long=h.d.name.trim().length>11&&/\s/.test(h.d.name.trim()),f=fit(h.d.name,{max:27,width:92,lines:long?2:1,ratio:.68,cap:520,phone:34,phoneLines:long?3:1,phoneWidth:90})
  return `<header class="sky"><div class="bar">${h.t('location','span','brand')}${h.top()}</div><div class="intro"><h1 style="${fit(h.d.heading,{max:4.6,width:50,lines:3,ratio:.52,cap:74,phone:10})}">${h.t('heading','span')}</h1>${h.t('intro','p')}</div><div style="position:relative">${h.t('name','div','big').replace('class="big"',`class="big" style="${f}"`)}<span class="tap" aria-hidden="true">${h.say('tap')}</span></div><img class="town" src="${h.asset('x-lux')}" alt=""></header>
<main>${h.list(li=>`<li><h3>${li.name}</h3>${li.price}${li.detail}</li>`,x=>`<section class="s y">${WAVE(b[0])}<div class="goods"><div>${h.t('action','h2')}${x}</div>${art('scale')}</div></section>`)}${h.pic()}
${h.has('aboutTitle')||h.has('story')?`<section class="s p">${WAVE(b[1])}<div class="who">${art('cubes')}<div>${h.t('aboutTitle','h2')}${h.t('story','p')}</div></div></section>`:''}${h.gallery()}${end(h)}</main>
<footer class="s contact" id="contact">${WAVE('#ffffff')}<div><h2>${h.word('contact')}</h2>${h.lines()}</div>${art('post')}</footer>`},
 js(site){
  const ac=new AbortController(),o={signal:ac.signal},big=site.querySelector('.big');if(!big)return()=>{}
  const text=big.textContent;big.textContent='';if(!big.dataset.e){big.setAttribute('role','img');big.setAttribute('aria-label',text)}
  let n=0
  for(const part of text.split(/(\s+)/)){
   if(!part.trim()){big.append(part);continue}
   const word=document.createElement('u');big.append(word)
   for(const l of part){const e=document.createElement('i');e.textContent=l;e.style.setProperty('--t',n++%2?'-180deg':'180deg');word.append(e)}
  }
  big.addEventListener('click',e=>{const l=e.target.closest('i');if(!l||big.isContentEditable)return;l.classList.remove('hop');void l.offsetWidth;l.classList.add('hop')},o)
  big.addEventListener('animationend',e=>e.target.classList.remove('hop'),o)
  return()=>ac.abort()
 }}

/* A kitchen order. Tap what you want, the ticket adds it up. */
D['x-order']={kind:'restaurants',fonts:{Bebas:'bebas',Plex:'plexmono',Inter:'inter'},photo:null,colors:['#111111','#ffffff','#f0452f'],
 more:[['#10271f','#fbf7ea','#ffb62e'],['#1b1746','#f6f3ff','#ff7ac0'],['#5a1410','#fff3e4','#ffc94a']],
 label:['Kitchen order','Küchenbon','Bon de cuisine','Kichebong'],
 words:{order:['Your order','Ihre Bestellung','Votre commande','Är Bestellung'],empty:['Tap what you would like.','Tippen Sie an, was Sie möchten.','Touchez ce qui vous fait envie.','Tippt un, wat Dir gär hätt.'],sum:['Total','Zusammen','Total','Zesummen'],add:['Add','Dazu','Ajouter','Dobäi'],less:['Take one off','Eins weniger','En enlever un','Een ewech'],mail:['Send by email','Per E-Mail schicken','Envoyer par e-mail','Per E-Mail schécken'],call:['Order by phone','Telefonisch bestellen','Commander par téléphone','Per Telefon bestellen']},
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Inter,Arial,sans-serif;font-size:18px}
h1,h2,h3,.brand,blockquote{font-family:Bebas,Impact,sans-serif;font-weight:400;text-transform:uppercase;line-height:.92;letter-spacing:.005em}
.mono,.price,.slip,.go,.add{font-family:Plex,monospace;font-weight:500}.head{padding:16px 4cqw;border-bottom:1px solid ${mix(c.paper,c.ink,.25)}}.brand{font-size:34px}.go,.add{background:${c.accent};color:${on(c.accent)}!important;border:0;text-transform:uppercase;font-size:15px}
.pass{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(300px,1fr);gap:40px 5cqw;padding:clamp(36px,5cqw,84px) 4cqw;align-items:start}.lead{display:grid;gap:18px;justify-items:start}.lead .mono{color:${legible(c.accent,c.paper,c.ink)}}.lead p{font-size:21px;max-width:30em}
.menu{margin-top:clamp(20px,3cqw,46px);width:100%}.menu h2{font-size:clamp(34px,4cqw,60px);padding-bottom:12px;border-bottom:2px dashed ${mix(c.paper,c.ink,.45)}}
.menu li{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:2px 20px;align-items:center;padding:18px 0;border-bottom:1px solid ${mix(c.paper,c.ink,.22)};cursor:pointer}.menu h3{font-size:max(27px,min(clamp(28px,3cqw,46px),70cqw/var(--w)))}.menu .detail{grid-column:1;color:${mix(c.ink,c.paper,.2)}}.menu .price{grid-column:2;grid-row:1/span 2;font-size:21px}.add{grid-column:3;grid-row:1/span 2;min-width:52px;min-height:52px;font-size:26px!important}.menu li.has .add{background:${c.ink};color:${c.paper}!important}
.rail{position:sticky;top:18px}.rail:before{content:'';display:block;height:16px;background:linear-gradient(#e6e6e6,#8b8b8b);border-radius:8px;margin:0 -10px;position:relative;z-index:2}
.slip{background:#fdfcf7;color:#1b1b1b;padding:26px 24px 40px;font-size:16px;line-height:1.5;margin-top:-6px;-webkit-mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/16px 100%;mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/16px 100%}.slip.print{animation:print .28s steps(5)}@keyframes print{from{transform:translateY(-14px)}}
.slip h2{font-size:38px}.slip .no{display:flex;justify-content:space-between;gap:12px;border-bottom:2px dashed #999;padding-bottom:10px;margin-bottom:12px}.slip li{display:grid;grid-template-columns:auto 1fr auto auto;gap:10px;align-items:center;padding:3px 0}.slip li b{color:#c22a16}.slip li button{border:0;background:none;color:#1b1b1b!important;width:36px;height:36px;font-size:22px!important}
.total{display:flex;justify-content:space-between;border-top:2px dashed #999;margin-top:12px;padding-top:12px;font-size:23px}.slip .go{width:100%;margin-top:16px;background:#1b1b1b;color:#fff!important;text-decoration:none}
.paper{background:#faf7ee;color:#1b1b1b}.story{display:grid;grid-template-columns:1fr 1.2fr;gap:24px 5cqw}.story h2,.contact h2{font-size:clamp(48px,7cqw,116px)}.story p{font-size:clamp(19px,1.8cqw,25px)}.pic{height:clamp(300px,48cqw,760px)}
.quote blockquote{font-size:clamp(38px,5.6cqw,92px)}.quote p{margin-top:18px}.contact{display:grid;grid-template-columns:1fr 1.2fr;gap:24px 5cqw}.contact .lines{font-size:20px}.contact .go{margin-top:16px}
@container (max-width:860px){.pass,.story,.contact{grid-template-columns:1fr}.rail{position:relative;top:0}.menu li{gap:2px 12px}.menu .price{grid-row:1}.menu .detail{grid-column:1/3}}@media(prefers-reduced-motion:reduce){.slip{animation:none!important}}`,
 body:h=>{const d=h.d,mail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email||'')?d.email:'',tel=String(d.phone||'').replace(/[^\d+]/g,'')
  return `<header class="head bar">${h.t('name','b','brand')}${h.top()}</header><main><div class="pass"><div class="lead">${h.t('location','p','mono')}<h1 style="${fit(d.heading,{max:9.4,width:56,lines:2,ratio:.42,cap:170,phone:19})}">${h.t('heading','span')}</h1>${h.t('intro','p')}
${h.list(li=>`<li><h3>${li.name}</h3>${li.price}${li.detail}<button class="add" type="button" aria-label="${h.say('add')}">+</button></li>`,x=>`<div class="menu">${h.t('action','h2')}${x}</div>`)}</div>
<aside class="rail"><div class="slip"><h2>${h.say('order')}</h2><div class="no"><span>#001</span><time></time></div><ul class="got" aria-live="polite"></ul><p class="none">${h.say('empty')}</p><div class="total"><span>${h.say('sum')}</span><span class="n">€0</span></div>${mail?`<a class="go send" data-mail="${safe(mail)}" href="mailto:${safe(encodeURIComponent(mail).replace('%40','@'))}">${h.say('mail')}</a>`:tel?`<a class="go" href="tel:${tel}">${h.say('call')}</a>`:''}</div></aside></div>
${h.pic()}${h.about('story paper in')}${h.gallery()}${end(h)}</main>${h.contact('contact in')}`},
 js(site,w){
  const ac=new AbortController(),o={signal:ac.signal},q=s=>site.querySelector(s),rows=[...site.querySelectorAll('.menu li')],got=new Map(),list=q('.got')
  const cost=e=>{const t=(e.querySelector('.price')?.textContent.match(/\d[\d.,\s]*/)||['0'])[0].replace(/\s/g,'').replace(/[.,]$/,''),m=t.match(/^(.*?)(?:[.,](\d{1,2}))?$/);return +(m[1].replace(/[.,]/g,'')+'.'+(m[2]||0))}
  // Written the way the customer writes prices: €4.50 or 4,50 €
  const like=rows.map(e=>e.querySelector('.price')?.textContent||'').find(t=>/\d/.test(t))||'',eur=n=>{let t=n.toFixed(n%1?2:0);if(/,\d{1,2}(\D|$)/.test(like)||!/\.\d{1,2}(\D|$)/.test(like)&&w.lang!=='en')t=t.replace('.',',');return /^\D*€\s*\d/.test(like)?'€'+t:t+' €'},name=i=>rows[i].querySelector('.name')?.textContent||'…'
  q('time').textContent=new Date().toLocaleTimeString('de',{hour:'2-digit',minute:'2-digit'})
  function draw(){
   list.replaceChildren(...[...got].map(([i,n])=>{const l=document.createElement('li'),b=document.createElement('b'),s=document.createElement('span'),p=document.createElement('span'),x=document.createElement('button');b.textContent=n+'x';s.textContent=name(i);p.textContent=cost(rows[i])?eur(cost(rows[i])*n):'';x.type='button';x.textContent='−';x.setAttribute('aria-label',w.less);x.onclick=()=>{n>1?got.set(i,n-1):got.delete(i);draw()};l.append(b,s,p,x);return l}))
   rows.forEach((e,i)=>e.classList.toggle('has',got.has(i)));q('.none').hidden=got.size>0
   const all=[...got].reduce((a,[i,n])=>a+cost(rows[i])*n,0);q('.n').textContent=eur(all)
   const a=q('.send');if(a)a.href='mailto:'+encodeURIComponent(a.dataset.mail).replace('%40','@')+'?subject='+encodeURIComponent(w.order)+'&body='+encodeURIComponent([...got].map(([i,n])=>n+'x '+name(i)).join('\n')+'\n'+w.sum+': '+eur(all))
  }
  rows.forEach((e,i)=>e.addEventListener('click',()=>{got.set(i,(got.get(i)||0)+1);draw();const s=q('.slip');s.classList.remove('print');void s.offsetWidth;s.classList.add('print')},o))
  if(rows[0])got.set(0,1);if(rows[2])got.set(2,2);draw()
  return()=>ac.abort()
 }}

/* A plate to arrange. The chef gives points. */
D['x-plate']={kind:'restaurants',fonts:{Instrument:'instrument',Public:'publicsans'},photo:null,colors:['#f2eee4','#1a1614','#d8231c'],
 more:[['#e7ecdf','#16261c','#c8461e'],['#f7e4dc','#3a1016','#1f5a50'],['#e4e8f1','#141c33','#c4511b']],
 label:['Plate to arrange','Teller zum Anrichten','Assiette à dresser','Teller fir unzeriichten'],
 words:{hint:['Move the food around the plate.','Schieben Sie das Essen auf dem Teller herum.','Déplacez les aliments dans l’assiette.','Réckelt d’Iessen um Teller.'],score:['Chef’s score','Punkte vom Chef','Note du chef','Punkte vum Chef'],
  p0:['The plate is empty, chef.','Der Teller ist leer, Chef.','L’assiette est vide, chef.','Den Teller ass eidel, Chef.'],p1:['Half of it is on the table.','Die Hälfte liegt auf dem Tisch.','La moitié est sur la table.','D’Hallschent läit um Dësch.'],p2:['It leans to one side.','Er kippt zur Seite.','Ça penche d’un côté.','En hänkt op eng Säit.'],p3:['Send it.','Kann raus.','Envoyez !','Eraus domat.'],p4:['Too tight. Give it some air.','Zu eng. Geben Sie ihm Luft.','Trop serré. Laissez respirer.','Ze enk. Gitt em Loft.']},
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Public,Arial,sans-serif}
h1,h2,h3,blockquote,.brand{font-family:Instrument,Georgia,serif;font-weight:400;letter-spacing:-.02em;line-height:.98;text-wrap:balance}
.head{padding:14px 4cqw;border-bottom:1px solid}.brand{font-size:32px}.go{background:${c.accent};color:${on(c.accent)}}
.front{display:grid;grid-template-columns:1.05fr 1fr;border-bottom:1px solid}.say{padding:clamp(40px,6cqw,110px) 5cqw;display:grid;gap:22px;align-content:center;justify-items:start}.say p{font-size:20px;max-width:28em}.say .loc{color:${legible(c.accent,c.paper,c.ink)};font-weight:600;font-size:17px}
.table{position:relative;background:#15110f;color:#fff;min-height:clamp(480px,50cqw,840px)}.table svg{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y}.bit{cursor:grab;touch-action:none}.bit.held{cursor:grabbing}.bit:focus{outline:0}.bit:focus-visible>g{outline:3px solid #fff}
.told{position:absolute;left:22px;bottom:18px;max-width:52%;font-size:17px;line-height:1.35}.score{position:absolute;right:22px;bottom:14px;text-align:right;font-size:15px}.score b{display:block;font:400 62px/.9 Instrument,Georgia,serif}
.ways>h2{padding:clamp(40px,5cqw,80px) 5cqw 26px;font-size:clamp(34px,4cqw,60px)}.ways li{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) auto;gap:6px 34px;align-items:center;padding:22px 5cqw;border-top:1px solid}.ways li:last-child{border-bottom:1px solid}.ways h3{font-size:max(27px,min(clamp(38px,5.4cqw,86px),92cqw/var(--w)))}.ways .detail{max-width:26em}.ways .price{font:400 clamp(26px,2.6cqw,42px)/1 Instrument,Georgia,serif}
.dark{background:${c.ink};color:${c.paper};display:grid;grid-template-columns:1fr 1.1fr;gap:24px 5cqw}.dark h2,.contact h2{font-size:clamp(42px,6cqw,98px)}.dark p{font-size:clamp(19px,1.8cqw,25px)}.pic{height:clamp(300px,48cqw,760px)}
.quote{text-align:center}.quote blockquote{font-size:clamp(34px,5cqw,80px);max-width:16em;margin:auto}.quote p{margin-top:20px}.contact{display:grid;grid-template-columns:1fr 1.1fr;gap:24px 5cqw;border-top:1px solid}.contact .lines{font-size:20px}.contact .go{margin-top:16px}
@container (max-width:800px){.front,.dark,.contact{grid-template-columns:1fr}.table{min-height:112cqw}.ways li{grid-template-columns:1fr auto}.ways .detail{grid-column:1/-1;grid-row:2}}`,
 body:h=>{
  // Every piece is drawn around 0,0 and then put on the plate (300,300, radius 225)
  const leaf=(r,x,y,s=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C10-14 28-14 40 0 28 12 10 12 0 0Z"/>`
  const P=[['puree',285,372,-14,'<path d="M-120 14C-70-26 30-34 122-20 60-12 20 6-20 26-60 42-110 36-120 14Z" fill="#9d1f52"/><path d="M-96 14C-50-12 20-22 88-18" stroke="#c8437a" stroke-width="7" fill="none" stroke-linecap="round"/>'],
   ['salmon',290,322,-8,'<rect x="-72" y="-34" width="144" height="70" rx="15" fill="#e98a5c"/><path d="M-72 14h144v8a15 15 0 0 1-15 15h-114a15 15 0 0 1-15-15Z" fill="#c4683e"/><path d="M-52-32c10 14 10 32 0 46M-22-33c10 14 10 32 0 47M10-33c10 14 10 32 0 47M42-32c9 14 9 30 0 46" stroke="#ffc9a8" stroke-width="6" fill="none"/>'],
   ['asparagus',372,250,38,'<g stroke="#5d8f3a" stroke-width="13" stroke-linecap="round"><path d="M-70-14H46M-64 4H56M-74 22H40"/></g><g fill="#3f6f2a"><ellipse cx="56" cy="-14" rx="19" ry="8"/><ellipse cx="66" cy="4" rx="19" ry="8"/><ellipse cx="50" cy="22" rx="19" ry="8"/></g><path d="M-40-18l8 8M-6-18l8 8M-30 0l8 8M10 0l8 8M-44 18l8 8" stroke="#8fbf63" stroke-width="3"/>'],
   ['egg',262,232,0,'<path d="M-34 6C-36-20-14-34 8-32 34-30 42-8 34 12 26 32-30 34-34 6Z" fill="#fdf6e2"/><path d="M-20 4C-20-14-6-22 8-20" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>'],
   ['tomato',196,240,0,'<circle r="27" fill="#d8321c"/><circle r="20" fill="#ef6a45"/><g fill="#ffd9a0"><ellipse cx="-9" cy="-7" rx="4" ry="6"/><ellipse cx="9" cy="-7" rx="4" ry="6"/><ellipse cy="10" rx="6" ry="4"/></g>'],
   ['peas',208,330,0,'<g fill="#6fae3c"><circle cx="-18" cy="-6" r="13"/><circle cx="8" cy="-16" r="13"/><circle cx="2" cy="12" r="13"/></g><g fill="#a8d873"><circle cx="-22" cy="-10" r="4"/><circle cx="4" cy="-20" r="4"/><circle cx="-2" cy="8" r="4"/></g>'],
   ['herbs',398,372,0,`<g fill="#3c7d3a">${leaf(-30,-10,0)}${leaf(60,-8,2,.9)}${leaf(170,-12,2,.9)}</g><g fill="#a273c9">${each(5,i=>`<ellipse rx="5" ry="10" cy="-9" transform="rotate(${i*72})"/>`)}</g><circle r="4" fill="#ffd34a"/>`]]
  return `<header class="head bar">${h.t('name','b','brand')}${h.top()}</header><main><div class="front"><div class="say">${h.t('location','p','loc')}<h1 style="${fit(h.d.heading,{max:7.2,width:44,lines:4,ratio:.42,cap:122,phone:14.5})}">${h.t('heading','span')}</h1>${h.t('intro','p')}</div>
<div class="table"><svg viewBox="0 0 600 640" preserveAspectRatio="xMidYMid meet"><defs><radialGradient id="pl"><stop offset=".62" stop-color="#fbfaf6"/><stop offset=".68" stop-color="#e4e1d9"/><stop offset=".72" stop-color="#f6f4ee"/><stop offset="1" stop-color="#eae7df"/></radialGradient></defs><ellipse cx="306" cy="318" rx="262" ry="262" fill="#0008"/><circle cx="300" cy="300" r="262" fill="url(#pl)"/><circle cx="300" cy="300" r="182" fill="none" stroke="#d9d5cb" stroke-width="2"/>${P.map(([n,x,y,r,s])=>`<g class="bit" tabindex="0" data-x="${x}" data-y="${y}" transform="translate(${x} ${y})"><g transform="rotate(${r})">${s}</g></g>`).join('')}</svg><p class="told" aria-live="polite">${h.say('hint')}</p><p class="score"><b>94</b>${h.say('score')}</p></div></div>
${h.items(li=>`<li><h3>${li.name}</h3>${li.detail}${li.price||'<span></span>'}</li>`,'ways',h.t('action','h2'))}${h.about('dark in')}${h.pic()}${h.gallery()}${end(h)}</main>${h.contact('contact in')}`},
 js(site,w){
  const ac=new AbortController(),o={signal:ac.signal},svg=site.querySelector('.table svg'),bits=[...svg.querySelectorAll('.bit')],told=site.querySelector('.told'),out=site.querySelector('.score b');let held=null
  const put=(e,x,y)=>{e.dataset.x=x;e.dataset.y=y;e.setAttribute('transform','translate('+x+' '+y+')')},point=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return [p.x,p.y]}
  function judge(){
   const p=bits.map(e=>[+e.dataset.x-300,+e.dataset.y-300]),onp=p.filter(([x,y])=>Math.hypot(x,y)<205)
   if(!onp.length){out.textContent=0;told.textContent=w.p0;return}
   const mx=onp.reduce((a,b)=>a+b[0],0)/onp.length,my=onp.reduce((a,b)=>a+b[1],0)/onp.length,lean=Math.hypot(mx,my),wide=onp.reduce((a,b)=>a+Math.hypot(b[0]-mx,b[1]-my),0)/onp.length
   const s=Math.round(Math.max(3,Math.min(100,100-(bits.length-onp.length)*9-(onp.length%2?0:5)-Math.max(0,lean-14)*.5-Math.abs(wide-88)*.45)))
   out.textContent=s;told.textContent=onp.length<bits.length/2+1?w.p1:lean>55?w.p2:wide<52?w.p4:s>84?w.p3:w.hint
  }
  for(const e of bits){
   e.addEventListener('pointerdown',v=>{const [x,y]=point(v);held=[e,x-e.dataset.x,y-e.dataset.y];e.parentNode.append(e);e.classList.add('held');e.setPointerCapture(v.pointerId);v.preventDefault()},o)
   e.addEventListener('pointermove',v=>{if(held?.[0]!==e)return;const [x,y]=point(v);put(e,Math.max(20,Math.min(580,x-held[1])),Math.max(20,Math.min(620,y-held[2])));judge()},o)
   for(const n of ['pointerup','pointercancel'])e.addEventListener(n,()=>{held=null;e.classList.remove('held')},o)
   e.addEventListener('keydown',v=>{const d={ArrowLeft:[-14,0],ArrowRight:[14,0],ArrowUp:[0,-14],ArrowDown:[0,14]}[v.key];if(d){v.preventDefault();put(e,+e.dataset.x+d[0],+e.dataset.y+d[1]);judge()}},o)
  }
  judge();told.textContent=w.hint
  return()=>ac.abort()
 }}

S.extra=['x-wipe','x-lamp','x-roof','x-plate','x-drawn','x-scoops','x-receipts','x-covers','x-house','x-day','x-windows','x-order']
// In the list every third design is one that moves
{const l=[...S.order];S.order.splice(0,S.order.length);for(let i=0,k=0;i<l.length||k<S.extra.length;){if(k<S.extra.length)S.order.push(S.extra[k++]);S.order.push(...l.slice(i,i+2));i+=2}}
const more={food:['x-plate','x-scoops','x-order'],trades:['x-roof','x-house'],care:['x-covers'],shops:['x-lamp','x-drawn','x-wipe','x-windows'],services:['x-receipts','x-day']}
for(const [g,l] of Object.entries(more))S.groups[g].unshift(...l)
S.groups.extra=S.extra
})()
