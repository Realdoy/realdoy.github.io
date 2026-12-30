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
 choice.onchange=render;render();
}
const plan=document.getElementById("plan");
if(plan){
 if(new URLSearchParams(location.search).get("plan")==="hosting")plan.value="hosting";
 const by=id=>document.getElementById(id);
 const euro=n=>n.toLocaleString("en-IE",{style:"currency",currency:"EUR",minimumFractionDigits:0});
 function calculate(){
  const price=Number(plan.selectedOptions[0].dataset.rate),host=plan.value==="hosting";
  const term=by("months"),m=term.valueAsNumber,ok=term.validity.valid&&Number.isSafeInteger(m*8900);
  const pct=Math.min(4,Math.floor(m/12))*5,total=price*m*(100-pct)/100;
  by("price").textContent=!price?"Custom quote":ok?"From "+euro(total):"Check the term";
  by("terms").textContent=!price?"Tell us what you sell or how you take bookings. Seek will confirm the scope and price before work begins.":!ok?"Enter a whole number of months, starting at one.":m+" × "+euro(price)+" per month"+(pct?" with "+pct+"% off":"")+". Pay once. "+(host?"Try hosting free for 48 hours after approval.":"Includes a .lu address, hosting and up to 30 minutes of small edits per month.");
  by("quote").href="/?project="+plan.value+(price&&ok?"&months="+m:"")+"#ask";
  by("quote").hidden=!!price&&!ok;
  by("trial").hidden=!host;
  by("compare").hidden=by("period").hidden=!price;
  const bill=by("bill"),diff=Math.round((bill.valueAsNumber*m-total)*100)/100;
  by("difference").textContent=!ok||!price||!bill.validity.valid||!Number.isFinite(diff)?"":diff>0?"Potential saving for this term at the starting price: "+euro(diff)+".":diff<0?"Seek’s starting price is "+euro(-diff)+" more for this term.":"Same cost at the starting price.";
 }
 plan.onchange=()=>{calculate();seekCount("estimate")};by("months").oninput=by("bill").oninput=calculate;calculate();
}
})();
