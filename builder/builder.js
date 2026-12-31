(()=>{
const $=q=>document.querySelector(q),S=seekDesigns,C=seekClassic,{T,put,say}=seekWords,{mini,fonts}=seekMini
// The account server knows six kinds of draft. A device keeps one draft for each.
const SLOTS=['restaurants','barbers','garages','construction','florists','fitness']
const FIRST={restaurants:'table',barbers:'hair',garages:'car-care',construction:'roofer',florists:'flowers',fitness:'track'}
const TEXT=['name','location','heading','intro','action','aboutTitle','story','hours']
const KEYS=[...TEXT,'quote','author','language','phone','email','address','cta','destination','alt','paper','ink','accent']
const OLD={scale:'normal',curve:'round',shape:'pill',services:'list',sequence:'first'}
const form=$('#side'),field=k=>form.elements.namedItem(k),work=$('#work'),stage=$('#stage')
const local=k=>'seek-project:'+k,tabbed=k=>'seek-draft-v1:'+k
let slot='',draft=null,cloud=null,stack=[],at=-1,step=0,timer=0,dirty=false,saving=null,blocked=false,busy=false,projects=null,signed=null,run=0

/* ---- Drafts ---- */
const clone=d=>({...d,items:d.items.map(x=>({...x})),gallery:[...(d.gallery||[])]})
const read=(box,key)=>{try{return JSON.parse(box.getItem(key))}catch{return null}}
// Makes a stored draft complete. Drafts without a design were made with the earlier editor and keep their look.
function repair(d,kind){
 if(!d||typeof d!=='object'||!Array.isArray(d.items)||!d.items.every(x=>x&&typeof x.name==='string'&&typeof x.detail==='string'))return null
 const fresh=Object.hasOwn(S.all,d.design||'')
 if(!fresh&&!['name','heading','paper','ink'].every(k=>typeof d[k]==='string'))return null
 d={...d,items:d.items.map(x=>({...x})),gallery:Array.isArray(d.gallery)?d.gallery.filter(x=>typeof x==='string'):[]}
 for(const k of KEYS)if(typeof d[k]!=='string')d[k]=''
 for(const k of ['font','layout'])if(typeof d[k]!=='string')d[k]=''
 if(!S.LANGS.includes(d.language))d.language='en'
 if(!fresh){
  d.design='';d.classic=kind;d.layout||='original';d.font||=C.templates[kind].font
  for(const [k,v] of Object.entries(OLD))if(typeof d[k]!=='string')d[k]=v
 }
 if(!/^#[0-9a-f]{6}$/i.test(d.accent))d.accent=fresh?S.all[d.design].colors[2]:d.ink
 return d
}
const stored=k=>repair(read(sessionStorage,tabbed(k)),k)||repair(read(localStorage,local(k)),k)
const taken=k=>{try{return !!(localStorage.getItem(local(k))||sessionStorage.getItem(tabbed(k)))}catch{return false}}
function forget(k){try{localStorage.removeItem(local(k));sessionStorage.removeItem(tabbed(k))}catch{}}

function storeLocal(){
 try{localStorage.setItem(local(slot),JSON.stringify(draft));sessionStorage.removeItem(tabbed(slot));dirty=false;address();put($('#status'),'Saved on this device');return true}
 catch{put($('#status'),'The storage of this device is full. Download your website before you leave.');return false}
}
const trouble={signin:'Sign in first.',offline:'Your account can’t be reached right now. Your website stays saved here.',conflict:'There is a newer version of this website. Open it again from your account.',size:'This website is too big. Take fewer or smaller photos.',full:'Your account is full. Delete a draft you don’t need.',gone:'This website is no longer there. Look in your account.',slow:'That was too often. Try again later.',fields:'Check the name of your business and your contact details.','name-bad':'Use 3 to 32 letters or numbers, with single hyphens.','name-taken':'This address is taken. Try another one.',stopped:'This website was switched off. Look in your account.',paying:'A monthly payment is running for this website. Stop it in your account first, then send the new version.',card:'One last thing: confirm your card. Nothing is charged for that.'}
const why=e=>trouble[e.message]||trouble.offline
// One request at a time. Whatever changed in the meantime goes with the next one.
function storeCloud(){
 if(saving)return saving.then(()=>dirty||!cloud?storeCloud():cloud)
 const sent=JSON.stringify(draft);dirty=false
 put($('#status'),'Saving…')
 const mine=run
 saving=seekProjects('/save',{template:slot,draft:JSON.parse(sent),id:cloud?.id,rev:cloud?.rev}).then(data=>{
  // Another website was opened in the meantime
  if(mine!==run)return data
  const first=!cloud;cloud={id:data.id,rev:data.rev}
  if(first)forget(slot)
  address();if(!dirty)put($('#status'),'Saved to your account');return cloud
 }).catch(e=>{if(mine!==run)throw e;dirty=true;if(['conflict','gone'].includes(e.message))blocked=true;put($('#status'),why(e));throw e}).finally(()=>{saving=null})
 return saving
}
function later(){
 clearTimeout(timer);dirty=true
 if(!cloud){timer=setTimeout(storeLocal,350);return}
 if(blocked)return
 put($('#status'),'Saving…');timer=setTimeout(()=>storeCloud().then(()=>{if(dirty)later()},()=>{}),1800)
}
function address(){
 const u=new URL(location.href);for(const k of ['template','saved','project','design'])u.searchParams.delete(k)
 if(cloud)u.searchParams.set('project',cloud.id);else if(taken(slot))u.searchParams.set('template',slot);else if(draft?.design)u.searchParams.set('design',draft.design)
 history.replaceState(history.state,'',u)
}
addEventListener('pagehide',()=>{if(dirty&&!cloud&&draft){clearTimeout(timer);storeLocal()}})
addEventListener('beforeunload',e=>{if(dirty&&cloud)e.preventDefault()})

/* ---- Changing the draft ---- */
function remember(){
 stack.splice(at+1);stack.push(clone(draft));if(stack.length>60)stack.shift();at=stack.length-1;arrows()
}
function arrows(){$('#undo').disabled=at<1;$('#redo').disabled=at>=stack.length-1}
let pause=0
// quiet: the person is typing on the page itself, so it must not be drawn again under the cursor
function changed({quiet=false,now=false}={}){
 if(!quiet)paint()
 clearTimeout(pause);if(now)remember();else pause=setTimeout(remember,500)
 for(const m of form.querySelectorAll('.mini'))m.stale=true
 left();later()
}
function flush(){if(pause){clearTimeout(pause);pause=0;if(JSON.stringify(stack[at])!==JSON.stringify(draft))remember()}}
function jump(by){
 flush();if(!stack[at+by])return
 at+=by;draft=clone(stack[at]);fill();paint();arrows();left();later()
}
$('#undo').onclick=()=>jump(-1);$('#redo').onclick=()=>jump(1)
addEventListener('keydown',e=>{
 if(work.hidden||!(e.ctrlKey||e.metaKey)||e.altKey||e.composedPath()[0].matches?.('input,textarea,[contenteditable]'))return
 const k=e.key.toLowerCase();if(k==='z'){e.preventDefault();jump(e.shiftKey?1:-1)}else if(k==='y'){e.preventDefault();jump(1)}
})

const isSample=(d,k)=>{if(!d.design)return d[k]===C.templates[d.classic][k];return S.LANGS.some(l=>S.sample(d.design,l)[k]===d[k])}
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x.name===b[i].name&&x.detail===b[i].detail&&(x.price||'')===(b[i].price||''))
const sampleItems=d=>d.design?S.LANGS.some(l=>same(d.items,S.sample(d.design,l).items)):same(d.items,C.templates[d.classic].items)
// Example text follows the design and the language. Whatever the person wrote stays.
function follow(from,design,language){
 const next=S.sample(design,language),d=clone(from)
 for(const k of TEXT)if(from[k]&&isSample(from,k))d[k]=next[k]
 if(sampleItems(from))d.items=next.items
 return d
}
function wear(id){
 if(id===draft.design)return
 if(id){
  const d=follow(draft,id,draft.language);if(!draft.design)d.before={paper:draft.paper,ink:draft.ink}
  const [paper,ink,accent]=S.all[id].colors;draft={...d,design:id,paper,ink,accent}
 }else draft={...clone(draft),design:'',...(draft.before||{})}
 fill();changed({now:true});stage.scrollTop=0
}

/* ---- The page on the right ---- */
const shadow=$('#page').attachShadow({mode:'open'}),sheet=new CSSStyleSheet();shadow.adoptedStyleSheets=[sheet]
const HANDS=`:host{display:block}
[data-e],[data-photo]{cursor:text}[data-photo]{cursor:pointer}
[data-e]:hover,[data-photo]:hover{outline:2px dashed currentColor;outline-offset:5px}[data-photo]:hover{outline-offset:-12px;outline-width:4px;outline-color:#fff}
[data-e][contenteditable]{outline:3px solid #2743e3!important;outline-offset:5px;min-width:1ch;text-decoration:none}`
const CLASSIC={h1:'heading','.brand b':'name','.brand span':'location','.hero p':'intro','.offer h2':'action','.bottom p':'hours','.story h2':'aboutTitle','.story p':'story','.secondary':'cta'}
let wait=false,still=()=>{}
// The designs in designs-extra.js move. still() ends that before the page is drawn again
const extra=()=>draft.design.startsWith('x-')
function paint(){
 still();still=()=>{}
 if(!draft.design){
  const out=C.render(draft,C.templates[draft.classic]);sheet.replaceSync(out.css+HANDS);shadow.innerHTML=out.markup
  for(const [q,k] of Object.entries(CLASSIC)){const e=shadow.querySelector(q);if(e&&draft[k])e.dataset.e=k}
  const named=draft.items.map((x,i)=>x.name.trim()?i:-1).filter(i=>i>=0)
  shadow.querySelectorAll('.offer details p,.offer article p').forEach((e,i)=>{if(e.textContent)e.dataset.e='items.'+named[i]+'.detail'})
  shadow.querySelectorAll('.offer article h3').forEach((e,i)=>e.dataset.e='items.'+named[i]+'.name')
  shadow.querySelector('.hero img')?.setAttribute('data-photo','')
 }else{
  fonts(draft.design);const out=S.render(draft,{edit:true});sheet.replaceSync(out.css+HANDS);shadow.innerHTML=out.markup;still=out.start(shadow)
 }
 for(const e of shadow.querySelectorAll('[data-photo]'))e.title=T('Change photo')
}
const place=k=>k.startsWith('items.')||k==='action'?2:['phone','email','address','hours','cta'].includes(k)?3:1
const input=k=>{const m=k.split('.');return m.length>1?$('#items').children[+m[1]]?.querySelector('[data-k='+m[2]+']'):field(k)}
const get=k=>{const m=k.split('.');return m.length>1?draft.items[+m[1]][m[2]]:draft[k]}
const set=(k,v)=>{const m=k.split('.');if(m.length>1)draft.items[+m[1]][m[2]]=v;else draft[k]=v}
shadow.addEventListener('click',e=>{
 const a=e.target.closest('a');if(a)e.preventDefault()
 const go=e.target.closest('[data-go]');if(go){open(3);show(field(go.dataset.go));return}
 const t=e.target.closest('[data-e]');if(t)return type(t,e)
 if(a?.hash)return shadow.querySelector(a.hash==='#top'?'.site':a.hash)?.scrollIntoView({behavior:'smooth',block:'nearest'})
 if(e.target.closest('[data-photo]')&&!wait)$('#photo').click()
})
function show(e){work.classList.remove('view');looking();e?.focus();e?.scrollIntoView({block:'center'})}
function type(t){
 if(t.isContentEditable)return
 const k=t.dataset.e,long=['intro','story','hours','address','quote','heading'].includes(k)||k.endsWith('.detail'),was=get(k)
 open(place(k));t.setAttribute('contenteditable','plaintext-only');if(!t.isContentEditable)t.setAttribute('contenteditable','true')
 t.setAttribute('role','textbox');t.focus()
 if(k==='name'||k==='heading'?isSample(draft,k):false){const r=document.createRange();r.selectNodeContents(t);const s=shadow.getSelection?.()||getSelection();s.removeAllRanges();s.addRange(r)}
 const max=input(k)?.maxLength||2000
 t.oninput=()=>{const v=(long?t.innerText.replace(/\n$/,''):t.textContent.replace(/\s*\n\s*/g,' ')).slice(0,max);set(k,v);const f=input(k);if(f)f.value=v;changed({quiet:true})}
 t.onkeydown=e=>{if(e.key==='Escape'||e.key==='Enter'&&!(long&&e.shiftKey||['hours','address','story'].includes(k))){e.preventDefault();t.blur()}}
 t.onblur=()=>{t.onblur=null;if(!get(k).trim()&&['name','heading'].includes(k)){set(k,was);const f=input(k);if(f)f.value=was;later()}const y=stage.scrollTop;setTimeout(()=>{if(shadow.activeElement)return;paint();stage.scrollTop=y})}
}
function size(phone){stage.classList.toggle('phone',phone);$('#wide').setAttribute('aria-pressed',!phone);$('#narrow').setAttribute('aria-pressed',phone)}
$('#wide').onclick=()=>size(false);$('#narrow').onclick=()=>size(true)
function looking(){put($('#look'),work.classList.contains('view')?'Edit':'Look')}
$('#look').onclick=()=>{work.classList.toggle('view');looking()}

/* ---- The steps on the left ---- */
const steps=[...document.querySelectorAll('.step')],tabs=[...$('#steps').children],NAMES=['Design','Text','Services','Contact','Go online']
const LOOKS=[['#f1d9c3','#22120a','#eec9ad','#2b170d'],['#f7bd48','#2b1705','#e9a52c','#2b1705'],['#ecd2ca','#2a1214','#e6bdb4','#2a1214'],['#dcc8f2','#29103d','#c9aee6','#29103d'],['#2743e3','#ffffff','#1a2fa3','#eef1ff']]
function open(i){
 const [bg,fg,frame,on]=LOOKS[i],r=document.documentElement.style
 r.setProperty('--frame',frame);r.setProperty('--on',on);form.style.setProperty('--bg',bg);form.style.setProperty('--fg',fg)
 if(step!==i||steps[i].hidden){step=i;steps.forEach((s,j)=>s.hidden=j!==i);tabs.forEach((b,j)=>j===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));$('#scroll').scrollTop=0}
 $('#next').parentNode.hidden=i===4;if(i<4)put($('#next'),'Next: {step}',{step:()=>T(NAMES[i+1])})
 if(i===0)minis();if(i===4)ready()
}
tabs.forEach((b,i)=>b.onclick=()=>open(i));$('#next').onclick=()=>open(step+1)
let all=false
$('#moreDesigns').onclick=()=>{all=true;minis()}
function minis(){
 const box=$('#minis')
 const ids=[...(draft.classic?['']:[]),...S.order]
 if(box.children.length!==ids.length){
  box.replaceChildren(...ids.map(id=>{
   const b=document.createElement('button'),m=document.createElement('div'),s=document.createElement('span');b.type='button';b.dataset.id=id;m.className='mini';b.append(m,s)
   mini(m,()=>{const d=id===draft.design?draft:id?{...follow(draft,id,draft.language),design:id,paper:'',ink:'',accent:''}:{...draft,design:'',...(draft.before||{})};return d})
   b.onclick=()=>wear(id);return b
  }))
 }
 // In the narrow column first only the designs for the same trade
 const near=extra()?S.extra:Object.values(S.groups).find(g=>g.includes(draft.design))||S.order.slice(0,6)
 for(const b of box.children)b.hidden=!all&&!!b.dataset.id&&!near.includes(b.dataset.id)
 $('#moreDesigns').hidden=all
 for(const b of box.children){b.setAttribute('aria-pressed',b.dataset.id===draft.design);b.lastChild.textContent=b.dataset.id?S.all[b.dataset.id].label[S.LANGS.indexOf(seekWords.lang)]:T('Your earlier design');if(b.firstChild.stale){b.firstChild.stale=false;b.firstChild.redraw()}}
 const D=S.all[draft.design],sets=D?[D.colors,...D.more]:[['#fff1d2','#662719'],['#182d29','#d6f39c'],['#d9e8ff','#192952'],['#fafaf5','#202020']]
 $('#palettes').replaceChildren(...sets.map(c=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',c.join(' '));b.setAttribute('aria-pressed',c.every((x,i)=>draft[['paper','ink','accent'][i]].toLowerCase()===x));b.append(...c.map(x=>{const i=document.createElement('i');i.style.background=x;return i}))
  b.onclick=()=>{[draft.paper,draft.ink]=c;if(c[2])draft.accent=c[2];fill();changed({now:true});minis()};return b}))
 $('#contrast').hidden=S.contrast(draft.paper,draft.ink)>=4.5
}
const OLDER=[['layout','Layout',{original:'Original split',swapped:'Flip sides',poster:'Big headline',center:'Centered cover',text:'Type only'}],['scale','Headline size',{normal:'Balanced',small:'Compact',large:'Oversized'}],['font','Heading style',{serif:'Classic',clean:'Simple',bold:'Bold'}],['curve','Image corners',{round:'Soft',square:'Square',arch:'Arch',oval:'Oval'}],['shape','Button style',{pill:'Pill',sharp:'Square',line:'Outline'}],['services','Show services as',{list:'List that opens',cards:'Open cards',hide:'Hidden'}],['sequence','Section order',{first:'Second headline first',last:'Services first'}]]
$('#old').append(...OLDER.map(([k,label,list])=>{const l=document.createElement('label');l.className='field';l.innerHTML='<span data-w></span><select></select>';l.firstChild.textContent=label
 const s=l.lastChild;s.dataset.old=k;for(const [v,t] of Object.entries(list)){const o=new Option(t,v);o.dataset.w=t;s.add(o)}return l}))
say($('#old'))
$('#old').oninput=e=>{e.stopPropagation();draft[e.target.dataset.old]=e.target.value;changed()}

function row(x,i){
 const f=document.createElement('fieldset');f.className='item'+(draft.design?'':' flat')
 f.innerHTML='<label class="field"><span data-w>Name</span><input data-k="name" maxlength="95"></label><label class="field money"><span data-w>Price</span><input data-k="price" maxlength="30"></label><label class="field"><span data-w>Short description</span><textarea data-k="detail" rows="2" maxlength="480"></textarea></label><div><button type="button" aria-label="Move up" data-wa="aria-label">↑</button><button type="button" aria-label="Move down" data-wa="aria-label">↓</button><button type="button" data-w>Remove</button></div>'
 for(const e of f.querySelectorAll('[data-k]')){e.value=x[e.dataset.k]||'';e.oninput=()=>{draft.items[i][e.dataset.k]=e.value;changed()}}
 const [up,down,gone]=f.querySelectorAll('button');up.disabled=!i;down.disabled=i===draft.items.length-1
 const move=n=>{const [a]=draft.items.splice(i,1);draft.items.splice(i+n,0,a);list();changed({now:true});$('#items').children[i+n].querySelector('input').focus()}
 up.onclick=()=>move(-1);down.onclick=()=>move(1);gone.onclick=()=>{draft.items.splice(i,1);list();changed({now:true})}
 say(f);return f
}
function list(){$('#items').replaceChildren(...draft.items.map(row));$('#add').disabled=draft.items.length>=40}
$('#add').onclick=()=>{draft.items.push({name:'',detail:'',price:''});list();changed({now:true});$('#items').lastChild.querySelector('input').focus()}
function fill(){
 for(const k of KEYS)field(k).value=draft[k]
 for(const s of $('#old').querySelectorAll('select'))s.value=draft[s.dataset.old]||''
 const old=!draft.design;$('#old').hidden=!old;$('#accentBox').hidden=$('#moreBox').hidden=$('#addressBox').hidden=old
 $('#photoNow').hidden=$('#noPhoto').hidden=$('#altBox').hidden=!draft.photo;if(draft.photo)$('#photoNow').src=draft.photo;else $('#photoNow').removeAttribute('src')
 $('#gallery').replaceChildren(...draft.gallery.map((src,i)=>{const b=document.createElement('button'),m=new Image();b.type='button';m.src=src;m.alt='';b.append(m);b.setAttribute('aria-label',T('Remove photo {n}',{n:i+1}));b.onclick=()=>{draft.gallery.splice(i,1);fill();changed({now:true})};return b}))
 list();if(step===0)minis()
}
form.addEventListener('input',e=>{
 const k=e.target.name;if(!KEYS.includes(k))return
 if(k==='language'&&draft.design){draft={...follow(draft,draft.design,e.target.value),language:e.target.value};fill()}else draft[k]=e.target.value
 changed();if(step===0&&e.target.type==='color')minis()
})
form.onsubmit=e=>e.preventDefault()

async function shrink(file,edge,quality){
 if(file.size>15e6||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error()
 const b=await createImageBitmap(file),s=Math.min(1,edge/Math.max(b.width,b.height)),c=document.createElement('canvas')
 c.width=Math.max(1,Math.round(b.width*s));c.height=Math.max(1,Math.round(b.height*s))
 const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);b.close()
 return c.toDataURL('image/jpeg',quality)
}
async function take(input,work){
 const files=[...input.files];if(!files.length||wait)return
 wait=true;const mine=slot
 try{const made=await Promise.all(files.map(work));if(mine===slot&&draft){made.length&&(input.id==='photo'?draft.photo=made[0]:draft.gallery=[...draft.gallery,...made].slice(0,6));fill();changed({now:true})}}
 catch{alert(T('Take a JPEG, PNG or WebP photo under 15 MB.'))}
 finally{wait=false;input.value=''}
}
$('#photo').onchange=e=>take(e.target,f=>shrink(f,1600,.8))
$('#more').onchange=e=>take(e.target,f=>shrink(f,1000,.76))
$('#noPhoto').onclick=()=>{delete draft.photo;draft.alt='';fill();changed({now:true})}

/* ---- Going online ---- */
const plan=()=>extra()?'Extra':'Plus'
function left(){
 put($('#price'),'48 hours free after approval. Then {plan} for {price} a month if you want to stay. No automatic renewal.',{plan:plan(),price:()=>{const n=extra()?20:15;return seekWords.lang==='en'?'€'+n:n+' €'}})
 put($('#zipWith'),'The ZIP comes with {plan} and works with any host.',{plan:plan()})
 const D=S.all[draft.design],todo=[]
 const add=(on,text,i,k)=>{if(on)todo.push([text,i,k])}
 add(isSample(draft,'name')||!draft.name.trim(),'The name of your business',1,'name')
 add(isSample(draft,'heading')||isSample(draft,'intro'),'The headline and introduction',1,'heading')
 add(!!draft.story&&isSample(draft,'story')||!!draft.aboutTitle&&isSample(draft,'aboutTitle'),'The second text',1,'story')
 add(draft.items.length>0&&sampleItems(draft),'Your services and prices',2)
 add(!draft.phone.trim()&&!draft.email.trim(),'A phone number or an email',3,'phone')
 add(!!draft.hours&&isSample(draft,'hours'),'The opening hours',3,'hours')
 add(!!D?.photo&&!draft.photo,'Your own photo',0,'photo')
 const h=document.createElement('h3'),ul=document.createElement('ul');put(h,todo.length?'Still example text':'Everything is yours. Ready to go.')
 ul.append(...todo.map(([text,i,k])=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';put(b,text);b.onclick=()=>{open(i);show(k==='photo'?$('#photo'):k?field(k):$('#items input'))};li.append(b);return li}))
 $('#left').replaceChildren(h,ul)
}
const pack=async()=>new File([await seekMini.file(draft)],(slug(draft.name)||'website')+'.zip',{type:'application/zip'})
const slug=s=>s.toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,32).replace(/-$/,'')
$('#download').onclick=async()=>{
 const say=(...a)=>{const n=$('#zipNote');n.hidden=false;put(n,...a)}
 $('#zipNote').hidden=true
 try{
  // Only an account without the plan says false. Without that field the download stays open
  if((await account())[extra()?'extra':'plus']===false)return say('The ZIP comes with {plan}. Put your website online here and pay for {plan} in your account. Then you can download it.',{plan:plan()})
 }catch(e){return say(e.message==='signin'?'Sign in first. The ZIP comes with {plan}.':why(e),{plan:plan()})}
 try{const f=await pack();seekMini.save(f,f.name)}
 catch(e){say(why(e))}
}
$('#reset').onclick=()=>{
 if(!confirm(T('Throw away your changes to this website?')))return
 const id=draft.design||FIRST[slot],keep=draft.classic;draft={...S.sample(id,draft.language),...(keep?{classic:keep}:{})}
 fill();changed({now:true})
}
const note=$('#publishNote'),send=$('#send'),link=$('#hostLink'),nameBox=$('#siteName')
let sent='',swap=false
const day=n=>()=>new Date(n*1000).toLocaleDateString({en:'en-GB',fr:'fr-FR'}[seekWords.lang]||'de-DE')
function state({text,values,button,href,go,fields=false,retry=false}){
 put(note,text,values);link.hidden=!href;if(href){link.href=href;put(link,button)}send.hidden=!go;if(go)put(send,button)
 $('#publishFields').hidden=!fields;$('#retry').hidden=!retry
}
const host=()=>'https://host.seek.lu/?view=card&back=editor&lang='+seekWords.lang
async function account(){
 try{const u=await seekProjects();signed=true;projects=u.projects||[];return u}catch(e){if(e.message==='signin')signed=false;throw e.message==='signin'?e:Error('offline')}
}
let asking=0
async function ready(){
 if(busy)return
 left();swap=false;const my=++asking,mine=draft
 $('#keep').hidden=!!cloud
 if(sent&&sent===cloud?.id&&!dirty)return
 if(!link.href||link.hidden)state({text:'Checking your account…'})
 try{
  const u=await account();if(my!==asking||!draft)return
  if(!u.card)return state({text:'One last thing: confirm your card. Nothing is charged for that.',button:'Confirm card',href:host()})
  const p=projects.find(p=>p.id===cloud?.id)
  if(p?.name){nameBox.value=p.name;nameBox.readOnly=true}else{nameBox.readOnly=false;if(!nameBox.value)nameBox.value=slug(draft.name)}
  state({text:p?.name?'Your current version stays online until the new one is approved.':'Everyone can see this on your website. Leave out what you don’t want to show.',fields:true,go:true,button:p?.name?'Send the new version':'Put my website online'})
  note.hidden=!p?.name
 }catch(e){
  if(my!==asking||!draft)return
  note.hidden=false
  if(e.message==='signin')state({text:'First sign in. It opens in a new tab, then you come back here. Your website is saved.',button:'Sign in',href:host()})
  else state({text:'Your account can’t be reached right now. Your website stays saved here.',retry:true})
 }
}
$('#retry').onclick=ready
addEventListener('focus',()=>{if(!work.hidden&&step===4&&!link.hidden&&link.hostname==='host.seek.lu')ready()})
const lock=on=>{busy=on;form.inert=stage.inert=on;$('#back').disabled=on}
$('#keep').onclick=async()=>{
 if(busy)return
 clearTimeout(timer);lock(true)
 try{await storeCloud();$('#keep').hidden=true}catch(e){if(!cloud)try{localStorage.setItem(local(slot),JSON.stringify(draft))}catch{}if(e.message==='signin'){lock(false);ready()}}
 finally{lock(false)}
}
send.onclick=async()=>{
 if(busy)return
 const bad=text=>{note.hidden=false;put(note,text)}
 if(!draft.name.trim()){bad('Your website needs a name.');return}
 if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(nameBox.value)||nameBox.value.length<3){bad(trouble['name-bad']);nameBox.focus();return}
 if(!$('#mine').checked){$('#mine').focus();$('#mine').parentNode.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:180,iterations:2});return}
 lock(true);clearTimeout(timer);note.hidden=false;put(note,'Your website is being sent…');send.disabled=true
 try{
  const zip=await pack(),p=await storeCloud()
  const r=await seekProjects('/'+p.id+'/publish?mine=1&rev='+p.rev+'&name='+encodeURIComponent(nameBox.value)+(swap?'&switch=1':''),zip)
  sent=p.id;state({text:'{site} is being checked. You can see how far it is in your account.',values:{site:r.name+'.seek.lu'},button:'See my websites',href:'/account/'})
 }catch(e){
  // A paid Plus website gets a design from Extra: say what happens to the paid time, and ask before anything changes
  if(e.message==='extra'&&e.data?.extraEnds){swap=true;state({text:'This design needs Extra. {site} is paid until {ends}. With Extra the time you have paid for ends on {extraEnds}. You pay nothing now. Do you want that?',values:{site:nameBox.value+'.seek.lu',ends:day(e.data.ends),extraEnds:day(e.data.extraEnds)},go:true,button:'Yes, switch to Extra'})}
  else put(note,why(e))
 }
 finally{lock(false);send.disabled=false}
}

/* ---- Choosing a design ---- */
const tryName=$('#tryName')
$('#designs').append(...S.order.map(id=>{
 const li=document.createElement('li'),a=document.createElement('a'),m=document.createElement('div'),b=document.createElement('b')
 li.dataset.design=id;a.href='/builder/?design='+id;m.className='mini';a.append(m,b);li.append(a)
 mini(m,()=>{const d=S.sample(id,seekWords.lang);if(tryName.value.trim())d.name=tryName.value.trim();return d})
 a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();if(begin(id,true))scrollTo(0,0)}
 li.relabel=()=>{b.textContent=S.all[id].label[S.LANGS.indexOf(seekWords.lang)];m.redraw()}
 return li
}))
seekMini.filter($('#designs'))
let typing=0
tryName.oninput=()=>{clearTimeout(typing);typing=setTimeout(()=>document.querySelectorAll('#designs .mini').forEach(m=>m.redraw()),120)}
function drafts(){
 const rows=[]
 const add=(name,where,href,remove)=>{const li=document.createElement('li'),a=document.createElement('a'),b=document.createElement('b'),s=document.createElement('span');a.href=href;b.textContent=name||T('Your business');put(s,where);a.append(b,s);li.append(a)
  if(remove){const x=document.createElement('button');x.type='button';x.className='txt';put(x,'Delete');x.setAttribute('aria-label',T('Delete')+': '+b.textContent);x.onclick=()=>{if(confirm(T('Delete this draft from this device?'))){remove();$('#chooseNote').hidden=true;drafts()}};li.append(x)}
  rows.push(li)}
 for(const k of SLOTS)if(taken(k)){const d=stored(k);if(d)add(d.name,'On this device','/builder/?template='+k,()=>forget(k))}
 for(const p of projects||[])add(p.title,'In your account','/builder/?project='+p.id)
 $('#drafts').hidden=!rows.length;$('#drafts ul').replaceChildren(...rows)
}
function begin(id,push){
 const want=S.all[id].kind,free=[want,...SLOTS].find(k=>!taken(k))
 if(!free){const n=$('#chooseNote');n.hidden=false;put(n,'You already have six drafts on this device. Delete one or save one to your account.');choose();n.scrollIntoView({block:'center'});return false}
 const d=S.sample(id,seekWords.lang),name=tryName.value.trim().slice(0,80);if(name)d.name=name
 if(push)history.pushState(null,'','/builder/?design='+id+(new URLSearchParams(location.search).get('lang')?'&lang='+seekWords.lang:''))
 start(free,d,null);if(name)later();else put($('#status'),innerWidth>820?'Example text. Click any text on the page to change it.':'Example text')
 return true
}
function choose(){
 run++;still();still=()=>{};draft=null;cloud=null;dirty=false;asking++
 document.body.classList.remove('editing');work.hidden=true;$('#choose').hidden=false
 const r=document.documentElement.style;r.setProperty('--frame','#eec9ad');r.setProperty('--on','#2b170d')
 drafts();if(projects===null)account().then(()=>{if(!draft)drafts()},()=>{projects=[]})
}
function start(k,d,from){
 run++;slot=k;draft=d;cloud=from;stack=[];at=-1;dirty=blocked=false;sent='';nameBox.value='';$('#mine').checked=false;link.hidden=true
 $('#choose').hidden=true;work.hidden=false;document.body.classList.add('editing');work.classList.remove('view');looking();for(const m of $('#minis').querySelectorAll('.mini'))m.stop?.();$('#minis').replaceChildren()
 step=-1;all=false;fill();paint();open(0);stage.scrollTop=0;left();remember()
}
$('#back').onclick=async()=>{
 flush();clearTimeout(timer)
 if(dirty){if(cloud){lock(true);try{if(!blocked)await storeCloud()}catch{}lock(false);if(dirty&&!confirm(T('Throw away your changes to this website?')))return}else if(!storeLocal())return}
 dirty=false;history.pushState(null,'','/builder/'+(new URLSearchParams(location.search).get('lang')?'?lang='+seekWords.lang:''));choose();scrollTo(0,0)
}
async function route(){
 const q=new URLSearchParams(location.search),project=q.get('project'),kind=q.get('template'),design=q.get('design')
 if(dirty&&draft&&!cloud)storeLocal()
 if(project){
  put($('#status'),'Checking your account…')
  try{
   if(!/^[a-f0-9]{32}$/.test(project))throw Error('gone')
   const p=await seekProjects('/'+project),d=SLOTS.includes(p.template)&&repair(p.draft,p.template);if(!d)throw Error('gone')
   start(p.template,d,{id:p.id,rev:p.rev});address();put($('#status'),'Saved to your account')
  }catch(e){choose();const n=$('#chooseNote');n.hidden=false;put(n,why(e))}
  return
 }
 if(SLOTS.includes(kind)){
  // saved=1 asks for the saved copy, not for what this tab still had
  const d=q.has('saved')&&repair(read(localStorage,local(kind)),kind)||stored(kind)
  if(d){start(kind,d,null);put($('#status'),'Saved on this device');address();return}
  begin(FIRST[kind]);return
 }
 if(design&&Object.hasOwn(S.all,design)){begin(design);return}
 choose()
}
addEventListener('popstate',route)
seekWords.later.push(()=>{
 document.querySelectorAll('#designs li').forEach(l=>l.relabel())
 if(!draft)return drafts()
 // Nobody has written anything yet: the example text follows the language of the page
 if(at===0&&!dirty&&!cloud&&draft.design&&!taken(slot)){draft={...follow(draft,draft.design,seekWords.lang),language:seekWords.lang};stack=[];at=-1;remember()}
 fill();paint();left();if(step===4)ready()
})
document.querySelectorAll('#designs li').forEach(l=>l.relabel())
route()
})()
