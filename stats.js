// Google Analytics, only after the visitor says yes. Loaded by seek-nav.js, which holds the Measurement ID.
(()=>{
const id=document.currentScript.dataset.id
const key='seek-stats',YEAR=365*864e5
const texts={
en:['Can Seek count your visit?','If you accept, Google Analytics sets cookies and shows Seek which pages people visit. Google receives this data, also in the USA. If you refuse, the site works just the same. You can change your choice at any time in the menu, under “Cookies”.','Privacy','Refuse','Accept'],
de:['Darf Seek Ihren Besuch zählen?','Wenn Sie zustimmen, setzt Google Analytics Cookies und zeigt Seek, welche Seiten besucht werden. Google erhält diese Daten, auch in den USA. Wenn Sie ablehnen, funktioniert die Website genauso. Sie können Ihre Wahl jederzeit im Menü unter „Cookies“ ändern.','Datenschutz','Ablehnen','Zustimmen'],
fr:['Seek peut-il compter votre visite ?','Si vous acceptez, Google Analytics dépose des cookies et montre à Seek quelles pages sont visitées. Google reçoit ces données, y compris aux États-Unis. Si vous refusez, le site fonctionne de la même façon. Vous pouvez changer d’avis à tout moment dans le menu, sous « Cookies ».','Confidentialité','Refuser','Accepter'],
lb:['Däerf Seek Är Visite zielen?','Wann Dir averstane sidd, setzt Google Analytics Cookien a weist Seek, wéi eng Säite besicht ginn. Google kritt dës Donnéeën, och an den USA. Wann Dir refuséiert, funktionéiert de Site genausou. Dir kënnt Är Wiel zu all Moment am Menü ënner „Cookien“ änneren.','Dateschutz','Refuséieren','Akzeptéieren']
}
const nav=document.querySelector('seek-nav'),off='ga-disable-'+id
let started=false,box

// 'yes' or 'no', asked again after a year
function choice(){
 try{
  const [said,at]=localStorage.getItem(key).split(' ')
  if(['yes','no'].includes(said)&&Date.now()-at<YEAR)return said
 }catch{}
}
const plain=url=>{try{const u=new URL(url);return u.origin+u.pathname}catch{return ''}}
function start(){
 window[off]=false
 if(started)return
 started=true
 window.dataLayer=window.dataLayer||[]
 const gtag=function(){dataLayer.push(arguments)}
 gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
 gtag('js',new Date())
 // Addresses go without what follows "?" (project numbers and so on), except the utm_ names of a campaign
 const page=new URL(plain(location.href))
 for(const [k,v] of new URLSearchParams(location.search))if(k.startsWith('utm_'))page.searchParams.set(k,v)
 gtag('config',id,{page_location:page.href,page_referrer:plain(document.referrer),cookie_domain:'none',cookie_expires:YEAR/1000,cookie_update:false,allow_google_signals:false,allow_ad_personalization_signals:false})
 const s=document.createElement('script')
 s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id
 document.head.append(s)
}
function stop(){
 window[off]=true
 for(const c of document.cookie.split('; ')){
  const name=c.split('=')[0]
  if(/^_ga(_|$)/.test(name))document.cookie=name+'=; path=/; max-age=0'
 }
}
const apply=()=>choice()==='yes'?start():stop()

const css=`
:host{position:fixed;z-index:999;left:16px;bottom:16px;width:min(430px,calc(100vw - 32px));font:400 15px/1.5 Inter,system-ui,sans-serif;letter-spacing:-.01em;color:#142d26}
section{box-sizing:border-box;max-height:calc(100dvh - 100px);overflow:auto;padding:20px;background:#faf9ef;border:1px solid #142d2633;border-radius:18px;box-shadow:0 12px 40px #0b1d1840}
h2{margin:0 0 6px;font-size:18px;line-height:1.3;font-weight:650}h2:focus{outline:0}p{margin:0 0 14px}a{color:inherit;text-underline-offset:3px}
div{display:grid;grid-template-columns:1fr 1fr;gap:10px}
button{font:inherit;font-weight:600;min-height:46px;padding:10px;border:0;border-radius:30px;background:#142d26;color:#faf8ec;cursor:pointer}
button:hover{background:#24483d}button:focus-visible,a:focus-visible{outline:3px solid #6f9b2f;outline-offset:2px}
`
function draw(){
 const lang=[nav?.lang,document.documentElement.lang.split('-')[0]].find(l=>texts[l])||'en'
 const [title,text,privacy,no,yes]=texts[lang]
 box.lang=lang
 box.shadowRoot.innerHTML='<style>'+css+'</style><section aria-labelledby="t"><h2 id="t" tabindex="-1">'+title+'</h2><p>'+text+' <a href="https://seek.lu/seek/privacy.html">'+privacy+'</a></p><div><button type="button" value="no">'+no+'</button><button type="button" value="yes">'+yes+'</button></div></section>'
}
function ask(){
 if(box)return
 box=document.createElement('seek-cookies')
 box.attachShadow({mode:'open'}).addEventListener('click',e=>{
  const said=e.target.closest('button')?.value
  if(!said)return
  try{localStorage.setItem(key,said+' '+Date.now())}catch{}
  box.remove();box=null
  said==='yes'?start():stop()
 })
 draw();document.body.append(box)
}
// The "Cookies" link in the menu
function reopen(){ask();box.shadowRoot.querySelector('h2').focus()}
document.addEventListener('click',e=>{
 if(e.composedPath().some(n=>n.hash==='#cookies')){e.preventDefault();reopen()}
})
addEventListener('storage',e=>{if(e.key===key||e.key===null)apply()})
new MutationObserver(()=>{if(box)draw()}).observe(nav||document.documentElement,{attributes:true,attributeFilter:['lang']})

apply()
if(location.hash==='#cookies')reopen()
else if(!choice())ask()
})()
