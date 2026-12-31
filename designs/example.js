// Shared by the example designs: four languages and the strip that says the business is invented.
// Each page defines T = {key:[en,de,fr,lb]} before this file and listens for the "lang" event.
(()=>{
const L=['en','de','fr','lb'],names=['English','Deutsch','Français','Lëtzebuergesch']
const S={note:['Example by Seek. This business is invented.','Beispiel von Seek. Den Betrieb gibt es nicht.','Exemple par Seek. Cette entreprise est inventée.','Beispill vu Seek. Dëse Betrib gëtt et net.'],
back:['All designs','Alle Designs','Tous les designs','All Designen'],lang:['Language','Sprache','Langue','Sprooch']}
let saved;try{saved=localStorage.lang}catch{}
let lang=[new URLSearchParams(location.search).get('lang'),saved,(navigator.language||'').slice(0,2),'en'].find(l=>L.includes(l))
window.t=k=>(T[k]||S[k])[L.indexOf(lang)]
const bar=document.createElement('div');bar.className='seekbar'
bar.innerHTML='<a href="../index.html"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg><span data-t="back"></span></a><span data-t="note"></span><select>'+L.map((l,i)=>'<option value="'+l+'">'+names[i]+'</option>').join('')+'</select>'
document.body.prepend(bar)
const pick=bar.querySelector('select')
function show(){
 document.documentElement.lang=lang;pick.value=lang;pick.setAttribute('aria-label',t('lang'))
 for(const e of document.querySelectorAll('[data-t]'))e.textContent=t(e.dataset.t)
 for(const e of document.querySelectorAll('[data-l]'))e.setAttribute('aria-label',t(e.dataset.l))
 dispatchEvent(new Event('lang'))
}
pick.onchange=()=>{lang=pick.value;try{localStorage.lang=lang}catch{};show()}
window.showLang=show
})()
