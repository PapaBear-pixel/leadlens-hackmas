export function scoreAudit(d={}){let s=100;const gaps=[];const add=(p,t)=>{s-=p;gaps.push(t)};
 if(!d.cta)add(22,'No clear primary call-to-action above the fold — visitors don\'t know the next step.');
 if(!d.proof)add(18,'No visible social proof (reviews, logos, numbers) near the offer.');
 if(!d.offer)add(20,'Offer is vague — headline doesn\'t state outcome, audience or timeframe.');
 if(!d.contact)add(12,'Contact path is buried — no phone/email/booking link detected.');
 if(!d.mobile)add(10,'Mobile experience signals weak (viewport/responsive hints missing).');
 if(!d.brand)add(8,'Brand assets inconsistent or missing (logo/colors/socials).');
 return{score:Math.max(5,s),gaps}}
export function opener({company='your team',offer='Web design / CRO',gaps=[]}={}){const g=gaps[0]||'a few conversion leaks on the homepage';return `Hi ${company} team — I audited your site this morning. Biggest leak: ${g}\n\nWe help companies fix exactly this with ${offer.toLowerCase()}. Want me to send the 1-page audit + the 3 fixes I'd ship first? No pitch deck, just the teardown.`}
export function domainOf(u){try{return new URL(u.startsWith('http')?u:'https://'+u).hostname.replace(/^www\./,'')}catch{return''}}
if(typeof document!=='undefined'){
 const form=document.querySelector('#audit'),out=document.querySelector('#result');
 form.addEventListener('submit',async e=>{e.preventDefault();const url=document.querySelector('#url').value,offer=document.querySelector('#offer').value;out.hidden=false;out.innerHTML='Reading site with Context.dev…';
  let data=null,mode='demo';
  try{const r=await fetch('/api/audit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url,offer})});if(r.ok){data=await r.json();mode=data.mode}}catch{}
  if(!data){const d=domainOf(url);data={company:d.split('.')[0]||'Prospect',domain:d,fields:{cta:false,proof:true,offer:false,contact:true,mobile:true,brand:true},brand:{industry:'—',colors:['#0ea5e9']}};mode='demo (sample signals — connect server key for live)'}
  const{score,gaps}=scoreAudit(data.fields);const text=opener({company:data.company,offer,gaps});
  out.innerHTML=`<div class="score">${score}/100</div><h3>${data.company} · ${data.domain}</h3><p>Mode: ${mode} · Industry: ${data.brand?.industry||'—'}</p>${gaps.map(g=>`<div class="gap">${g}</div>`).join('')||'<p>No major gaps detected.</p>'}<h4>Outreach opener</h4><div class="opener">${text}</div><p><button onclick="navigator.clipboard.writeText(document.querySelector('.opener').innerText)">Copy opener</button></p>`});
 document.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>{document.querySelector('#paynote').textContent=`${b.dataset.plan} waitlist noted locally — checkout link will be added once Stripe/Polar + TrustMRR are connected. No payment taken.`;localStorage.setItem('leadlens-plan',b.dataset.plan)});
}
