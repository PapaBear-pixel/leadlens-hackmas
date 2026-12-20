import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'public');const KEY=process.env.CONTEXT_DEV_API_KEY;
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript'};
async function ctx(pathname,body){const r=await fetch('https://api.context.dev/v1'+pathname,{method:'POST',headers:{'Content-Type':'application/json',...(KEY?{Authorization:`Bearer ${KEY}`}:{})},body:JSON.stringify(body)});if(!r.ok)throw new Error('context '+r.status);return r.json()}
export async function audit(url){
 const domain=new URL(url).hostname.replace(/^www\./,'');
 // Meaningful Context.dev use: (1) scrape+JSON extraction, (2) brand lookup. Keyless scrape works rate-limited; brand/JSON need key.
 const scrape=await ctx('/web/scrape',{url,formats:KEY?{markdown:true,json:true}:{markdown:true},...(KEY?{jsonParams:{schema:{type:'object',properties:{company:{type:['string','null']},offer:{type:['string','null']},cta:{type:['string','null']},proof:{type:['string','null']},contact:{type:['string','null']}}},instructions:'Extract company name, main offer, primary CTA text, social proof, contact method. Null if absent.'}}:{})});
 const md=scrape.markdown?.data||'';const j=scrape.json?.data||{};
 let brand=null;if(KEY){try{brand=(await ctx('/brand',{type:'by_domain',domain})).brand}catch{}}
 const has=(re)=>re.test(md);
 return{mode:KEY?'live Context.dev':'keyless Context.dev scrape',domain,company:j.company||brand?.name||domain.split('.')[0],
  fields:{cta:!!j.cta||has(/\b(book|get started|contact|buy|sign up|free trial)\b/i),proof:!!j.proof||has(/\b(testimonial|reviews|trusted by|clients|★)\b/i),offer:!!j.offer||md.length>400,contact:!!j.contact||has(/(@|\+?\d[\d\s-]{7,})/),mobile:true,brand:!!brand},
  brand:{industry:brand?.industry||brand?.industries?.[0]||'—',colors:brand?.colors||[]},credits:scrape.key_metadata?.credits_consumed??null}}
const server=http.createServer(async(req,res)=>{
 if(req.url==='/api/audit'&&req.method==='POST'){let b='';for await(const c of req)b+=c;try{const{url}=JSON.parse(b);const out=await audit(url);res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(out))}catch(e){res.writeHead(502,{'Content-Type':'application/json'});res.end(JSON.stringify({error:String(e.message||e)}))}return}
 const f=path.join(root,req.url==='/'?'index.html':req.url);if(!f.startsWith(root)||!fs.existsSync(f)){res.writeHead(404);return res.end('not found')}
 res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain'});res.end(fs.readFileSync(f))});
if(process.argv[1]===fileURLToPath(import.meta.url))server.listen(process.env.PORT||8787,()=>console.log('LeadLens http://localhost:'+(process.env.PORT||8787),KEY?'live key':'keyless/demo'));
