import {chromium} from "playwright";
import {createRequire} from "node:module";
import {mkdir,writeFile,rename} from "node:fs/promises";
import {spawnSync} from "node:child_process";
const require=createRequire(import.meta.url);
const base=process.env.BASE_URL || "http://127.0.0.1:4173";
const routes=["/","/servicos","/portfolio","/sobre","/contato","/diagnostico","/faq","/atendimento","/manutencao","/servicos/sites-institucionais","/servicos/landing-pages","/servicos/aplicativos","/servicos/anuncios","/servicos/loja-virtual","/portfolio/nexo","/portfolio/forma","/portfolio/atlas","/guia/investimento-site-profissional","/criacao-de-sites-santos"];
const out="audit-results/signature";
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true});
const results={accessibility:[],recordings:[],lighthouse:[],assets:[],interactiveStates:[],errors:[]};
try{
 for(const [label,viewport] of [["desktop",{width:1440,height:900}],["mobile",{width:390,height:844}]]){
  const ctx=await browser.newContext({viewport,reducedMotion:"no-preference",recordVideo:{dir:out,size:viewport}});
  await ctx.route("**/*",r=>r.request().url().startsWith(base+"/")?r.continue():r.abort());
  const p=await ctx.newPage();
  p.on("pageerror",e=>results.errors.push({viewport:label,path:p.url(),message:e.message}));
  const video=p.video();
  for(const route of routes){
   try{
    await p.goto(base+route,{waitUntil:"domcontentloaded",timeout:20000});
    await p.locator("main").waitFor({state:"visible"});
    await p.evaluate(()=>document.fonts.ready);
    const assets=await p.evaluate(()=>{const images=[...document.images].map(i=>({src:i.getAttribute("src"),alt:i.alt,width:i.naturalWidth,height:i.naturalHeight,visible:!!i.getClientRects().length}));const backgrounds=new Set();for(const el of document.querySelectorAll("body *")){if(!el.getClientRects().length)continue;for(const pseudo of [null,"::before","::after"]){const value=getComputedStyle(el,pseudo).backgroundImage;for(const match of value.matchAll(/url\(([^)]+)\)/g))backgrounds.add(match[1].replace(/^["']|["']$/g,""))}}return {images,backgrounds:[...backgrounds]}});results.assets.push({route,viewport:label,...assets});
    // Capture natural motion and visit the entire page, including the footer.
    await p.waitForTimeout(700);
    await p.addScriptTag({path:require.resolve("axe-core/axe.min.js")});
    const axe=await p.evaluate(async()=>{const r=await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:r.incomplete.map(v=>({id:v.id,nodes:v.nodes.length}))}});
    results.accessibility.push({route,viewport:label,...axe});
    const height=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
    for(const ratio of [.18,.37,.58,.78,1]){
      await p.evaluate(y=>window.scrollTo({top:y,behavior:"smooth"}),height*ratio);
      await p.waitForTimeout(480);
    }
   }catch(e){results.errors.push({route,viewport:label,message:String(e)})}
  }
  // Inspect expanded interactive states as well as initial route snapshots. No external actions.
  const stateCheck=async(route,state,action)=>{
   try{
    await p.goto(base+route,{waitUntil:"domcontentloaded"});
    await p.locator("main").waitFor({state:"visible"});
    await action();
    await p.waitForTimeout(600);
    await p.addScriptTag({path:require.resolve("axe-core/axe.min.js")});
    const findings=await p.evaluate(async()=>{const r=await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:r.incomplete.map(v=>({id:v.id,nodes:v.nodes.length}))}});
    results.accessibility.push({route,viewport:label,state,...findings});
    const filename=out+"/state-"+label+"-"+state+".png";
    await p.screenshot({path:filename,fullPage:state!=="menu-open",timeout:20000});
    results.interactiveStates.push({route,viewport:label,state,screenshot:filename});
   }catch(e){results.errors.push({route,viewport:label,state,message:String(e)})}
  };
  await stateCheck("/portfolio/atlas","scroll-art-depth",async()=>{
   const art=p.locator(".case-campaign-plate").first();
   await art.scrollIntoViewIfNeeded();
   await p.waitForFunction(()=>document.querySelector(".case-campaign-plate")?.style.getPropertyValue("--kw-depth"));
   const before=await art.evaluate(el=>el.style.getPropertyValue("--kw-depth"));
   await p.evaluate(()=>window.scrollBy({top:175,behavior:"instant"}));
   await p.waitForFunction(value=>document.querySelector(".case-campaign-plate")?.style.getPropertyValue("--kw-depth")!==value,before);
   await p.emulateMedia({reducedMotion:"reduce"});
   try{
    await p.waitForFunction(()=>!document.querySelector(".kw")?.hasAttribute("data-frame-motion"));
    if(await p.locator(".kw-film-rail").isVisible())throw new Error("Reduced motion must hide the film rail");
   }finally{await p.emulateMedia({reducedMotion:"no-preference"});}
   await p.waitForFunction(()=>document.querySelector(".kw")?.hasAttribute("data-frame-motion"));
  });
  await stateCheck("/criacao-de-sites-manaus","living-cover-pause",async()=>{
    const beam=p.locator(".city-film__shot img").first();
    await beam.scrollIntoViewIfNeeded();
    await p.waitForFunction(()=>document.querySelector(".kw")?.hasAttribute("data-cine-playing"));
    const initial=await beam.evaluate(el=>getComputedStyle(el).transform);
    await p.waitForFunction(value=>{const e=document.querySelector(".city-film__shot img");return e&&getComputedStyle(e).transform!==value},initial);
    try {
     await p.getByRole("button",{name:"Pausar movimento",exact:true}).click();
     await p.waitForFunction(()=>document.querySelector(".kw")?.hasAttribute("data-cine-paused"));
     if(await beam.evaluate(el=>getComputedStyle(el).animationName)!=="none")throw Error("Ambient animation kept running");
     await p.reload({waitUntil:"domcontentloaded"});
     await p.getByRole("button",{name:"Retomar movimento",exact:true}).waitFor();
     await p.getByRole("button",{name:"Retomar movimento",exact:true}).click();
     await p.waitForFunction(()=>document.querySelector(".kw")?.hasAttribute("data-cine-playing"));
    } finally {await p.evaluate(()=>localStorage.removeItem("kubo-motion"));}
  });
  await stateCheck("/contato","contact-idle-light",async()=>{
    const beam=p.locator(".director-contact .cine-atmosphere__beam").first();
    await p.waitForFunction(()=>document.querySelector(".kw")?.hasAttribute("data-cine-playing"));
    if(await beam.evaluate(el=>getComputedStyle(el).animationName)!=="cine-lit")throw Error("Contact is missing the ambient beam");
    const initial=await beam.evaluate(el=>getComputedStyle(el).transform);
    await p.waitForFunction(value=>{const e=document.querySelector(".director-contact .cine-atmosphere__beam");return e&&getComputedStyle(e).transform!==value},initial);
    try {
      await p.getByRole("button",{name:"Pausar movimento",exact:true}).click();
      await p.waitForFunction(()=>document.querySelector(".kw")?.hasAttribute("data-cine-paused"));
      if(await beam.evaluate(el=>getComputedStyle(el).animationName)!=="none")throw Error("Contact beam kept playing");
    } finally {
      if(await p.getByRole("button",{name:"Retomar movimento",exact:true}).count())await p.getByRole("button",{name:"Retomar movimento",exact:true}).click();
      await p.evaluate(()=>localStorage.removeItem("kubo-motion"));
    }
  });
  for (const [city, layout] of [["sao-jose-dos-campos","tower"],["curitiba","folio"],["brasilia","stage"],["recife","spread"],["santos","ribbon"],["manaus","index"]]) {
    await stateCheck("/criacao-de-sites-"+city,"city-"+city+"-"+layout,async()=>{
      const shot=p.locator(".city-film[data-city='"+city+"'][data-layout='"+layout+"'] svg[data-art='"+city+"']").first();
      await shot.scrollIntoViewIfNeeded();
      await shot.waitFor({state:"visible"});
      await p.getByRole("button",{name:"Ver desenho",exact:true}).click();
      await p.waitForFunction(()=>getComputedStyle(document.querySelector(".city-film__shot svg")).opacity==="1");
      const optics=shot.locator(".city-film__optics");
      const initial=await optics.evaluate(el=>getComputedStyle(el).transform);
      await p.waitForFunction(value=>getComputedStyle(document.querySelector(".city-film__optics")).transform!==value,initial);
      if(await p.getByRole("navigation",{name:"Soluções para sua região"}).getByRole("link").count()!==3)throw Error("City has missing service links");
      if(city==="recife")await p.getByRole("button",{name:"Lançar uma oferta",exact:true}).click();
      if(city==="santos")await p.getByRole("button",{name:"Processo",exact:true}).click();
      if(city==="manaus")await p.getByText("Entrei por um anúncio",{exact:true}).click();
    });
  }
  await stateCheck("/","original-orbit",async()=>{
    const section=p.locator(".kubo-orbit");
    const spin=section.locator(".kubo-orbit__spin");
    await spin.scrollIntoViewIfNeeded();
    await p.waitForFunction(()=>document.querySelector(".kubo-orbit")?.getAttribute("data-frame-visible")==="true");
    const before=await spin.evaluate(el=>getComputedStyle(el).transform);
    await p.waitForFunction(value=>getComputedStyle(document.querySelector(".kubo-orbit__spin")).transform!==value,before);
    await section.getByRole("button",{name:/Aplicativos/}).click();
    if(await section.getByRole("link",{name:"Explorar Aplicativos"}).getAttribute("href")!=="/servicos/aplicativos")throw Error("Orbit service link is incorrect");
    try{
      await p.getByRole("button",{name:"Pausar movimento",exact:true}).click();
      await p.waitForFunction(()=>getComputedStyle(document.querySelector(".kubo-orbit__spin")).animationPlayState==="paused");
    } finally {
      if(await p.getByRole("button",{name:"Retomar movimento",exact:true}).count())await p.getByRole("button",{name:"Retomar movimento",exact:true}).click();
      await p.evaluate(()=>localStorage.removeItem("kubo-motion"));
    }
  });
  await stateCheck("/","process-art",async()=>{await p.getByRole("button",{name:"Direção criativa",exact:true}).click()});
  await stateCheck("/","process-quality",async()=>{await p.getByRole("button",{name:"Lançamento",exact:true}).click()});
  await stateCheck("/","principles",async()=>{await p.locator(".craft-nav button").nth(1).click()});
  await stateCheck("/portfolio/forma","case-mobile",async()=>{await p.getByRole("group",{name:"Formato da demonstração"}).getByRole("button",{name:"Mobile",exact:true}).click()});
  await stateCheck("/servicos","ads",async()=>{await p.getByRole("button",{name:/Gestão de Ads/}).click()});
  if(label==="mobile")await stateCheck("/","menu-open",async()=>{await p.getByRole("button",{name:"Menu",exact:true}).click()});
  await stateCheck("/","opening-forma",async()=>{await p.getByRole("button",{name:"02 Forma",exact:true}).click();await p.getByRole("link",{name:"Abrir case Forma",exact:true}).waitFor({state:"visible"});await p.locator("img.opening-cut__matte").evaluate(img=>img.decode());});
  await stateCheck("/servicos/sites-institucionais","editorial-architecture",async()=>{await p.locator("[data-service-chapter] button").nth(1).click();});
  await stateCheck("/servicos/landing-pages","editorial-sequence",async()=>{await p.locator("[data-service-chapter] button").nth(2).click();});
  await stateCheck("/servicos/anuncios","editorial-signal",async()=>{await p.locator("[data-service-chapter] button").nth(1).click();});
  await stateCheck("/servicos/aplicativos","editorial-system",async()=>{await p.locator("[data-service-chapter] summary").click();});
  await stateCheck("/servicos/loja-virtual","commerce-bag",async()=>{await p.locator(".commercial-spread").getByRole("button",{name:"Adicionar à sacola",exact:true}).click();});
  await stateCheck("/servicos/loja-virtual","commerce-delivery",async()=>{const stage=p.locator(".commercial-spread");await stage.getByRole("button",{name:"Adicionar à sacola",exact:true}).click();await stage.getByRole("button",{name:"Revisar entrega",exact:true}).click();});
  await stateCheck("/atendimento","directory-empty",async()=>{await p.getByRole("searchbox").fill("cidade-inexistente-qa");await p.getByRole("heading",{name:"Não encontrou sua cidade?"}).waitFor({state:"visible"});});
  await stateCheck("/faq","faq-expanded",async()=>{await p.locator("main summary").first().click();});
  await stateCheck("/contato","briefing-validation",async()=>{await p.locator("textarea[name=brief]").fill("   ");await p.getByRole("button",{name:/Abrir no WhatsApp/}).click();await p.getByRole("alert").waitFor({state:"visible"});});
  await stateCheck("/","opening-atlas",async()=>{await p.getByRole("button",{name:"03 Atlas",exact:true}).click();await p.getByRole("link",{name:"Abrir case Atlas",exact:true}).waitFor({state:"visible"});});

  await ctx.close();
  if(video){const from=await video.path();const file=out+"/navigation-"+label+".webm";await rename(from,file);results.recordings.push(file)}
 }
}finally{await browser.close();await writeFile(out+"/quality.json",JSON.stringify(results,null,2))}
for(const [label,flags] of [["mobile",[]],["desktop",["--preset=desktop"]]]){
 for(const path of ["/","/servicos","/portfolio","/contato"]){
  const name=(path==="/"?"home":path.slice(1))+"-"+label;
  const file=out+"/lighthouse-"+name+".json";
  const run=spawnSync("node",["node_modules/lighthouse/cli/index.js",base+path,"--quiet","--output=json","--output-path="+file,"--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage","--only-categories=performance,accessibility,best-practices,seo",...flags],{env:{...process.env,CHROME_PATH:chromium.executablePath()},encoding:"utf8",timeout:120000});
  if(run.status!==0){results.errors.push({path,viewport:label,message:String(run.error||run.stderr||run.status).slice(0,1000)});continue}
  try{const {readFile}=await import("node:fs/promises");const r=JSON.parse(await readFile(file,"utf8"));results.lighthouse.push({path,viewport:label,scores:Object.fromEntries(Object.entries(r.categories).map(([k,v])=>[k,Math.round((v.score??0)*100)])),LCP:r.audits["largest-contentful-paint"]?.numericValue,CLS:r.audits["cumulative-layout-shift"]?.numericValue,TBT:r.audits["total-blocking-time"]?.numericValue,INP:"not measured by navigation lab audit"})}catch(e){results.errors.push({path,viewport:label,message:String(e)})}
 }
}
await writeFile(out+"/quality.json",JSON.stringify(results,null,2));
const issues=results.accessibility.flatMap(r=>r.violations.map(v=>({route:r.route,viewport:r.viewport,id:v.id,impact:v.impact})));
console.log(JSON.stringify({accessibilityRuns:results.accessibility.length,issues,recordings:results.recordings,interactiveStates:results.interactiveStates,lighthouse:results.lighthouse,errors:results.errors},null,2));
if(results.errors.length||issues.some(v=>["critical","serious"].includes(v.impact)))process.exitCode=1;
