const q=new URLSearchParams(location.search), n=Number(q.get('v')), langs=Object.keys(copy)
const lang=langs.includes(q.get('lang'))?q.get('lang'):'fr', t=copy[lang], L=(...strings)=>strings[langs.indexOf(lang)]
document.documentElement.lang=lang
const main=document.querySelector('main'), dialog=document.querySelector('dialog')
const names=['Les arcades','Les tiroirs','Le plan bleu','La revue','La montée','Le niveau laser','La mosaïque','Carte de Warken','Le carnet de travaux','Sous le même toit']
const num=i=>String(i).padStart(2,'0'), url=(i,l=lang)=>'?v='+i+'&lang='+l
const gallery=L('Les 10 pistes','Alle 10 Entwürfe','All 10 Entwërf','All 10 designs')
const demo=L('Maquette · Illustrations IA · Aucun envoi','Entwurf · KI-Bilder · Kein Versand','Entworf · KI-Biller · Kee Versand','Preview · AI illustrations · No messages sent')
const languages='<nav>'+langs.map(l=>'<a '+(l===lang?'aria-current="true"':'')+' href="'+url(n||0,l)+'" title="'+copy[l].name+'">'+(l=='lb'?'LU':l.toUpperCase())+'</a>').join('')+'</nav>'
const img=i=>'<img alt="" src="'+i+'.webp" width="504" height="504">'
const name=i=>t.steps[i][0], info=i=>t.steps[i][1]
const btn=(i,body)=>'<button data-i="'+i+'" aria-label="'+name(i)+'">'+body+'</button>'
const order=[2,1,3,4,5,0], map=(fn,arr=order)=>arr.map(fn).join('')
const title='<h1>'+t.h1+'</h1>', brand='<img class="logo" src="logo.webp" width="520" height="243" alt="JCLopes">', town='Warken · Luxembourg'
const tag='<small>Rénovation JCL &nbsp; / &nbsp; '+town+'</small>'
const more='<a class="action" href="#work">'+t.sTitle+' ↓</a>'
const line=i=>btn(i,'<span>'+name(i)+'</span><b>↗</b>')
const strip=()=>'<div class="strip">'+map(line)+'</div>'
const all='<a href="'+url(0)+'">▦ &nbsp;'+gallery+'</a>'
if(!Number.isInteger(n)||n<1||n>10){
 document.body.className='index'
 main.innerHTML='<header>'+brand+languages+'</header><section><small>JCLopes &nbsp; / &nbsp; '+town+'</small><h1>'+L('Dix façons de visiter la maison.','Zehn Wege durchs Haus.','Zéng Weeër duerch d’Haus.','Ten ways through the house.')+'</h1><p>'+demo+'</p></section><div class="proofs">'+names.map((a,i)=>'<a href="'+url(i+1)+'"><img width="720" height="480" src="p'+(i+1)+'.webp?logo=1" alt=""><span><em>'+num(i+1)+'</em>'+a+' <b>↗</b></span></a>').join('')+'</div>'
}else{
 document.title=num(n)+' · '+names[n-1]+' — JCLopes'
 document.body.className='v'+n
 const head='<header><a href="#top">'+brand+'</a><small>'+town+'</small><a href="#project">Contact ↗</a>'+languages+'</header>'
 const work='<section id="work"><h2>'+t.sTitle+'</h2>'+strip()+'</section>'
 const pages=[
 ()=>'<div class="arches">'+title+'<div>'+map(i=>btn(i,img(i)+'<span>'+name(i)+' ↗</span>'),[1,2,4])+'</div>'+more+'</div>'+work,
 ()=>'<div class="drawers"><div>'+tag+title+'<p>'+t.eText+'</p></div><div>'+map((i,j)=>'<details '+(!j?'open':'')+'><summary>'+num(j+1)+' &nbsp; '+name(i)+'</summary>'+btn(i,img(i)+'<span>'+info(i)+' ↗</span>')+'</details>')+'</div></div>',
 ()=>'<div class="plan"><div>'+tag+title+'<p>'+t.sTitle+' →</p></div><div class="plot">'+map((i,j)=>btn(i,'<small>A–'+num(j+1)+'</small>'+name(i)+'<b>＋</b>'))+'</div></div>',
 ()=>'<article class="mag"><small>Nº 01 &nbsp; / &nbsp; '+town+'</small><h1>Rénovation<br><i>JCLopes</i></h1>'+img(3)+'<aside>'+btn(3,'01 / '+name(3)+' ↗')+'<p>'+info(3)+'</p>'+more+'</aside></article>'+work,
 ()=>'<div class="stairs">'+title+map((i,j)=>btn(i,'<small>'+num(j+1)+'</small>'+name(i)+' ↗'+img(i)),[3,4,5,2,1,0])+'</div>',
 ()=>'<div class="laser">'+title+'<div class="rail">'+map((i,j)=>btn(i,img(i)+'<small>+ 0'+j+' · '+name(i)+'</small>'),[0,1,2,3,4,5])+'</div></div>',
 ()=>'<div class="mosaic">'+title+map(i=>btn(i,img(i)+'<span>'+name(i)+' ↗</span>'),[4,3,2,1,5,0])+'</div>',
 ()=>'<div class="post"><div>'+img(5)+'<b>Warken</b></div><aside>'+tag+title+strip()+'</aside></div>',
 ()=>'<div class="book"><aside>'+tag+title+img(0)+'</aside><div><h2>'+t.f.work+'</h2>'+map(i=>'<label><input type="checkbox" value="'+i+'">'+name(i)+'</label>')+'<a class="action" href="#project">'+t.cTitle+' ↓</a></div></div>'+work,
 ()=>'<div class="home">'+title+'<div class="roof"></div><div>'+map(i=>btn(i,img(i)+'<span>'+name(i)+' ↗</span>'),[2,1,5,3,4,0])+'</div></div>'
 ]
 main.innerHTML='<div id="top"></div><div class="bar">'+all+'<span>'+demo+'</span><div><a aria-label="−1" href="'+url(n==1?10:n-1)+'">←</a> '+num(n)+' / 10 <a aria-label="+1" href="'+url(n%10+1)+'">→</a></div></div>'+head+'<div class="stage">'+pages[n-1]()+'</div><section id="project"><div><h2>'+t.cTitle+'</h2><p>'+demo+'</p></div><div><label>'+t.f.work+'<select><option>—</option>'+map(i=>'<option value="'+i+'">'+name(i)+'</option>')+'</select></label><label>'+t.f.msg+'<textarea rows="4"></textarea></label><button class="action" id="preview">'+L('Relire','Vorschau','Virschau','Preview')+' ↗</button></div></section><footer>'+brand+all+'</footer>'
 const select=document.querySelector('select'), msg=document.querySelector('textarea')
 function show(body){
 dialog.innerHTML='<form method="dialog"><button>'+t.close+' ×</button></form>'+body
 dialog.showModal();dialog.scrollTop=0
 }
 document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{
 const i=+b.dataset.i
 show(img(i)+'<h2>'+name(i)+'</h2><p>'+info(i)+'</p><a class="action" href="#project">'+t.ask+' ↓</a>')
 dialog.querySelector('a').onclick=()=>{select.value=i;const cb=document.querySelector('.book input[value="'+i+'"]');if(cb){cb.checked=true;cb.dispatchEvent(new Event('change'))}dialog.close()}
 })
 document.querySelectorAll('details').forEach(d=>d.ontoggle=()=>{if(d.open)document.querySelectorAll('details').forEach(k=>{if(k!==d)k.open=false})})
 document.querySelectorAll('.book input').forEach(c=>c.onchange=()=>{
 const chosen=Array.from(document.querySelectorAll('.book input:checked'),x=>x.value)
 select.value=chosen[0]??'—'
 let summary=document.querySelector('#project output')
 if(!summary){summary=document.createElement('output');select.after(summary)}
 summary.textContent=chosen.map(name).join(' · ')
 select.hidden=!!chosen.length
 })
 document.querySelector('#preview').onclick=()=>{
 show('<h2>'+t.f.msg+'</h2><p></p><pre></pre><small>'+demo+'</small>')
 dialog.querySelector('p').textContent=document.querySelector('output')?.textContent||select.selectedOptions[0].text
 dialog.querySelector('pre').textContent=msg.value
 }
 dialog.onclick=e=>{if(e.target===dialog&&e.target.closest('dialog')&&(e.clientX<dialog.getBoundingClientRect().left||e.clientX>dialog.getBoundingClientRect().right||e.clientY<dialog.getBoundingClientRect().top||e.clientY>dialog.getBoundingClientRect().bottom))dialog.close()}
}


