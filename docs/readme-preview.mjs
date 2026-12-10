import { createRequire } from "node:module";
import { readFile, mkdir, writeFile, readdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, resolve, extname, sep } from "node:path";
import { execFileSync } from "node:child_process";
const root=resolve(fileURLToPath(new URL("../", import.meta.url)));
const require=createRequire(join(root,"frontend/package.json"));
const {chromium}=require("@playwright/test");
const output=join(root,"readme-evidence");
const base=resolve(process.env.BASE_DIR||root);
await mkdir(output,{recursive:true});
const report={engine:"GitHub GFM API + Chromium approximation of repository CSS; public GitHub check separate",captures:[],assets:[],motion:[],links:[],live:[],errors:[]};
const errors=report.errors;
const mime={".svg":"image/svg+xml",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".png":"image/png",".html":"text/html"};
const badgeUrl="https://github.com/RiverFlow96/PortFolio/actions/workflows/ci-cd.yml/badge.svg?branch=main";
let badge;
try{
 const response=await fetch(badgeUrl,{signal:AbortSignal.timeout(12000)});
 if(response.ok&&response.headers.get("content-type")?.includes("svg"))badge=Buffer.from(await response.arrayBuffer());
}catch(e){report.badgeError=String(e);}
report.badge={cached:!!badge,url:badgeUrl};
const widths=[1440,390,320],themes=["light","dark"],motions=["no-preference","reduce"];
const resolveLocal=(dir,value)=>{const u=new URL(value,"http://readme.local/");if(u.origin!=="http://readme.local")return null;const path=resolve(dir,"."+decodeURIComponent(u.pathname));if(path!==dir&&!path.startsWith(dir+sep))throw Error("Path escapes repo: "+value);return path};
const css=theme=>{const [bg,fg,line,code,link]=theme==="dark"?["#0d1117","#e6edf3","#30363d","#161b22","#58a6ff"]:["#fff","#1f2328","#d1d9e0","#f6f8fa","#0969da"];return `*{box-sizing:border-box}body{margin:0;background:${bg};color:${fg};font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}article{max-width:980px;margin:auto;padding:32px;overflow-wrap:anywhere}h1,h2{border-bottom:1px solid ${line};padding-bottom:.3em;line-height:1.25}h1{font-size:2em}h2{font-size:1.5em;margin-top:24px}p,ul,pre,table{margin:0 0 16px}a{color:${link}}img{max-width:100%;height:auto;vertical-align:middle}picture{display:inline-block;max-width:100%}p[align=center]{text-align:center}pre{padding:16px;background:${code};overflow:auto}code{background:${code}}table{display:block;overflow:auto;border-collapse:collapse;max-width:100%}td,th{border:1px solid ${line};padding:6px 13px}hr{border:0;border-top:3px solid ${line}}details{margin:16px 0}@media(max-width:600px){article{padding:16px}}`};
const html=(markup,theme,lang)=>`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css(theme)}</style><article>${markup}</article></html>`;
async function routeLocal(page,dir,markup,theme,lang){
 await page.route("http://readme.local/**",async r=>{
   const u=new URL(r.request().url());
   if(u.pathname==="/")return r.fulfill({contentType:"text/html",body:html(markup,theme,lang)});
   try {const path=resolveLocal(dir,u.href);return r.fulfill({contentType:mime[extname(path)]||"application/octet-stream",body:await readFile(path)});}
   catch{return r.fulfill({status:404,body:"not found"});}
 });
 // Avoid leaking tokens or relying on remote badge imagery for layout tests.
 await page.route("https://**/*",r=>r.request().url()===badgeUrl&&badge?r.fulfill({contentType:"image/svg+xml",body:badge}):r.abort());
}
const urlSet=new Set(), graphicRefs=new Set(), parity={};
async function checkSource(lang,markup,page){
 const data=await page.evaluate(()=>({h1:document.querySelectorAll("article h1").length,headings:[...document.querySelectorAll("article h2")].map(e=>e.textContent),imgs:[...document.querySelectorAll("article img")].map(i=>({src:i.getAttribute("src"),alt:i.alt})),sources:[...document.querySelectorAll("article source")].map(s=>({src:s.getAttribute("srcset"),media:s.media})),links:[...document.querySelectorAll("article a[href]")].map(a=>a.getAttribute("href"))}));
 if(data.h1!==1||data.headings.length!==7)errors.push(lang+": semantic section count");
 parity[lang]={headings:data.headings.length,images:data.imgs.length,sources:data.sources.length};
 for(const i of data.imgs)if(!i.alt.trim())errors.push(lang+": missing alt "+i.src);
 for(const value of [...data.imgs.map(i=>i.src),...data.sources.map(s=>s.src),...data.links]){
   if(!value||value.startsWith("#")||value.startsWith("mailto:"))continue;
   if(/^https?:\/\//i.test(value)){urlSet.add(value);continue;}
   const path=resolveLocal(root,value);if(!path)continue;
   try{const st=await stat(path);if(st.isFile()&&!st.size)errors.push("Empty resource: "+value);if(path.includes("/docs/assets/readme/"))graphicRefs.add(path);}catch{errors.push("Broken local path: "+value);}
 }
}
async function probe(url){
 let previous;
 for(let attempt=1;attempt<=2;attempt++){
  try{
   const r=await fetch(url,{redirect:"follow",headers:{"User-Agent":"Mozilla/5.0 RiverFlow README audit","Accept":"*/*"},signal:AbortSignal.timeout(12000)});
   await r.body?.cancel();
   const status=r.status;
   const result=status>=200&&status<300?"reachable":[401,403,451,999].includes(status)?"access_restricted":[408,425,429].includes(status)||status>=500?"temporary":[404,410].includes(status)?"broken":"other_http";
   previous={url,status,final:r.url,result,attempt};
   if(!["temporary","broken"].includes(result)||attempt===2)return previous;
  }catch(e){previous={url,result:"network_unverified",error:String(e),attempt};}
 }
 return previous;
}
function compareBytes(a,b){return !a.equals(b);}
const browser=await chromium.launch({args:["--no-sandbox"]});
try{
 for(const version of ["before","after"]){
  const dir=version==="before"?base:root;
  for(const lang of ["es","en"]){
   const markup=await readFile(join(output,`rendered-${version}-${lang}.html`),"utf8");
   for(const theme of themes)for(const width of widths)for(const motion of motions){
    const page=await browser.newPage({viewport:{width,height:900},colorScheme:theme,reducedMotion:motion,deviceScaleFactor:1});
    try{
     await routeLocal(page,dir,markup,theme,lang);await page.goto("http://readme.local/",{waitUntil:"load"});
     await page.locator("details").evaluateAll(items=>items.forEach(i=>i.open=true));
     await page.locator("img").evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode().catch(()=>{}))));
     const metrics=await page.evaluate(()=>({document:document.documentElement.scrollWidth,local:[...document.images].filter(i=>i.currentSrc.startsWith("http://readme.local/")).map(i=>({src:i.getAttribute("src"),selected:i.currentSrc,loaded:i.complete&&i.naturalWidth>0,displayWidth:Math.round(i.getBoundingClientRect().width),naturalWidth:i.naturalWidth,alt:i.alt}))}));
     if(version==="after"){
      if(metrics.document>width+1||metrics.local.some(i=>!i.loaded||!i.alt))errors.push(`Render ${lang}/${theme}/${width}/${motion}`);
      const vectors=metrics.local.filter(i=>i.src.endsWith(".svg"));
      if(vectors.length!==3||vectors.some(i=>(motion==="reduce")!==i.selected.endsWith("-static.svg")||(width<=600)!==i.selected.includes("-mobile")))errors.push(`SVG variants ${lang}/${width}/${motion}`);
      const product=metrics.local.find(i=>i.src.endsWith("/desktop.jpg"));
      if(!product||!product.selected.endsWith(width<=600?"/mobile.jpg":"/desktop.jpg"))errors.push("Product screenshot variant "+lang+"/"+width);
      if(theme==="dark"&&width===1440&&motion==="reduce")await checkSource(lang,markup,page);
     }
     const name=`${version}-${lang}-${theme}-${width}-${motion}.png`;
     await page.screenshot({path:join(output,name),fullPage:true,animations:"allow"});
     report.captures.push({version,lang,theme,width,motion,name,...metrics});
    }finally{await page.close();}
   }
  }
 }
 if(JSON.stringify(parity.es)!==JSON.stringify(parity.en))errors.push("Language visual/semantic parity mismatch");
 report.parity=parity;
 // All committed graphical resources, including opt-in GIF, must be decodable and nonempty.
 const assetsDir=join(root,"docs/assets/readme");
 async function walk(dir){const found=[];for(const ent of await readdir(dir,{withFileTypes:true})){const p=join(dir,ent.name);if(ent.isDirectory())found.push(...await walk(p));else if(mime[extname(p)]&&extname(p)!==".html")found.push(p);}return found;}
 for(const path of await walk(assetsDir)){
  const name=path.slice(root.length+1),size=(await stat(path)).size;
  if(!size||size>5*1024*1024)errors.push("Asset size "+name);
  if(!graphicRefs.has(path))errors.push("Unreferenced graphic "+name);
  const page=await browser.newPage({viewport:{width:1000,height:900},reducedMotion:"reduce"});
  try{
   await page.goto(new URL("file://"+path).href,{waitUntil:"load"});
   if(path.endsWith(".svg")){
    const info=await page.evaluate(()=>{
     const root=document.documentElement;
     if(root.localName!=="svg"||document.querySelector("parsererror"))return {invalid:true};
     const b=root.getBoundingClientRect();
     const texts=[...root.querySelectorAll("text")].map(n=>{const r=n.getBoundingClientRect();return {label:n.textContent,x:r.x-b.x,y:r.y-b.y,w:r.width,h:r.height,font:parseFloat(getComputedStyle(n).fontSize),fill:getComputedStyle(n).fill};});
     const outside=texts.filter(t=>t.x<-.5||t.y<-.5||t.x+t.w>b.width+.5||t.y+t.h>b.height+.5);
     const overlaps=[];for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){const a=texts[i],c=texts[j];const w=Math.min(a.x+a.w,c.x+c.w)-Math.max(a.x,c.x),h=Math.min(a.y+a.h,c.y+c.h)-Math.max(a.y,c.y);if(w>3&&h>3&&w*h>Math.min(a.w*a.h,c.w*c.h)*.22)overlaps.push([a.label,c.label]);}
     const lum=a=>a.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
     const bg=lum([41,37,35]);const low=texts.flatMap(t=>{const rgb=t.fill.match(/\d+/g)?.slice(0,3).map(Number);if(!rgb||rgb.length!==3)return [];const L=lum(rgb),ratio=(Math.max(L,bg)+.05)/(Math.min(L,bg)+.05);return ratio<4.5?[{label:t.label,ratio}]:[];});
     return {outside,overlaps,low,minFont:Math.min(...texts.map(t=>t.font)),width:b.width,activeCode:!!root.querySelector("script,foreignObject")};
    });
    const effective=info.minFont*Math.min(1,(name.includes("-mobile")?288:916)/info.width);
    report.assets.push({name,size,...info,effectiveMinAt320OrDesktop:effective});
    if(info.invalid||info.activeCode||info.outside?.length||info.overlaps?.length||info.low?.length||effective<11)errors.push("SVG geometry/contrast: "+name);
   }else{
    const decoded=await page.locator("img").first().evaluate(i=>({loaded:i.complete&&i.naturalWidth>0,width:i.naturalWidth,height:i.naturalHeight}));
    report.assets.push({name,size,...decoded});
    if(!decoded.loaded)errors.push("Undecodable "+name);
   }
  }catch(e){errors.push(name+": "+String(e));}finally{await page.close();}
 }
 // Real pixel changes in the embedded images, not merely CSS syntax.
 for(const lang of ["es","en"])for(const width of [1440,390])for(const motion of motions){
  const markup=await readFile(join(output,`rendered-after-${lang}.html`),"utf8");
  for(const stem of ["banner","tech-flow","architecture"]){
   const page=await browser.newPage({viewport:{width,height:900},colorScheme:"dark",reducedMotion:motion,deviceScaleFactor:1});
   try{
    // Only the target picture, so motion starts on demand and stays visible.
    const single=await browser.newPage();await single.route('https://**/*',r=>r.abort());await single.setContent(markup,{waitUntil:'domcontentloaded'});
    const html=await single.locator("picture").filter({has:single.locator(`img[src*="${stem}.svg"],img[src*="${stem}-en.svg"]`)}).first().evaluate(e=>e.outerHTML);
    await single.close();
    await routeLocal(page,root,html,"dark",lang);
    await page.goto("http://readme.local/",{waitUntil:"load"});
    const locator=page.locator("img").first();
    const a=await locator.screenshot({path:join(output,`motion-${lang}-${width}-${motion}-${stem}-a.png`),animations:"allow"});
    await page.waitForTimeout(1050);
    const b=await locator.screenshot({path:join(output,`motion-${lang}-${width}-${motion}-${stem}-b.png`),animations:"allow"});
    const changed=compareBytes(a,b);
    report.motion.push({lang,width,motion,stem,changed});
    if(changed!==(motion==="no-preference"))errors.push("Motion mismatch: "+[lang,width,motion,stem].join("/"));
   }catch(e){errors.push("Motion: "+String(e));}finally{await page.close();}
  }
 }
 // Real public GitHub UI check and browser playback of the exact selected GitHub-served images.
 if(process.env.PUBLIC_REPO&&/^[0-9a-f]{40}$/.test(process.env.PUBLIC_HEAD||"")){
  for(const lang of ["es","en"])for(const width of [1440,390])for(const motion of motions){
   const url=`https://github.com/${process.env.PUBLIC_REPO}/blob/${process.env.PUBLIC_HEAD}/${lang==="es"?"README.md":"README-en.md"}`;
   const theme=width===1440?"dark":"light";
   const page=await browser.newPage({viewport:{width,height:900},colorScheme:theme,reducedMotion:motion});
   const key=`${lang}-${width}-${motion}`;
   try{
    const response=await page.goto(url,{waitUntil:"domcontentloaded",timeout:20000});
    const hero=page.locator("article img[alt*='RiverFlow']").first();
    await hero.waitFor({state:"visible",timeout:8000});await hero.evaluate(i=>i.decode());
    const a=await hero.screenshot({path:join(output,`github-${key}-banner-a.png`),animations:"allow"});
    await page.waitForTimeout(950);
    const b=await hero.screenshot({path:join(output,`github-${key}-banner-b.png`),animations:"allow"});
    const selected=await hero.evaluate(i=>i.currentSrc);
    const expected=(motion==="reduce")===selected.endsWith("-static.svg")&&(width<=600)===selected.includes("-mobile");
    const changed=compareBytes(a,b);
    report.live.push({url,lang,width,theme,motion,stem:"banner",surface:"github-ui",status:response?.status(),selected,changed,expectedVariant:expected,result:expected&&changed===(motion==="no-preference")?"observed_expected":"observed_unexpected"});
    for(const stem of ["tech-flow","architecture"]){
     let p;
     try{
      const locator=page.locator(`article img[src*="${stem}"],article img[data-canonical-src*="${stem}"]`).first();
      await locator.scrollIntoViewIfNeeded({timeout:8000});await locator.evaluate(i=>i.decode());
      const selected=await locator.evaluate(i=>i.currentSrc);
      const expected=(motion==="reduce")===selected.endsWith("-static.svg")&&(width<=600)===selected.includes("-mobile");
      if(!/^https:\/\//.test(selected))throw Error("Not an HTTPS source");
      // Replay the exact source selected by GitHub, in a clean browser document. This is not a scroll-triggered animation test.
      p=await browser.newPage({viewport:{width,height:900},colorScheme:theme,reducedMotion:motion});
      await p.route("http://github-motion.local/**",r=>r.fulfill({contentType:"text/html",body:`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}img{max-width:100%;height:auto}</style><img src="${selected.replace(/&/g,"&amp;").replace(/"/g,"&quot;")}">`}));
      await p.goto("http://github-motion.local/",{waitUntil:"load",timeout:20000});
      const image=p.locator("img");await image.evaluate(i=>i.decode());
      const a=await image.screenshot({path:join(output,`github-${key}-${stem}-a.png`),animations:"allow"});
      await p.waitForTimeout(950);
      const b=await image.screenshot({path:join(output,`github-${key}-${stem}-b.png`),animations:"allow"});
      const changed=compareBytes(a,b);
      report.live.push({url,lang,width,theme,motion,stem,surface:"github-served-svg",status:response?.status(),selected,changed,expectedVariant:expected,result:expected&&changed===(motion==="no-preference")?"observed_expected":"observed_unexpected"});
     }catch(e){report.live.push({url,lang,width,theme,motion,stem,result:"unverified",error:String(e)});}finally{await p?.close();}
    }
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.screenshot({path:join(output,`github-${key}.png`),fullPage:true});
   }catch(e){report.live.push({url,lang,width,theme,motion,result:"unverified",error:String(e)});}finally{await page.close();}
  }
 }
 // Real before/after composites made from original full-page Chromium screenshots.
 for(const lang of ["es","en"])for(const theme of themes)for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width:width===1440?1280:820,height:900},deviceScaleFactor:1});
  const names=["before","after"].map(v=>`${v}-${lang}-${theme}-${width}-no-preference.png`);
  try{
   await page.route("http://compare.local/**",async r=>{
    const path=new URL(r.request().url()).pathname;
    if(path==="/")return r.fulfill({contentType:"text/html",body:`<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:12px;background:#242321;color:#f5eee3;font:18px system-ui;display:flex;gap:12px;align-items:flex-start}section{flex:1;min-width:0}img{width:100%;display:block}h2{font-size:18px;margin:0 0 8px}</style>${names.map((n,i)=>`<section><h2>${i===0?"BEFORE / PR #6":"AFTER / BILINGUAL REFINEMENT"}</h2><img src="/${n}"></section>`).join("")}`});
    const file=path.slice(1);if(!names.includes(file))return r.abort();
    return r.fulfill({contentType:"image/png",body:await readFile(join(output,file))});
   });
   await page.goto("http://compare.local/",{waitUntil:"load"});
   await page.locator("img").evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
   await page.screenshot({path:join(output,`comparison-${lang}-${theme}-${width}.png`),fullPage:true});
  }finally{await page.close();}
 }
 const urls=[...urlSet].sort();
 for(let i=0;i<urls.length;i+=5)report.links.push(...await Promise.all(urls.slice(i,i+5).map(probe)));
 for(const l of report.links)if(l.result==="broken")errors.push("Confirmed broken external link: "+l.url);
 console.log("External links:",JSON.stringify(report.links));
 console.log("Live GitHub checks:",JSON.stringify(report.live));
}finally{
 await browser.close();
 await writeFile(join(output,"validation.json"),JSON.stringify(report,null,2)+"\n");
 console.log("Validation summary",JSON.stringify({captures:report.captures.length,assets:report.assets.length,motion:report.motion.length,links:report.links.length,live:report.live.length,errors}));
}
if(errors.length)process.exitCode=1;
