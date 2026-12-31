// Small live pictures of the designs, drawn with the real design and not from a screenshot.
(()=>{
const S=seekDesigns,loaded=new Set()
// Fonts inside a shadow root have to be known to the page itself
function fonts(id){
 for(const [name,file] of Object.entries(S.all[id]?.fonts||{})){
  if(loaded.has(name))continue
  loaded.add(name)
  const one=S.ONE.has(name)
  const f=new FontFace(name,'url(/builder/fonts/'+file+'.woff2)',{weight:one?'400':'100 900',display:'swap'});document.fonts.add(f);f.load().catch(()=>loaded.delete(name))
 }
}
const WIDE=1200,seen=new IntersectionObserver(list=>{for(const {target,isIntersecting} of list)if(isIntersecting){target.near=true;draw(target)}else target.near=false},{rootMargin:'300px'})
const sized=new ResizeObserver(list=>{for(const {target,contentRect} of list)target.page.style.transform='scale('+contentRect.width/WIDE+')'})
function draw(box){
 if(!box.near||!box.fresh)return
 box.fresh=false
 const d=box.draft();fonts(d.design)
 const out=d.design?S.render(d):seekClassic.render(d,seekClassic.templates[d.classic])
 box.sheet.replaceSync(':host{display:block}'+out.css);box.stop?.();box.page.innerHTML=out.markup;box.stop=out.start?.(box.page)
}
// draft is a function, so that the picture can follow what somebody types
function mini(box,draft){
 const root=box.attachShadow({mode:'open'});box.sheet=new CSSStyleSheet();root.adoptedStyleSheets=[box.sheet]
 box.page=document.createElement('div');box.page.inert=true;box.page.style.cssText='width:'+WIDE+'px;transform-origin:0 0'
 root.append(box.page);box.draft=draft;box.fresh=true
 sized.observe(box);seen.observe(box)
 box.redraw=()=>{box.fresh=true;draw(box)}
}
// The finished website as a ZIP. Fonts and photos go into the one HTML file.
const cache=new Map()
const data=url=>{
 if(!cache.has(url))cache.set(url,fetch(url).then(async r=>{
  if(!r.ok)throw Error('offline')
  const b=await r.blob()
  return new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result.replace(/^data:[^;,]*/,'data:'+(url.endsWith('.woff2')?'font/woff2':'image/webp')));f.onerror=no;f.readAsDataURL(b)})
 }).catch(()=>{cache.delete(url);throw Error('offline')}))
 return cache.get(url)
}
async function file(d){
 let html
 if(!d.design)html=seekClassic.render(d,seekClassic.templates[d.classic]).html
 else{
  const urls=new Set(),name=(kind,n)=>'/builder/'+kind+'/'+n
  S.render(d,{files:(...a)=>{urls.add(name(...a));return ''}}).html()
  const got=new Map(await Promise.all([...urls].map(async u=>[u,await data(u)])))
  html=S.render(d,{files:(...a)=>got.get(name(...a))}).html()
 }
 return new Blob(S.zip(html),{type:'application/zip'})
}
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
// Buttons above a list of designs: all, or only those for one trade
const GROUPS={extra:'They move (Extra)',food:'Food and drink',trades:'Trades',care:'Beauty, health, sport',shops:'Shops',services:'Services and advice'}
function filter(list){
 const bar=document.createElement('div');bar.className='filter'
 const show=(g,b)=>{for(const x of bar.children)x.setAttribute('aria-pressed',x===b);for(const li of list.children)li.hidden=!!g&&!S.groups[g].includes(li.dataset.design)}
 bar.append(...[['','All'],...Object.entries(GROUPS)].map(([g,t])=>{const b=document.createElement('button');b.type='button';seekWords.put(b,t);b.onclick=()=>show(g,b);return b}))
 const first=location.hash==='#extra'?['extra',bar.children[1]]:['',bar.firstChild];show(...first);list.before(bar)
}
globalThis.seekMini={mini,fonts,file,save,filter}
})()
