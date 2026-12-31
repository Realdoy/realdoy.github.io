(()=>{
if(document.querySelector('seek-nav'))return
const bar=document.createElement('seek-nav')
const sh=bar.attachShadow({mode:'open'})
document.body.prepend(bar)
const mainHeader=document.querySelector('body[data-view=home] > header')
if(mainHeader){
 mainHeader.style.display='none'
}
if(document.querySelector('body[data-view] > header .logo'))document.querySelector('body[data-view] > header').hidden=true

const productHeader=document.querySelector('body>header.bar,body>header.nav')
const origin='https://seek.lu', hosted=location.hostname==='host.seek.lu'
const acct=origin+'/account/'
const css=new CSSStyleSheet()
// The bar has the page's frame colour: --frame and --on on <html>, or data-frame="#background #text" on a section.
css.replaceSync(`
:host(seek-nav){position:sticky;top:0;z-index:1000}
:host{display:block;flex:none;font:500 16px/1.35 Inter,"Segoe UI",system-ui,sans-serif;letter-spacing:-.015em;text-align:left;color:var(--on,#2b170d);background:var(--frame,#eec9ad);transition:background-color .45s,color .45s}
*{box-sizing:border-box}
ul{list-style:none;margin:0;padding:0}
nav,.quick,.side{display:flex;align-items:center;gap:2px}
nav{padding:9px 8px 9px clamp(18px,4vw,60px);padding-right:clamp(12px,4vw,60px);min-height:66px}
a,button{font:inherit;letter-spacing:inherit;color:inherit;text-decoration:none;border:0;background:none;cursor:pointer}
nav a,nav button{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 13px;border-radius:12px;white-space:nowrap}
nav a:hover,nav button:hover,nav button[aria-expanded=true]{background:color-mix(in srgb,currentColor 11%,transparent)}
:focus-visible{outline:3px solid currentColor;outline-offset:2px}
.logo.logo{margin-right:14px;padding:0}.logo.logo:hover{background:none}.logo svg{height:24px;width:auto}
.side{margin-left:auto;gap:4px}
.account.account,.appAction.appAction{padding:0 18px;border-radius:40px;font-weight:600;background:var(--on,#2b170d);color:var(--frame,#eec9ad);transition:background-color .45s,color .45s}
.account.account:hover,.appAction.appAction:hover{background:color-mix(in srgb,var(--on,#2b170d) 84%,var(--frame,#eec9ad))}
.bars{display:grid;gap:5px;width:18px}.bars i{height:2px;border-radius:2px;background:currentColor;transition:transform .2s}
[aria-expanded=true] .bars i:first-child{transform:translateY(3.5px) rotate(45deg)}[aria-expanded=true] .bars i:last-child{transform:translateY(-3.5px) rotate(-45deg)}
.lang{position:relative}
.lang svg{flex:none}
.langs{position:absolute;right:0;top:calc(100% + 8px);display:grid;gap:2px;min-width:210px;padding:8px;border-radius:16px;background:#fff3e6;color:#22120a;box-shadow:0 18px 50px -12px #2b170d80}
.langs a,.langs button{display:flex;justify-content:space-between;width:100%;min-height:46px;padding:0 14px;border-radius:10px;font-size:17px}
.langs [aria-current]{background:#43190c;color:#ffeedd;font-weight:600}
.langs [aria-current]:after{content:'';width:12px;height:6px;border:solid;border-width:0 0 2px 2px;transform:translateY(-2px) rotate(-45deg)}
.sheet{position:absolute;inset:100% 0 auto;height:calc(100dvh - 100%);height:calc(100dvh - 58px);padding:18px 16px 28px;overflow:auto;overscroll-behavior:contain;background:var(--frame,#eec9ad);transition:background-color .45s}
.sheet[hidden],.langs[hidden]{display:none}
.sheet a{display:block;padding:9px 0;font-weight:600;font-size:34px;line-height:1.1;letter-spacing:-.045em}
.sheet .here{margin:0 0 14px;padding:0 0 14px;border-bottom:1px solid color-mix(in srgb,currentColor 25%,transparent)}.sheet .here a{font-size:20px;letter-spacing:-.025em}
footer{display:grid;grid-template-columns:repeat(3,auto) 1fr;gap:26px clamp(32px,6vw,90px);padding:34px clamp(26px,5vw,68px) 40px;font-size:15px}
footer h2{margin:0 0 6px;font:inherit;font-weight:600}
footer a{display:inline-flex;align-items:center;min-height:30px}
footer a:hover{text-decoration:underline;text-underline-offset:4px}
footer .lux{justify-self:end;align-self:end;margin:0;gap:18px;font-size:19px;font-weight:600;letter-spacing:-.03em}footer .lux:before{width:98px;height:140px}
.lux{display:inline-flex;align-items:center;gap:10px;font-weight:500}.lux:before{content:"";flex:none;width:15px;height:21px;background:currentColor;-webkit-mask:var(--land) 50%/contain no-repeat;mask:var(--land) 50%/contain no-repeat;--land:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16.8 24'%3E%3Cpath d='M8.5 1.8L8.4 2.3L8.3 2.7L8.1 3.6L8.1 4.1L8.3 4.3L8.5 5.2L8.5 5.6L8.6 5.9L9 6.4L9.3 7.3L9.4 7.6L9.7 7.2L10 7.7L10.7 9.4L11 9.8L11.8 10.1L12.1 10.3L12.4 11L12.9 10.9L13.5 11.2L14.1 11.8L14.4 12L14.8 12.1L15.8 12.1L16.4 12.3L16.6 12.7L16.4 13.5L16.3 14.2L16.4 14.7L16.6 15.2L16.4 15.5L14.8 16.5L14.5 17L14.6 17.9L14.5 18.4L13.8 19.1L13.5 19.6L13.5 19.9L13.5 21L13.4 21.3L13.2 22.3L13.3 23.3L13.3 23.6L12.9 23.5L12.3 23.2L11.3 22.5L10.7 22.2L10.1 22.1L8.9 22.3L9.1 22.6L8.4 22.6L8.1 22.9L7.7 23.7L7.4 23.8L5.6 23.9L5.2 24L4.9 23.1L4.5 22.7L3.2 22.3L2.7 22.1L2.3 21.7L1.6 20.8L2.1 20.6L2.6 20.1L2.8 19.6L2.4 19.4L2.7 19.2L2.8 18.9L3.1 18.1L3.3 17.9L3.5 17.7L3.6 17.4L3.5 16.9L2.9 16.8L2.7 16.6L2.1 14.9L1.9 14.3L1.4 13.2L1.2 12.9L0.9 12.8L0.3 12.3L0.2 11.8L0.1 11.4L0.5 11L0.2 10.8L0.9 10.4L0.7 10.1L0.2 9.7L0.1 9.3L0.8 8L1.2 7.2L1.7 7.1L2.1 6.5L1.8 6.1L1.8 5.6L2.4 5.3L2.6 5.1L2.6 4.5L2.6 4.2L3 3.7L3.3 2.8L3.3 2.5L3.7 2.2L4.5 1.9L4.8 1.5L4.9 1.1L5 0.6L5.2 0.3L5.6 0.3L6 0L6.3 0.7L7.3 0.8L8.1 0.8L8.1 1.1L8.1 1.4L8.2 1.7L8.5 1.8z'/%3E%3C/svg%3E")}
@media(prefers-reduced-motion:no-preference){.langs:not([hidden]){animation:in .18s ease-out}@keyframes in{from{opacity:0;transform:translateY(-6px)}}}
@media(prefers-reduced-motion:reduce){*,:host{transition:none!important}}
@media(max-width:1080px){.quick{display:none!important}.logo.logo{margin-right:4px}}
@media(max-width:1240px){.quick .wide{display:none}}
@media(min-width:1081px){.all,.sheet{display:none!important}}
@media(max-width:760px){
nav{min-height:58px;padding:6px 10px 6px 16px}.logo svg{height:20px}nav a,nav button{padding:0 10px}.account.account{padding:0 14px}.account svg,.lang>button svg{display:none}
footer{grid-template-columns:1fr 1fr;padding:26px 22px 32px}footer a{min-height:44px}footer .lux{justify-self:start;grid-column:1/-1;margin-top:8px}
}
@media(max-width:540px){.appAction.appAction{display:none}}
@media(max-width:374px){nav a,nav button{padding:0 7px}.logo svg{height:17px}.account.account{padding:0 11px}nav{padding-left:10px}}
`)
sh.adoptedStyleSheets=[css]
// The other links sit at the end of the page, on the frame. Not on the editor, the account, the designs or the hosting pages.
let foot=null
const trades=!!document.querySelector('footer a[href*="/websites/"]')
if(mainHeader||productHeader||document.querySelector('footer.foot')){
 foot=document.createElement('seek-foot')
 foot.attachShadow({mode:'open'}).adoptedStyleSheets=[css]
 document.body.append(foot)
}
const hostURL='https://host.seek.lu/'
const link=([text,url,cls])=>'<a'+(cls?' class="'+cls+'"':'')+' href="'+(url.startsWith('/')?origin:'')+url+'">'+text+'</a>'
const list=items=>'<ul>'+items.map(i=>'<li>'+link(i)+'</li>').join('')+'</ul>'
// Languages: buttons with data-lang anywhere on the page, or links with hreflang in its header
const NAMES={en:'English',de:'Deutsch',fr:'Français',lb:'Lëtzebuergesch'}
const byLink=[...document.querySelectorAll('body>header a[hreflang]')]
function render(){
let l=document.documentElement.lang.split('-')[0]
try{if(!mainHeader&&!hosted&&!byLink.length&&!document.querySelector('[data-lang]'))l=localStorage.lang||l}catch{}
if(!['en','fr','de','lb'].includes(l))l='en'
const tr=(en,de,fr,lb)=>({de,fr,lb})[l]||en
const editor=tr('Website editor','Website-Editor','Éditeur web','Websäiten-Editor'),price=tr('Pricing','Preise','Tarifs','Präisser'),apps=tr('Apps','Apps','Applis','Appen'),templates=tr('Templates','Vorlagen','Modèles','Virlagen'),write=tr('Write to me','Schreiben Sie mir','Écrivez-moi','Schreift mir'),account=tr('Account','Konto','Compte','Kont')
const kinds=[[tr('Restaurants','Restaurants','Restaurants','Restauranten'),'restaurants'],[tr('Barbers','Friseure','Coiffeurs','Coifferen'),'barbers'],[tr('Garages','Autowerkstätten','Garages','Garagen'),'garages'],[tr('Builders','Baufirmen','Construction','Baufirmen'),'construction'],[tr('Florists','Floristen','Fleuristes','Floristen'),'florists'],[tr('Fitness','Fitness','Fitness','Fitness'),'fitness']].map(([t,u])=>[t,'/websites/'+u+'/'])
const menu=tr('Menu','Menü','Menu','Menü')
sh.innerHTML='<nav aria-label="Seek"><a class="logo" href="'+origin+'/" aria-label="Seek"><svg class="mark" viewBox="-5 -5 338 90" height="22" fill="currentColor" role="img" aria-label="Seek"><g transform="scale(.36)"><path d="M0 98 234 0 143 221 118 146 36 200 122 110 141 167 147 80Z"/></g><g transform="translate(102 8)" fill-rule="evenodd"><path d="M54 11 44 19C37 10 16 8 16 18C16 29 55 21 55 44C55 68 15 71 0 50L11 43C19 55 41 55 41 45C41 34 2 42 2 19C2 -3 39 -7 54 11Z"/><path transform="translate(60)" d="M52 43H14C17 54 32 57 41 48L50 55C45 61 38 64 27 64C11 64 0 54 0 39C0 25 11 15 26 15C43 15 53 26 52 43ZM14 34H38C36 22 17 22 14 34Z"/><path transform="translate(116)" d="M52 43H14C17 54 32 57 41 48L50 55C45 61 38 64 27 64C11 64 0 54 0 39C0 25 11 15 26 15C43 15 53 26 52 43ZM14 34H38C36 22 17 22 14 34Z"/><path d="M174 1H188V35L207 16H225L202 38 226 63H208L188 42V63H174Z"/></g></svg></a><div class="quick"><a href="'+hostURL+'">Hosting</a><a class="price" href="'+origin+'/calculator/">'+price+'</a><a href="'+origin+'/examples/">'+templates+'</a><a href="'+origin+'/builder/">'+editor+'</a><a class="wide" href="'+origin+'/designs/">Designs</a><a href="'+origin+'/#browser">'+apps+'</a><a href="'+origin+'/#ask">'+write+'</a></div><button type="button" class="all" id="all" aria-expanded="false" aria-controls="panel"><span class="bars" aria-hidden="true"><i></i><i></i></span>'+menu+'</button><div class="side"><a class="account" href="'+acct+'"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="6" r="3.7"/><path d="M3 18v-1a7 5 0 0 1 14 0v1"/></svg>'+account+'</a></div></nav><div id="panel" class="sheet" hidden>'+
list([['Hosting',hostURL],[price,'/calculator/','price'],[templates,'/examples/'],[editor,'/builder/'],['Designs','/designs/'],[apps,'/#browser'],[write,'/#ask']])+'</div>'
if(foot)foot.shadowRoot.innerHTML='<footer>'+[
 [tr('Services','Angebot','Services','Offer'),[[tr('Try hosting for free','Hosting gratis testen','Tester l’hébergement','Hosting gratis testen'),'/free-website-hosting/'],[tr('Minecraft server','Minecraft-Server','Serveur Minecraft','Minecraft-Server'),hostURL+'minecraft/'],[tr('Check my website','Meine Website prüfen','Vérifier mon site','Meng Websäit kucken'),'https://check.seek.lu/'],[tr('Privacy','Datenschutz','Confidentialité','Dateschutz'),'/seek/privacy.html']]],
 [tr('Free apps','Kostenlose Apps','Applis gratuites','Gratis Appen'),[['Seek Browser','/seek/'],['Seek Phone','/seek-phone/'],['WinDotra','/windotra/'],['Flimmer','https://flimmer-app.duckdns.org/'],['One Dollar','/one-dollar/'],['Skins','/seek/skins.html']]],
 trades?null:[tr('Websites for','Websites für','Des sites pour','Websäite fir'),kinds]
].filter(Boolean).map(([t,items])=>'<div><h2>'+t+'</h2>'+list(items)+'</div>').join('')+'<p class="lux" lang="lb">Gemaach zu Lëtzebuerg</p>'+'</footer>'
for(const box of [sh,foot?.shadowRoot])box?.querySelectorAll('a[href^="https://host.seek.lu/"]').forEach(a=>{const u=new URL(a.href);u.searchParams.set('lang',l);a.href=u})
if(productHeader&&location.hostname==='seek.lu'){
 const local=[...productHeader.querySelectorAll('a[href]:not(.brand):not(.seek)')]
 const actions=local.filter(a=>a.textContent.trim())
 const attach=(container,a)=>{
   const link=document.createElement('a')
   link.textContent=a.textContent.trim()
   link.href=a.href
   link.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault();a.click()
   })
   container.append(link)
   return link
 }
 if(actions.length){
   const here=document.createElement('p')
   here.className='here'
   actions.forEach(a=>attach(here,a))
   sh.querySelector('.sheet').prepend(here)
   const quick=sh.querySelector('.quick')
   quick.replaceChildren()
   actions.slice(0,3).filter(a=>a!==actions.at(-1)).forEach(a=>attach(quick,a))
   const cta=attach(sh.querySelector('.side'),actions.at(-1))
   cta.className='appAction'
   sh.querySelector('.side').prepend(cta)
   productHeader.style.setProperty('display','none','important')
 }
}
const byButton=[...document.querySelectorAll('[data-lang]')].filter(b=>NAMES[b.dataset.lang])
const choices=byButton.length?byButton:byLink
if(choices.length>1){
 const box=document.createElement('div')
 box.className='lang'
 box.innerHTML='<button type="button" id="lang" aria-expanded="false" aria-controls="langs" aria-label="'+tr('Language','Sprache','Langue','Sprooch')+': '+NAMES[l]+'"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M2 10h16M10 2c5 5 5 11 0 16M10 2c-5 5-5 11 0 16"/></svg>'+l.toUpperCase()+'</button><ul class="langs" id="langs" hidden></ul>'
 for(const o of choices){
  const code=o.dataset.lang||o.hreflang,li=document.createElement('li'),b=document.createElement(o.dataset.lang?'button':'a')
  b.textContent=NAMES[code]||code;b.lang=code
  if(code===l)b.setAttribute('aria-current','true')
  if(o.dataset.lang){b.type='button';b.onclick=()=>{o.click();toggle('');sh.querySelector('#lang')?.focus()}}else b.href=o.href
  li.append(b);box.lastChild.append(li)
 }
 sh.querySelector('.account').before(box)
}
if(mainHeader)sh.querySelectorAll('.price').forEach(a=>a.href='#price')
}
function toggle(name){
 for(const [b,p] of [['all','panel'],['lang','langs']]){
  const button=sh.getElementById(b)
  if(!button)continue
  button.setAttribute('aria-expanded',String(b===name));sh.getElementById(p).hidden=b!==name
 }
}
const open=()=>sh.querySelector('[aria-expanded=true]')
document.addEventListener('click',e=>{
 const a=e.target.closest?.('a[href]')
 if(!a||a.hostname!=='host.seek.lu'||a.pathname.startsWith('/api/'))return
 const u=new URL(a.href)
 let lang=document.documentElement.lang
 try{lang=localStorage.lang||lang}catch{}
 u.searchParams.set('lang',['en','fr','de','lb'].includes(lang)?lang:'en')
 a.href=u
},true)
render()
sh.addEventListener('click',e=>{
 const b=e.target.closest('#all,#lang')
 if(b)toggle(open()===b?'':b.id);else if(e.target.closest('a'))toggle('')
})
document.addEventListener('click',e=>{if(!e.composedPath().includes(bar))toggle('')})
document.addEventListener('keydown',e=>{const b=open();if(e.key==='Escape'&&b){toggle('');b.focus()}})
// The frame, and so the bar, takes the colour of the section in the middle of the window
const eye=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return
 const [frame,on]=e.target.dataset.frame.split(' '),s=document.documentElement.style
 s.setProperty('--frame',frame);s.setProperty('--on',on||'#111')
 document.querySelector('meta[name=theme-color]')?.setAttribute('content',frame)
}),{rootMargin:'-45% 0px -54% 0px'})
document.querySelectorAll('[data-frame]').forEach(s=>eye.observe(s))
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
})()
