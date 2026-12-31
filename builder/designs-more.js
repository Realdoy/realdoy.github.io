// More website designs, one for each trade. Same rules as in designs.js, which has to be loaded first.
(()=>{
const S=seekDesigns,D=S.all,{on,safe}=S,{mix,light,legible,fit,rnd,uri}=S.tools
const lang=h=>Math.max(0,S.LANGS.indexOf(h.d.language))
// What nearly every design needs: room around a section and a height for the big photo
const ROOM=`h3{hyphens:auto;hyphenate-limit-chars:12 5 5}.in{padding:clamp(56px,8cqw,130px) 4cqw}.pic{height:clamp(300px,48cqw,780px)}.bar{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 4cqw 0}`
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')

/* 13. Bakery: every service lies on the shelf as a loaf */
D.bakery={kind:'restaurants',fonts:{Lilita:'lilita',Figtree:'figtree'},photo:null,colors:['#ffd257','#4a1c0a','#2450c8'],
 more:[['#bcd9f2','#3a1a12','#c93a22'],['#4a1c0a','#ffe9c2','#ff9d2e'],['#f8c9b8','#41160f','#1f6f66']],
 label:['Bakery','Bäckerei','Boulangerie','Bäckerei'],
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Figtree,Arial,sans-serif;font-weight:500;font-size:19px}
h1,h2,h3,.brand,.price,blockquote{font-family:Lilita,Arial,sans-serif;font-weight:400;letter-spacing:-.015em;line-height:.96}
.brand{font-size:38px}.go{background:${c.accent};color:${on(c.accent)};border-radius:12px}
.say{padding:clamp(28px,4cqw,64px) 4cqw 0;display:grid;grid-template-columns:2fr 1fr;gap:18px 5cqw;align-items:end}.say p{font-size:20px}.say p+p{margin-top:8px}
.shelf h2{font-size:30px;padding:clamp(20px,3cqw,44px) 4cqw 0}
.shelf ul{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr))}
.shelf li{display:grid;grid-row:span 2;grid-template-rows:subgrid;row-gap:0}
.shelf svg{align-self:end;justify-self:center;width:min(88%,360px);height:auto;margin:22px 0 -3px}
.tag{border-top:22px solid ${c.ink};box-shadow:inset 0 14px 0 -4px ${mix(c.paper,c.ink,.22)};padding:36px 1.6cqw 34px;display:grid;gap:8px;align-content:start}.shelf li:first-child .tag{padding-left:4cqw}
.shelf h3{font-size:max(17px,min(2.9cqw,46px,104cqw/var(--n)/var(--w)))}.shelf .price{font-size:27px;color:${legible(c.accent,c.paper,c.ink)}}.shelf .detail{font-size:18px;line-height:1.4}
.early{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.early h2,.contact h2{font-size:clamp(44px,7cqw,124px);text-wrap:balance}.early p{font-size:clamp(20px,1.8cqw,26px);align-self:end}
.quote blockquote{font-size:clamp(34px,5cqw,84px)}.quote p{margin-top:20px}
.contact{background:${c.ink};color:${c.paper};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.contact .lines{font-size:22px}.contact .go{margin-top:16px}
@container (max-width:700px){.say,.early,.contact{grid-template-columns:1fr}.shelf ul{grid-template-columns:1fr 1fr}.shelf li .tag,.shelf li:first-child .tag{padding:30px 5cqw 26px}.shelf h3{font-size:max(17px,min(28px,62cqw/var(--w)))}.shelf li:last-child:nth-child(odd){grid-column:1/-1}.shelf li:last-child:nth-child(odd) svg{width:50cqw}}`,
 body:h=>{const n=h.d.items.length,cols=n<=5?Math.max(1,n):Math.ceil(n/2),A='#d98a3d',B='#a85a1c',L='#f2bf7a',F='#fff1d8'
  const loaf=[`<path d="M18 176C6 92 74 34 160 34s154 58 142 142c-4 22-280 22-284 0Z" fill="${A}"/><path d="M18 176c-3-20 0-38 6-54 36 34 236 34 272 0 6 16 9 34 6 54-4 22-280 22-284 0Z" fill="${B}" opacity=".5"/><path d="M84 66c14 22 16 52 8 84M140 48c14 28 16 62 8 104M200 50c12 28 12 62 4 100M250 72c6 22 6 46-2 74" stroke="${F}" stroke-width="12" stroke-linecap="round" fill="none"/>`,
   `<g transform="rotate(-9 160 120)"><rect x="4" y="112" width="312" height="50" rx="25" fill="${B}"/><rect x="4" y="106" width="312" height="44" rx="22" fill="${A}"/>${each(6,i=>`<path d="M${36+i*46} 142l26-28" stroke="${F}" stroke-width="10" stroke-linecap="round"/>`)}</g><rect x="14" y="150" width="292" height="40" rx="20" fill="${A}"/><rect x="14" y="172" width="292" height="18" rx="9" fill="${B}" opacity=".6"/>${each(6,i=>`<path d="M${44+i*44} 178l24-20" stroke="${F}" stroke-width="9" stroke-linecap="round"/>`)}`,
   `<path d="M16 184C10 96 82 44 160 44s150 52 144 140c-20 14-58 4-66-22-8-28-40-42-78-42s-70 14-78 42c-8 26-46 36-66 22Z" fill="${A}"/><path d="M62 88c22 18 34 42 36 66M118 56c10 24 14 46 12 68M202 56c-10 24-14 46-12 68M258 88c-22 18-34 42-36 66" stroke="${B}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M48 116c10-18 22-30 36-40M132 60c18-4 38-4 56 0" stroke="${L}" stroke-width="11" stroke-linecap="round" fill="none"/>`,
   `<path d="M46 190V104C14 92 18 44 66 42h188c48 2 52 50 20 62v86Z" fill="${B}"/><path d="M60 180V98C34 88 36 58 70 56h180c34 2 36 32 10 42v82Z" fill="${F}"/>${each(16,i=>`<ellipse cx="${84+rnd(i)*152}" cy="${78+rnd(i+40)*88}" rx="${3+rnd(i+9)*4}" ry="3" fill="${L}"/>`)}`,
   `${[[70,150],[160,150],[250,150],[115,92],[205,92]].map(([x,y])=>`<path d="M${x-50} ${y+38}c-10-52 18-78 50-78s60 26 50 78Z" fill="${A}" stroke="${B}" stroke-width="3"/><path d="M${x-16} ${y-22}c10-6 22-6 32 0" stroke="${L}" stroke-width="9" stroke-linecap="round" fill="none"/>`).join('')}`]
  let k=0
  return `<header class="bar">${h.t('name','b','brand')}${h.top()}</header>
<main><div class="say"><h1 style="${fit(h.d.heading,{max:10,width:58,lines:2,ratio:.47,cap:200,phone:17})}">${h.t('heading','span')}</h1><div>${h.t('intro','p')}${h.t('location','p')}</div></div>
${h.items(li=>`<li${k===n-1&&n>cols?` style="grid-column-end:span ${cols-(n-1)%cols}"`:''}><svg viewBox="0 0 320 192" aria-hidden="true">${loaf[k++%5]}</svg><div class="tag"><h3>${li.name}</h3>${li.price}${li.detail}</div></li>`,'shelf',h.t('action','h2'),`style="--n:${cols}"`)}
${h.pic()}${h.about('early in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 14. Plumber: one copper pipe runs through all services */
D.plumber={kind:'construction',fonts:{Rubik:'rubik'},photo:null,colors:['#0c4fa8','#ffffff','#f08a4b'],
 more:[['#f3efe9','#1d2733','#c8622d'],['#143d3a','#f3fff9','#f3b23c'],['#e9484a','#ffffff','#ffd9a0']],
 label:['Copper pipe','Kupferrohr','Tuyau de cuivre','Kofferrouer'],
 css:c=>{const a=c.accent,hi=mix(a,'#ffffff',.55),lo=mix(a,'#1a0500',.35);return `${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Rubik,Arial,sans-serif;font-size:20px;--p:clamp(22px,2.9cqw,44px);--r:clamp(60px,9cqw,150px)}
h1,h2,h3,.brand,.price,blockquote{font-weight:800;letter-spacing:-.045em;line-height:.95}
.brand{font-size:30px}.go{background:${c.ink};color:${c.paper};border-radius:99px}
.say{padding:clamp(40px,6cqw,100px) 4cqw clamp(36px,4cqw,70px);display:grid;gap:20px;justify-items:start}.say p{font-size:22px;max-width:30em}.say p+p{margin-top:-12px}
.run{overflow:hidden}.run h2{font-size:26px;padding:0 4cqw 22px}
.run li{position:relative;min-height:clamp(230px,23cqw,370px);display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) auto;gap:8px 4cqw;align-items:center;padding:calc(var(--p) + 26px) 15cqw calc(var(--p) + 26px) 6cqw;margin-top:calc(var(--p)*-1)}
.run li:first-of-type{margin-top:0}
.run li:before,.run li:after{content:'';position:absolute;pointer-events:none}
.run li:before{inset:0 5cqw 0 calc(5cqw + var(--r));border:var(--p) solid ${a};border-left:0;border-radius:0 var(--r) var(--r) 0}
.run li:after{inset:calc(var(--p)*.22) calc(5cqw + var(--p)*.22) calc(var(--p)*.6) calc(5cqw + var(--r));border:calc(var(--p)*.16) solid ${hi};border-left:0;border-bottom-color:${lo}00;border-radius:0 calc(var(--r)*.9) calc(var(--r)*.9) 0;opacity:.8}
.run li:nth-child(even){padding-left:15cqw;padding-right:6cqw}
.run li:nth-child(even):before{inset:0 calc(5cqw + var(--r)) 0 5cqw;border:var(--p) solid ${a};border-right:0;border-radius:var(--r) 0 0 var(--r)}
.run li:nth-child(even):after{inset:calc(var(--p)*.22) calc(5cqw + var(--r)) calc(var(--p)*.6) calc(5cqw + var(--p)*.22);border:calc(var(--p)*.16) solid ${hi};border-right:0;border-bottom-color:${lo}00;border-radius:calc(var(--r)*.9) 0 0 calc(var(--r)*.9)}
.stub{position:absolute;left:0;top:0;width:calc(5cqw + var(--r) + 1px);height:var(--p);background:linear-gradient(${a} 22%,${mix(hi,a,.2)} 22% 38%,${a} 38%)}
.run h3{font-size:max(18px,min(clamp(34px,5.6cqw,96px),50cqw/var(--w)))}.run .detail{max-width:22em}.run .price{font-size:clamp(26px,2.8cqw,46px)}
.nut{position:absolute;z-index:1;top:calc(var(--p)*-.18);width:calc(var(--p)*1.1);height:calc(var(--p)*1.36);left:34cqw;border-radius:5px;background:linear-gradient(${hi},${a} 40%,${lo})}.run li:nth-child(even) .nut{left:58cqw}
.tap{--h:calc(var(--p)*5.4);display:block;height:var(--h);width:calc(var(--h)*.75);margin:calc(var(--p)*-1.1) calc(5cqw + var(--r) - var(--h)*.75)}.tap.r{margin-left:auto}
.help{display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.help h2,.contact h2{font-size:clamp(38px,6.2cqw,108px);text-wrap:balance}.help p{font-size:clamp(20px,1.9cqw,27px);align-self:end}
.quote blockquote{font-size:clamp(30px,4.6cqw,78px);line-height:1.04}.quote p{margin-top:22px}
.contact{background:${a};color:${on(a)};display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.contact .lines{font-size:clamp(21px,2cqw,30px);font-weight:500}.contact .go{background:${on(a)};color:${on(on(a))};margin-top:16px}
@container (max-width:700px){.help,.contact{grid-template-columns:1fr}.run li,.run li:nth-child(even){grid-template-columns:1fr;min-height:0;padding:calc(var(--p) + 30px) 17cqw calc(var(--p) + 30px) 5cqw}.run li:nth-child(even){padding:calc(var(--p) + 30px) 5cqw calc(var(--p) + 30px) 17cqw}.run h3{font-size:max(18px,min(10cqw,108cqw/var(--w)))}}`},
 body:h=>{let q=0;const c=h.c,a=c.accent,hi=mix(a,'#ffffff',.55),lo=mix(a,'#1a0500',.35),left=h.d.items.length%2
  const tap=`<svg class="tap ${left?'l':'r'}" viewBox="0 0 150 200" aria-hidden="true" style="${left?'':'transform:scaleX(-1)'}"><path d="M150 4H70C34 4 18 26 18 62v44h36V66c0-18 6-26 22-26h74z" fill="${a}"/><path d="M150 10H72C44 12 28 28 26 60" stroke="${hi}" stroke-width="6" fill="none"/><rect x="10" y="100" width="52" height="18" rx="5" fill="${lo}"/><path d="M36 132c12 18 17 26 17 35a17 17 0 0 1-34 0c0-9 5-17 17-35z" fill="${light(c.paper)>.5?'#2f8fd6':'#9fdcff'}"/></svg>`
  return `<header class="bar">${h.t('name','b','brand')}${h.top()}</header>
<main><div class="say"><h1 style="${fit(h.d.heading,{max:11,width:90,lines:2,ratio:.54,cap:210,phone:16})}">${h.t('heading','span')}</h1>${h.t('intro','p')}${h.t('location','p')}</div>
${h.items(li=>`<li>${q++?'':'<i class="stub"></i>'}<i class="nut"></i><h3>${li.name}</h3>${li.detail||'<span></span>'}${li.price}</li>`,'run',h.t('action','h2'))}${h.d.items.length?tap:''}
${h.pic()}${h.about('help in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 15. Electrician: a torch in the dark, then the fuse box */
D.electrician={kind:'construction',fonts:{Saira:'saira'},photo:null,colors:['#121417','#ffffff','#ffd800'],
 more:[['#0e1c33','#ffffff','#7fe0ff'],['#241018','#fff4ee','#ff8a4c'],['#e4e2dc','#17181a','#f0b400']],
 label:['Fuse box','Sicherungskasten','Tableau électrique','Sécherungskëscht'],
 css:c=>{const beam=c.accent;return `${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Saira,Arial,sans-serif;font-size:19px}
h1,h2,h3,.brand,.price,blockquote{font-weight:700;letter-spacing:-.035em;line-height:.98}
.dark{position:relative;overflow:hidden;background:#090a0c;color:#fff;min-height:clamp(560px,54cqw,920px);display:flex;flex-direction:column}
.beam{position:absolute;inset:0;background:radial-gradient(ellipse 45cqw 18cqw at 41% 49%,${beam} 0 72%,${beam}00 101%),linear-gradient(168deg,#0000 0 100%)}
.ray{position:absolute;inset:0;width:100%;height:100%}
.dark>*:not(.beam,.ray){position:relative;z-index:1}.brand{font-size:30px}.bar .go{border:2px solid;color:${legible(beam,'#090a0c','#ffffff')}}
.dark h1{color:${on(beam)};position:absolute!important;left:41%;top:49%;transform:translate(-50%,-50%);text-align:center;width:66cqw}
.dark .low{margin-top:auto;padding:0 4cqw 34px;display:flex;justify-content:space-between;gap:12px 40px;font-size:20px}.low p{max-width:28em}
.box{background:#d9d8d3;color:#17181a;padding:clamp(40px,5cqw,80px) 4cqw clamp(56px,6cqw,100px)}.box h2{font-size:clamp(30px,3.4cqw,54px);margin-bottom:26px}
.box ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:5px;background:#8b8a85;border:16px solid #f2f1ed;border-radius:14px;box-shadow:0 2px 0 #fff inset,0 18px 40px #0003;padding:18px 5px}
.box li{background:linear-gradient(90deg,#fff,#f0efeb 80%,#dddcd7);display:flex;flex-direction:column;gap:12px;padding:22px 16px 24px;min-height:460px}
.box h3{font-size:max(18px,min(29px,290px/var(--w)));line-height:1.05}.box .price{font-size:27px;margin-top:auto}.box .detail{line-height:1.38}
.lever{order:-1;align-self:center;width:84px;height:136px;border-radius:8px;background:linear-gradient(#2a2c30,#0d0e10);padding:11px;margin-bottom:10px}.lever i{display:block;height:58px;border-radius:5px;background:linear-gradient(${mix(beam,'#ffffff',.4)},${beam} 50%,${mix(beam,'#000000',.25)});box-shadow:0 9px 0 -2px #000}
.off .lever{padding-top:66px}.off .lever i{background:linear-gradient(#5b5e64,#3b3e43);box-shadow:0 -9px 0 -2px #000}
.now{background:${beam};color:${on(beam)};display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.now h2,.contact h2{font-size:clamp(40px,6.4cqw,112px);text-wrap:balance}.now p{font-size:clamp(20px,1.9cqw,27px);align-self:end}
.quote blockquote{font-size:clamp(30px,4.8cqw,80px)}.quote p{margin-top:22px}
.contact{display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.contact .lines{font-size:clamp(21px,2cqw,30px)}.contact .go{background:${beam};color:${on(beam)};margin-top:16px}
@container (max-width:700px){.dark{min-height:165cqw}.beam{background:radial-gradient(ellipse 60cqw 44cqw at 50% 52%,${beam} 0 74%,${beam}00 101%)}.ray{display:none}.dark h1{left:50%;top:52%;width:86cqw}.low{flex-direction:column}.box ul{border-width:10px;grid-template-columns:1fr;padding:5px}.box li{min-height:0;display:grid;grid-template-columns:64px 1fr;gap:6px 18px;padding:16px}.lever{grid-row:1/5;width:58px;height:104px;margin:0}.lever i{height:42px}.off .lever{padding-top:50px}.now,.contact{grid-template-columns:1fr}}`},
 body:h=>{let k=0;return `<header class="dark"><svg class="ray" viewBox="0 0 100 54" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ry"><stop offset="0" stop-color="${h.c.accent}" stop-opacity=".1"/><stop offset="1" stop-color="${h.c.accent}" stop-opacity=".55"/></linearGradient></defs><path d="M60 12 100 44V50L56 40Z" fill="url(#ry)"/></svg><div class="beam"></div><div class="bar">${h.t('name','b','brand')}${h.top()}</div><h1 style="${fit(h.d.heading,{max:8.4,width:58,lines:2,ratio:.52,cap:170,phone:13,phoneWidth:74,phoneLines:3})}">${h.t('heading','span')}</h1><div class="low">${h.t('intro','p')}${h.t('location','span')}</div></header>
<main>${h.items(li=>`<li${k++%4===2?' class="off"':''}><h3>${li.name}</h3>${li.detail}${li.price}<span class="lever"><i></i></span></li>`,'box',h.t('action','h2'))}${h.pic()}${h.about('now in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 16. Dentist: the week as a calendar, every service is an appointment */
const DAYS=[['Mon','Tue','Wed','Thu','Fri'],['Mo','Di','Mi','Do','Fr'],['Lun','Mar','Mer','Jeu','Ven'],['Méi','Dën','Mët','Don','Fre']]
D.dentist={kind:'fitness',fonts:{Figtree:'figtree'},photo:null,colors:['#ffffff','#10233f','#ff6b57'],
 more:[['#eaf3ff','#0d2a4d','#2f6bff'],['#0f2b3c','#eefaff','#ffcf5c'],['#fff1ec','#3b1530','#8a3ffc']],
 label:['Calendar','Kalender','Agenda','Kalenner'],
 css:c=>{const line=mix(c.paper,c.ink,.16);return `${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Figtree,Arial,sans-serif;font-size:19px}
h1,h2,h3,.brand,.price,blockquote{font-weight:700;letter-spacing:-.045em;line-height:1}
.brand{font-size:28px}.go{background:${c.accent};color:${on(c.accent)};border-radius:14px}
.week{display:grid;grid-template-columns:minmax(0,4.4fr) minmax(0,7.6fr);gap:3cqw;padding:clamp(26px,3.4cqw,56px) 0 0 4cqw;align-items:stretch}
.say{display:flex;flex-direction:column;gap:20px;align-items:start;padding-bottom:50px}.say p{font-size:21px;max-width:23em}
.cal{position:relative;border-left:1px solid ${line};border-top:1px solid ${line};border-radius:26px 0 0 0;overflow:hidden}
.days{display:grid;grid-template-columns:repeat(5,1fr);border-bottom:1px solid ${line}}.days b{padding:15px 14px;font-weight:600;font-size:18px}.days b:nth-child(3){color:${legible(c.accent,c.paper,c.ink)}}
.cal .grid{position:absolute;inset:0;background:linear-gradient(90deg,${line} 1px,#0000 1px) 0 0/20% 100%,linear-gradient(${line} 1px,#0000 1px) 0 57px/100% 92px;opacity:.75}
.cal>*:not(.grid){position:relative}.cal h2{font-size:0}
.cal ul{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));grid-auto-rows:46px;gap:0;padding:0 0 46px;min-height:clamp(460px,43cqw,700px)}
.cal li{border-radius:16px;padding:16px 16px 15px;margin:4px;display:flex;flex-direction:column;gap:7px;grid-column:var(--x)/span 4;grid-row:var(--y)/span 4;background:var(--b);color:var(--t)}
.cal h3{font-size:max(18px,min(clamp(20px,2cqw,31px),36cqw/var(--w)))}.cal .detail{font-size:16px;line-height:1.3}.cal .price{margin-top:auto;font-size:20px}
.calm{background:${c.ink};color:${c.paper};display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.calm h2,.contact h2{font-size:clamp(38px,5.8cqw,100px);text-wrap:balance}.calm p{font-size:clamp(20px,1.8cqw,26px);align-self:end}
.quote blockquote{font-size:clamp(30px,4.4cqw,74px);line-height:1.08}.quote p{margin-top:22px}
.contact{background:${mix(c.paper,c.accent,.16)};display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.contact .lines{font-size:clamp(20px,1.8cqw,26px)}.contact .go{margin-top:16px}
@container (max-width:900px){.week{grid-template-columns:1fr;padding-right:0}.say{padding-right:5cqw;padding-bottom:10px}}
@container (max-width:700px){.calm,.contact{grid-template-columns:1fr}.cal ul{display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:auto;padding:14px 8px 40px;gap:8px 0;min-height:0}.cal li{grid-column:var(--p)/span 3;grid-row:auto;min-height:120px;margin:0 3px}.days b{padding:14px 8px}.cal h3{font-size:max(18px,min(23px,78cqw/var(--w)))}}`},
 body:h=>{const c=h.c,l=lang(h),tint=[c.accent,mix('#2f7df6',c.paper,.1),'#ffd35c',mix('#17a398',c.paper,.05),mix('#b18cff',c.paper,.1)],pos=[[1,2],[5,4],[7,9],[2,8],[1,13],[6,14],[3,18]]
  let k=0,at=(i)=>{const [x,y]=pos[i%7];return [x,y+Math.floor(i/7)*20]}
  return `<header class="bar">${h.t('name','b','brand')}${h.top()}</header>
<main><div class="week"><div class="say"><h1 style="${fit(h.d.heading,{max:6.6,width:33,lines:4,ratio:.52,cap:124,phone:14})}">${h.t('heading','span')}</h1>${h.t('intro','p')}${h.t('location','p')}</div>
<div class="cal"><div class="grid"></div><div class="days">${DAYS[l].map(x=>`<b>${x}</b>`).join('')}</div>${h.items(li=>{const [x,y]=at(k),b=tint[k%5];return `<li style="--x:${x};--y:${y};--p:${[1,3,2,1,3][k++%5]};--b:${b};--t:${on(b)}"><h3>${li.name}</h3>${li.detail}${li.price}</li>`},'',h.t('action','h2'))}</div></div>
${h.pic()}${h.about('calm in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 17. Taxi: a departure board with flap letters. The font has letters of one width, so the flaps can be drawn behind the text */
D.taxi={kind:'garages',fonts:{Flap:'b612mono',Barlow:'barlow'},photo:null,colors:['#15171a','#f8f4ea','#ffc400'],
 more:[['#0c2f6b','#ffffff','#ffd447'],['#3a0f12','#fff1e6','#ff7a4a'],['#ececec','#15171a','#e8a900']],
 label:['Departure board','Anzeigetafel','Tableau des départs','Ofaartstafel'],
 css:c=>{const dark=light(c.paper)<.3,tile=dark?mix(c.paper,'#ffffff',.12):'#1d2024',txt=dark?c.ink:'#ffffff',flap=t=>`background:linear-gradient(#0000 calc(50% - 1px),${mix(t,'#000000',.4)} calc(50% - 1px) calc(50% + 1px),#0000 calc(50% + 1px)),repeating-linear-gradient(90deg,${t} 0 calc(1ch + .02em),${c.paper} calc(1ch + .02em) calc(1ch + .1em));-webkit-box-decoration-break:clone;box-decoration-break:clone;letter-spacing:.1em;padding:.1em 0;border-radius:.06em`;return `${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Barlow,Arial,sans-serif;font-weight:500;font-size:20px}
h1,h3,.price,.brand{font-family:Flap,monospace;font-weight:400;text-transform:uppercase}
h2,blockquote{font-weight:800;letter-spacing:-.035em;line-height:.96}
.brand{font-size:25px;letter-spacing:-.03em}.go{background:${c.accent};color:${on(c.accent)}}
.hall{padding:clamp(34px,5cqw,84px) 4cqw clamp(34px,4cqw,64px)}.hall h1{line-height:1.42;letter-spacing:0;text-wrap:wrap}.hall h1 span{${flap(tile)};color:${txt}}
.hall .low{margin-top:28px;display:flex;justify-content:space-between;gap:10px 50px;font-size:22px}.low p{max-width:32em}
.board{padding:0 4cqw clamp(50px,6cqw,100px)}.board h2{font-size:26px;letter-spacing:-.02em;padding-bottom:16px}
.board li{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) auto;gap:8px 3cqw;align-items:center;padding:19px 0;border-top:2px solid ${mix(c.paper,c.ink,.28)}}
.board h3{font-size:max(18px,min(clamp(22px,3cqw,48px),52cqw/var(--w)));line-height:1.4}.board h3 span{${flap(tile)};color:${txt}}
.board .price{font-size:clamp(24px,3cqw,48px);line-height:1.4;${flap(dark?c.accent:'#1d2024').replace(/linear-gradient\(#0000.*?1px\)\),/,'')};color:${dark?on(c.accent):c.accent};white-space:nowrap;padding-inline:0}
.check{height:clamp(44px,5.6cqw,90px);background:conic-gradient(${dark?c.paper:'#1d2024'} 25%,${c.accent} 0 50%,${dark?c.paper:'#1d2024'} 0 75%,${c.accent} 0) 0 0/clamp(44px,5.6cqw,90px) clamp(44px,5.6cqw,90px)}
.ride{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.ride h2,.contact h2{font-size:clamp(42px,7cqw,124px);text-wrap:balance}.ride p{font-size:clamp(21px,2cqw,29px);align-self:end}
.quote blockquote{font-size:clamp(32px,5cqw,84px)}.quote p{margin-top:22px}
.contact{display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.contact .lines{font-size:clamp(22px,2.2cqw,33px)}.contact .go{margin-top:16px}
@container (max-width:700px){.hall .low{flex-direction:column}.board li{grid-template-columns:1fr auto}.board .detail{grid-column:1/-1;grid-row:2}.board h3{font-size:max(18px,min(7cqw,56cqw/var(--w)))}.board .price{font-size:6cqw}.ride,.contact{grid-template-columns:1fr}}`},
 body:h=>`<header><div class="bar">${h.t('name','b','brand')}${h.top()}</div><div class="hall"><h1 style="${fit(h.d.heading,{max:8.6,width:91,lines:2,ratio:.75,cap:150,phone:11.5})}">${h.t('heading','span')}</h1><div class="low">${h.t('intro','p')}${h.t('location','span')}</div></div></header>
<main>${h.items(li=>`<li><h3>${li.name}</h3>${li.detail||'<span></span>'}${li.price}</li>`,'board',h.t('action','h2'))}<div class="check"></div>${h.about('ride in')}${h.pic()}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}

/* 18. Photographer: prints drying on a line in the red light of a darkroom */
D.photographer={kind:'barbers',fonts:{Bodoni:'bodonimoda',Albert:'albert'},photo:null,colors:['#5c0606','#ffe3da','#ff3b24'],
 more:[['#1b1f3a','#e9ecff','#6d7dff'],['#2b2b2b','#f5f3ee','#d8d2c4'],['#f1d9cf','#3b0d12','#c4231c']],
 label:['Darkroom','Dunkelkammer','Chambre noire','Däischterkummer'],
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Albert,Arial,sans-serif;font-size:19px}
h1,h2,h3,.brand,.price,blockquote{font-family:Bodoni,Georgia,serif;font-weight:500;letter-spacing:-.04em;line-height:.98}
.room{background:radial-gradient(ellipse 70cqw 46cqw at 72% 0,${c.accent}cc,${c.accent}00),${c.paper};padding-bottom:clamp(50px,6cqw,100px);overflow:hidden}
.brand{font-size:32px}.go{border:1.5px solid;border-radius:0}
.say{padding:clamp(34px,5cqw,84px) 4cqw 0;display:grid;grid-template-columns:2fr 1fr;gap:18px 5cqw;align-items:end}.say p+p{margin-top:8px}.say p{font-size:20px}
.line h2{font-size:28px;padding:clamp(34px,4cqw,64px) 4cqw 0}
.line ul{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:44px 2.4cqw;padding:34px 4cqw 0}
.line li{position:relative;padding-top:20px;transform-origin:50% 0;transform:rotate(var(--a)) translateY(var(--y))}
.line li:before{content:'';position:absolute;left:-60cqw;right:-60cqw;top:22px;height:2px;background:${c.ink};opacity:.65;transform:rotate(calc(var(--a)*-1)) translateY(calc(var(--y)*-.4))}
.line li:after{content:'';position:absolute;z-index:2;left:calc(50% - 8px);top:4px;width:16px;height:44px;border-radius:3px;background:linear-gradient(90deg,#d9a56a,#a8713a)}
.print{background:${mix(light(c.ink)>.4?c.ink:c.paper,'#ffffff',.5)};color:#2a0b0b;padding:14px 14px 20px;box-shadow:0 18px 34px #0006;display:grid;gap:7px;height:100%;align-content:start}.print svg{width:100%;height:auto;margin-bottom:9px}
.print h3{font-size:max(18px,min(clamp(23px,2.4cqw,38px),108cqw/var(--n)/var(--w)))}.print .detail{line-height:1.35;font-size:17px}.print .price{font-size:24px}
.eye{display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw;background:${mix(c.paper,'#000000',.5)};color:${light(c.paper)>.4?'#ffffff':c.ink}}.eye h2,.contact h2{font-size:clamp(40px,6.6cqw,116px);text-wrap:balance}.eye p{font-size:clamp(20px,1.8cqw,26px);align-self:end}
.quote blockquote{font-size:clamp(32px,5cqw,84px)}.quote p{margin-top:22px}
.contact{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.contact .lines{font-size:22px}.contact .go{margin-top:16px}
@container (max-width:700px){.say,.eye,.contact{grid-template-columns:1fr}.line ul{grid-template-columns:1fr 1fr;gap:34px 16px}.print{padding:9px 9px 14px}.print h3{font-size:max(17px,min(24px,60cqw/var(--w)))}.print .detail{font-size:16px}.line li:last-child:nth-child(odd){grid-column:1/-1;width:56%;justify-self:center}}`,
 body:h=>{const c=h.c,n=h.d.items.length,cols=n<=5?Math.max(1,n):Math.ceil(n/2),T=t=>mix(mix(c.paper,'#000000',.45),mix(c.accent,'#ffffff',.55),t)
  const art=[`<circle cx="120" cy="104" r="46" fill="${T(.85)}"/><path d="M30 260c4-64 40-92 90-92s86 28 90 92z" fill="${T(.45)}"/><path d="M72 104c-6-50 20-68 50-66 34 0 54 24 46 72-8-28-24-40-44-42-24 2-44 10-52 36z" fill="${T(.08)}"/>`,
   `<circle cx="170" cy="70" r="26" fill="${T(1)}"/><path d="M0 190 66 96l40 52 34-38 100 96v54H0z" fill="${T(.35)}"/><path d="M0 220c60-26 110 8 240-20v60H0z" fill="${T(.12)}"/>`,
   `<circle cx="96" cy="140" r="52" fill="none" stroke="${T(1)}" stroke-width="13"/><circle cx="146" cy="140" r="52" fill="none" stroke="${T(.7)}" stroke-width="13"/><path d="M96 88l-14-20h28z" fill="${T(1)}"/>`,
   `<path d="M40 260V120l80-60 80 60v140z" fill="${T(.6)}"/><path d="M28 128 120 56l92 72" stroke="${T(1)}" stroke-width="12" fill="none"/><rect x="100" y="176" width="40" height="84" fill="${T(.1)}"/><rect x="60" y="138" width="30" height="30" fill="${T(.1)}"/><rect x="150" y="138" width="30" height="30" fill="${T(.1)}"/>`,
   `<path d="M62 210c-20-70 6-130 58-130s78 60 58 130z" fill="${T(.7)}"/><path d="M66 118 54 62l40 28M174 118l12-56-40 28" fill="${T(.7)}"/><circle cx="98" cy="140" r="8" fill="${T(0)}"/><circle cx="142" cy="140" r="8" fill="${T(0)}"/><path d="M112 162h16l-8 9z" fill="${T(0)}"/>`]
  let k=0
  return `<header class="room"><div class="bar">${h.t('name','b','brand')}${h.top()}</div><div class="say"><h1 style="${fit(h.d.heading,{max:9.6,width:58,lines:2,ratio:.48,cap:190,phone:16})}">${h.t('heading','span')}</h1><div>${h.t('intro','p')}${h.t('location','p')}</div></div>
${h.items(li=>{const i=k++;return `<li style="--a:${[-1.6,1.2,-.7,1.8,-1.2][i%5]}deg;--y:${[0,14,20,12,2][i%5]}px"><div class="print"><svg viewBox="0 0 240 260" aria-hidden="true"><rect width="240" height="260" fill="${T(.22)}"/>${art[i%5]}</svg><h3>${li.name}</h3>${li.detail}${li.price}</div></li>`},'line',h.t('action','h2'),`style="--n:${cols}"`)}</header>
<main>${h.pic()}${h.about('eye in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 19. Bar: neon tubes on a brick wall */
D.bar={kind:'restaurants',fonts:{Neon:'tiltneon',Figtree:'figtree'},photo:null,colors:['#1f1235','#fff3fa','#ff3f9e'],
 more:[['#0d2230','#eafcff','#2fe0d0'],['#2a100d','#fff3e4','#ff8b2b'],['#10122e','#f0f1ff','#8f7bff']],
 label:['Neon','Neon','Néon','Neon'],
 css:c=>{const p=light(c.paper)>.25?mix(c.paper,'#000000',.8):c.paper,ink=light(c.ink)<.4?'#fff5fa':c.ink,a=c.accent,b=mix(a,'#5fe7ff',.82),glow=x=>`0 0 .04em #fff,0 0 .14em ${x},0 0 .34em ${x},0 0 .8em ${x}`;return `${ROOM}
.site{background:${p};color:${ink};font-family:Figtree,Arial,sans-serif;font-weight:500;font-size:20px}
h1,h2,h3,.brand,.price,blockquote{font-family:Neon,Arial,sans-serif;font-weight:400;letter-spacing:-.01em;line-height:1.02}
.wall{position:relative;overflow:hidden;background:radial-gradient(ellipse 60cqw 40cqw at 34% 46%,${a}55,#0000),radial-gradient(ellipse 34cqw 40cqw at 82% 50%,${b}40,#0000),${uri(`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='80'><path d='M0 1.5H160M0 41.5H160M1.5 0V40M81.5 40V80' stroke='${mix(p,'#000000',.5)}' stroke-width='5'/><path d='M4 6H78M84 6H158M4 46H78M84 46H158' stroke='${mix(p,'#ffffff',.09)}' stroke-width='2'/></svg>`)} 0 0/160px 80px,${mix(p,'#ffffff',.04)};min-height:clamp(580px,56cqw,940px);display:flex;flex-direction:column}
.brand{font-size:32px}.go{border:2px solid ${b};border-radius:99px;box-shadow:0 0 14px ${b}90,inset 0 0 14px ${b}60}
.wall .mid{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:2cqw;align-items:center;flex:1;padding:20px 4cqw}
.wall h1{color:#fff;text-shadow:${glow(a)}}.glass{width:100%;max-height:min(46cqw,640px);filter:drop-shadow(0 0 5px ${b}) drop-shadow(0 0 22px ${b})}
.wall .low{display:flex;justify-content:space-between;gap:10px 40px;padding:0 4cqw 34px;font-size:21px}.low p{max-width:30em}
.card>h2{font-size:clamp(34px,4cqw,64px);color:#fff;text-shadow:${glow(b)};margin-bottom:34px}
.card ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:22px}
.card li{border:3px solid ${a};border-radius:26px;padding:26px 28px 28px;box-shadow:0 0 18px ${a}70,inset 0 0 18px ${a}40;display:grid;grid-template-columns:1fr auto;gap:8px 20px;align-content:start}.card li:nth-child(4n+2),.card li:nth-child(4n+3){border-color:${b};box-shadow:0 0 18px ${b}70,inset 0 0 18px ${b}40}
.card h3{font-size:max(18px,min(clamp(30px,3.4cqw,52px),520px/var(--w)))}.card .price{font-size:32px}.card .detail{grid-column:1/-1;max-width:28em}
.late{background:${a};color:${on(a)};display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.late h2,.contact h2{font-size:clamp(42px,6.6cqw,116px);text-wrap:balance}.late p{font-size:clamp(20px,1.9cqw,27px);align-self:end}
.quote blockquote{font-size:clamp(32px,5cqw,84px)}.quote p{margin-top:22px}
.contact{display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.contact h2{color:#fff;text-shadow:${glow(b)}}.contact .lines{font-size:22px}.contact .go{margin-top:20px}
@container (max-width:700px){.wall .mid{grid-template-columns:1fr;align-content:center;gap:30px}.glass{height:56cqw}.wall .low{flex-direction:column}.card li{padding:20px}.card h3{font-size:max(18px,min(8.6cqw,88cqw/var(--w)))}.late,.contact{grid-template-columns:1fr}}`},
 body:h=>{const a=h.c.accent,b=mix(a,'#5fe7ff',.82);return `<header class="wall"><div class="bar">${h.t('name','b','brand')}${h.top()}</div><div class="mid"><h1 style="${fit(h.d.heading,{max:10,width:54,lines:3,ratio:.5,cap:190,phone:17})}">${h.t('heading','span')}</h1><svg class="glass" viewBox="0 0 300 400" fill="none" stroke="${mix(b,'#ffffff',.6)}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 90H270L150 226Z M150 226V362 M92 366H208"/><path d="M66 126C100 112 130 142 160 128S214 118 234 128"/><circle cx="196" cy="96" r="21" stroke="${mix(a,'#ffffff',.55)}"/><path d="M214 78 262 22" stroke="${mix(a,'#ffffff',.55)}"/></svg></div><div class="low">${h.t('intro','p')}${h.t('location','span')}</div></header>
<main>${h.items(li=>`<li><h3>${li.name}</h3>${li.price}${li.detail}</li>`,'card in',h.t('action','h2'))}${h.pic()}${h.about('late in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 20. Lawyer: the whole website is a letter, signed and sealed */
D.lawyer={kind:'construction',fonts:{Garamond:'ebgaramond',Sign:'mrssaintdelafield'},photo:null,colors:['#ffffff','#1a2238','#a11d2b'],
 more:[['#f4f1e8','#23301f','#2f5d3a'],['#fbf7f2','#33211a','#b5651d'],['#f3f5fa','#101318','#28408a']],
 label:['Letter','Brief','Lettre','Bréif'],
 css:c=>{const desk=mix(c.ink,'#8a94b0',.32);return `${ROOM}
.site{background:${desk};color:${c.ink};font-family:Garamond,Georgia,serif;font-size:23px;line-height:1.45;padding:clamp(14px,4cqw,70px) 4cqw clamp(40px,7cqw,120px)}
h1,h2,h3,.price,blockquote{font-weight:500;letter-spacing:-.025em;line-height:1.05}
.sheet{background:${c.paper};box-shadow:0 26px 60px #0005,0 2px 4px #0003;max-width:1080px;margin:0 auto;padding:clamp(30px,6cqw,100px) clamp(22px,8cqw,130px) clamp(40px,6cqw,100px);position:relative}
.fold{position:absolute;left:0;right:0;height:26px;background:linear-gradient(${c.ink}00,${c.ink}0e 48%,#ffffff70 52%,#fff0);pointer-events:none;top:33%}
.head{display:flex;justify-content:space-between;gap:20px;align-items:start;border-bottom:1px solid;padding-bottom:18px}.brand{font-weight:600;font-size:clamp(25px,2.6cqw,36px);letter-spacing:-.02em;line-height:1.1}.head .loc{font-size:19px;margin-top:4px}.go{background:none;text-decoration:underline!important;padding:0!important;min-height:44px!important}
h1{margin:clamp(44px,7cqw,110px) 0 26px;letter-spacing:-.035em!important}.sheet .intro{font-size:clamp(23px,2.1cqw,29px);max-width:29em}
.points{margin-top:clamp(36px,5cqw,70px)}.points h2{font-size:clamp(28px,2.8cqw,40px);margin-bottom:12px}
.points li{display:grid;grid-template-columns:clamp(46px,6cqw,84px) minmax(0,1fr) auto;gap:2px 16px;padding:18px 0;align-items:baseline}.points i{font-style:normal;color:${legible(c.accent,c.paper,c.ink)}}
.points h3{font-size:clamp(26px,2.5cqw,37px)}.points .price{font-size:26px}.points .detail{grid-column:2;max-width:31em}
.more{margin-top:clamp(30px,4cqw,56px)}.more h2{font-size:clamp(28px,2.8cqw,40px);margin-bottom:12px}
.close{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-top:clamp(24px,4cqw,60px)}.sig{font-family:Sign,cursive;font-size:clamp(58px,8.6cqw,128px);line-height:1.1;transform:rotate(-4deg);white-space:nowrap;padding:.1em .1em .1em 0;color:${mix(c.ink,'#1f3fae',.55)}}.seal{flex:none;width:clamp(100px,13cqw,170px);height:auto;filter:drop-shadow(0 5px 6px #0005)}
.sheet.pic{padding:18px;height:clamp(320px,56cqw,760px);margin-top:34px}.gal{--gap:18px;max-width:1080px;margin:34px auto 0}.gal img{border:12px solid #fff}
.quote{margin-top:34px}.quote blockquote{font-size:clamp(28px,3.4cqw,48px);line-height:1.2}.quote p{margin-top:16px}
.env{max-width:900px;margin:clamp(34px,5cqw,70px) auto 0;background:${mix(c.paper,c.accent,.1)};box-shadow:0 26px 60px #0005;padding:clamp(28px,5cqw,72px);display:grid;grid-template-columns:1fr auto;gap:30px;transform:rotate(-1.1deg);background-image:linear-gradient(180deg,#0000 calc(100% - 14px),#0000 0),repeating-linear-gradient(-45deg,${c.accent} 0 22px,#fff 0 44px,${mix(c.ink,'#2a4fc0',.5)} 0 66px,#fff 0 88px);background-size:100% 100%,100% 14px;background-repeat:no-repeat;background-position:0 0,0 100%}
.env h2{font-size:clamp(34px,4cqw,58px);margin-bottom:14px}.stamp{width:120px;height:auto}
@container (max-width:700px){.site{font-size:20px;padding-inline:12px}.head{flex-direction:column;gap:4px}.points li{grid-template-columns:36px 1fr;padding:14px 0}.points .price{grid-column:2}.env{grid-template-columns:1fr}.stamp{position:absolute;right:18px;top:18px;width:66px}.seal{width:88px}}`},
 body:h=>{const c=h.c,a=c.accent,d=mix(a,'#000000',.28),l=mix(a,'#ffffff',.25);let k=0,rim='';for(let i=0;i<=40;i++){const t=i/40*Math.PI*2,r=80+rnd(i%40+3)*11;rim+=(i?'L':'M')+(100+Math.cos(t)*r).toFixed(1)+' '+(100+Math.sin(t)*r).toFixed(1)}
  const letter=safe((h.d.name||' ').trim()[0]||'')
  return `<main><div class="sheet"><i class="fold"></i><header class="head"><div>${h.t('name','p','brand')}${h.t('location','p','loc')}</div>${h.top()}</header>
<h1 style="${fit(h.d.heading,{max:7.4,width:62,lines:2,ratio:.44,cap:104,phone:12.5,phoneWidth:78})}">${h.t('heading','span')}</h1>${h.t('intro','p','intro')}
${h.items(li=>`<li><i>§ ${++k}</i><h3>${li.name}</h3>${li.price}${li.detail}</li>`,'points',h.t('action','h2'))}${h.about('more')}
<div class="close" aria-hidden="true"><span class="sig" style="font-size:min(clamp(58px,8.6cqw,128px),${(150/Math.max(8,h.d.name.length)).toFixed(1)}cqw)">${safe(h.d.name)}</span><svg class="seal" viewBox="0 0 200 200"><path d="${rim}Z" fill="${a}" stroke="${a}" stroke-width="10" stroke-linejoin="round"/><circle cx="100" cy="100" r="60" fill="${d}"/><circle cx="102" cy="103" r="57" fill="${a}"/><text x="101" y="128" text-anchor="middle" font-family="Garamond,Georgia,serif" font-weight="600" font-size="78" fill="${d}">${letter}</text><path d="M36 70C46 46 66 32 90 28" stroke="${l}" stroke-width="7" stroke-linecap="round" fill="none"/></svg></div></div>
${h.photo?`<div class="sheet pic">${h.pic().replace('class="pic"','class="ph" style="height:100%"').replace('<img ','<img style="width:100%;height:100%;object-fit:cover" ')}</div>`:''}${h.gallery()}${h.quote('sheet quote')}</main>
<footer class="env" id="contact"><div><h2>${h.word('contact')}</h2>${h.lines()}</div><svg class="stamp" viewBox="0 0 120 146" aria-hidden="true"><path d="M6 6H114V140H6Z" fill="#fff" stroke="#fff" stroke-width="10" stroke-dasharray="1 11" stroke-linecap="round"/><rect x="13" y="13" width="94" height="120" fill="${a}"/><path d="M60 30V112M34 46H86M34 46 20 84H48ZM86 46 72 84h28ZM42 114h36" stroke="${on(a)}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg></footer>`}}

/* 21. Nursery: a castle of wooden blocks */
D.nursery={kind:'fitness',fonts:{Fredoka:'fredoka'},photo:null,colors:['#fff6d6','#1f2559','#ff5b3d'],
 more:[['#dff1ff','#14275c','#ff7a2f'],['#1f2559','#fff6d6','#ffb52e'],['#ffe1e6','#3d1640','#2f7de0']],
 label:['Building blocks','Bauklötze','Cubes','Bauklätz'],
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Fredoka,Arial,sans-serif;font-weight:450;font-size:21px}
h1,h2,h3,.brand,.price,blockquote{font-weight:600;letter-spacing:-.03em;line-height:.98}
.brand{font-size:34px}.go{background:${c.ink};color:${c.paper};border-radius:99px}
.play{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:3cqw;padding:clamp(20px,3cqw,50px) 4cqw 0;align-items:end}.say{align-self:center;display:grid;gap:18px;justify-items:start;padding-bottom:40px}.say p{font-size:23px;max-width:26em}
.castle{width:100%;height:auto;display:block}
.floor{background:${c.accent};color:${on(c.accent)};padding:clamp(44px,5cqw,84px) 4cqw clamp(60px,7cqw,120px)}.floor h2{font-size:clamp(34px,4.2cqw,68px);margin-bottom:32px}
.floor ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:20px;align-items:end}
.floor li{background:var(--b);color:var(--t);min-height:330px;padding:34px 30px;display:flex;flex-direction:column;justify-content:flex-end;gap:9px}
.floor li:nth-child(4n+1){border-radius:999px 999px 14px 14px;padding-top:120px;text-align:center}.floor li:nth-child(4n+2){border-radius:14px}.floor li:nth-child(4n+3){border-radius:14px 160px 14px 14px;padding-top:90px}.floor li:nth-child(4n){border-radius:60px}
.floor h3{font-size:max(18px,min(clamp(28px,2.9cqw,44px),360px/var(--w)))}.floor .price{font-size:26px}.floor .detail{font-size:19px;line-height:1.35}
.nap{display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.nap h2,.contact h2{font-size:clamp(40px,6.2cqw,108px);text-wrap:balance}.nap p{font-size:clamp(21px,1.9cqw,28px);align-self:end}
.gal{--gap:16px;padding:0 4cqw 4cqw}.gal img{border-radius:40px}
.quote blockquote{font-size:clamp(32px,4.8cqw,80px)}.quote p{margin-top:20px}
.contact{background:${c.ink};color:${c.paper};display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.contact .lines{font-size:23px}.contact .go{background:${c.accent};color:${on(c.accent)};margin-top:16px}
@container (max-width:700px){.play{grid-template-columns:1fr}.say{padding-bottom:0}.castle{width:86%;margin:auto}.floor li{min-height:240px}.nap,.contact{grid-template-columns:1fr}}`,
 body:h=>{const c=h.c,R='#e8432e',Y='#ffc52b',B='#2f74e6',G='#2f9e6b',W='#e9b77c',P='#f08cb4',sh=(d,f)=>`<path d="${d}" fill="${f}"/>`,tint=[B,Y,P,G,'#ffffff'].filter(x=>x!==c.accent);let k=0
  return `<header class="bar">${h.t('name','b','brand')}${h.top()}</header>
<main><div class="play"><div class="say"><h1 style="${fit(h.d.heading,{max:8.6,width:48,lines:3,ratio:.52,cap:160,phone:16})}">${h.t('heading','span')}</h1>${h.t('intro','p')}${h.t('location','p')}</div>
<svg class="castle" viewBox="0 0 640 600" aria-hidden="true">${sh('M20 440H180V600H20Z',W)+sh('M180 600V440H460V600H400A80 80 0 0 0 240 600Z',B)+sh('M460 440H620V600H460Z',W)+sh('M40 300H160V440H40Z',R)+sh('M480 300H600V440H480Z',Y)+sh('M20 300 100 180 180 300Z',G)+sh('M460 300 540 180 620 300Z',R)+sh('M200 360H440V440H200Z',Y)+sh('M200 360A60 60 0 0 1 320 360Z',R)+sh('M320 360A60 60 0 0 1 440 360Z',G)+sh('M270 200H370V300H270Z',W)+sh('M236 300H404V318H236Z',B)+sh('M250 200A70 70 0 0 1 390 200Z',P)+sh('M296 60H344V130H296Z',B)+sh('M280 60 320 6 360 60Z',Y)}<circle cx="100" cy="370" r="30" fill="${c.paper}"/><circle cx="540" cy="370" r="30" fill="${c.paper}"/><path d="M20 440H620M20 520H180M460 520H620" stroke="#0000001f" stroke-width="4"/><path d="M302 224h36v46h-36z" fill="#0002"/><circle cx="574" cy="118" r="0"/></svg></div>
${h.items(li=>{const b=tint[k++%tint.length];return `<li style="--b:${b};--t:${on(b)}"><h3>${li.name}</h3>${li.detail}${li.price}</li>`},'floor',h.t('action','h2'))}${h.about('nap in')}${h.pic()}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}
/* 22. Music school: every service is a note on the staff */
D.music={kind:'fitness',fonts:{Caslon:'librecaslon',Albert:'albert'},photo:null,colors:['#ffffff','#111111','#2f45ff'],
 more:[['#ffdf4f','#1a1206','#d62f1f'],['#14122b','#f5f2ff','#ff8fb0'],['#dfeee9','#0e2a26','#e0522b']],
 label:['Sheet music','Notenblatt','Partition','Noten'],
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Albert,Arial,sans-serif;font-size:19px;--g:clamp(17px,2.1cqw,34px)}
h1,h2,h3,.brand,.price,blockquote{font-family:Caslon,Georgia,serif;font-weight:400;letter-spacing:-.035em;line-height:1}
.brand{font-size:32px}.go{text-decoration:underline!important;padding:8px 0!important}
.say{padding:clamp(26px,4cqw,70px) 4cqw clamp(30px,4cqw,64px);display:grid;grid-template-columns:2.2fr 1fr;gap:20px 5cqw;align-items:end}.say p{font-size:20px}.say p+p{margin-top:8px}
.score h2{font-size:28px;padding:0 4cqw 8px}
.score ul{display:grid;grid-template-columns:clamp(80px,12cqw,190px) repeat(var(--n),minmax(0,1fr)) 3cqw;position:relative}
.score .staff{position:absolute;left:0;right:0;top:calc(var(--g)*4);height:calc(var(--g)*4 + 3px);background:repeating-linear-gradient(${c.ink} 0 2.5px,#0000 2.5px var(--g));pointer-events:none}
.clef{position:absolute;left:4cqw;top:calc(var(--g)*4);height:calc(var(--g)*3.5);width:auto}
.score .end{position:absolute;right:0;top:calc(var(--g)*4);height:calc(var(--g)*4 + 3px);width:clamp(20px,2.4cqw,38px);border-left:3px solid;border-right:clamp(8px,1cqw,16px) solid}
.score .n{position:relative;padding:calc(var(--g)*12) 1.4cqw clamp(40px,5cqw,80px) 0;display:grid;gap:8px;align-content:start}
.note{position:absolute;left:0;width:calc(var(--g)*3.2);height:calc(var(--g)*5);top:calc(var(--g)*(4 + var(--y)) - var(--g)*4.5);overflow:visible;color:var(--k)}
.score h3{font-size:max(18px,min(3cqw,48px,110cqw/var(--n)/var(--w)))}.score .price{font-size:26px;color:${legible(c.accent,c.paper,c.ink)}}.score .detail{line-height:1.4}
.solo{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.solo h2,.contact h2{font-size:clamp(44px,7cqw,124px);text-wrap:balance}.solo p{font-size:clamp(20px,1.8cqw,26px);align-self:end}
.quote blockquote{font-size:clamp(34px,5.4cqw,92px)}.quote p{margin-top:22px}
.contact{display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.contact .lines{font-size:22px}.contact .go{margin-top:14px}
.site{isolation:isolate}
@container (max-width:700px){.say,.solo,.contact{grid-template-columns:1fr}.score ul{grid-template-columns:20cqw 1fr;--g:15px}.score .staff,.score .end{display:none!important}.clef{top:26px;left:5cqw;height:52px}.score .n{grid-column:2!important;padding:18px 5cqw 24px 0;border-top:0}.score .n:before{content:'';position:absolute;z-index:-1;left:-20cqw;right:0;top:20px;height:63px;background:repeating-linear-gradient(${mix(c.paper,c.ink,.3)} 0 2px,#0000 2px 15px)}.note{position:static;margin-bottom:12px;transform:translateY(calc((var(--y) - 2)*9px))}.score h3{font-size:max(18px,min(9cqw,110cqw/var(--w)))}}`,
 body:h=>{const n=h.d.items.length,cols=n<=5?Math.max(1,n):Math.ceil(n/2),ys=[3,1.5,2.5,.5,3.5,2,1];let k=0
  const deco=`<i class="staff"></i><svg class="clef" viewBox="0 0 100 120" aria-hidden="true"><circle cx="22" cy="36" r="13" fill="currentColor"/><path d="M12 34C12 12 28 2 46 2c22 0 34 16 34 38 0 36-32 62-74 78 38-20 54-46 54-76 0-22-6-34-18-34-12 0-22 8-24 22z" fill="currentColor"/><circle cx="93" cy="20" r="6.5" fill="currentColor"/><circle cx="93" cy="52" r="6.5" fill="currentColor"/></svg><i class="end"></i>`
  return `<header class="bar">${h.t('name','b','brand')}${h.top()}</header>
<main><div class="say"><h1 style="${fit(h.d.heading,{max:10,width:60,lines:2,ratio:.47,cap:200,phone:16})}">${h.t('heading','span')}</h1><div>${h.t('intro','p')}${h.t('location','p')}</div></div>
${h.items(li=>{const i=k++,row=i%cols===0?' style="grid-column-start:2"':'';return `<li class="n"${row}><svg class="note" style="--y:${ys[i%7]};--k:${i%3===1?h.c.accent:h.c.ink}" viewBox="0 0 64 100" aria-hidden="true"><g transform="rotate(-20 20 90)"><ellipse cx="18" cy="90" rx="15" ry="10.5" fill="currentColor"/></g><path d="M31 87V16" stroke="currentColor" stroke-width="3.4"/>${i%2?`<path d="M31 14c4 18 26 22 18 48 0-14-8-22-18-26z" fill="currentColor"/>`:''}</svg><h3>${li.name}</h3>${li.price}${li.detail}</li>`},'score',h.t('action','h2'),`style="--n:${cols}"`).replace('<ul>','<ul>'+deco.replace(/<i class="(\w+)"><\/i>/g,'<li class="$1" aria-hidden="true" style="padding:0;display:block"></li>'))}
${h.pic()}${h.about('solo in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 23. Painter: a half painted wall and a fan of colour cards */
D.painter={kind:'construction',fonts:{Archivo:'archivo'},photo:null,colors:['#f1f1ef','#141414','#f2542d'],
 more:[['#ffffff','#10204a','#2f6bff'],['#1f2a24','#f4f7f2','#ffcb3d'],['#fbe9ef','#33121f','#c21f5b']],
 label:['Colour cards','Farbkarten','Nuancier','Faarfkaarten'],
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Archivo,Arial,sans-serif;font-size:19px}
h1,h2,h3,.brand,.price,blockquote{font-weight:800;letter-spacing:-.055em;line-height:.92}
.wall{position:relative;min-height:clamp(600px,58cqw,980px);display:flex;flex-direction:column;overflow:hidden;color:${on(c.accent)}}
.paint{position:absolute;inset:0;width:100%;height:100%}.wall>*:not(.paint,.roll){position:relative;z-index:1}.brand{font-size:32px}.go{background:${c.ink};color:${c.paper}}
.wall h1{margin:clamp(40px,7cqw,120px) 4cqw 0;max-width:9em}.wall .low{margin:26px 4cqw 0;max-width:27em;font-size:22px;width:52%}.low p+p{margin-top:8px}
.roll{position:absolute;right:3cqw;bottom:0;height:60%;width:auto}
.fan{padding-top:clamp(50px,6cqw,90px)!important}.fan h2{font-size:clamp(34px,4.4cqw,72px);margin-bottom:34px}
.fan ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:26px 18px}
.fan li{background:#fff;color:#141414;box-shadow:0 14px 30px #0003;display:flex;flex-direction:column;transform:rotate(var(--a))}.fan li:before{content:'';height:clamp(190px,23cqw,360px);background:linear-gradient(var(--b) 0 34%,var(--b2) 0 67%,var(--b3) 0)}
.chip{padding:18px 18px 24px;display:grid;gap:7px;align-content:start}.fan h3{font-size:max(18px,min(clamp(26px,2.6cqw,38px),360px/var(--w)))}.fan .price{font-size:22px;letter-spacing:-.03em}.fan .detail{line-height:1.38;font-size:18px}
.dry{background:${c.ink};color:${c.paper};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.dry h2,.contact h2{font-size:clamp(42px,7.2cqw,128px);text-wrap:balance}.dry p{font-size:clamp(20px,1.8cqw,26px);align-self:end}
.quote blockquote{font-size:clamp(34px,5.2cqw,90px)}.quote p{margin-top:22px}
.contact{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.contact .lines{font-size:22px;font-weight:500}.contact .go{margin-top:16px}
@container (max-width:700px){.wall{min-height:185cqw}.paint{height:122%}.wall .low{width:auto;margin-right:24cqw}.roll{height:38%;right:-6cqw}.fan ul{grid-template-columns:1fr 1fr;gap:18px 12px}.chip{padding:13px 12px 18px}.fan h3{font-size:max(17px,min(26px,58cqw/var(--w)))}.fan .detail{font-size:16px}.dry,.contact{grid-template-columns:1fr}}`,
 body:h=>{const c=h.c,a=c.accent,d=mix(a,'#000000',.09),hues=[a,'#2f62d9','#f5b921','#1f8a70','#8a5cf0','#e98bb0'];let k=0,s='';const W=[17,15,16,18,16,18],Y=[88,97,83,94,64,42]
  let x=0;W.forEach((w,i)=>{const y=Y[i];s+=`<path d="M${x} -1H${x+w+.4}V${y}${each(6,j=>`L${(x+w-(j+1)*w/6).toFixed(1)} ${(y+(rnd(i*7+j)-.5)*3.4).toFixed(1)}`)}Z" fill="${i%2?a:mix(a,'#ffffff',.035)}"/>`+(i?`<path d="M${x} -1V${Math.min(y,Y[i-1])-3}" stroke="${d}" stroke-width=".5"/>`:'');x+=w})
  return `<header class="wall"><svg class="paint" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${s}</svg>
<svg class="roll" viewBox="0 0 300 560" aria-hidden="true"><path d="M268 58h22v112H150v90" fill="none" stroke="#8c9096" stroke-width="12" stroke-linejoin="round"/><path d="M132 256h36l8 60v210c0 26-52 26-52 0V316z" fill="${c.ink}"/><rect x="12" y="8" width="252" height="100" rx="18" fill="${mix(a,'#ffffff',.12)}"/><rect x="12" y="66" width="252" height="42" rx="18" fill="${mix(a,'#000000',.16)}"/><rect x="258" y="26" width="16" height="64" rx="5" fill="#6d7178"/></svg>
<div class="bar">${h.t('name','b','brand')}${h.top()}</div><h1 style="${fit(h.d.heading,{max:11,width:62,lines:3,ratio:.52,cap:210,phone:16.5})}">${h.t('heading','span')}</h1><div class="low">${h.t('intro','p')}${h.t('location','p')}</div></header>
<main>${h.items(li=>{const i=k++,b=hues[i%6];return `<li style="--b:${b};--b2:${mix(b,'#ffffff',.36)};--b3:${mix(b,'#ffffff',.7)};--a:${[-1.4,.8,-.6,1.5][i%4]}deg"><div class="chip"><h3>${li.name}</h3>${li.price}${li.detail}</div></li>`},'fan in',h.t('action','h2'))}${h.pic()}${h.about('dry in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 24. Laundry: look into the drum */
D.laundry={kind:'florists',fonts:{Unbounded:'unbounded',Figtree:'figtree'},photo:null,colors:['#ff9ec7','#1c1a5e','#2f5bff'],
 more:[['#a9e3e0','#12333f','#ff6f3c'],['#23235b','#ffffff','#ff8a5c'],['#ffd94a','#2a1c4f','#7a43e8']],
 label:['Washing machine','Waschmaschine','Machine à laver','Wäschmaschinn'],
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Figtree,Arial,sans-serif;font-weight:500;font-size:20px}
h1,h2,h3,.brand,.price,blockquote{font-family:Unbounded,Arial,sans-serif;font-weight:700;letter-spacing:-.05em;line-height:1.02}
.front{margin:clamp(12px,2cqw,30px);background:#fff;color:#16163d;border-radius:clamp(26px,3.4cqw,54px);box-shadow:inset 0 -14px 0 #d8dbe6}
.panel{display:flex;align-items:center;gap:20px clamp(18px,3cqw,50px);padding:20px clamp(20px,3cqw,46px);border-bottom:5px solid #d8dbe6}.brand{font-size:clamp(22px,2.2cqw,32px)}.knob{width:58px;height:58px;flex:none;border-radius:50%;background:conic-gradient(from 40deg,#16163d 0 12deg,#e8eaf2 0);border:5px solid #c4c8d8;margin-left:auto}.led{width:104px;height:44px;flex:none;border-radius:9px;background:#16163d;display:grid;place-items:center;color:${c.accent};font:700 20px/1 Unbounded}.led:after{content:'40°';color:${mix(c.accent,'#ffffff',.5)}}.go{background:${c.accent};color:${on(c.accent)};border-radius:99px}
.mid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,62cqw) minmax(0,1fr);gap:1cqw;padding:clamp(20px,2.4cqw,40px) clamp(16px,2.6cqw,44px) clamp(40px,4cqw,66px);align-items:end}
.mid p{hyphens:auto;font-size:18px;padding-bottom:20px}.mid p:last-child{text-align:right}
.door{position:relative;justify-self:center;width:min(100%,900px);aspect-ratio:1;border-radius:50%;border:clamp(16px,2.6cqw,42px) solid #c4c8d8;box-shadow:inset 0 0 0 clamp(8px,1.2cqw,20px) #16163d,0 0 0 5px #a5aabf;overflow:hidden;background:${mix(c.accent,'#ffffff',.72)};display:grid;place-items:center;isolation:isolate}
.door svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}.door h1{font-size:max(20px,var(--f));text-align:center;width:80%;color:#16163d;transform:rotate(-5deg);margin-top:-14%}
.prog{padding:clamp(50px,6cqw,100px) 4cqw}.prog h2{font-size:clamp(28px,3.4cqw,56px);margin-bottom:30px}
.prog ul{display:grid;gap:12px}.prog li{display:grid;grid-template-columns:clamp(58px,6.4cqw,96px) minmax(0,1.4fr) minmax(0,1fr) auto;gap:4px 2.6cqw;align-items:center;background:${c.ink};color:${c.paper};border-radius:99px;padding:12px clamp(28px,3.6cqw,56px) 12px 12px}
.prog i{aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,${c.paper} 0 38%,#0000 39%),conic-gradient(${c.accent} var(--d),${mix(c.ink,c.paper,.3)} 0)}
.prog h3{font-size:max(18px,min(clamp(24px,3.2cqw,52px),44cqw/var(--w)))}.prog .price{font-size:clamp(22px,2.2cqw,34px)}.prog .detail{line-height:1.3}
.fold{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.fold h2,.contact h2{font-size:clamp(34px,5.4cqw,94px);text-wrap:balance}.fold p{font-size:clamp(20px,1.8cqw,26px);align-self:end}
.quote blockquote{font-size:clamp(28px,4cqw,68px)}.quote p{margin-top:22px}
.contact{display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.contact .lines{font-size:22px}.contact .go{margin-top:16px}
@container (max-width:700px){.panel{flex-wrap:wrap}.led,.panel .knob{display:none}.panel .go{margin-left:auto}.mid{grid-template-columns:1fr;gap:16px}.door{order:-1}.door h1{font-size:max(16px,var(--m))}.mid p,.mid p:last-child{text-align:left;padding:0}.prog li{grid-template-columns:54px 1fr auto;border-radius:30px;padding:14px 20px 16px 14px}.prog .detail{grid-column:2/-1;grid-row:2}.prog h3{font-size:max(18px,min(5.8cqw,52cqw/var(--w)))}.fold,.contact{grid-template-columns:1fr}}`,
 body:h=>{const c=h.c,a=c.accent;let k=0;const n=Math.max(1,h.d.items.length)
  return `<header class="front"><div class="panel">${h.t('name','b','brand')}<i class="knob"></i><i class="led"></i>${h.top()}</div><div class="mid">${h.t('intro','p')||'<i></i>'}<div class="door"><svg viewBox="0 0 800 800" preserveAspectRatio="none" aria-hidden="true"><path d="M0 470C120 410 220 520 360 470S640 400 800 480V800H0Z" fill="${mix(a,'#ffffff',.38)}"/><path d="M150 640C130 560 230 500 300 540l60 36 74-50c70-30 150 20 130 96l-60 130H220Z" fill="${c.paper}"/><path d="M460 610l46-66 60 14 62-20 60 58-34 46-26-12 6 130H520l-6-124-30 20Z" fill="#ffd23f"/><path d="M250 560c-10 60 0 130 20 180M372 580c0 60-6 110-20 160" stroke="#0002" stroke-width="7" fill="none"/><path d="M0 610C140 550 260 660 400 610S660 560 800 620V800H0Z" fill="${a}" opacity=".62"/>${each(15,i=>`<circle cx="${90+rnd(i)*620}" cy="${430+rnd(i+20)*200}" r="${7+rnd(i+50)*19}" fill="#fff" opacity=".75"/>`)}<path d="M110 300C140 190 220 120 330 96" stroke="#fff" stroke-width="26" stroke-linecap="round" fill="none" opacity=".85"/></svg><h1 style="${fit(h.d.heading,{max:5.8,width:40,lines:3,ratio:.68,cap:92,phone:8.8,phoneWidth:54,phoneLines:3})}">${h.t('heading','span')}</h1></div>${h.t('location','p')||'<i></i>'}</div></header>
<main>${h.items(li=>`<li style="--d:${Math.round(360*(++k)/n)}deg"><i></i><h3>${li.name}</h3>${li.detail||'<span></span>'}${li.price}</li>`,'prog',h.t('action','h2'))}${h.pic()}${h.about('fold in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 25. Gardener: a garden seen from above, just mown */
D.gardener={kind:'florists',fonts:{Bitter:'bitter'},photo:null,colors:['#4c9a3f','#ffffff','#ffd83d'],
 more:[['#c9a45c','#2a1a08','#f2f0e4'],['#25584a','#f3fff6','#ff9f5a'],['#a9cf62','#1c300f','#e2482d']],
 label:['Mown lawn','Gemähter Rasen','Pelouse tondue','Gemitte Wiss'],
 css:c=>{const dk=mix(c.paper,'#06240a',.16),soil=mix('#5b3a22',c.paper,.06);return `${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Bitter,Georgia,serif;font-weight:500;font-size:20px}
h1,h2,h3,.brand,.price,blockquote{font-weight:800;letter-spacing:-.045em;line-height:.98}
.lawn{position:relative;overflow:hidden;background:repeating-linear-gradient(104deg,${c.paper} 0 7cqw,${dk} 7cqw 14cqw);min-height:clamp(600px,58cqw,960px);display:flex;flex-direction:column}
.trees{position:absolute;inset:0;width:100%;height:100%}.lawn>*:not(.trees){position:relative;z-index:1}.brand{font-size:32px}.go{background:${c.accent};color:${on(c.accent)}}
.lawn h1{margin:auto 4cqw 0;padding-top:60px}.lawn .low{margin:20px 4cqw 44px;max-width:29em;font-size:22px}.low p+p{margin-top:6px}
.beds{padding:clamp(40px,5cqw,80px) 4cqw clamp(56px,7cqw,110px);background:repeating-linear-gradient(104deg,${dk} 0 7cqw,${c.paper} 7cqw 14cqw)}.beds h2{font-size:clamp(34px,4.2cqw,68px);margin-bottom:30px}
.beds ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:26px}
.beds li{border:12px solid #b98a55;border-radius:5px;background:${soil};color:#fff;box-shadow:9px 13px 0 #00000026;display:flex;flex-direction:column}
.beds svg{width:100%;height:auto;display:block}.sign{padding:4px 22px 26px;display:grid;gap:8px}.beds h3{font-size:max(18px,min(clamp(27px,2.8cqw,42px),400px/var(--w)))}.beds .price{font-size:26px;color:#ffe27a}.beds .detail{line-height:1.42}
.wild{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.wild h2,.contact h2{font-size:clamp(40px,6.4cqw,112px);text-wrap:balance}.wild p{font-size:clamp(20px,1.8cqw,26px);align-self:end}
.quote blockquote{font-size:clamp(32px,4.8cqw,80px)}.quote p{margin-top:22px}
.contact{background:${mix(c.paper,'#04160a',.72)};color:#fff;display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.contact .lines{font-size:22px}.contact .go{margin-top:16px}
@container (max-width:700px){.lawn{min-height:170cqw}.trees{height:50%;top:84px}.wild,.contact{grid-template-columns:1fr}}`},
 body:h=>{const c=h.c,G=['#2f7a35','#3f9445','#1f5f33','#57a84a'],tree=(x,y,r,s)=>`<g transform="translate(${x} ${y})"><ellipse cx="${r*.28}" cy="${r*.36}" rx="${r}" ry="${r*.96}" fill="#0b2a10" opacity=".28"/>${each(9,i=>{const a=i/9*6.283,q=.62+rnd(s+i)*.12;return `<circle cx="${(Math.cos(a)*r*q).toFixed(0)}" cy="${(Math.sin(a)*r*q).toFixed(0)}" r="${(r*.42).toFixed(0)}" fill="${G[(s+i)%2]}"/>`})}<circle r="${r*.68}" fill="${G[(s+1)%2]}"/>${each(7,i=>`<circle cx="${((rnd(s*3+i)-.6)*r).toFixed(0)}" cy="${((rnd(s*5+i)-.6)*r).toFixed(0)}" r="${(r*.2).toFixed(0)}" fill="${G[3]}" opacity=".8"/>`)}</g>`
  const plant=[(x,y)=>`<g transform="translate(${x} ${y})">${each(6,i=>`<ellipse rx="7" ry="17" cy="-13" transform="rotate(${i*60})" fill="${i%2?'#6fbf4b':'#4e9f3a'}"/>`)}</g>`,(x,y)=>`<circle cx="${x}" cy="${y}" r="21" fill="#8a3b7c"/><circle cx="${x}" cy="${y}" r="13" fill="#b566a6"/><circle cx="${x}" cy="${y}" r="6" fill="#e0a6d4"/>`,(x,y)=>`<g transform="translate(${x} ${y})">${each(8,i=>`<ellipse rx="6" ry="13" cy="-13" transform="rotate(${i*45})" fill="#ffd23f"/>`)}<circle r="8" fill="#7a4312"/></g>`,(x,y)=>`<circle cx="${x}" cy="${y}" r="22" fill="#2f7a35"/><circle cx="${x-6}" cy="${y-5}" r="6" fill="#e33b2e"/><circle cx="${x+8}" cy="${y+3}" r="6" fill="#e33b2e"/><circle cx="${x-3}" cy="${y+10}" r="5" fill="#e33b2e"/>`]
  let k=0
  return `<header class="lawn"><svg class="trees" viewBox="0 0 1440 830" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${tree(1290,190,150,1)}${tree(1010,120,84,4)}${tree(1385,470,108,7)}<g transform="translate(1130 372) rotate(14)"><rect x="-150" y="-88" width="300" height="176" rx="88" fill="#0b2a10" opacity=".22" transform="translate(12 18)"/><rect x="-150" y="-88" width="300" height="176" rx="88" fill="#d9d4c4"/><rect x="-132" y="-70" width="264" height="140" rx="70" fill="#4fb4dd"/><path d="M-80-20c30-14 50 14 80 0M-10 26c30-14 50 14 80 0" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/></g><g transform="translate(700 236) rotate(14)"><rect x="-34" y="-30" width="78" height="98" rx="12" fill="#0b2a10" opacity=".25"/><path d="M-26 40-34 128H34L26 40" fill="none" stroke="#2a2d30" stroke-width="7"/><rect x="-40" y="-40" width="80" height="92" rx="13" fill="#e2382c"/><rect x="-20" y="-22" width="40" height="40" rx="9" fill="#2a2d30"/>${[[-46,-34],[36,-34],[-46,26],[36,26]].map(([x,y])=>`<rect x="${x}" y="${y}" width="12" height="24" rx="4" fill="#17191b"/>`).join('')}</g></svg>
<div class="bar">${h.t('name','b','brand')}${h.top()}</div><h1 style="${fit(h.d.heading,{max:9.6,width:70,lines:2,ratio:.55,cap:180,phone:15})}">${h.t('heading','span')}</h1><div class="low">${h.t('intro','p')}${h.t('location','p')}</div></header>
<main>${h.items(li=>{const p=plant[k++%4];return `<li><svg viewBox="0 0 360 150" aria-hidden="true"><path d="M0 48H360M0 104H360" stroke="#0003" stroke-width="26"/>${each(6,i=>p(38+i*57,48)+p(38+i*57,106))}</svg><div class="sign"><h3>${li.name}</h3>${li.detail}${li.price}</div></li>`},'beds',h.t('action','h2'))}${h.pic()}${h.about('wild in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 26. Bookshop: every service is a book on the shelf */
D.bookshop={kind:'florists',fonts:{Rozha:'rozha',Albert:'albert'},photo:null,colors:['#0f4a52','#fff3dc','#ff7a45'],
 more:[['#5b1626','#ffeede','#f2b035'],['#f0d9b8','#33180c','#b83224'],['#24264f','#f4f1ff','#ff9ab0']],
 label:['Bookshelf','Bücherregal','Étagère','Bicherregal'],
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Albert,Arial,sans-serif;font-size:19px}
h1,h2,h3,.brand,.price,blockquote{font-family:Rozha,Georgia,serif;font-weight:400;letter-spacing:-.02em;line-height:1}
.brand{font-size:34px}.go{background:${c.accent};color:${on(c.accent)}}
.say{padding:clamp(24px,3.4cqw,56px) 4cqw 0;display:grid;grid-template-columns:2.2fr 1fr;gap:18px 5cqw;align-items:end}.say p{font-size:20px}.say p+p{margin-top:8px}
.case h2{font-size:28px;padding:clamp(20px,2.6cqw,40px) 4cqw 0}
.case ul{display:flex;align-items:flex-end;gap:3px;padding:18px 4cqw 0;border-bottom:26px solid ${mix(c.paper,'#000000',.38)};min-height:clamp(480px,42cqw,680px)}
.case li{flex:1 1 0;height:var(--h);background:linear-gradient(90deg,#0004,#0000 12%,#fff3 22%,#0000 36%,#0000 82%,#0005),var(--b);color:var(--t);border-radius:5px 5px 0 0;padding:26px 0 22px;display:flex;flex-direction:column;align-items:center;gap:14px;border-top:0;position:relative}
.case .txt{writing-mode:vertical-rl;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:12px;border-block:0;border-inline:3px double;padding:14px 8px}
.case h3{font-size:max(18px,min(clamp(30px,3.6cqw,56px),620px/var(--w)));line-height:.98}.case .detail{font-size:17px;line-height:1.28}.case .price{font-size:clamp(19px,1.7cqw,25px);white-space:nowrap}
.case .dummy{flex:0 0 var(--s);padding:0}.case .dummy:before{content:'';position:absolute;left:18%;right:18%;top:12%;height:9%;border-block:4px solid}.case .dummy:after{content:'';position:absolute;left:18%;right:18%;bottom:12%;height:5%;background:currentColor;opacity:.7}
.case .lean{transform:rotate(8deg);transform-origin:0 100%;margin-left:0;margin-right:clamp(50px,6cqw,100px)}
.read{display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw;background:${c.ink};color:${c.paper}}.read h2,.contact h2{font-size:clamp(42px,6.6cqw,116px);text-wrap:balance}.read p{font-size:clamp(20px,1.8cqw,26px);align-self:end}
.quote blockquote{font-size:clamp(34px,5cqw,84px)}.quote p{margin-top:22px}
.contact{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.contact .lines{font-size:22px}.contact .go{background:${on(c.accent)};color:${on(on(c.accent))};margin-top:16px}
@container (max-width:900px){.say,.read,.contact{grid-template-columns:1fr}.case ul{flex-direction:column;align-items:stretch;min-height:0;padding:22px 5cqw 0}.case li{height:auto;flex:none;border-radius:5px 0 0 5px;padding:14px 18px;flex-direction:row;width:var(--h2);background:linear-gradient(#0003,#fff2 20%,#0000 40%,#0000 80%,#0004),var(--b);gap:14px}.case .txt{writing-mode:horizontal-tb;border-inline:0;border-inline-start:3px double;padding:4px 0 4px 14px;gap:5px}.case .dummy{height:26px;padding:0}.case .dummy:before,.case .dummy:after{display:none}.case .lean{transform:none;margin:0}.case h3{font-size:max(18px,min(8.4cqw,76cqw/var(--w)))}}`,
 body:h=>{const c=h.c,B=[c.accent,'#f2c14e','#e8e2d0','#b23a48','#3f7cac','#d4e09b','#8e6bbf'],n=h.d.items.length;let k=0
  const dummy=(i,w,hh,x='')=>{const b=B[(i*3+2)%7];return `<li class="dummy ${x}" aria-hidden="true" style="--b:${b};--t:${on(b)};--h:${hh}%;--s:clamp(${Math.round(w*.6)}px,${(w/16).toFixed(1)}cqw,${w}px);--h2:${50+rnd(i)*40}%"></li>`}
  return `<header class="bar">${h.t('name','b','brand')}${h.top()}</header>
<main><div class="say"><h1 style="${fit(h.d.heading,{max:9.4,width:60,lines:2,ratio:.52,cap:180,phone:15})}">${h.t('heading','span')}</h1><div>${h.t('intro','p')}${h.t('location','p')}</div></div>
${h.items(li=>{const i=k++,b=B[i%7],hh=[clampH(0),clampH(1),clampH(2),clampH(3)][i%4];return `<li style="--b:${b};--t:${on(b)};--h:${hh};--h2:${[100,92,97,88][i%4]}%"><div class="txt"><h3>${li.name}</h3>${li.detail}</div>${li.price}</li>`+(n<6&&i<n-1?dummy(i,[44,30,52,36][i%4],'70'):'')+(i===n-1&&n<7?dummy(7,46,'70')+dummy(9,58,'70','lean'):'')},'case',h.t('action','h2')).replace(/--h:70%/g,()=>'--h:'+clampH(k++))}
${h.pic()}${h.about('read in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}
const clampH=i=>{const v=[1,.88,.95,.8,.72,.9,.84][i%7];return `clamp(${Math.round(440*v)}px,${(39*v).toFixed(1)}cqw,${Math.round(640*v)}px)`}

/* 27. Yoga: a sun that rises a little with every service */
D.yoga={kind:'fitness',fonts:{Marcellus:'marcellus',Figtree:'figtree'},photo:null,colors:['#ffc9a8','#43123a','#ff4f3a'],
 more:[['#cfe0f5','#14284d','#ff9a6b'],['#2a1b4a','#ffe9f2','#ff9f5c'],['#f6e6b4','#2f3a1c','#e06a2b']],
 label:['Sunrise','Sonnenaufgang','Lever du soleil','Sonnenopgang'],
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Figtree,Arial,sans-serif;font-size:20px;line-height:1.55}
h1,h2,h3,.brand,.price,blockquote{font-family:Marcellus,Georgia,serif;font-weight:400;letter-spacing:-.03em;line-height:1.04}
.brand{font-size:32px}.go{border:1.5px solid;border-radius:99px}
.dawn{position:relative;overflow:hidden;min-height:clamp(620px,60cqw,1000px);display:flex;flex-direction:column;background:linear-gradient(${mix(c.paper,'#ffffff',.42)},${c.paper} 64%)}
.dawn>*{position:relative;z-index:1}.sun{position:absolute!important;z-index:0!important;left:50%;bottom:20%;translate:-50% 50%;width:min(62cqw,1000px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,${c.accent} 0 44%,${mix(c.accent,c.paper,.42)} 44.3% 54%,${mix(c.accent,c.paper,.66)} 54.3% 63%,${mix(c.accent,c.paper,.84)} 63.3% 70.5%)}
.sea{position:absolute!important;left:0;right:0;bottom:0;height:20%;background:${c.ink};overflow:hidden}.sea i{position:absolute;left:50%;translate:-50% 0;height:9%;border-radius:99px;background:${c.accent}}
.dawn h1{text-align:center;margin:clamp(26px,3.6cqw,60px) auto 0;padding:0 4cqw}.dawn .intro{text-align:center;max-width:27em;margin:18px auto 0;padding:0 5cqw;font-size:21px}
.dawn .loc{margin:auto 4cqw 30px;color:${c.paper};text-align:center}
.day{padding:clamp(60px,8cqw,130px) 4cqw}.day h2{font-size:clamp(36px,4.6cqw,76px);text-align:center;margin-bottom:clamp(30px,4cqw,60px)}
.day ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:44px 3cqw}
.day li{text-align:center;display:grid;gap:10px;align-content:start;justify-items:center}
.disc{width:min(100%,230px);aspect-ratio:1;border-radius:50%;overflow:hidden;background:${mix(c.paper,'#ffffff',.45)};position:relative;margin-bottom:14px}.disc:before{content:'';position:absolute;left:24%;width:52%;aspect-ratio:1;border-radius:50%;background:${c.accent};top:var(--y)}.disc:after{content:'';position:absolute;inset:62% 0 0;background:${c.ink}}
.day h3{font-size:max(18px,min(clamp(28px,2.8cqw,42px),380px/var(--w)))}.day .price{font-size:26px}.day .detail{max-width:17em;line-height:1.45}
.breath{background:${c.accent};color:${on(c.accent)};text-align:center}.breath h2,.contact h2{font-size:clamp(40px,6cqw,104px);text-wrap:balance;max-width:12em;margin:auto}.breath p{font-size:clamp(20px,1.8cqw,26px);max-width:30em;margin:26px auto 0}
.quote{text-align:center}.quote blockquote{font-size:clamp(32px,4.6cqw,76px);max-width:16em;margin:auto}.quote p{margin-top:22px}
.contact{background:${c.ink};color:${c.paper};text-align:center}.contact .lines{justify-items:center;font-size:22px;margin-top:24px}.contact .go{margin-top:20px}
@container (max-width:700px){.dawn{min-height:178cqw}.sun{width:104cqw;bottom:18%}.day ul{grid-template-columns:1fr 1fr;gap:34px 14px}.day h3{font-size:max(19px,min(28px,78cqw/var(--w)))}.day .detail{font-size:17px}.day li:last-child:nth-child(odd){grid-column:1/-1}}`,
 body:h=>{let k=0;const n=Math.max(2,h.d.items.length);return `<header class="dawn"><i class="sun"></i><i class="sea">${each(4,i=>`<i style="top:${8+i*16}%;width:${[46,34,38,22,12][i]}%;opacity:${.9-i*.14}"></i>`)}</i><div class="bar">${h.t('name','b','brand')}${h.top()}</div><h1 style="${fit(h.d.heading,{max:9,width:88,lines:2,ratio:.53,cap:168,phone:14.5})}">${h.t('heading','span')}</h1>${h.t('intro','p','intro')}${h.t('location','p','loc')}</header>
<main>${h.items(li=>`<li><i class="disc" style="--y:${Math.round(58-48*(k++)/(n-1))}%"></i><h3>${li.name}</h3>${li.detail}${li.price}</li>`,'day',h.t('action','h2'))}${h.pic()}${h.about('breath in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 28. Pizza: one slice for each service */
D.pizza={kind:'restaurants',fonts:{Bowlby:'bowlby',Barlow:'barlow'},photo:null,colors:['#d8291c','#fff4dc','#ffc42e'],
 more:[['#f6c948','#33140a','#c92a1e'],['#1e5b43','#fff6e2','#ff8f3f'],['#f7e4cf','#3a120c','#e0412a']],
 label:['Pizza','Pizza','Pizza','Pizza'],
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Barlow,Arial,sans-serif;font-weight:500;font-size:20px}
h1,h2,h3,.brand,.price,blockquote{font-family:Bowlby,Impact,sans-serif;font-weight:400;letter-spacing:-.045em;line-height:.96}
.brand{font-size:32px}.go{background:${c.accent};color:${on(c.accent)}}
.top1{text-align:center;padding:clamp(20px,2.6cqw,44px) 4cqw 0;display:grid;justify-items:center;gap:14px}.top1 p{font-size:21px;max-width:32em}
.oven{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,48cqw) minmax(0,1fr);gap:0 2cqw;align-items:center;padding:clamp(10px,1.4cqw,24px) 4cqw clamp(50px,6cqw,100px)}
.oven>h2{grid-column:1/-1;font-size:26px;text-align:center}
.oven .pz{grid-column:2;grid-row:2;width:100%;height:auto;filter:drop-shadow(0 20px 18px #0004)}
.half{display:grid;gap:clamp(22px,3cqw,48px)}.half.l{grid-column:1;grid-row:2;text-align:right;justify-items:end;display:flex;flex-direction:column-reverse}.half.r{grid-column:3;grid-row:2}
.half li{display:grid;gap:7px;justify-items:inherit}.half h3{font-size:max(18px,min(clamp(23px,2.6cqw,42px),30cqw/var(--w)))}.half .price{font-size:25px;color:${legible(c.accent,c.paper,c.ink)}}.half .detail{max-width:16em;line-height:1.36}
.dough{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.dough h2,.contact h2{font-size:clamp(38px,6cqw,106px);text-wrap:balance}.dough p{font-size:clamp(21px,1.9cqw,27px);align-self:end}
.quote blockquote{font-size:clamp(30px,4.4cqw,74px)}.quote p{margin-top:22px}
.contact{background:${c.ink};color:${c.paper};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.contact .lines{font-size:23px}.contact .go{margin-top:16px}
@container (max-width:700px){.oven{grid-template-columns:1fr}.oven .pz{grid-column:1;grid-row:auto;width:112%;margin:10px -6% 26px}.half.l,.half.r{grid-column:1;grid-row:auto;text-align:left;justify-items:start}.half.l{order:3;flex-direction:column}.oven .pz{order:2}.half.r{margin-top:24px}.half li{grid-template-columns:1fr auto;width:100%;gap:4px 16px}.half .detail{grid-column:1/-1;grid-row:2;max-width:none}.half h3{font-size:max(18px,min(7cqw,70cqw/var(--w)))}.dough,.contact{grid-template-columns:1fr}}`,
 body:h=>{const c=h.c,n=h.d.items.length,s=Math.max(3,Math.min(8,n)),R=290,P=(a,r)=>[(Math.cos(a)*r).toFixed(1),(Math.sin(a)*r).toFixed(1)].join(' ')
  const toppings=[(x,y)=>`<circle cx="${x}" cy="${y}" r="27" fill="#a81c12"/><circle cx="${x}" cy="${y}" r="21" fill="#c62b1b"/><circle cx="${x-6}" cy="${y-6}" r="4" fill="#e2624f"/><circle cx="${x+8}" cy="${y+5}" r="3" fill="#e2624f"/>`,(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-26 0C-14-20 14-20 26 0 14 20-14 20-26 0Z" fill="#3c8a34"/><path d="M-22 0H22" stroke="#7cc060" stroke-width="3"/></g>`,(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-20-4C-20-26 20-26 20-4L8-2V16H-8V-2Z" fill="#efe2c8" stroke="#b59b72" stroke-width="3"/></g>`,(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#221c26" stroke-width="10"/>`]
  const slices=each(s,i=>{const a0=i/s*6.2832-1.5708,a1=(i+1)/s*6.2832-1.5708,m=(a0+a1)/2,big=a1-a0>3.14?1:0,out=i===0?34:7,t=toppings[i%4],spots=[[.62,0],[.34,0],[.7,-.3],[.7,.3],[.46,.24],[.46,-.24]].slice(0,s>5?4:6)
   return `<g transform="translate(${P(m,out)})"><path d="M0 0L${P(a0,R)}A${R} ${R} 0 ${big} 1 ${P(a1,R)}Z" fill="#c9772f"/><path d="M0 0L${P(a0,R)}A${R} ${R} 0 ${big} 1 ${P(a1,R)}Z" fill="#e8a550" transform="scale(.985)"/><path d="M0 0L${P(a0,R*.875)}A${R*.875} ${R*.875} 0 ${big} 1 ${P(a1,R*.875)}Z" fill="#cf3a1c"/><path d="M0 0L${P(a0+.02,R*.835)}A${R*.835} ${R*.835} 0 ${big} 1 ${P(a1-.02,R*.835)}Z" fill="#ffd36a"/>${each(5,j=>{const q=m+(rnd(i*9+j)-.5)*(a1-a0)*.72,r=R*(.3+rnd(i*5+j+3)*.48);return `<ellipse cx="${(Math.cos(q)*r).toFixed(0)}" cy="${(Math.sin(q)*r).toFixed(0)}" rx="${(15+rnd(j+i)*14).toFixed(0)}" ry="${(11+rnd(j*2+i)*9).toFixed(0)}" fill="${j%2?'#fff0c0':'#f0a83c'}"/>`})}${spots.map(([r,q],j)=>{const g=m+q*(a1-a0);return t(Math.round(Math.cos(g)*R*r),Math.round(Math.sin(g)*R*r),(j*67+i*40)%360)}).join('')}</g>`})
  let k=0;const half=Math.ceil(n/2),rows=[]
  h.list(li=>{rows.push(`<li><h3>${li.name}</h3>${li.price}${li.detail}</li>`);return ''})
  return `<header><div class="bar">${h.t('name','b','brand')}${h.top()}</div><div class="top1"><h1 style="${fit(h.d.heading,{max:10,width:88,lines:1,ratio:.66,cap:180,phone:14})}">${h.t('heading','span')}</h1>${h.t('intro','p')}${h.t('location','p')}</div></header>
<main><section class="oven">${h.t('action','h2')}<ul class="half l">${rows.slice(half).join('')}</ul><svg class="pz" viewBox="-335 -335 670 670" aria-hidden="true">${slices}</svg><ul class="half r">${rows.slice(0,half).join('')}</ul></section>
${h.pic()}${h.about('dough in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 29. Dog salon: a very long dachshund carries the headline */
D.dogs={kind:'barbers',fonts:{Titan:'titan',Figtree:'figtree'},photo:null,colors:['#c9b6ff','#2b1409','#ff6a2b'],
 more:[['#a8e0ff','#1d1a2e','#e4447c'],['#ffcf5a','#3a1608','#2f6fd6'],['#ff8f70','#35100c','#fff0c9']],
 label:['Dachshund','Dackel','Teckel','Dackel'],
 css:c=>{const fur='#8a4722',cream='#fff1dc';return `${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Figtree,Arial,sans-serif;font-weight:500;font-size:20px;overflow-x:clip}
h1,h2,h3,.brand,.price,blockquote{font-family:Titan,Arial,sans-serif;font-weight:400;letter-spacing:-.03em;line-height:.98}
.brand{font-size:34px}.go{background:${c.accent};color:${on(c.accent)};border-radius:99px}
.say{display:flex;justify-content:space-between;gap:12px 5cqw;padding:clamp(20px,2.6cqw,40px) 4cqw 0;font-size:22px}.say p{max-width:26em}
.walk{position:relative;padding:clamp(80px,10cqw,170px) 24cqw clamp(70px,9cqw,150px) 11cqw;margin-top:clamp(0px,1cqw,20px)}
.body{position:relative;z-index:2;background:${fur};color:${cream};border-radius:16cqw 9cqw 7cqw 14cqw;min-height:21cqw;display:grid;align-items:center;padding:3cqw 5cqw 3cqw 6cqw}
.body:after{content:'';position:absolute;inset:auto 5cqw 0 7cqw;height:22%;border-radius:50% 50% 0 0/100% 100% 0 0;background:#c98548;opacity:.5}.body h1{position:relative;z-index:1}
.hd{position:absolute;z-index:3;right:1.5cqw;top:clamp(0px,1.4cqw,26px);width:31cqw;height:auto}.tail{position:absolute;z-index:1;left:2.4cqw;top:clamp(34px,4.6cqw,80px);width:14cqw;height:auto}
.leg{position:absolute;z-index:1;bottom:clamp(18px,2.6cqw,44px);width:6.4cqw;height:clamp(70px,9.4cqw,160px);background:#74391a;border-radius:2cqw 2cqw 3cqw 1cqw}.leg:after{content:'';position:absolute;left:0;bottom:0;width:150%;height:34%;border-radius:3cqw 3cqw 1cqw 1cqw;background:#c98548}.leg.f{z-index:3;background:${fur}}
.floor{background:${c.accent};height:clamp(18px,2.6cqw,44px);margin-top:calc(-1*clamp(18px,2.6cqw,44px))}
.bones{background:${c.accent};color:${on(c.accent)};padding:clamp(30px,4cqw,64px) 4cqw clamp(60px,7cqw,110px)}.bones h2{font-size:clamp(34px,4.4cqw,70px);margin-bottom:36px}
.bones ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:34px 46px}
.bones li{position:relative;background:#fff8ea;color:#2b1409;padding:24px 34px 26px;display:grid;grid-template-columns:1fr auto;gap:6px 18px;align-content:center;min-height:150px;margin:18px 26px;border-radius:12px}
.bones li:before,.bones li:after{content:'';position:absolute;top:-20px;bottom:-20px;width:68px;background:radial-gradient(circle at 50% 34px,#fff8ea 33.5px,#0000 34.2px),radial-gradient(circle at 50% calc(100% - 34px),#fff8ea 33.5px,#0000 34.2px)}.bones li:before{left:-34px}.bones li:after{right:-34px}
.bones li>*{position:relative;z-index:1}.bones h3{font-size:max(18px,min(clamp(27px,2.8cqw,42px),400px/var(--w)))}.bones .price{font-size:27px;color:#b3400f}.bones .detail{grid-column:1/-1;line-height:1.38}
.treat{display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.treat h2,.contact h2{font-size:clamp(42px,6.6cqw,116px);text-wrap:balance}.treat p{font-size:clamp(21px,1.9cqw,27px);align-self:end}
.quote blockquote{font-size:clamp(32px,4.8cqw,80px)}.quote p{margin-top:22px}
.contact{background:${c.ink};color:${c.paper};display:grid;grid-template-columns:1.3fr 1fr;gap:24px 5cqw}.contact .lines{font-size:23px}.contact .go{margin-top:16px}
@container (max-width:700px){.say{flex-direction:column}.walk{padding:30cqw 12cqw 20cqw 6cqw}.body{min-height:58cqw;border-radius:22cqw 14cqw 12cqw 22cqw;padding:18cqw 6cqw 9cqw 8cqw}.hd{width:50cqw;top:1cqw;right:-2cqw}.tail{width:20cqw;top:13cqw;left:1cqw}.leg{height:24cqw;width:11cqw}.bones ul{grid-template-columns:1fr}.bones h3{font-size:max(18px,min(8cqw,64cqw/var(--w)))}.treat,.contact{grid-template-columns:1fr}}`},
 body:h=>`<header><div class="bar">${h.t('name','b','brand')}${h.top()}</div><div class="say">${h.t('intro','p')}${h.t('location','p')}</div>
<div class="walk"><svg class="tail" viewBox="0 0 140 160" aria-hidden="true"><path d="M136 118C80 124 26 92 12 12 6-4 30-4 34 12c14 52 50 74 104 72z" fill="#8a4722"/></svg><i class="leg" style="left:20%"></i><i class="leg f" style="left:14%"></i><i class="leg" style="left:67%"></i><i class="leg f" style="left:61%"></i>
<div class="body"><h1 style="${fit(h.d.heading,{max:8.4,width:52,lines:2,ratio:.56,cap:160,phone:12.5,phoneWidth:62,phoneLines:3})}">${h.t('heading','span')}</h1></div>
<svg class="hd" viewBox="0 0 440 400" aria-hidden="true"><path d="M40 392C16 300 22 150 120 92c70-40 142-20 172 40 24 40 86 62 118 78 30 16 32 60 4 78-50 28-130 26-190 10-20 40-40 70-70 100z" fill="#8a4722"/><path d="M414 212c28 16 28 58 0 76-50 28-130 26-190 10 60-2 120-30 190-86z" fill="#c98548"/><ellipse cx="418" cy="214" rx="21" ry="17" fill="#1c0e08"/><circle cx="252" cy="152" r="14" fill="#1c0e08"/><circle cx="256" cy="147" r="4.5" fill="#fff"/><path d="M236 122c10-9 24-9 33-1" stroke="#c98548" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M340 272c-20 12-44 14-68 8" stroke="#5a2a10" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M150 96C84 92 44 150 48 232c2 50 34 84 66 72 40-14 66-90 72-142 4-36-6-60-36-66z" fill="#5f2d13"/><path d="M36 346c40 30 96 34 134 12l-8 34c-40 16-86 14-122-4z" fill="${h.c.accent}"/><circle cx="118" cy="394" r="0"/></svg></div><div class="floor"></div></header>
<main>${h.items(li=>`<li><h3>${li.name}</h3>${li.price}${li.detail}</li>`,'bones',h.t('action','h2'))}${h.about('treat in')}${h.pic()}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}

/* 30. Newspaper: a front page with a dotted picture and small ads */
D.newspaper={kind:'restaurants',fonts:{Pirata:'pirata',Standard:'oldstandard'},photo:null,colors:['#eceae4','#141414','#b0241c'],
 more:[['#ffe6d6','#1d1512','#0f5a7a'],['#171717','#eeeae0','#ff6a4d'],['#dfe8ea','#0f1c22','#8a1f4a']],
 label:['Newspaper','Zeitung','Journal','Zeitung'],
 css:c=>`${ROOM}
.site{background:${c.paper};color:${c.ink};font-family:Standard,Georgia,serif;font-size:21px;line-height:1.36;padding:0 4cqw}
h1,h2,h3,.price,blockquote{font-weight:400;letter-spacing:-.03em;line-height:1}
.mast{font-family:Pirata,Georgia,serif;text-align:center;line-height:1;padding:clamp(14px,1.8cqw,30px) 0 clamp(8px,1cqw,16px);white-space:nowrap;letter-spacing:-.01em;font-size:max(44px,var(--f))}
.date{display:flex;justify-content:space-between;align-items:center;gap:20px;border-block:1px solid;border-top:4px double;font-size:19px;padding:2px 0}.date .go{padding:0;min-height:44px;color:${legible(c.accent,c.paper,c.ink)};font-weight:400;text-decoration:underline}
.page{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,1fr);gap:0 3cqw;padding:clamp(18px,2.4cqw,36px) 0 clamp(40px,5cqw,80px)}
.lead{display:grid;gap:18px;align-content:start}.lead h1{letter-spacing:-.045em;line-height:.94}.lead .two{display:grid;grid-template-columns:1.55fr 1fr;gap:3cqw}.lead .shot{width:100%;height:auto;border:1px solid}.lead .pic{height:clamp(260px,34cqw,560px)}.lead .pic img{filter:grayscale(1) contrast(1.15)}
.lead .txt{align-self:start;font-size:clamp(20px,1.65cqw,25px)}.lead .txt h2{font-size:clamp(28px,2.6cqw,42px);margin:22px 0 10px;padding-top:18px;border-top:1px solid}
.ads{border-left:1px solid;padding-left:3cqw}.ads h2{font-size:clamp(28px,2.4cqw,38px);border-bottom:1px solid;padding-bottom:12px;margin-bottom:14px}
.ads li{border:1px solid;padding:16px 14px 18px;text-align:center;margin-bottom:12px;display:grid;gap:7px}.ads li:nth-child(3n+2){background:${c.ink};color:${c.paper}}.ads li:nth-child(4n){border:4px double}
.ads h3{font-size:max(18px,min(clamp(25px,2.3cqw,37px),31cqw/var(--w)))}.ads .detail{font-size:18px;line-height:1.3}.ads .price{font-size:27px}
.gal{--gap:14px;border-top:4px double;padding:26px 0}.gal img{filter:grayscale(1) contrast(1.1)}
.quote{border-top:4px double;padding:clamp(40px,5cqw,80px) 0;text-align:center}.quote blockquote{font-size:clamp(34px,5.4cqw,92px)}.quote p{margin-top:18px}
.contact{border-top:4px double;padding:clamp(30px,4cqw,64px) 0 clamp(50px,6cqw,90px);display:grid;grid-template-columns:3fr 2fr;gap:20px 5cqw}.contact h2{font-size:clamp(48px,8cqw,140px);letter-spacing:-.045em}.contact .lines{font-size:24px}.contact .go{background:${c.ink};color:${c.paper};margin-top:14px;font-weight:400}
@container (max-width:900px){.page,.lead .two,.contact{grid-template-columns:1fr}.ads{border-left:0;padding:26px 0 0}.mast{font-size:max(34px,var(--m))}.ads h3{font-size:max(18px,min(9cqw,120cqw/var(--w)))}}`,
 body:h=>{const c=h.c;let dots='';const inE=(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2
  // A cup of coffee, printed as dots: the darker the place, the bigger the dot
  for(let j=0;j<56;j++)for(let i=0;i<78;i++){const x=i*8+(j%2?4:0),y=j*7+3;let v=.16+y/900
   if(inE(x,y,300,330,230,42)<1)v=.1+.5*(1-inE(x,y,300,330,230,42))*(x>330?1:.2)
   const cup=y>140&&y<322&&Math.abs(x-300)<150*Math.sqrt(Math.max(0,1-((y-140)/205)**2.6))
   if(!cup&&inE(x,y,462,206,60,52)<1&&inE(x,y,456,206,36,30)>1&&x>420)v=.55
   if(cup)v=.06+Math.max(0,(x-250)/210)**1.5*1.05
   const rim=inE(x,y,300,140,152,34);if(rim<1)v=rim>.84?.03:.95-(x<250?.25:0)*(1-rim)
   if(y<104&&(Math.abs(x-250-Math.sin(y/17)*13)<9||Math.abs(x-318-Math.sin(y/17+1)*13)<9))v=.0
   const r=Math.min(5.3,Math.max(0,v)*5.4);if(r>.5)dots+=`M${(x-r).toFixed(1)} ${y}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2*r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2*r).toFixed(1)} 0`}
  return `<header><div class="mast" style="${fit(h.d.name,{max:17,width:88,lines:1,ratio:.42,cap:330,phone:24,phoneLines:1,phoneWidth:90})}">${h.t('name','span')}</div><div class="date">${h.t('location','span')}${h.top()}</div></header>
<main><div class="page"><article class="lead"><h1 style="${fit(h.d.heading,{max:9.4,width:64,lines:2,ratio:.47,cap:170,phone:14.5,phoneWidth:90})}">${h.t('heading','span')}</h1><div class="two">${h.photo?h.pic():`<svg class="shot" viewBox="0 0 620 392" aria-hidden="true"><path d="${dots}" fill="${c.ink}"/></svg>`}<div class="txt">${h.t('intro','p')}${h.t('aboutTitle','h2')}${h.t('story','p')}</div></div></article>${h.items(li=>`<li><h3>${li.name}</h3>${li.detail}${li.price}</li>`,'ads',h.t('action','h2'))}</div>
${h.gallery()}${h.quote('quote')}</main>${h.contact('contact')}`}}
// For finding a design by trade. The order on the page is mixed, so that neighbours look different
S.groups={food:['table','pizza','bakery','bar','ice-cream','newspaper'],trades:['plumber','electrician','roofer','painter','architect','gardener'],care:['hair','dentist','dogs','yoga','track','laundry'],shops:['flowers','bookshop','lamp','car-care','computer-repair','photographer'],services:['lawyer','accountant','taxi','music','nursery','cabin']}
S.order.splice(0,S.order.length,...S.groups.food.flatMap((_,i)=>Object.values(S.groups).map(g=>g[i])))
})()
