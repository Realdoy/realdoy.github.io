// Writes the six example pages in examples/ and their ZIP files from the designs in builder/.
// Run it after a change to builder/designs.js or builder/samples.js: node tools/make-examples.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..')
require('../builder/samples.js');require('../builder/designs.js')
const S=globalThis.seekDesigns
const PAGES={restaurants:['table','Restaurant','restaurant'],barbers:['hair','Hair Salon and Barber','hair salon and barber'],garages:['car-care','Garage','garage and car care'],construction:['roofer','Construction','roofer and construction'],florists:['flowers','Florist','florist'],fitness:['track','Fitness Studio','gym and fitness studio']}
const inline=(kind,name)=>`data:${name.endsWith('.woff2')?'font/woff2':'image/webp'};base64,${fs.readFileSync(path.join(root,'builder',kind,name)).toString('base64')}`
const BAR=`.seekbar{display:flex;flex-wrap:wrap;align-items:center;gap:4px 22px;min-height:52px;padding:4px clamp(14px,4vw,60px);background:#eec9ad;color:#2b170d;font:500 15px/1.3 Inter,"Segoe UI",system-ui,sans-serif}.seekbar a{color:inherit;padding:10px 0}.seekbar span{margin-right:auto}.seekbar .edit{background:#43190c;color:#fff3e6;border-radius:40px;padding:10px 20px;font-weight:600;text-decoration:none}`
for(const [kind,[design,title,words]] of Object.entries(PAGES)){
 const d=S.sample(design,'en'),dir=path.join(root,'examples',kind),t=`Free ${title} Website Template | ${d.name} by Seek`,about=`Preview ${d.name}, a free ${words} website template. Change the words, colours and photos online, or download one HTML file for any host.`
 const bar=`<nav class="seekbar"><a href="/examples/">All templates</a><span>Example by Seek. This business is invented.</span><a href="/examples/${kind}/website.zip" download="seek-${kind}.zip">Free ZIP</a><a class="edit" href="/builder/?design=${design}">Edit this design</a></nav>`
 let html=S.render(d).html()
 html=html.replace(/<title>.*?<\/title><meta name="description"[^>]*>/s,()=>`<title>${S.safe(t)}</title><meta name="description" content="${S.safe(about)}">\n<link rel="canonical" href="https://seek.lu/examples/${kind}/"><link rel="icon" href="/favicon.png"><meta property="og:title" content="${S.safe(t)}"><meta property="og:description" content="${S.safe(about)}">`)
 html=html.replace('</style></head><body>',()=>BAR+'</style></head><body>'+bar)
 fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html)
 const zip=Buffer.concat(S.zip(S.render(d,{files:inline}).html()).map(x=>Buffer.from(x)));fs.writeFileSync(path.join(dir,'website.zip'),zip)
 console.log(kind,design,Math.round(html.length/1024)+' KB page',Math.round(zip.length/1024)+' KB zip')
}
// The list on the templates page
const file=path.join(root,'examples','index.html'),list=S.order.map(id=>`<li data-design="${id}"><a class="look" href="/builder/?design=${id}"><div class="mini"></div><b>${S.all[id].label[0]}</b></a><div class="acts"><a class="btn" href="/builder/?design=${id}" data-w>Edit this design</a><button type="button" class="txt" data-w>Free ZIP</button></div></li>`).join('\n')
fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace(/(<ul id="designs">)[\s\S]*?(<\/ul>)/,(_,a,b)=>a+'\n'+list+'\n'+b))
