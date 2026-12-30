(()=>{
window.seekCount=function(event){
 fetch("https://check.seek.lu/event",{method:"POST",mode:"no-cors",credentials:"omit",referrerPolicy:"no-referrer",keepalive:true,body:JSON.stringify({event})}).catch(()=>{});
}
if(document.body.dataset.view)seekCount(document.body.dataset.view);
document.addEventListener("click",e=>{
 const a=e.target.closest("a");
 if(!a)return;
 if(a.hostname==="host.seek.lu") seekCount("hosting_click");
 else if(a.hash==="#ask")seekCount("quote_click");
});
const choice=document.getElementById("sample-choice");
if(choice){
 const render=()=>document.getElementById("reply").textContent=choice.selectedOptions[0].dataset.answer;
 const list=document.createElement("div")
 list.className="choices";choice.after(list)
 for(const o of choice.options){
   const b=document.createElement("button");b.type="button";b.textContent=o.textContent
   b.onclick=()=>{choice.selectedIndex=o.index;choice.dispatchEvent(new Event("change"))}
   list.append(b)
 }
 choice.onchange=()=>{render();Array.from(list.children).forEach((b,i)=>b.setAttribute("aria-pressed",String(i===choice.selectedIndex)))}
 choice.hidden=true;choice.onchange()
 document.querySelector(".sample label").removeAttribute("for")
 document.getElementById("reply").setAttribute("aria-live","polite")
 const pages=["restaurants","barbers","garages","construction","florists","fitness"]
 const next=pages[(pages.indexOf(location.pathname.split("/")[2])+1)%pages.length]
 const a=document.createElement("a");a.href="/examples/"+next+"/";a.textContent="Next demo · "+next+" →";document.querySelector("footer").append(a)

}
const size=document.getElementById("size")
if(size){
 const field=document.getElementById("length"),links=document.querySelectorAll(".panel .actions a")
 const paint=seekDuration(field,()=>size.value,()=>"en")
 function recalc(){
  paint()
  const plan=size.value==="49"?"one":"many"
  const mark="&months="+field.value
  links[0].href="/?project="+location.pathname.split("/")[2]+"&size="+plan+mark+"#ask"
  links[1].href="/calculator/?plan="+plan+mark
  links.forEach(a=>a.onclick=e=>{if(!field.reportValidity())e.preventDefault()})
 }
 size.onchange=field.oninput=recalc;recalc()
}
const plan=document.getElementById("plan");
if(plan){
 const params=new URLSearchParams(location.search)
 if(Array.from(plan.options).some(o=>o.value===params.get("plan")))plan.value=params.get("plan")
 const input=document.getElementById("months")
 if(/^[1-9]\d{0,6}$/.test(params.get("months")))input.value=params.get("months")
 const paint=seekDuration(input,()=>plan.selectedOptions[0].dataset.rate,()=>"en")
 const by=id=>document.getElementById(id);
 const euro=n=>n.toLocaleString("en-IE",{style:"currency",currency:"EUR",minimumFractionDigits:Number.isInteger(n)?0:2});
 function calculate(){
  paint();
  const price=Number(plan.selectedOptions[0].dataset.rate),host=plan.value==="hosting";
  const term=by("months"),m=term.valueAsNumber,ok=term.validity.valid&&Number.isSafeInteger(m*8900);
  const pct=Math.min(4,Math.floor(m/12))*5,total=price*m*(100-pct)/100;
  by("price").textContent=!price?"Custom quote":ok?"From "+euro(total):"Check the term";
  by("terms").textContent=!price?"Tell us what you sell or how you take bookings. Seek will confirm the scope and price before work begins.":!ok?"Enter a whole number of months, starting at one.":m+" × "+euro(price)+" per month"+(pct?" with "+pct+"% off":"")+". Pay once. "+(host?"Try hosting free for 48 hours after approval.":"Includes a .lu address, hosting and up to 30 minutes of small edits per month.");
  by("quote").href="/?project="+plan.value+(ok?"&months="+m:"")+"#ask";
  by("quote").hidden=!ok;
  by("trial").hidden=!host;
  by("compare").hidden=!price;
  const bill=by("bill"),diff=Math.round((bill.valueAsNumber*m-total)*100)/100;
  by("difference").textContent=!ok||!price||!bill.validity.valid||!Number.isFinite(diff)?"":diff>0?"Potential saving for this term at the starting price: "+euro(diff)+".":diff<0?"Seek’s starting price is "+euro(-diff)+" more for this term.":"Same cost at the starting price.";
 }
 plan.onchange=()=>{calculate();seekCount("estimate")};by("months").oninput=by("bill").oninput=calculate;calculate();
}
})();
