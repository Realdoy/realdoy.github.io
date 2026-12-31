// The templates page: live pictures in the language of the visitor
(()=>{
const S=seekDesigns,W=seekWords,rows=[...document.querySelectorAll('#designs li')]
for(const li of rows){
 const id=li.dataset.design,m=li.querySelector('.mini')
 seekMini.mini(m,()=>S.sample(id,W.lang))
}
seekMini.filter(document.querySelector('#designs'))
const names=()=>{for(const li of rows){li.querySelector('b').textContent=S.all[li.dataset.design].label[S.LANGS.indexOf(W.lang)];li.querySelector('.mini').redraw()}}
W.later.push(names);names()
})()
