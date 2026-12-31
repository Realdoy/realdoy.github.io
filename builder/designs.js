// The website designs. One design turns a draft (the text, prices, colours and photos of a customer) into one web page.
// Used by the editor, by the templates page and by tools/make-examples.js, so it must run without a page around it.
(()=>{
const LANGS=['en','de','fr','lb']
const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const WORDS={
 contact:['Contact','Kontakt','Contact','Kontakt'],photos:['Photos','Fotos','Photos','Fotoen'],hours:['Opening hours','Öffnungszeiten','Horaires','Ëffnungszäiten'],
 total:['Thank you','Vielen Dank','Merci','Merci'],start:['Start','Start','Démarrer','Start'],
 addPhone:['+ Your phone number','+ Ihre Telefonnummer','+ Votre numéro','+ Är Telefonsnummer'],addEmail:['+ Your email','+ Ihre E-Mail','+ Votre e-mail','+ Är E-Mail'],addAddress:['+ Your address','+ Ihre Adresse','+ Votre adresse','+ Är Adress']}

// Colours
const rgb=h=>h.match(/[0-9a-f]{2}/gi).map(x=>parseInt(x,16))
const mix=(a,b,t)=>{const x=rgb(a),y=rgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')}
const light=h=>{const [r,g,b]=rgb(h).map(x=>x/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b}
const contrast=(a,b)=>{const [x,y]=[light(a),light(b)].sort((m,n)=>m-n);return (y+.05)/(x+.05)}
const on=h=>contrast(h,'#ffffff')>=contrast(h,'#141414')?'#ffffff':'#141414'
// The accent colour as text: only where it can be read, otherwise the text colour
const legible=(c,ground,other)=>contrast(c,ground)>=3?c:other
// Size of a headline in percent of the page width, so that long words and long sentences still fit.
// ratio = average width of a letter in this font, lines = how many lines it may take
const fit=(text,{max,width=90,lines=2,ratio=.52,cap=240,phone=max*2.1,phoneLines=lines+2,phoneWidth=86})=>{
 const s=String(text||' ').trim(),word=Math.max(1,...s.split(/\s+/).map(w=>w.length)),n=Math.max(1,s.length)
 const size=(m,w,l)=>Math.min(m,w/(word*ratio),w*l/(n*ratio)*(l>1?.86:1)).toFixed(2)
 return `--f:min(${size(max,width,lines)}cqw,${cap}px);--m:${size(phone,phoneWidth,phoneLines)}cqw`
}
// Repeatable "random" numbers: the same page always looks the same
const rnd=n=>{const v=Math.sin(n*127.1+31.7)*43758.5453;return v-Math.floor(v)}
const uri=svg=>`url("data:image/svg+xml,${svg.replace(/"/g,"'").replace(/[#%<>]/g,encodeURIComponent)}")`

const BASE=`
.site{container-type:inline-size;position:relative;overflow:clip;overflow-wrap:break-word;-webkit-text-size-adjust:100%;font-size:18px;line-height:1.5;letter-spacing:0;text-align:left;hyphens:manual;-webkit-font-smoothing:antialiased}
:where(.site) *,:where(.site) *:before,:where(.site) *:after{box-sizing:border-box;min-width:0}
:where(.site) h1,:where(.site) h2,:where(.site) h3,:where(.site) p,:where(.site) ul,:where(.site) figure,:where(.site) blockquote{margin:0;padding:0;list-style:none;font-weight:inherit;font-size:inherit}
:where(.site a){color:inherit;text-underline-offset:.2em}
:where(.site) img,:where(.site) svg{display:block}
:where(.site) h1{font-size:max(30px,var(--f));text-wrap:balance}:where(.site) .size{font-size:max(24px,var(--f))}
:where(.site) p,:where(.site) .detail,:where(.site) .hours{white-space:pre-line}
:where(.site .go){display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:8px 24px;text-decoration:none;font-weight:600}
:where(.site .go:hover){text-decoration:underline}
:where(.site) :focus-visible{outline:3px solid currentColor;outline-offset:3px}
:where(.site .pic img){width:100%;height:100%;object-fit:cover}
.gal{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:var(--gap,0)}.gal img{width:100%;height:100%;aspect-ratio:4/5;object-fit:cover}
.lines{display:grid;gap:6px;justify-items:start}.lines>*{padding:4px 0}
.ghost{opacity:.6;border-bottom:1px dashed currentColor;cursor:pointer}
@container (max-width:700px){:where(.site) h1{font-size:max(28px,var(--m))}:where(.site) .size{font-size:max(22px,var(--m))}.gal{grid-template-columns:repeat(min(2,var(--n)),1fr)}}
`

// Fonts that have only one weight
const ONE=new Set(['Dela','Caprasimo','Young','Bagel','Krona','Tenor','VT','Gloock','Lilita','Flap','Neon','Sign','Caslon','Rozha','Marcellus','Bowlby','Titan','Pirata','Standard','Instrument','Bebas'])
const D={}

/* 1. A magazine: the name is the masthead, the services are the table of contents */
D.hair={kind:'barbers',fonts:{Gloock:'gloock',Albert:'albert'},photo:'hair',colors:['#ffffff','#141414','#d5132f'],
 more:[['#f3efe7','#23180f','#b8460e'],['#101010','#f6f2ea','#e8b33a'],['#e9eef6','#101c3a','#1f43d1']],
 label:['Magazine','Magazin','Magazine','Magazin'],
 css:c=>`
.site{background:${c.paper};color:${c.ink};font-family:Albert,Arial,sans-serif}
h1,h2,h3,.mast,blockquote{font-family:Gloock,Georgia,serif;font-weight:400;letter-spacing:-.03em;line-height:.96}
.cover{position:relative;height:clamp(620px,62cqw,1000px);overflow:hidden;background:#b9b1a8;color:#fff}
.cover .pic,.cover .front{position:absolute;inset:0;width:100%;height:100%}.cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%}
.cover .front{z-index:3;pointer-events:none}
.cover:after{content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,#0008,#0000 46%);pointer-events:none}.cover.own:after{background:linear-gradient(#0006,#0000 40%,#0000 50%,#000a)}
.mast{position:absolute;z-index:2;left:0;right:0;top:0;padding:max(12px,.06em) 2cqw 0;text-align:center;white-space:nowrap;font-size:var(--f);line-height:1.05}
.say{position:absolute;z-index:4;left:4cqw;bottom:38px;width:min(34%,430px);display:grid;gap:14px;justify-items:start}
.say h1{font-size:max(30px,var(--f))}.say p{font-size:19px}
.top{position:absolute;z-index:4;right:4cqw;bottom:38px;background:#fff;color:#141414}
.in{padding:clamp(56px,8cqw,130px) 4cqw}
.toc{display:grid;grid-template-columns:4fr 8fr;gap:30px 4cqw}.toc h2{font-size:clamp(38px,5cqw,80px)}
.toc li{display:grid;grid-template-columns:1fr auto;gap:4px 30px;padding:0 0 26px;margin-bottom:26px;border-bottom:1px solid ${mix(c.paper,c.ink,.3)}}
.toc h3{font-size:min(clamp(32px,4.2cqw,68px),140cqw/var(--w))}.toc .price{font:400 clamp(24px,2.4cqw,38px)/1.2 Gloock,Georgia,serif;color:${legible(c.accent,c.paper,c.ink)}}.toc .detail{max-width:32em;grid-column:1}
.essay{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:7fr 5fr;gap:34px 5cqw;align-items:end}
.essay h2{font-size:clamp(40px,7cqw,120px);text-wrap:balance}.essay p{font-size:clamp(19px,1.7cqw,25px)}.essay p:first-letter{font:400 3.5em/.8 Gloock,Georgia,serif;float:left;padding:.08em .1em 0 0}
.quote{text-align:center}.quote blockquote{font-size:clamp(34px,5.6cqw,96px);max-width:15em;margin:auto}.quote p{margin-top:24px}
.contact{display:grid;grid-template-columns:4fr 8fr;gap:30px 4cqw}.contact h2{font-size:clamp(38px,5cqw,80px)}.contact .lines{font-size:clamp(20px,2cqw,30px)}.contact .go{background:${c.ink};color:${c.paper};margin-top:16px}
@container (max-width:700px){.cover{height:max(600px,165cqw)}.cover:after,.cover.own:after{background:linear-gradient(#0002,#0000 40%,#0000 45%,#1c1815 80%);z-index:3}.mast{font-size:var(--m)}.cover:not(.own){background:#1c1815}.cover:not(.own) .pic,.cover:not(.own) .front{height:80%}.say{width:auto;right:4cqw;bottom:100px}.say h1{font-size:max(30px,var(--m))}.top{left:4cqw;right:auto;bottom:28px}.toc,.essay,.contact{grid-template-columns:1fr}.in{padding-inline:5cqw}}`,
 body:h=>`<header class="cover${h.own?' own':''}">${h.pic()}<div class="mast" style="${fit(h.d.name,{max:26,width:96,lines:1,ratio:.5,cap:900,phone:30,phoneLines:1,phoneWidth:94})}">${h.t('name','span')}</div>${h.own?'':`<img class="front" src="${h.asset('hair-cut')}" alt="">`}
<div class="say"><h1 style="${fit(h.d.heading,{max:4.4,width:32,lines:3,phone:11,phoneLines:3})}">${h.t('heading','span')}</h1>${h.t('intro','p')}</div>${h.top()}</header>
<main>${h.items(li=>`<li><h3>${li.name}</h3>${li.price}${li.detail}</li>`,'toc in',`<div>${h.t('action','h2')}${h.t('location','p')}</div>`)}
${h.about('essay in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}

/* 2. One big photo, quiet centred type */
D.cabin={kind:'restaurants',fonts:{Tenor:'tenor',Mulish:'mulish'},photo:'cabin',colors:['#ece8df','#1d2530','#e2c08a'],
 more:[['#1a2230','#f2ece0','#e2c08a'],['#f6efe9','#3b211b','#c96f4a'],['#dfe6ea','#16323f','#f0b35b']],
 label:['Big photo','Großes Foto','Grande photo','Grouss Foto'],
 css:c=>`
.site{background:${c.paper};color:${c.ink};font-family:Mulish,Arial,sans-serif;line-height:1.65}
h1,h2,h3,blockquote,.brand{font-family:Tenor,Georgia,serif;font-weight:400;letter-spacing:-.015em;line-height:1.06}
.hero{position:relative;height:clamp(620px,64cqw,1080px);color:#fff;overflow:hidden;display:flex;flex-direction:column;padding:26px 4cqw 40px;background:#1a2230}
.hero .pic{position:absolute;inset:0}.hero .pic:after{content:'';position:absolute;inset:0;background:linear-gradient(#0a0f16b0,#0a0f1600 46%,#0a0f1600 60%,#0a0f16c0);pointer-events:none}
.hero>*:not(.pic){position:relative;z-index:1}
.bar{display:flex;justify-content:space-between;align-items:center;gap:20px}.brand{font-size:28px}.top{border:1px solid #ffffffb0;border-radius:40px}
.hero h1{text-align:center;margin:clamp(30px,5cqw,90px) auto 0;max-width:12em}
.hero .low{margin-top:auto;display:flex;justify-content:space-between;align-items:end;gap:30px;font-size:20px}.low p{max-width:30em}
.in{padding:clamp(64px,10cqw,170px) 5cqw}
.stay{text-align:center}.stay h2{font-size:clamp(38px,5cqw,84px);margin-bottom:clamp(36px,5cqw,80px)}
.stay ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:56px 4cqw}
.stay li{display:grid;gap:12px;align-content:start;justify-items:center}.stay li:before{content:'';width:1px;height:58px;background:currentColor;opacity:.5}
.stay h3{font-size:min(clamp(28px,2.7cqw,44px),440px/var(--w))}.stay .detail{max-width:19em}.stay .price{font:400 24px/1 Tenor,Georgia,serif}
.day{background:${c.ink};color:${c.paper};text-align:center}.day h2{font-size:clamp(36px,5.4cqw,92px);max-width:13em;margin:0 auto 26px;text-wrap:balance}.day p{font-size:clamp(19px,1.6cqw,24px);max-width:32em;margin:auto}
.quote{text-align:center}.quote blockquote{font-size:clamp(28px,3.6cqw,58px);line-height:1.25;max-width:20em;margin:auto}.quote p{margin-top:24px}
.contact{text-align:center;background:${c.accent};color:${on(c.accent)}}.contact h2{font-size:clamp(36px,4.6cqw,76px);margin-bottom:24px}.contact .lines{justify-items:center;font-size:20px}.contact .go{border:1px solid;border-radius:40px;margin-top:22px}
@container (max-width:700px){.hero{height:max(620px,170cqw);padding-inline:5cqw}.hero h1{margin-top:44px}.low{flex-direction:column;align-items:start!important;gap:10px!important;font-size:18px!important}}`,
 body:h=>`<header class="hero">${h.pic()}<div class="bar">${h.t('name','b','brand')}${h.top()}</div><h1 style="${fit(h.d.heading,{max:7.6,width:80,lines:2,ratio:.55,phone:13})}">${h.t('heading','span')}</h1><div class="low">${h.t('intro','p')}${h.t('location','span')}</div></header>
<main>${h.items(li=>`<li><h3>${li.name}</h3>${li.detail}${li.price}</li>`,'stay in',h.t('action','h2'))}${h.about('day in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}

/* 3. Product page: black, centred, tiles */
D.lamp={kind:'florists',fonts:{Inter:'inter'},photo:'lamp',colors:['#000000','#f5f5f7','#0071e3'],
 more:[['#f5f5f7','#1d1d1f','#0066cc'],['#101830','#f1f3ff','#ff8a3c'],['#fbeee6','#2a1510','#d8442a']],
 label:['Product','Produkt','Produit','Produkt'],
 css:c=>{const t=mix(c.paper,c.ink,light(c.paper)<.2?.13:0),tile=light(c.paper)<.2?t:'#ffffff',ti=light(c.paper)<.2?c.ink:'#1d1d1f';return `
.site{background:${c.paper};color:${c.ink};font-family:Inter,"Segoe UI",Arial,sans-serif;font-size:19px;letter-spacing:-.012em;line-height:1.45}
h1,h2,h3,blockquote{font-weight:600;letter-spacing:-.035em;line-height:1.05;text-wrap:balance}
.bar{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:10px max(5cqw,calc(50cqw - 540px));background:${mix(c.paper,c.ink,.08)}}.bar b{font-weight:600;font-size:20px;letter-spacing:-.02em}
.go{border-radius:99px;background:${c.accent};color:${on(c.accent)};font-weight:500!important}.bar .go{min-height:40px;padding:4px 18px;font-size:15px}
.hero{text-align:center;padding:clamp(44px,6cqw,96px) 5cqw 0}.hero h1{margin:auto}.hero>p{font-size:clamp(20px,2cqw,28px);max-width:26em;margin:16px auto 0;text-wrap:balance}
.hero .pic{height:clamp(320px,42cqw,680px);margin:clamp(10px,2cqw,30px) -5cqw 0}.hero:not(.own) .pic img{object-fit:contain}.own .pic{margin-inline:0;border-radius:28px;overflow:hidden}
.in{padding:clamp(56px,8cqw,130px) max(5cqw,calc(50cqw - 540px))}
.tiles h2,.story h2,.contact h2{font-size:clamp(36px,5cqw,72px)}.tiles h2{margin-bottom:36px}
.tiles ul{display:grid;grid-template-columns:repeat(6,1fr);gap:18px}.tiles li{grid-column:span 2;border-radius:26px;padding:30px;min-height:270px;background:${tile};color:${ti};display:flex;flex-direction:column;gap:10px}
.tiles li:nth-child(4n+1){grid-column:span 4;background:${c.accent};color:${on(c.accent)}}.tiles li:nth-child(4n+4){grid-column:span 4}.tiles li:last-child:nth-child(4n+1){grid-column:span 6}.tiles li:last-child:nth-child(4n+3){grid-column:span 6}
.tiles h3{font-size:clamp(28px,3.2cqw,46px)}.tiles .detail{max-width:19em}.tiles .price{margin-top:auto;font-weight:600;font-size:clamp(26px,3cqw,42px);letter-spacing:-.03em}
.story{text-align:center}.story p{font-size:clamp(20px,2cqw,27px);max-width:28em;margin:18px auto 0;opacity:.8}
.gal{--gap:18px;padding:0 max(5cqw,calc(50cqw - 540px))}.gal img{border-radius:26px}
.quote{text-align:center}.quote blockquote{font-size:clamp(28px,4cqw,56px)}.quote p{margin-top:20px;opacity:.75}
.contact{text-align:center;background:${mix(c.paper,c.ink,.08)}}.contact .lines{justify-items:center;margin-top:20px;font-size:21px}.contact .go{margin-top:18px}
@container (max-width:700px){.tiles ul{gap:12px}.tiles li,.tiles li:nth-child(n){grid-column:span 6;min-height:190px;padding:24px}}`},
 body:h=>`<header><div class="bar">${h.t('name','b')}${h.top()}</div><div class="hero${h.own?' own':''}"><h1 style="${fit(h.d.heading,{max:7.8,width:84,lines:2,ratio:.54,cap:124,phone:13})}">${h.t('heading','span')}</h1>${h.t('intro','p')}${h.pic()}</div></header>
<main>${h.items(li=>`<li><h3>${li.name}</h3>${li.detail}${li.price}</li>`,'tiles in',h.t('action','h2'))}${h.about('story in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in',h.t('location','p'))}`}

/* 4. Every service is a printed receipt */
D.accountant={kind:'construction',fonts:{News:'newsreader',Public:'publicsans',Plex:'plexmono'},photo:null,colors:['#1d4ed0','#ffffff','#ffe36e'],
 more:[['#c9391f','#fff6ea','#ffd3b8'],['#ffd84a','#1c1a12','#ff6a3d'],['#2b2a33','#f4f1ea','#a9c4ff']],
 label:['Receipts','Kassenzettel','Tickets','Ticketen'],
 css:c=>`
.site{background:${c.paper};color:${c.ink};font-family:Public,Arial,sans-serif}
h1,h2,blockquote,.brand{font-family:News,Georgia,serif;font-weight:400;letter-spacing:-.03em;line-height:.98;text-wrap:balance}
.bar{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 4cqw 0}.brand{font-size:32px;font-weight:500}.top{padding:8px 0!important;text-decoration:underline!important}
.desk{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:40px 4cqw;padding:clamp(30px,4cqw,70px) 4cqw clamp(60px,7cqw,120px)}
.say{display:grid;gap:22px;align-content:start;justify-items:start}.say p{font-size:21px;max-width:26em}
.slips h2{font:500 17px/1.3 Plex,monospace;letter-spacing:0;margin-bottom:22px}
.slips ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:26px 0;align-items:start}
.slip{background:#fff;color:#222;font:500 16px/1.45 Plex,monospace;padding:26px 22px 34px;margin:0 -5px;filter:drop-shadow(0 7px 9px #0003);display:flex;flex-direction:column;gap:12px;clip-path:none;-webkit-mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/14px 100%;mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/14px 100%}
.slips li{filter:drop-shadow(0 8px 9px #0004);transform:rotate(-2.6deg)}.slips li:nth-child(2n){transform:rotate(2deg) translateY(26px)}.slips li:nth-child(3n){transform:rotate(-1.2deg) translateY(-8px)}
.slip h3{font-size:20px;line-height:1.25;font-weight:500}.slip .price{border-top:1px dashed #777;padding-top:12px;text-align:right;font-size:27px}
.slip .detail{min-height:4.4em}
.in{padding:clamp(56px,8cqw,130px) 4cqw}
.note{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:7fr 5fr;gap:26px 5cqw}.note h2{font-size:clamp(38px,5.6cqw,92px)}.note p{font-size:clamp(19px,1.8cqw,26px);line-height:1.45}
.pic{height:clamp(300px,46cqw,720px)}
.quote blockquote{font-size:clamp(32px,4.8cqw,80px);max-width:16em}.quote p{margin-top:22px}
.contact{display:grid;justify-items:center}.contact .paper{background:#fff;color:#222;font:500 19px/1.5 Plex,monospace;padding:44px clamp(24px,4cqw,54px) 60px;width:min(100%,520px);-webkit-mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/18px 100%;mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/18px 100%}
.contact h2{font:500 34px/1.2 Plex,monospace;letter-spacing:-.03em;padding-bottom:18px;margin-bottom:16px;border-bottom:1px dashed #777}.contact .go{width:100%;background:#222;color:#fff;margin-top:20px}
@container (max-width:900px){.desk{grid-template-columns:1fr}}
@container (max-width:700px){.note{grid-template-columns:1fr}.slips ul{grid-template-columns:1fr 1fr;margin:0 -2cqw}.slip{padding:18px 13px 26px;font-size:14px}.slip h3{font-size:16px}.slip .price{font-size:21px}}`,
 body:h=>`<header class="bar">${h.t('name','b','brand')}${h.top()}</header>
<main><div class="desk"><div class="say"><h1 style="${fit(h.d.heading,{max:7,width:42,lines:4,ratio:.46,cap:130,phone:14.5})}">${h.t('heading','span')}</h1>${h.t('intro','p')}${h.t('location','p')}</div>${h.items(li=>`<li><div class="slip"><h3>${li.name}</h3>${li.detail}${li.price}</div></li>`,'slips',h.t('action','h2'))}</div>
${h.pic()}${h.about('note in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in','','paper')}`}

/* 5. A slate roof with huge letters */
D.roofer={kind:'construction',fonts:{Big:'bigshoulders',Barlow:'barlow'},photo:null,colors:['#262a35','#ffffff','#ffc21f'],
 more:[['#6b2a1c','#fff4e6','#f2b48c'],['#20414a','#f2fbfa','#ff7a45'],['#d9dce1','#1b1e26','#ff5a1f']],
 label:['Roof','Dach','Toiture','Daach'],
 css:c=>{const dark=light(c.paper)<.3;let s='';const W=116,H=74,cols=9,rows=8
  for(let j=-1;j<=rows;j++)for(let i=-1;i<=cols;i++){const jj=(j+rows)%rows,ii=(i+cols)%cols,k=rnd(ii*13+jj*7),x=i*W+(j%2?W/2:0),y=j*H,w=W-3,fill=mix(c.paper,k>.5?'#8d8fb0':'#05060c',dark?.05+rnd(ii+jj*31)*.2:.04+k*.12)
   s=`<path d='M${x} ${y}h${w}v${H*.95}l${-w*.26} ${H*.55}h${-w*.48}l${-w*.26} ${-H*.55}z' fill='${fill}' stroke='${mix(c.paper,'#05060c',dark?.62:.3)}' stroke-width='5'/><path d='M${x+w*.12} ${y+H*(.75+k*.3)}l${w*.6} ${6-k*12}' stroke='${mix(fill,'#ffffff',.14)}' stroke-width='1.5'/>`+s}
  return `
.site{background:${c.paper};color:${c.ink};font-family:Barlow,Arial,sans-serif;font-weight:500;font-size:20px}
h1,h2,h3,.brand,blockquote,.price{font-family:Big,Impact,sans-serif;font-weight:900;text-transform:uppercase;line-height:.86;letter-spacing:-.01em}
.roof{background:${c.paper} ${uri(`<svg xmlns='http://www.w3.org/2000/svg' width='${cols*W}' height='${rows*H}' viewBox='0 0 ${cols*W} ${rows*H}'>${s}</svg>`)} 50% 0/${cols*W}px;min-height:clamp(560px,56cqw,960px);display:flex;flex-direction:column;padding:26px 4cqw 40px}
.bar{display:flex;justify-content:space-between;align-items:center;gap:20px}.brand{font-size:40px}.go{background:${c.accent};color:${on(c.accent)};font:900 25px/1 Big,Impact,sans-serif!important;text-transform:uppercase}
.roof h1{margin-top:auto;padding-top:80px;text-shadow:0 3px 18px ${c.paper}}.roof .low{display:flex;gap:12px 50px;justify-content:space-between;margin-top:22px;font-size:21px;line-height:1.4}.low p{max-width:32em;background:${c.paper}d0;box-shadow:0 0 0 8px ${c.paper}d0}
.in{padding:clamp(50px,7cqw,120px) 4cqw}
.job{background:${c.accent};color:${on(c.accent)}}.job>h2{font-size:30px;margin-bottom:26px}
.job li{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) auto;gap:4px 34px;align-items:center;padding:16px 0 13px;border-top:5px solid}.job li:last-child{border-bottom:5px solid}
.job h3{font-size:min(clamp(46px,8cqw,136px),105cqw/var(--w))}.job .detail{max-width:24em}.job .price{font-size:clamp(32px,3.6cqw,60px)}
.pic{height:clamp(320px,54cqw,860px)}
.first{display:grid;grid-template-columns:1fr 1fr;gap:26px 5cqw}.first h2{font-size:clamp(50px,7cqw,120px);text-wrap:balance}.first p{font-size:clamp(20px,1.9cqw,27px);line-height:1.45}
.quote{border-top:5px solid}.quote blockquote{font-size:clamp(40px,6.4cqw,110px)}.quote p{margin-top:22px}
.contact{border-top:5px solid;display:grid;grid-template-columns:1fr 1fr;gap:26px 5cqw}.contact h2{font-size:clamp(50px,7cqw,120px)}.contact .lines{font-size:clamp(21px,2.1cqw,32px);line-height:1.35}.contact .go{margin-top:16px}
@container (max-width:700px){.roof{min-height:150cqw}.roof .low{flex-direction:column}.job li{grid-template-columns:1fr auto}.job .detail{grid-column:1/-1;grid-row:2}.job h3{font-size:min(14cqw,140cqw/var(--w))}.first,.contact{grid-template-columns:1fr}.go{font-size:21px!important;padding:8px 16px!important}}`},
 body:h=>`<header class="roof"><div class="bar">${h.t('name','b','brand')}${h.top()}</div><h1 style="${fit(h.d.heading,{max:18,width:92,lines:2,ratio:.4,cap:330,phone:27})}">${h.t('heading','span')}</h1><div class="low">${h.t('intro','p')}</div></header>
<main>${h.items(li=>`<li><h3>${li.name}</h3>${li.detail}${li.price||'<span></span>'}</li>`,'job in',h.t('action','h2'))}${h.pic()}${h.about('first in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in',h.t('location','p'))}`}

/* 6. An old computer desktop with windows */
D['computer-repair']={kind:'garages',fonts:{Pixelify:'pixelify',VT:'vt323'},photo:null,colors:['#1f7f7a','#000000','#14207a'],
 more:[['#3a5fa8','#000000','#7a1450'],['#55406e','#000000','#1c5a3a'],['#c56a3a','#000000','#2c2c2c']],
 label:['Old computer','Alter Computer','Vieil ordinateur','Alen Computer'],
 css:c=>`
.site{background:${c.paper};background-image:radial-gradient(${mix(c.paper,'#000000',.14)} 1px,#0000 1.2px);background-size:4px 4px;color:${light(c.ink)<.3?c.ink:'#000000'};font:400 24px/1.18 VT,monospace;font-variant-ligatures:none}
.desk{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:34px 0;padding:34px 3cqw 60px;align-items:start}
.win{background:#c9c5bc;border:2px solid;border-color:#fff #000 #000 #fff;box-shadow:inset -2px -2px 0 #6d6a63,9px 9px 0 #0003;padding:4px;position:relative}
.tit{display:flex;align-items:center;justify-content:space-between;gap:12px;background:${c.accent};color:${on(c.accent)};font:600 21px/1.1 Pixelify,monospace;padding:7px 7px 7px 10px;min-height:42px}
.tit i{flex:none;width:30px;height:27px;background:#c9c5bc;border:2px solid;border-color:#fff #000 #000 #fff;position:relative}.tit i:before,.tit i:after{content:'';position:absolute;left:5px;top:10px;width:16px;height:3px;background:#000;transform:rotate(45deg)}.tit i:after{transform:rotate(-45deg)}
.cont{padding:22px 18px 20px;display:grid;gap:18px;justify-items:start}
h1{font-family:Pixelify,monospace;font-weight:700;line-height:.98;letter-spacing:-.02em}
.go,.job{background:#c9c5bc;color:#000;border:2px solid;border-color:#fff #000 #000 #fff;box-shadow:inset -2px -2px 0 #6d6a63;font-weight:400!important}
.w1{grid-column:1/9;z-index:2}.w2{grid-column:7/13;margin-top:-110px;z-index:3}.w3{grid-column:1/7;margin-top:-60px;z-index:4}.w4{grid-column:6/12;margin-top:-50px;z-index:5}.w5{grid-column:2/10;z-index:3}.w6{grid-column:4/13;z-index:3}.w7{grid-column:1/13}
.w2 .cont ul{display:grid;gap:10px;width:100%}.job{padding:12px 14px;display:grid;grid-template-columns:1fr auto;gap:2px 16px}.job h3{font:700 25px/1.05 Pixelify,monospace}.job .detail{grid-column:1/-1}.job .price{font:700 25px/1.05 Pixelify,monospace}
.well{background:#fff;color:#000;border:2px solid;border-color:#6d6a63 #fff #fff #6d6a63;padding:16px;width:100%}.w3 .well{min-height:150px}
.pic img{image-rendering:auto;max-height:640px}
.task{background:#c9c5bc;color:#000;border-top:2px solid #fff;display:flex;align-items:center;gap:10px;padding:6px 8px;min-height:54px;font:700 22px/1 Pixelify,monospace}.task .go{min-height:42px;padding:4px 16px}.task .loc{margin-left:auto;border:2px solid;border-color:#6d6a63 #fff #fff #6d6a63;padding:8px 12px;font:400 22px/1 VT,monospace}
@container (max-width:900px){.desk{padding-inline:12px;gap:18px 0}.desk .win{grid-column:1/-1;margin:0}.desk .win:nth-child(2n){margin-left:14px}.desk .win:nth-child(2n+1){margin-right:14px}}
@container (max-width:700px){.task{flex-wrap:wrap}.site{font-size:22px}.job{grid-template-columns:1fr}}`,
 body:h=>{const win=(n,title,body)=>`<section class="win w${n}"${n===4?' id="contact"':''}><div class="tit"><h2>${title}</h2><i></i></div><div class="cont">${body}</div></section>`,w=h.word
  return `<main class="desk">${win(1,h.t('name','span'),`<h1 style="${fit(h.d.heading,{max:6,width:58,lines:3,ratio:.58,cap:86,phone:11})}">${h.t('heading','span')}</h1>${h.t('intro','p')}${h.top()}`)}
${h.list(li=>`<li class="job"><h3>${li.name}</h3>${li.price}${li.detail}</li>`,x=>win(2,h.t('action','span'),x))}
${h.has('story')||h.has('aboutTitle')?win(3,h.t('aboutTitle','span')||w('contact'),`<div class="well">${h.t('story','p')}</div>`):''}
${win(4,w('contact'),h.lines())}
${h.photo?win(5,w('photos'),h.pic()):''}${h.d.gallery?.length?win(6,w('photos'),h.gallery()):''}${h.has('quote')?win(7,h.t('author','span')||'“”',`<div class="well">${h.t('quote','p')}</div>`):''}</main>
<footer class="task"><a class="go" href="#top">${w('start')}</a><span>${safe(h.d.name)}</span>${h.t('location','span','loc')}</footer>`}}

/* 7. A floor plan: every text has its own room */
D.architect={kind:'construction',fonts:{Albert:'albert'},photo:null,colors:['#ffffff','#000000','#e5231b'],
 more:[['#123a7a','#ffffff','#ffd23f'],['#f0e6d2','#2b1d12','#d2502a'],['#1a1a1a','#f1f1ee','#ff7a1a']],
 label:['Floor plan','Grundriss','Plan','Grondrëss'],
 css:c=>`
.site{background:${c.paper};color:${c.ink};font-family:Albert,Arial,sans-serif;padding:clamp(12px,2.4cqw,38px)}
.plan{background:${c.ink};border:14px solid ${c.ink};display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px}
.room{background:${c.paper};position:relative;padding:24px 26px 34px;grid-column:span var(--s,12);display:flex;flex-direction:column;gap:12px}
.room.a{min-height:clamp(400px,42cqw,660px);--s:8}.room.b{--s:4;padding-bottom:104px}
h1{font-weight:300;line-height:.97;letter-spacing:-.05em}.brand{font-weight:600;font-size:22px;margin-bottom:clamp(20px,3cqw,60px)}
h2,h3{font-weight:600;font-size:18px;line-height:1.3}
.big,.job h3{font-weight:300;font-size:clamp(26px,2.9cqw,46px);line-height:1.08;letter-spacing:-.035em;text-wrap:balance}.job{min-height:clamp(210px,21cqw,340px)}.job .price{margin-top:auto;font-size:22px}.job .detail{max-width:24em}
.dot{position:absolute;right:112px;bottom:26px;width:30px;height:30px;border-radius:50%;background:${c.accent}}
.door{position:absolute;z-index:2;width:76px;height:84px;overflow:visible;pointer-events:none}.door rect{fill:${c.paper}}.door path{fill:none;stroke:${c.ink};stroke-width:1.6}
.door.r{right:-8px;bottom:22px}.door.d{left:52%;bottom:-8px;width:84px;height:76px}
.garden{background-image:radial-gradient(${mix(c.paper,c.ink,.5)} 1.2px,#0000 1.5px);background-size:20px 20px;padding:clamp(30px,5cqw,80px) 26px}.garden>div{background:${c.paper};padding:22px 26px;width:min(100%,760px);display:grid;gap:12px}.garden:nth-child(2n)>div{justify-self:end;margin-left:auto}
.garden p{font-size:20px}.garden blockquote{font-weight:300;font-size:clamp(26px,2.9cqw,46px);line-height:1.12;letter-spacing:-.03em}
.room.photo{padding:0;height:clamp(300px,46cqw,760px);display:block}.room.photo img{position:absolute;inset:0}.room.gals{padding:0;display:block}.gals .gal{--gap:8px;background:${c.ink}}
.b .lines{font-size:19px;margin-top:auto}.b .go{background:${c.accent};color:${on(c.accent)}}.b{gap:18px}.a .top{align-self:start;margin-top:auto;padding:8px 0;text-decoration:underline}
@container (max-width:700px){.plan{border-width:10px;display:flex;flex-direction:column}.room{padding:20px 18px 44px}.room.a{min-height:110cqw}.job{min-height:0}.door.r{right:30px;bottom:-8px;display:none}.garden>div{padding:18px}}`,
 body:h=>{const R='<svg class="door r" viewBox="0 0 76 84" aria-hidden="true"><rect x="67" y="4" width="10" height="72"/><path d="M68 76H-4A72 72 0 0 1 68 4"/></svg>',B='<svg class="door d" viewBox="0 0 84 76" aria-hidden="true"><rect x="4" y="67" width="72" height="10"/><path d="M4 68V-4A72 72 0 0 1 76 68"/></svg>'
  const n=h.d.items.length,spans=[];for(let i=0,row=0;i<n;row++){const left=n-i,r=left===4?[7,5]:left>=3?(row%2?[4,3,5]:[5,4,3]):left===2?[7,5]:[12];r.forEach((s,k)=>spans[i+k]=[s,k<r.length-1]);i+=r.length}
  let k=0
  return `<main class="plan"><header class="room a">${h.t('name','b','brand')}<h1 style="${fit(h.d.heading,{max:7.4,width:56,lines:4,ratio:.5,cap:150,phone:13.5,phoneWidth:78})}">${h.t('heading','span')}</h1>${h.top()}<i class="dot"></i>${R}${B}</header>
<section class="room b" id="contact"><h2>${h.word('contact')}</h2>${h.t('intro','p')}${h.t('location','p')}${h.lines()}${B}</section>
${h.list(li=>{const [s,door]=spans[k++]||[12];return `<div class="room job" style="--s:${s}"><h3>${li.name}</h3>${li.detail}${li.price}${door?R:''}</div>`},x=>(h.has('action')?`<div class="room">${h.t('action','h2','big')}</div>`:'')+x,'')}
${h.photo?`<div class="room photo">${h.pic()}</div>`:''}${h.has('story')||h.has('aboutTitle')?`<section class="room garden"><div>${h.t('aboutTitle','h2','big')}${h.t('story','p')}</div></section>`:''}${h.d.gallery?.length?`<div class="room gals">${h.gallery()}</div>`:''}${h.has('quote')?`<section class="room garden"><div>${h.t('quote','blockquote')}${h.t('author','p')}</div></section>`:''}</main>`}}

/* 8. Polished black, wide letters, strips of light */
D['car-care']={kind:'garages',fonts:{Krona:'krona',Barlow:'barlow'},photo:'car',colors:['#070707','#f1f1ef','#ff8a00'],
 more:[['#0b1626','#eef4ff','#6fc3ff'],['#1c0708','#fff0ec','#ff4033'],['#e9e9e6','#111111','#d63a10']],
 label:['Polished','Hochglanz','Brillant','Héichglanz'],
 css:c=>`
.site{background:${c.paper};color:${c.ink};font-family:Barlow,Arial,sans-serif;font-weight:500;font-size:20px}
h1,h2,h3,.brand,.price,blockquote{font-family:Krona,Arial,sans-serif;font-weight:400;letter-spacing:-.05em;line-height:1.04}
.hero{position:relative;height:clamp(600px,60cqw,1000px);overflow:hidden;color:#fff;background:#070707;display:flex;flex-direction:column;justify-content:space-between;padding:24px 4cqw 40px}
.hero .pic{position:absolute;inset:0}.hero .pic:after{content:'';position:absolute;inset:0;background:linear-gradient(#000a,#0000 34%,#0000 50%,#000d);pointer-events:none}.hero>*:not(.pic){position:relative;z-index:1}
.bar{display:flex;justify-content:space-between;align-items:center;gap:20px}.brand{font-size:24px}.top{background:${c.accent};color:${on(c.accent)}}
.hero .low{display:grid;gap:16px}.low p{font-size:22px;max-width:30em}
.in{padding:clamp(60px,8cqw,140px) 4cqw}
.jobs h2{font-size:22px;letter-spacing:-.03em}
.jobs li{position:relative;padding:44px 0 46px;display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) auto;gap:8px 34px;align-items:baseline}
.jobs li:after{content:'';position:absolute;left:0;right:0;bottom:0;height:4px;border-radius:2px;background:linear-gradient(90deg,${c.ink} 0,${c.ink} var(--l,60%),${mix(c.paper,c.ink,.2)} var(--l,60%));${light(c.paper)<.2?`box-shadow:0 0 22px ${c.ink}55`:''}}
.jobs li:nth-child(1){--l:34%}.jobs li:nth-child(2){--l:67%}.jobs li:nth-child(3){--l:100%}.jobs li:nth-child(3n+4){--l:50%}
.jobs h3{font-size:min(clamp(30px,5.4cqw,92px),52cqw/var(--w))}.jobs .detail{max-width:24em}.jobs .price{font-size:clamp(22px,2.2cqw,36px);color:${legible(c.accent,c.paper,c.ink)}}
.done{background:${c.ink};color:${c.paper};display:grid;gap:28px}.done h2{font-size:clamp(32px,5.2cqw,88px);max-width:12em}.done p{font-size:23px;max-width:32em;justify-self:end}
.quote blockquote{font-size:clamp(28px,4.2cqw,70px)}.quote p{margin-top:24px}
.contact{display:grid;grid-template-columns:1.6fr 1fr;gap:28px 34px}.contact h2{font-size:clamp(32px,5.2cqw,88px)}.contact .lines{font-size:22px}.contact .go{background:${c.accent};color:${on(c.accent)};margin-top:14px}
@container (max-width:700px){.hero{height:max(600px,160cqw)}.jobs li{grid-template-columns:1fr auto;padding:30px 0 34px}.jobs .detail{grid-row:2;grid-column:1/-1}.jobs h3{font-size:min(8.6cqw,86cqw/var(--w))}.contact{grid-template-columns:1fr}.done p{justify-self:start}}`,
 body:h=>`<header class="hero">${h.pic()}<div class="bar">${h.t('name','b','brand')}${h.top()}</div><div class="low"><h1 style="${fit(h.d.heading,{max:8.6,width:88,lines:2,ratio:.74,cap:190,phone:14})}">${h.t('heading','span')}</h1>${h.t('intro','p')}</div></header>
<main>${h.items(li=>`<li><h3>${li.name}</h3>${li.detail}${li.price}</li>`,'jobs in',h.t('action','h2'))}${h.about('done in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in',h.t('location','p'))}`}

/* 9. The list is the picture: giant words and a cone with one scoop for each */
D['ice-cream']={kind:'restaurants',fonts:{Bagel:'bagel',Mulish:'mulish'},photo:null,colors:['#ffb3cf','#5a0a2b','#ec3d78'],
 more:[['#bfe6ff','#0d2f66','#ff6b4a'],['#ffe27a','#5b2100','#e8452c'],['#5a2bd0','#fff3c9','#ffb020']],
 label:['Ice cream','Eis','Glace','Glace'],
 css:c=>`
.site{background:${c.paper};color:${c.ink};font-family:Mulish,Arial,sans-serif;font-weight:600;font-size:19px}
h1,h2,h3,.brand,.price,blockquote{font-family:Bagel,Arial,sans-serif;font-weight:400;letter-spacing:-.03em;line-height:.98}
.bar{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 4cqw 0}.brand{font-size:36px}.go{background:${c.ink};color:${c.paper};border-radius:40px}
.van{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:0 3cqw;padding:clamp(28px,4cqw,70px) 4cqw 0;overflow:hidden}
.van h1{max-width:11em}.van .intro{margin:18px 0 clamp(26px,3.4cqw,56px);font-size:21px;max-width:28em}
.van h2{font-size:24px;margin-bottom:8px}.fl{padding-bottom:clamp(50px,6cqw,100px)}
.fl li{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 22px;padding:6px 0}.fl h3{color:${legible(c.accent,c.paper,c.ink)}}.fl h3{font-size:min(clamp(44px,7.6cqw,130px),98cqw/var(--w))}.fl .price{font-size:26px}.fl .detail{flex-basis:100%;margin-top:2px}
.cone{align-self:end;width:100%;height:auto;max-height:1000px}
.pic{height:clamp(300px,48cqw,760px);margin:0 4cqw;border-radius:clamp(30px,6cqw,90px);overflow:hidden}
.in{padding:clamp(56px,8cqw,120px) 4cqw}
.where{background:${c.ink};color:${c.paper};margin-top:0}.where h2{font-size:clamp(44px,8cqw,140px)}.where p{font-size:clamp(20px,2cqw,28px);max-width:28em;margin-top:22px}
.gal{--gap:14px;padding:4cqw}.gal img{border-radius:40px}
.quote blockquote{font-size:clamp(32px,5cqw,84px)}.quote p{margin-top:20px}
.contact{background:${c.accent};color:${on(c.accent)}}.contact h2{font-size:clamp(44px,8cqw,140px);margin-bottom:20px}.contact .lines{font-size:23px}.contact .go{margin-top:18px}
@container (max-width:700px){.van{grid-template-columns:1fr}.cone{width:74%;margin:auto}.fl{padding-bottom:20px}.fl h3{font-size:min(13.5cqw,155cqw/var(--w))}}`,
 body:h=>{const c=h.c,n=Math.min(5,Math.max(1,h.d.items.length)),fl=[c.accent,'#f7efd8','#8a4b2a','#f9c846','#cfd9a0'],top=560-(n-1)*94-120;let s=''
  for(let k=0;k<n;k++){const f=fl[k],y=560-k*94,x=200+(k%2?9:-7)*(k?1:0),d=mix(f,'#3a0a10',.2),l=mix(f,'#ffffff',.45)
   s+=`<g transform="translate(${x} ${y})"><path d="M-104 10C-112-62-58-108 0-108S112-62 104 10C108 34 84 40 72 24 60 46 34 44 24 28 10 50-18 46-26 28-40 46-64 42-72 24-86 40-108 32-104 10Z" fill="${f}"/><path d="M-104 10C-108 34-86 40-72 24-64 42-40 46-26 28-18 46 10 50 24 28 34 44 60 46 72 24 84 40 108 34 104 10 90 18 60 8 30 12S-70 16-104 10Z" fill="${d}" opacity=".55"/><path d="M-66-38C-58-66-34-82-10-84" stroke="${l}" stroke-width="13" stroke-linecap="round" fill="none"/></g>`}
  let w='';for(let i=-6;i<16;i++)w+=`M${60+i*30} 590l120 280M${340-i*30} 590l-120 280`
  return `<header class="bar">${h.t('name','b','brand')}${h.top()}</header>
<main><div class="van"><div class="fl"><h1 style="${fit(h.d.heading,{max:5,width:56,lines:2,ratio:.52,cap:96,phone:11.5})}">${h.t('heading','span')}</h1>${h.t('intro','p','intro')}${h.items(li=>`<li><h3>${li.name}</h3>${li.price}${li.detail}</li>`,'',h.t('action','h2'))}</div>
<svg class="cone" viewBox="60 ${top} 280 ${866-top}" aria-hidden="true"><defs><clipPath id="waf"><path d="M112 600H288L212 846Q200 864 188 846Z"/></clipPath></defs><path fill="#e9a24b" d="M112 600H288L212 846Q200 864 188 846Z"/><path clip-path="url(#waf)" d="${w}" stroke="#b86e20" stroke-width="5" fill="none"/><path clip-path="url(#waf)" d="M288 600 212 846 200 860 250 600Z" fill="#8a4a10" opacity=".28"/><path fill="#f4b768" d="M100 584Q200 604 300 584L296 616Q200 640 104 616Z"/>${s}</svg></div>
${h.pic()}${h.about('where in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in',h.t('location','p'))}`}}

/* 10. A laid table: check cloth, plate, cutlery and the menu card in the middle */
D.table={kind:'restaurants',fonts:{Caprasimo:'caprasimo',News:'newsreader'},photo:null,colors:['#fffaf0','#3a1410','#cf2e26'],
 more:[['#f7f8ff','#142354','#2f62d9'],['#fff8e2','#33270a','#e0a010'],['#fdf3ee','#2a1a2e','#7b3f8c']],
 label:['Laid table','Gedeckter Tisch','Table mise','Gedeckten Dësch'],
 css:c=>{const a=c.accent,l=mix(a,'#ffffff',.9);return `
.site{color:${c.ink};font-family:News,Georgia,serif;font-size:21px;line-height:1.4;background-color:${l};background-image:linear-gradient(${a}8c 50%,#0000 50%),linear-gradient(90deg,${a}8c 50%,#0000 50%);background-size:clamp(44px,5.6cqw,84px) clamp(44px,5.6cqw,84px);padding:clamp(30px,5cqw,90px) 4cqw}
h1,h2,h3,.brand,.price,blockquote{font-family:Caprasimo,Georgia,serif;font-weight:400;line-height:1.02;letter-spacing:-.02em}
.place{display:grid;grid-template-columns:1fr minmax(0,720px) 1fr;gap:3cqw;align-items:start}
.tool{width:100%;max-width:230px;height:auto;justify-self:center;margin-top:9cqw;filter:drop-shadow(3px 7px 5px #0004)}.fork{max-width:92px}
.card{background:${c.paper};box-shadow:0 14px 34px #0005;text-align:center;padding:clamp(34px,5cqw,72px) clamp(22px,4.4cqw,68px)}
.brand{display:block;font-size:32px;color:${legible(a,c.paper,c.ink)}}.card .loc{font-size:18px;margin-top:4px}
.card h1{margin:clamp(26px,3.6cqw,54px) 0 18px}.card .intro{max-width:23em;margin:auto;text-wrap:balance}
.card .pic{height:clamp(240px,30cqw,420px);margin:34px 0 0}
.menu{margin-top:44px}.menu h2{font-size:26px;display:flex;align-items:center;gap:18px;margin-bottom:30px}.menu h2:before,.menu h2:after{content:'';flex:1;height:4px;border-block:1.5px solid}
.menu li{margin-bottom:30px}.menu h3{font-size:clamp(28px,3cqw,42px)}.menu .detail{font-style:normal}.menu .price{font-size:23px;margin-top:3px;color:${legible(a,c.paper,c.ink)}}
.go{background:${a};color:${on(a)};margin-top:12px}
.slab{background:${c.ink};color:${c.paper};margin:clamp(30px,5cqw,80px) auto 0;max-width:1080px;padding:clamp(34px,5cqw,76px);display:grid;grid-template-columns:1fr 1fr;gap:24px 4cqw}.slab h2{font-size:clamp(34px,4.4cqw,64px);text-wrap:balance}
.gal{--gap:18px;margin:clamp(30px,5cqw,80px) auto 0;max-width:1080px}.gal img{border:10px solid #fff;box-shadow:0 8px 18px #0004}
.quote{display:block;background:${c.paper};color:${c.ink};text-align:center}.quote blockquote{font-size:clamp(28px,3.6cqw,50px)}.quote p{margin-top:18px}
.contact{background:${c.paper};color:${c.ink}}.contact .lines{font-size:23px}
@container (max-width:980px){.place{grid-template-columns:1fr}.tool{display:none}.card{width:100%;max-width:720px;margin:auto}}
@container (max-width:700px){.slab{grid-template-columns:1fr}}`},
 body:h=>`<main><div class="place"><svg class="tool fork" viewBox="0 0 92 520" aria-hidden="true"><path d="M20 6v120c0 30 10 42 18 50l-5 300c0 22 26 22 26 0l-5-300c8-8 18-20 18-50V6h-9v112h-9V6h-9v112h-9V6h-9z" fill="#d9dce0" stroke="#8c9198" stroke-width="2"/></svg>
<div class="card" id="top">${h.t('name','b','brand')}${h.t('location','p','loc')}<h1 style="${fit(h.d.heading,{max:6.6,width:44,lines:3,ratio:.56,cap:92,phone:13,phoneWidth:76})}">${h.t('heading','span')}</h1>${h.t('intro','p','intro')}${h.top()}${h.pic()}${h.items(li=>`<li><h3>${li.name}</h3>${li.detail}${li.price}</li>`,'menu',h.t('action','h2'))}</div>
<svg class="tool" viewBox="0 0 230 520" aria-hidden="true"><path d="M34 6c34 26 40 150 34 236l-8 2 4 246c0 20-28 20-28 0z" fill="#d9dce0" stroke="#8c9198" stroke-width="2"/><circle cx="168" cy="92" r="58" fill="#fff" stroke="#c9ccd2" stroke-width="2"/><circle cx="168" cy="92" r="44" fill="${h.c.accent}"/><circle cx="168" cy="92" r="44" fill="#fff" opacity=".16"/><path d="M140 78c6-14 18-20 32-20" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/></svg></div>
${h.about('slab')}${h.gallery()}${h.quote('slab quote')}</main>${h.contact('slab contact')}`}

/* 11. One flower for each service, growing out of the page */
D.flowers={kind:'florists',fonts:{Young:'youngserif',Public:'publicsans'},photo:null,colors:['#cfe2ff','#2a1743','#ff5a36'],
 more:[['#ffe9b8','#4a1230','#e0357a'],['#2c1a4d','#fdeaff','#ff9a3d'],['#f7d9e6','#33204a','#c2203f']],
 label:['Flowers','Blumen','Fleurs','Blummen'],
 css:c=>`
.site{background:${c.paper};color:${c.ink};font-family:Public,Arial,sans-serif}
h1,h2,h3,.brand,.price,blockquote{font-family:Young,Georgia,serif;font-weight:400;letter-spacing:-.035em;line-height:.98}
.bar{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 4cqw 0}.brand{font-size:32px}.top{text-decoration:underline!important;padding:8px 0!important}
.say{padding:clamp(26px,4cqw,70px) 4cqw 0;display:grid;grid-template-columns:1.7fr 1fr;gap:20px 5cqw;align-items:end}.say p{font-size:20px}.say p+p{margin-top:10px}
.bed ul{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));margin-top:-1cqw;row-gap:0}
.bed li{display:grid;grid-row:span 2;grid-template-rows:subgrid;row-gap:0}
.bed svg{align-self:end;width:100%;max-width:330px;justify-self:center;height:auto;margin-bottom:-2px}
.tag{background:${c.ink};color:${c.paper};padding:30px 1.8cqw 40px;display:flex;flex-direction:column;gap:9px}.bed li:first-child .tag{padding-left:4cqw}.bed li:last-child .tag{padding-right:4cqw}
.tag h3{font-size:max(19px,min(2.5cqw,40px,122cqw/var(--n)/var(--w)))}.tag .price{margin-top:auto;padding-top:14px;font-size:27px;color:${legible(c.accent,c.ink,c.paper)}}.tag .detail{font-size:17px}
.bed>h2{background:${c.ink};color:${c.paper};font-size:0;height:0}
.pic{height:clamp(300px,50cqw,780px)}
.in{padding:clamp(56px,8cqw,130px) 4cqw}
.near{display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw;background:${c.accent};color:${on(c.accent)}}.near h2{font-size:clamp(40px,6.4cqw,108px);text-wrap:balance}.near p{font-size:clamp(19px,1.8cqw,26px);align-self:end}
.quote blockquote{font-size:clamp(32px,4.8cqw,80px);line-height:1.05}.quote p{margin-top:22px}
.contact{display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.contact h2{font-size:clamp(40px,6.4cqw,108px)}.contact .lines{font-size:21px}.contact .go{background:${c.ink};color:${c.paper};margin-top:14px}
@container (max-width:700px){.say,.near,.contact{grid-template-columns:1fr}.bed ul{grid-template-columns:1fr 1fr;margin-top:10px}.bed li .tag,.bed li:first-child .tag,.bed li:last-child .tag{padding:20px 5cqw 26px}.bed li{grid-column:auto!important}.bed li:last-child:nth-child(odd){grid-column:1/-1!important}.bed li:last-child:nth-child(odd) svg{max-width:46cqw}.tag h3{font-size:max(16px,min(25px,72cqw/var(--w)))}}`,
 body:h=>{const c=h.c,n=Math.max(1,h.d.items.length),cols=n<=6?n:Math.ceil(n/2)
  const G='#2f7a4a',g2='#1f5c36',petals=(k,r1,r2,len,f)=>Array.from({length:k},(_,i)=>`<ellipse cx="0" cy="${-len}" rx="${r1}" ry="${r2}" transform="rotate(${360/k*i+rnd(i+k)*7})" fill="${i%2?f:mix(f,'#ffffff',.16)}"/>`).join('')
  const bloom=[()=>petals(9,19,40,46,c.accent)+`<circle r="25" fill="#ffc93d"/><circle r="15" fill="#d98a12"/>`,
   ()=>`<path d="M-50-20C-56-86-28-96-24-104-12-90-6-84 0-108 6-84 12-90 24-104 28-96 56-86 50-20 46 26 22 40 0 40S-46 26-50-20Z" fill="#f3b61f"/><path d="M-22-60C-34-20-26 24 0 40 26 24 34-20 22-60 12-40 6-50 0-70-6-50-12-40-22-60Z" fill="#ffd45e"/>`,
   ()=>petals(16,9,38,48,'#ffffff')+`<circle r="27" fill="#f7a81b"/>`,
   ()=>Array.from({length:26},(_,i)=>{const a=i*2.4,r=9.4*Math.sqrt(i);return `<circle cx="${(Math.cos(a)*r).toFixed(1)}" cy="${(Math.sin(a)*r).toFixed(1)}" r="13" fill="${mix('#7a4fd6','#ffffff',.08+rnd(i)*.4)}"/>`}).join(''),
   ()=>petals(5,33,42,38,mix(c.accent,'#ffb3d1',.55))+petals(5,16,24,20,c.accent)+`<circle r="10" fill="#fff0b0"/>`]
  let k=0
  const flower=()=>{const i=k++,H=430+Math.round(rnd(i*3+2)*170)-(i%2?70:0),b=(rnd(i+5)-.5)*70,x=150
   return `<svg viewBox="0 0 300 ${H}" aria-hidden="true"><path d="M150 ${H}C${150-b} ${H*.7} ${150+b} ${H*.45} ${x} 118" stroke="${G}" stroke-width="11" fill="none"/><path d="M150 ${H-40}C70 ${H-60} 40 ${H-150} 48 ${H-196} 110 ${H-180} 148 ${H-120} 150 ${H-40}Z" fill="${G}"/><path d="M150 ${H-90}C216 ${H-104} 250 ${H-180} 244 ${H-232} 190 ${H-210} 152 ${H-170} 150 ${H-90}Z" fill="${g2}"/><g transform="translate(${x} 118) scale(1.12) rotate(${Math.round(b/4)})">${bloom[i%5]()}</g></svg>`}
  return `<header class="bar">${h.t('name','b','brand')}${h.top()}</header>
<main><div class="say"><h1 style="${fit(h.d.heading,{max:10.6,width:56,lines:2,ratio:.5,cap:210,phone:17})}">${h.t('heading','span')}</h1><div>${h.t('intro','p')}${h.t('location','p')}</div></div>
${h.items(li=>`<li${k===n-1&&n>cols?` style="grid-column:span ${cols-(n-1)%cols}"`:''}>${flower()}<div class="tag"><h3>${li.name}</h3>${li.detail}${li.price}</div></li>`,'bed','',`style="--n:${cols}"`)}
${h.pic()}${h.about('near in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

/* 12. A running track: every service has its lane */
D.track={kind:'fitness',fonts:{Dela:'dela',Barlow:'barlow'},photo:null,colors:['#d23b22','#ffffff','#1c2a5e'],
 more:[['#1f4fc4','#ffffff','#ffd21f'],['#1b1b1f','#ffffff','#ff5a2a'],['#7a2f8f','#ffffff','#ffc9a3']],
 label:['Running track','Laufbahn','Piste','Lafbunn'],
 css:c=>`
.site{background:${c.paper};color:${c.ink};font-family:Barlow,Arial,sans-serif;font-weight:500;font-size:20px}
h1,h2,h3,.brand,.price,blockquote{font-family:Dela,Impact,sans-serif;font-weight:400;letter-spacing:-.035em;line-height:1}
.start{position:relative;overflow:hidden;padding:24px 4cqw clamp(40px,5cqw,80px);min-height:clamp(520px,50cqw,860px);display:flex;flex-direction:column}
.curve{position:absolute;right:0;top:0;height:100%;width:40%;pointer-events:none}.curve path{fill:none;stroke:${c.ink};stroke-width:4;opacity:.55}
.start>*:not(.curve){position:relative;z-index:1}
.bar{display:flex;justify-content:space-between;align-items:center;gap:20px}.brand{font-size:34px}.go{background:${c.accent};color:${on(c.accent)}}
.start h1{margin-top:auto;padding-top:70px}.start .low{margin-top:22px;max-width:30em;font-size:22px}.low span{display:block;margin-top:8px}
.lanes>h2{font-size:26px;padding:0 4cqw 18px}
.lanes ul{border-top:4px solid}
.lanes li{border-bottom:4px solid;padding-left:calc(4cqw + var(--i)*3.4cqw);display:grid;grid-template-columns:clamp(70px,11cqw,190px) minmax(0,1fr) auto;align-items:center}
.no{align-self:stretch;border-right:4px solid;display:grid;place-items:center;font:400 clamp(54px,8cqw,140px)/1 Dela,Impact,sans-serif;padding:10px 0}
.what{padding:20px 0 20px 3cqw}.lanes h3{font-size:min(clamp(28px,4.2cqw,72px),105cqw/var(--w))}.lanes .detail{display:block;margin-top:6px}.lanes .price{font-size:clamp(24px,2.6cqw,44px);padding:0 4cqw 0 2cqw}
.pic{height:clamp(300px,50cqw,800px);border-bottom:4px solid}
.in{padding:clamp(56px,8cqw,130px) 4cqw}
.club{background:${c.accent};color:${on(c.accent)};display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.club h2{font-size:clamp(36px,5.8cqw,100px);text-wrap:balance}.club p{font-size:clamp(20px,1.9cqw,27px);align-self:end}
.quote blockquote{font-size:clamp(30px,4.6cqw,78px);line-height:1.08}.quote p{margin-top:22px}
.contact{display:grid;grid-template-columns:1.2fr 1fr;gap:24px 5cqw}.contact h2{font-size:clamp(36px,5.8cqw,100px)}.contact .lines{font-size:23px}.contact .go{margin-top:14px}
@container (max-width:700px){.start{min-height:135cqw}.curve{width:100%;opacity:.4}.lanes li{padding-left:calc(var(--i)*3cqw);grid-template-columns:19cqw 1fr}.what{padding:16px 4cqw 4px}.lanes .price{grid-column:2;padding:0 4cqw 16px}.no{grid-row:1/3}.lanes li:not(:has(.price)) .what{padding-bottom:16px}.club,.contact{grid-template-columns:1fr}}`,
 body:h=>{let k=0,arcs='';for(let i=0;i<7;i++){const r=130+i*92;arcs+=`<path d="M1000 ${-60}H${900-0}A${r} ${r} 0 0 0 ${900-r} ${r-60+0}V${900}"/>`}
  return `<header class="start"><svg class="curve" viewBox="0 0 1000 800" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">${arcs}</svg><div class="bar">${h.t('name','b','brand')}${h.top()}</div><h1 style="${fit(h.d.heading,{max:12,width:90,lines:2,ratio:.6,cap:240,phone:17})}">${h.t('heading','span')}</h1><div class="low">${h.t('intro','p')}${h.t('location','span')}</div></header>
<main>${h.items(li=>{const i=k++;return `<li style="--i:${i%6}"><span class="no">${i+1}</span><div class="what"><h3>${li.name}</h3>${li.detail}</div>${li.price}</li>`},'lanes',h.t('action','h2'))}${h.pic()}${h.about('club in')}${h.gallery()}${h.quote('quote in')}</main>${h.contact('contact in')}`}}

const FIELDS=['name','location','heading','intro','action','aboutTitle','story','hours']
const OPTIONAL={cta:'',destination:'',quote:'',author:'',phone:'',email:'',address:'',alt:''}
// The example text of a design in one language
function sample(id,lang='en'){
 const s=globalThis.seekSamples[id],i=Math.max(0,LANGS.indexOf(lang)),pick=v=>Array.isArray(v)?v[i]:v,[paper,ink,accent]=D[id].colors
 return {...Object.fromEntries(FIELDS.map(k=>[k,pick(s[k])])),items:s.items.map(([a,b,price])=>({name:a[i],detail:b[i],price})),...OPTIONAL,
  design:id,paper,ink,accent,language:LANGS[i],font:'',layout:'',gallery:[]}
}
const HEX=/^#[0-9a-f]{6}$/i,IMAGE=/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/
// files: name => address of a font or photo. edit: marks every text so that the editor can change it in place
function render(d,{files=(kind,name)=>'/builder/'+kind+'/'+name,edit=false}={}){
 const design=D[d.design],L=Math.max(0,LANGS.indexOf(d.language)),word=k=>WORDS[k][L]
 const c=Object.fromEntries(['paper','ink','accent'].map((k,i)=>[k,HEX.test(d[k])?d[k].toLowerCase():design.colors[i]]))
 const own=IMAGE.test(d.photo||''),asset=n=>files('photos',n+'.webp'),photo=own?d.photo:design.photo?asset(design.photo):''
 const mark=k=>edit?` data-e="${k}"`:'',has=k=>!!String(d[k]??'').trim()
 const t=(k,tag='span',cls='')=>has(k)?`<${tag}${cls?` class="${cls}"`:''}${mark(k)}>${safe(d[k])}</${tag}>`:''
 const items=(Array.isArray(d.items)?d.items:[]).map((x,i)=>({x,i})).filter(({x})=>edit||x.name||x.detail||x.price)
 const list=(row,wrap=x=>x,tag='ul')=>{
  if(!items.length)return ''
  const part=(x,i,k,tag)=>String(x[k]??'').trim()?`<${tag} class="${k}"${mark('items.'+i+'.'+k)}>${safe(x[k])}</${tag}>`:''
  const rows=items.map(({x,i})=>row({name:part(x,i,'name','span'),detail:part(x,i,'detail','p'),price:part(x,i,'price','b')})).join('')
  return wrap(tag?`<${tag}>${rows}</${tag}>`:rows)
 }
 const phone=String(d.phone||'').replace(/[^\d+]/g,''),mail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email||'')?d.email:'',link=/^https:\/\/[^\s]+$/i.test(d.destination||'')?d.destination:''
 const ghost=k=>edit?`<span class="ghost" data-go="${k}">${word('add'+k[0].toUpperCase()+k.slice(1))}</span>`:''
 const lines=()=>`<div class="lines">${phone?`<a href="tel:${phone}"${mark('phone')}>${safe(d.phone)}</a>`:ghost('phone')}${mail?`<a href="mailto:${safe(encodeURIComponent(mail).replace('%40','@'))}"${mark('email')}>${safe(mail)}</a>`:ghost('email')}${t('address','p')||ghost('address')}${t('hours','p','hours')}</div>${link&&has('cta')?`<a class="go" href="${safe(link)}"${mark('cta')}>${safe(d.cta)}</a>`:''}`
 const pics=(Array.isArray(d.gallery)?d.gallery:[]).filter(x=>IMAGE.test(x))
 // Designs that move bring their own small texts and a script (see designs-extra.js)
 const words=design.js?{lang:LANGS[L],...Object.fromEntries(Object.entries(design.words).map(([k,v])=>[k,v[L]]))}:null
 const h={d:{...d,items:items.map(o=>o.x),gallery:pics},c,own,photo,asset,word,say:k=>words[k],has,t,list,lines,
  top:()=>`<a class="go top" href="#contact">${word('contact')}</a>`,
  pic:()=>photo?`<div class="pic"${edit?' data-photo':''}><img src="${photo}" alt="${safe(d.alt)}"></div>`:'',
  items:(row,cls,head='',extra='')=>list(row,x=>`<section class="${cls}" ${extra}>${head}${x}</section>`),
  about:cls=>has('aboutTitle')||has('story')?`<section class="${cls}">${t('aboutTitle','h2')}${t('story','p')}</section>`:'',
  quote:cls=>has('quote')?`<section class="${cls}">${t('quote','blockquote')}${t('author','p')}</section>`:'',
  gallery:()=>pics.length?`<div class="gal" style="--n:${Math.min(4,pics.length)}">${pics.map(x=>`<img src="${x}" alt="">`).join('')}</div>`:'',
  contact:(cls,extra='',box='')=>`<footer class="${cls}" id="contact">${box?`<div class="${box}">`:''}<h2>${word('contact')}</h2><div>${extra}${lines()}</div>${box?'</div>':''}</footer>`}
 const css=BASE+design.css(c)
 const faces=Object.entries(design.fonts).map(([f,file])=>`@font-face{font-family:${f};src:url(${files('fonts',file+'.woff2')}) format("woff2");font-weight:${ONE.has(f)?'400':'100 900'};font-display:swap}`).join('\n')
 const w=Math.max(4,...items.flatMap(o=>String(o.x.name||'').split(/\s+/).map(x=>x.length)))
 const markup=`<div class="site d-${d.design}" id="top" style="--w:${w}">${design.body(h)}</div>`
 const html=()=>`<!doctype html>
<html lang="${LANGS[L]}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safe(d.name)}${has('location')?' · '+safe(d.location):''}</title><meta name="description" content="${safe(d.intro)}">
<style>html{scroll-behavior:smooth}body{margin:0;background:${c.paper}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
${faces}${css}</style></head><body>${markup}${words?`<script>({${design.js}}).js(document.querySelector('.site'),${JSON.stringify(words)},${JSON.stringify(c)})</script>`:''}</body></html>`
 // Starts the movement on a page that was put together from css and markup. Returns a function that stops it
 const start=root=>words?design.js(root.querySelector('.site'),words,c):()=>{}
 return {css,markup,html,start}
}
// One ZIP file with index.html in it. No remote library.
function zip(html){
 const enc=new TextEncoder(),name=enc.encode('index.html'),data=enc.encode(html)
 let crc=0xffffffff
 for(const byte of data){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 crc^=0xffffffff
 const header=new Uint8Array(30),directory=new Uint8Array(46),end=new Uint8Array(22)
 const put=(buf,offset,...list)=>{const v=new DataView(buf.buffer);for(const n of list){if(Array.isArray(n)){v.setUint32(offset,n[0],true);offset+=4}else{v.setUint16(offset,n,true);offset+=2}}}
 const common=[20,0,0,0,33,[crc],[data.length],[data.length],name.length,0]
 put(header,0,[0x04034b50],...common)
 put(directory,0,[0x02014b50],20,...common)
 put(end,0,[0x06054b50],0,0,1,1,[46+name.length],[30+name.length+data.length],0)
 return [header,name,data,directory,name,end]
}
globalThis.seekDesigns={all:D,ONE,tools:{mix,light,legible,fit,rnd,uri},order:['table','hair','architect','flowers','car-care','lamp','roofer','ice-cream','accountant','track','cabin','computer-repair'],LANGS,sample,render,zip,contrast,on,safe}
})()
