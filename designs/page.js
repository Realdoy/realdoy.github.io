{
const L=['en','de','fr','lb']
let saved;try{saved=localStorage.lang}catch{}
let lang=[new URLSearchParams(location.search).get('lang'),saved,(navigator.language||'').slice(0,2),'en'].find(l=>L.includes(l))
function show(){
 const i=L.indexOf(lang)
 document.documentElement.lang=lang;document.title=T.title[i]
 for(const e of document.querySelectorAll('[data-t]'))e.textContent=T[e.dataset.t][i]
 for(const e of document.querySelectorAll('[data-l]'))e.setAttribute('aria-label',T[e.dataset.l][i])
 for(const b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===lang)
 // the pictures exist in every language too
 for(const e of document.images){const s=e.getAttribute('src').replace(/-(en|de|fr|lb)(-phone)?\.webp$/,'-'+lang+'$2.webp');if(s!==e.getAttribute('src'))e.src=s}
}
for(const b of document.querySelectorAll('[data-lang]'))b.onclick=()=>{lang=b.dataset.lang;try{localStorage.lang=lang}catch{};show()}
show()
// the header has its own language button since seek-nav.js v8: then these aren't needed
if(document.readyState==='complete')own();else addEventListener('load',own)
function own(){if(document.querySelector('seek-nav')?.shadowRoot?.querySelector('#lang'))document.documentElement.classList.add('seek-lang')}
// the frame around the page takes the colour of the panel you are on, like on the homepage
const root=document.documentElement,look=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){
 const s=getComputedStyle(e.target),b=e.target.style.getPropertyValue('--bg')||s.getPropertyValue('--bg')
 if(b.trim()){root.style.setProperty('--frame','color-mix(in srgb,'+b+' 88%,#000)');root.style.setProperty('--on',s.color)}
 else{root.style.removeProperty('--frame');root.style.removeProperty('--on')}
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--frame').trim()
}},{rootMargin:'-45% 0px -54% 0px'})
for(const e of document.querySelectorAll('main>*'))look.observe(e)
}
