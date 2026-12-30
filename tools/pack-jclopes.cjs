const fs=require('node:fs'),vm=require('node:vm')
process.chdir(require('node:path').join(__dirname,'../jclopes'))
const read=file=>fs.readFileSync(file,'utf8').trim()
const js=read('copy.js')+'\n'+read('main.js')
const main={},body={}
vm.runInNewContext(js,{URLSearchParams,location:{search:''},document:{body,documentElement:{},querySelector:()=>main}})

const initial=main.innerHTML.replace(/<a href="\?v=(\d+)&lang=fr"><img/g,(_,i)=>'<a id="design-'+i+'" href="?v='+i+'&amp;lang=fr#design-'+i+'"><img')
if(!initial.includes('design-10'))throw Error('Missing gallery')
fs.writeFileSync('index.html',`<!doctype html>
<html lang="fr"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>JCLopes · 10 propositions</title>
<style>
${read('style.css')}
.proofs a:target{grid-column:1/-1}
</style><script defer src="/seek-nav.js?v=1"></script></head>
<body class="index"><main>${initial}</main><dialog></dialog>
<script>
(()=>{
${js}
})()
</script></body></html>
`)



