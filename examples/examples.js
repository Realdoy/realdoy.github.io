// The templates page: live pictures in the language of the visitor, and a ZIP of each design in that language
(()=>{
const S=seekDesigns,W=seekWords,rows=[...document.querySelectorAll('#designs li')]
for(const li of rows){
 const id=li.dataset.design,m=li.querySelector('.mini'),zip=li.querySelector('button')
 seekMini.mini(m,()=>S.sample(id,W.lang))
 zip.onclick=async()=>{zip.disabled=true;try{seekMini.save(await seekMini.file(S.sample(id,W.lang)),'seek-'+id+'.zip')}catch{W.put(zip,'Try again')}finally{zip.disabled=false}}
}
const names=()=>{for(const li of rows){li.querySelector('b').textContent=S.all[li.dataset.design].label[S.LANGS.indexOf(W.lang)];li.querySelector('.mini').redraw()}}
W.later.push(names);names()
})()
