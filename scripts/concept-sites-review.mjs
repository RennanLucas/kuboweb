import {chromium} from "playwright";
import axe from "axe-core";
import {mkdir,writeFile} from "node:fs/promises";
const base=process.env.BASE_URL||"http://127.0.0.1:4173";
const output=process.env.CONCEPT_AUDIT_OUTPUT||"audit-results/concept-sites";
const allSites=[
 ["casa-vereda",["inicio","projetos","residencia","estudio"]],
 ["aurea-horlogerie",["inicio","colecao","meridian","manufatura"]],
 ["pulsar-ai",["inicio","plataforma","fluxos","console"]],
 ["velox-performance",["inicio","programas","corrida","laboratorio"]],
 ["orbita-fintech",["inicio","produto","cenarios","simulador"]],
 ["noma-botanicals",["inicio","colecao","perfume","atelier"]],
 ["dra-clara-monteiro",["inicio","atendimento","consultorio","agendar"]],
];
const sites=process.env.CONCEPT_SLUGS?allSites.filter(([slug])=>process.env.CONCEPT_SLUGS.split(",").includes(slug)):allSites;
const widths=process.env.CONCEPT_WIDTHS?.split(",").map(Number)||[390,1440,320,430,768,1024,1920,2560];
const summary={routes:[],navigation:[],interactions:[]};
const launch={headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:process.env.CHROMIUM_SINGLE_PROCESS?["--single-process","--no-zygote"]:[]};
await mkdir(output,{recursive:true});
for(const width of widths){
 const b=await chromium.launch(launch);
 try{
  const p=await b.newPage({viewport:{width,height:width<740?844:900},reducedMotion:"reduce",hasTouch:width<740});
  await p.route("**/*",r=>r.request().url().startsWith(base+"/")?r.continue():r.abort());
  p.setDefaultTimeout(3800);
  const go=async url=>{const r=await p.goto(base+url,{waitUntil:"domcontentloaded",timeout:12000});await p.locator("main h1").first().waitFor({timeout:8000});return r;};
  for(const [slug,pages] of sites){
   const root="/portfolio/"+slug+"/site";
   for(const page of pages){
    const errors=[],net=[];const err=e=>errors.push(e.message);const fail=r=>{if(r.status()>=400&&r.url().startsWith(base+"/"))net.push([r.status(),r.url()]);};
    p.on("pageerror",err);p.on("response",fail);
    try{
     const res=await go(root+"/"+page);
     await p.evaluate(async()=>{await document.fonts.ready;for(const img of document.images)img.loading="eager";});
     await p.waitForFunction(()=>Array.from(document.images).every(i=>i.complete),null,{timeout:2500}).catch(()=>{});
     const state=await p.evaluate(()=>({main:document.querySelectorAll("main").length,h1:document.querySelectorAll("main h1").length,overflow:document.documentElement.scrollWidth-innerWidth,broken:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute("src")),noindex:!![...document.querySelectorAll("meta[name=robots]")].find(m=>m.content.includes("noindex"))}));
     if(!res?.ok()||state.main!==1||state.h1!==1||state.overflow>2||state.broken.length||!state.noindex||net.length)errors.push(JSON.stringify({state,net,status:res?.status()}));
     const badLinks=await p.locator("main a[href],header a[href],footer a[href]").evaluateAll(links=>links.map(x=>x.getAttribute("href")).filter(a=>a&&a.startsWith("/portfolio/")&&a.includes("/site/")));
     for(const l of badLinks){const u=new URL(l,base);if(!pages.some(chapter=>u.pathname===root+"/"+chapter))errors.push("Unknown internal URL: "+l);}
     if(width===390||width===1440){
      await p.screenshot({path:output+"/"+slug+"-"+page+"-"+width+".jpg",type:"jpeg",quality:74,fullPage:true,animations:"disabled",timeout:9500});
      if(width===390){
       await p.evaluate(axe.source);
       const issues=await p.evaluate(async()=> (await globalThis.axe.run()).violations.filter(x=>["critical","serious"].includes(x.impact)).map(x=>[x.id,x.nodes.map(n=>n.target)]));
       if(issues.length)errors.push(JSON.stringify(issues));
      }
     }
    }catch(e){errors.push(String(e));}finally{p.off("pageerror",err);p.off("response",fail);}
    summary.routes.push({slug,page,width,errors});
   }
   if(width===390||width===1440){
    const errors=[];
    try{
     await go(root+"/inicio");
     for(const page of pages.slice(1)){
      const visible=p.locator("a[href^='"+root+"/"+page+"']").filter({visible:true}).first();
      await visible.click();
      await p.waitForURL(url=>url.pathname===root+"/"+page);
      await p.locator("main h1").first().waitFor({timeout:7500});
     }
    }catch(e){errors.push(String(e));}
    summary.navigation.push({slug,width,errors});
   }
  }
  if(width===390||width===1440){
   async function test(name,run){if(process.env.CONCEPT_SLUGS&&!sites.some(([slug])=>name.toLowerCase().startsWith(slug.split("-")[0])))return;try{await run();summary.interactions.push({name,width,pass:true});}catch(e){summary.interactions.push({name,width,error:String(e)});}}
   await test("Casa Vereda, primeiro clique na planta",async()=>{
    await go("/portfolio/casa-vereda/site/inicio");
    const frame=p.locator("#cv-walk-frame");const before=await frame.getAttribute("data-frame");
    await p.getByRole("group",{name:/Pontos da planta/}).getByRole("button").nth(1).click();
    if(before===await frame.getAttribute("data-frame"))throw Error("A vista não acompanhou a planta");
   });
   await test("Aurea, primeira inspeção sem WebGL",async()=>{
    await go("/portfolio/aurea-horlogerie/site/inicio");
    const stage=p.locator(".ar3-loupe");const initial=await stage.getAttribute("data-station");
    await p.getByRole("group",{name:"Vistas do Meridian"}).getByRole("button").last().click();
    if(initial===await stage.getAttribute("data-station")||!await stage.locator("img").isVisible())throw Error("A vista não mudou");
   });
   await test("Pulsar, executar uma etapa na abertura",async()=>{
    await go("/portfolio/pulsar-ai/site/inicio");const run=p.getByRole("button",{name:/Executar (primeira|próxima) etapa/});
    const state=p.locator(".plr-desk-state");const before=await state.textContent();await run.click();if(before===await state.textContent())throw Error("A etapa não avançou");
   });
   await test("Velox, primeiro trecho da prova",async()=>{
    await go("/portfolio/velox-performance/site/inicio");const result=p.locator(".vr-split-result");const before=await result.textContent();
    await p.getByRole("group",{name:"Trecho da prova"}).getByRole("button").last().click();
    if(before===await result.textContent())throw Error("Trecho não alterou o parcial");
   });
   await test("Órbita, mudar semana do cenário na abertura",async()=>{
    await go("/portfolio/orbita-fintech/site/inicio");
    const result=p.locator(".ob3-counter");const before=await result.textContent();
    const slider=p.getByRole("slider",{name:"Semana em foco"});await slider.focus();await p.keyboard.press("Home");
    if(before===await result.textContent())throw Error("Leitura mensal não acompanhou a semana");
   });
   await test("Noma, retrato e link do acorde selecionado",async()=>{
    await go("/portfolio/noma-botanicals/site/inicio");
    const before=await p.locator("#nmb-plate").getAttribute("data-note");
    await p.getByRole("group",{name:"Índice de matérias"}).getByRole("button").nth(1).click();
    const next=await p.locator("#nmb-plate").getAttribute("data-note");
    const link=p.getByRole("link",{name:/Conhecer o perfume/}).first();
    if(before===next||!(await link.getAttribute("href"))?.endsWith("?acorde="+next))throw Error("Acorde e destino divergentes");
   });
   await test("Clara, formato escolhido passa para os horários",async()=>{
    await go("/portfolio/dra-clara-monteiro/site/inicio");
    await p.getByRole("button",{name:/Como escolho a hora/}).click();
    await p.getByRole("group",{name:"Escolher formato para ver horários"}).getByRole("button",{name:"Por vídeo",exact:true}).click();
    await p.getByRole("link",{name:/Ver horários de exemplo/}).first().click();
    await p.waitForURL(/formato=online/);
    if(await p.getByRole("group",{name:"Formato da visita"}).getByRole("button",{name:"Por vídeo",exact:true}).getAttribute("aria-pressed")!=="true")throw Error("Escolha não chegou ao horário");
   });
   await test("Casa Vereda, projeto e galeria",async()=>{
    await go("/portfolio/casa-vereda/site/residencia");
    const options=p.locator("main button[aria-pressed]");
    if(await options.count()<2)throw Error("Missing gallery controls");
    const button=options.nth(1);await button.click();if(await button.getAttribute("aria-pressed")!=="true")throw Error("Gallery did not switch");
   });
   await test("Aurea, inspeção de materiais",async()=>{
    await go("/portfolio/aurea-horlogerie/site/meridian");const b=p.getByRole("group",{name:"Vistas do Meridian"}).getByRole("button").nth(1);await b.click();if(await b.getAttribute("aria-pressed")!=="true")throw Error("Material state did not switch");
   });
   await test("Pulsar, seletor de fluxo e console",async()=>{
    await go("/portfolio/pulsar-ai/site/fluxos");const b=p.locator("main a[href*='/console?']").first();await b.click();await p.waitForURL(/\/console\?fluxo=/);await p.locator("main h1").waitFor();
    const executable=p.getByRole("button",{name:/^(executar|iniciar)/i}).first();await executable.click();
   });
   await test("Velox, ajuste de ritmo",async()=>{
    await go("/portfolio/velox-performance/site/laboratorio");const up=p.getByRole("button",{name:"Aumentar um minuto",exact:true});const out=p.locator("output").first();const before=await out.textContent();await up.click();if(before===await out.textContent())throw Error("Pace did not update");
   });
   await test("Órbita, premissa do cenário",async()=>{
    await go("/portfolio/orbita-fintech/site/simulador");const slider=p.getByRole("slider").first();const before=await slider.inputValue();await slider.focus();await p.keyboard.press("ArrowRight");if(before===await slider.inputValue())throw Error("Scenario premise did not update");
   });
   await test("Noma, seleção de amostras",async()=>{
    await go("/portfolio/noma-botanicals/site/perfume");const add=p.getByRole("button",{name:/Guardar na seleção/}).first();await add.click();await p.getByRole("button",{name:/Seleção.*1|Amostras.*1/}).first().click();const dialog=p.getByRole("dialog");await dialog.waitFor();await p.keyboard.press("Escape");await dialog.waitFor({state:"hidden"});
   });
   await test("Clara, revisão de horário local",async()=>{
    await go("/portfolio/dra-clara-monteiro/site/agendar");await p.getByRole("button",{name:"Por vídeo",exact:true}).click();
    await p.getByRole("button",{name:"09:30",exact:true}).click();
    await p.getByRole("button",{name:"Revisar escolha",exact:true}).click();
    await p.getByText(/Nenhum agendamento foi realizado/).waitFor();
   });
  }
 }finally{await b.close().catch(()=>{});}
 await writeFile(output+"/result.json",JSON.stringify(summary,null,2));
 console.log(width,summary.routes.filter(x=>x.width===width).length,summary.routes.filter(x=>x.width===width&&x.errors.length),summary.navigation.filter(x=>x.width===width&&x.errors.length),summary.interactions.filter(x=>x.width===width&&!x.pass));
}
if(summary.routes.some(x=>x.errors.length)||summary.navigation.some(x=>x.errors.length)||summary.interactions.some(x=>!x.pass))process.exitCode=1;
