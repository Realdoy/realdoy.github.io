// The input remains the source of truth for both the form and the server.
function seekDuration(input,readRate,readLanguage){
 const group=document.createElement('div')
 group.className='duration';group.dataset.keep=''
 group.innerHTML='<div class="duration-top"><b></b><div class="step"><button type="button">−</button><button type="button">+</button></div></div><div class="tiers"></div><div class="receipt" aria-live="polite"></div><small></small>'
 input.before(group)
 const find=s=>group.querySelector(s), step=find('.step'), presets=find('.tiers')
 step.insertBefore(input,step.lastElementChild)
 const [minus,plus]=step.querySelectorAll('button')
 const set=n=>{input.value=n;input.dispatchEvent(new Event('input',{bubbles:true}))}
 minus.onclick=()=>set(Math.max(1,Math.floor(+input.value||1)-1))
 plus.onclick=()=>set(Math.max(1,Math.floor(+input.value||0)+1))
 for(const m of [1,12,24,36,48]){
  const b=document.createElement('button');b.type='button';b.onclick=()=>set(m);presets.append(b)
 }
 function paint(){
  const l=readLanguage(), tr=(en,de,fr,lb)=>({de,fr,lb})[l]||en
  const fmt=c=>(c/100).toLocaleString(l==='lb'?'de':l,{style:'currency',currency:'EUR',minimumFractionDigits:c%100?2:0})
  const m=input.valueAsNumber, cents=Math.round(100*Number(readRate()||0)),valid=input.validity.valid&&m>=1&&Number.isSafeInteger(m*Math.max(100,cents))
  const level=valid?Math.min(4,Math.floor(m/12)):-1
  const label=tr('Months','Monate','Mois','Méint')
  find('b').textContent=label
  input.setAttribute('aria-label',label)
  minus.disabled=!(m>1)
  minus.setAttribute('aria-label','−1 '+label);plus.setAttribute('aria-label','+1 '+label)
  Array.from(presets.children).forEach((b,i)=>{
   const n=i?i*12:1
   b.innerHTML='<span>'+n+' '+(i?label:tr('month','Monat','mois','Mount'))+'</span><strong>'+(i?'−'+5*i+'%':tr('Base','Basis','Base','Basis'))+'</strong>'
   b.setAttribute('aria-pressed',String(m===n))
   b.classList.toggle('earned',i===level);b.setAttribute('aria-label',n+' '+label+' · '+5*i+'%')
  })
  const total=m*cents,net=Math.round(total*(100-level*5)/100)
  const receipt=find('.receipt')
  receipt.replaceChildren()
  function line(a,b){const row=document.createElement('div'),value=document.createElement('strong');value.textContent=b;row.append(a,value);receipt.append(row)}
  if(!valid)line(tr('Enter whole months from 1','Ganze Monate ab 1 eingeben','Saisissez un nombre entier dès 1','Ganz Méint ab 1 aginn'),'')
  else if(cents){
   line(m+' × '+fmt(cents),fmt(total))
   if(level>0)line(tr('You save','Sie sparen','Économie','Dir spuert')+' · '+5*level+'%',fmt(total-net))
   line(tr('One-time total','Einmalig','Total à payer','Eemoleg Bezuelung'),fmt(net))
  }else line(tr('Discount on quote','Rabatt aufs Angebot','Remise sur devis','Remise op d’Offer'),level*5+'%')
  find('small').textContent=tr('Pay once. No automatic renewal.','Einmal zahlen. Keine automatische Verlängerung.','Paiement unique, sans renouvellement automatique.','Eemol bezuelen. Keng automatesch Verlängerung.')
 }
 input.addEventListener('input',paint)
 paint()
 return paint
}
