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
// Google Analytics: put the Measurement ID (G-...) here. Until then nothing loads and nobody is asked.
const statsId='G-YOUR-ID-HERE'
const statsOn=/^G-[A-Z0-9]+$/.test(statsId)
const industries=['restaurants','barbers','garages','construction','florists','fitness']
const group=(name,links)=>'<div><b>'+name+'</b>'+links.map(([text,url])=>'<a href="'+(url.startsWith('/')?origin:'')+url+'">'+text+'</a>').join('')+'</div>'
const css=new CSSStyleSheet()
css.replaceSync(`
:host{display:block;position:sticky;top:0;z-index:1000;font:500 15px/1.35 Inter,system-ui,sans-serif;letter-spacing:-.02em;color:#202735;text-align:left;background:#fffcf5;border-bottom:1px solid #25233820}
*{box-sizing:border-box}
nav,.quick,.side{display:flex;align-items:center;gap:6px}
nav{max-width:1520px;margin:auto;padding:10px clamp(12px,4vw,60px);min-height:64px}
a,button{font:inherit;color:inherit;text-decoration:none;padding:11px 13px;border:0;border-radius:10px;background:transparent;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:7px}
a:hover,button:hover,button[aria-expanded=true]{background:#e8ddfa;color:#321b4b}
a:focus-visible,button:focus-visible{outline:3px solid #8061b3;outline-offset:1px}
.logo{margin-right:14px;padding:8px 0}.logo svg{height:24px;width:auto}
.side{margin-left:auto}
.edit{font-weight:600;background:#eadcfb;color:#351953}
select{appearance:none;cursor:pointer;font:inherit;font-size:13px;border:1px solid #25143b30;border-radius:10px;padding:11px 22px 11px 10px;color:inherit;background:transparent}
.language{position:relative;margin:0 6px}
.language:after{content:'';position:absolute;right:10px;top:43%;width:5px;height:5px;transform:rotate(45deg);border:solid currentColor;border-width:0 1px 1px 0;pointer-events:none}
@media(max-width:590px){.language{margin:0}.account svg{display:none}select{padding-left:6px;padding-right:18px}}
@media(max-width:370px){.logo svg.mark{width:53px}.side{gap:2px}.account.account{padding:10px 6px}#all{gap:3px;padding:9px 5px}}
.account{background:#25143b;color:white;padding:12px 17px;font-weight:600}
.panel{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;position:absolute;inset:100% 0 auto;background:#fffcf5;padding:22px max(4vw,(100% - 1380px)/2) 32px;max-height:calc(100dvh - 70px);overflow:auto;border-top:1px solid #29173d30;box-shadow:0 24px 30px #130a251a}
.panel[hidden]{display:none}
.panel a{display:flex;white-space:normal;min-height:42px}
b{display:block;color:#624e76;font-size:12px;letter-spacing:.08em;text-transform:uppercase;padding:10px 13px}
#all:after{content:'⌄';font-size:17px;line-height:1;transform:translateY(-2px)}
#all[aria-expanded=true]:after{transform:rotate(180deg)}
@media(max-width:1030px){.quick{display:none}.side .edit{display:none}.panel{grid-template-columns:1fr 1fr}.logo{margin-right:0}}
@media(max-width:520px){nav{gap:4px;padding:8px 10px;min-height:58px}.logo svg{height:18px}a,button{padding:10px 8px;font-size:14px}.account{padding:11px 12px}.panel{gap:12px;padding:12px 8px 22px}b{padding:8px}.panel a{min-height:44px}}
`)
const skin=new CSSStyleSheet()
skin.replaceSync(`
:host{background:#142d26;color:#faf8ec;border:0;flex:none;box-shadow:none}
nav{min-height:62px;padding:9px clamp(14px,4vw,60px);max-width:1640px}
.logo svg{height:22px}
.account,.account:hover{color:#142d26;background:#d5f99a;border-radius:30px}
.account:hover{background:#ecffc9}
.edit{color:#f4f4e8;background:none}
.appAction{background:#ffffff18;color:white;border-radius:28px}
@media(max-width:540px){.appAction{display:none}}
a:hover,button:hover,button[aria-expanded=true]{background:#ffffff18;color:#edffcb}
.panel{color:#142d26;background:#faf9ef;border:0;border-bottom:1px solid #142d2620}
.panel a:hover{color:#142d26;background:#e4eedb}
.panel b{color:#416651}
select{border-color:#ffffff30;border-radius:26px}
select option{background:#142d26;color:white}
@media(max-width:520px){nav{min-height:54px;padding:7px 10px}.logo svg{height:18px}}
`)
sh.adoptedStyleSheets=[css,skin]
const hostURL='https://host.seek.lu/'
function render(){
let l=document.documentElement.lang.split('-')[0]
try{if(!mainHeader&&!hosted)l=localStorage.lang||l}catch{}
if(!['en','fr','de','lb'].includes(l))l='en'
bar.lang=l
const tr=(en,de,fr,lb)=>({de,fr,lb})[l]||en
const editor=tr('Website editor','Website-Editor','Éditeur web','Websäiten-Editor'),price=tr('Pricing','Preise','Tarifs','Präisser'),explore=tr('Explore','Entdecken','Explorer','Entdecken'),account=tr('Account','Konto','Compte','Kont')
const links=industries.map(i=>[i[0].toUpperCase()+i.slice(1),'/websites/'+i+'/'])
sh.innerHTML='<nav aria-label="Seek"><a class="logo" href="'+origin+'/" aria-label="Seek"><svg class="mark" viewBox="-5 -5 338 90" height="22" fill="currentColor" role="img" aria-label="Seek"><g transform="scale(.36)"><path d="M0 98 234 0 143 221 118 146 36 200 122 110 141 167 147 80Z"/></g><g transform="translate(102 8)" fill-rule="evenodd"><path d="M54 11 44 19C37 10 16 8 16 18C16 29 55 21 55 44C55 68 15 71 0 50L11 43C19 55 41 55 41 45C41 34 2 42 2 19C2 -3 39 -7 54 11Z"/><path transform="translate(60)" d="M52 43H14C17 54 32 57 41 48L50 55C45 61 38 64 27 64C11 64 0 54 0 39C0 25 11 15 26 15C43 15 53 26 52 43ZM14 34H38C36 22 17 22 14 34Z"/><path transform="translate(116)" d="M52 43H14C17 54 32 57 41 48L50 55C45 61 38 64 27 64C11 64 0 54 0 39C0 25 11 15 26 15C43 15 53 26 52 43ZM14 34H38C36 22 17 22 14 34Z"/><path d="M174 1H188V35L207 16H225L202 38 226 63H208L188 42V63H174Z"/></g></svg></a><button type="button" id="all" aria-expanded="false" aria-controls="panel">'+explore+'</button><div class="quick"><a href="'+origin+'/examples/">Demos</a><a href="'+hostURL+'">Hosting</a><a href="'+origin+'/calculator/">'+price+'</a></div><div class="side"><a class="edit" href="'+origin+'/builder/">'+editor+'</a><a class="account" href="'+acct+'"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10" cy="6" r="3.7"/><path d="M3 18v-1a7 5 0 0 1 14 0v1"/></svg>'+account+'</a></div></nav><div id="panel" class="panel" hidden>'+
group(tr('Websites','Websites','Sites web','Websäiten'),[[editor,'/builder/'],['Hosting',hostURL],[tr('Free hosting','Gratis testen','Essai gratuit','Gratis testen'),'/free-website-hosting/'],['Minecraft',hostURL+'minecraft/'],[price,'/calculator/'],['Website check','https://check.seek.lu/'],['Contact','/#ask'],['.lu · EN','/lu-websites/'],['.lu · DE','/website-erstellen-luxemburg/'],['.lu · FR','/creation-site-internet-luxembourg/']])+
group('Demos',[['All templates','/examples/'],...links.map(([k,u])=>[k,u.replace('websites','examples')])])+
group(tr('Industries','Branchen','Secteurs','Branchen'),links)+
group('Seek',[['Seek Browser','/seek/'],['Seek Phone','/seek-phone/'],['WinDotra','/windotra/'],['Claude Phone','/claude-phone/'],['One Dollar','/one-dollar/'],['Skins','/seek/skins.html'],['Privacy','/seek/privacy.html'],...(statsOn?[[tr('Cookies','Cookies','Cookies','Cookien'),'/#cookies']]:[]),['Starter','/free-website-hosting/starter/']])+'</div>'
sh.querySelectorAll('a[href^="https://host.seek.lu/"]').forEach(a=>{const u=new URL(a.href);u.searchParams.set('lang',l);a.href=u})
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
   const menu=sh.querySelector('.panel div:last-child')
   const section=document.createElement('div')
   actions.forEach(a=>attach(section,a))
   menu.querySelector('b').after(section)
   const quick=sh.querySelector('.quick')
   quick.replaceChildren()
   actions.slice(0,3).filter(a=>a!==actions.at(-1)).forEach(a=>attach(quick,a))
   const cta=attach(sh.querySelector('.side'),actions.at(-1))
   cta.className='appAction'
   sh.querySelector('.edit').replaceWith(cta)
   productHeader.style.setProperty('display','none','important')
 }
}
if(mainHeader||hosted&&document.querySelector('header [data-lang]')){
 const originals=mainHeader||document.querySelector('body>header')
 const label=document.createElement('label')
 label.className='language'
 const select=document.createElement('select')
 select.setAttribute('aria-label','Language')
 for(const btn of originals.querySelectorAll('[data-lang]')){
   select.add(new Option(btn.textContent,btn.dataset.lang,false,l===btn.dataset.lang))
 }
 select.onchange=()=>originals.querySelector('[data-lang="'+select.value+'"]').click()
 label.append(select)
 sh.querySelector('.account').before(label)
 if(!mainHeader)return
 const menu=sh.querySelector('.panel div')
 for(const a of mainHeader.querySelectorAll('nav a,.btn')){
   const link=document.createElement('a')
   link.href=a.href;link.textContent=a.textContent
   menu.append(link)
 }
 sh.querySelector('.quick a:last-child').href='#price'
}
}
function toggle(open){
 const b=sh.querySelector('#all');b.setAttribute('aria-expanded',String(open));sh.querySelector('#panel').hidden=!open
}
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
sh.addEventListener('click',e=>{if(e.target.closest('#all'))toggle(sh.querySelector('#panel').hidden);else if(e.target.closest('a'))toggle(false)})
document.addEventListener('click',e=>{if(!e.composedPath().includes(bar))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sh.querySelector('#panel').hidden){toggle(false);sh.querySelector('#all').focus()}})
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
// Not on the account page (private), the client preview, the moved Claude Phone page or the starter template
if(statsOn&&location.hostname==='seek.lu'&&window.top===window&&!/^\/(account|jclopes|claude-phone|free-website-hosting\/starter)\//.test(location.pathname)){
 const s=document.createElement('script')
 s.src='/stats.js';s.dataset.id=statsId
 document.head.append(s)
}
})()
