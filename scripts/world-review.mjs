import {chromium} from "playwright";
import axe from "axe-core";
import {mkdir,readFile,writeFile} from "node:fs/promises";
const base=process.env.BASE_URL||"http://127.0.0.1:4173";
const output=process.env.WORLD_AUDIT_OUTPUT||"audit-results/world";
const slugList=["casa-vereda","aurea-horlogerie","pulsar-ai","velox-performance","orbita-fintech","noma-botanicals","dra-clara-monteiro"];
const cities=[...(await readFile("src/data/cidades.ts","utf8")).matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map(x=>"/criacao-de-sites-"+x[1]);
const routes=["/","/sobre","/servicos","/portfolio","/contato","/faq","/diagnostico","/atendimento","/manutencao","/guia/investimento-site-profissional","/servicos/sites-institucionais","/servicos/landing-pages","/servicos/aplicativos","/servicos/anuncios","/servicos/loja-virtual","/portfolio/nexo","/portfolio/forma","/portfolio/atlas",...slugList.map(x=>"/portfolio/"+x),...cities];
const paths=[...routes,...slugList.map(x=>"/portfolio/"+x+"?demo=1"),"/pagina-ausente-qa"];
const launch={headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:process.env.CHROMIUM_SINGLE_PROCESS?["--single-process","--no-zygote","--enable-webgl","--enable-unsafe-swiftshader"]:[]};
const result={routes:[],flows:[]};
await mkdir(output,{recursive:true});
const record=async()=>writeFile(output+"/results.json",JSON.stringify(result,null,2));
const widths=process.env.WORLD_WIDTHS?process.env.WORLD_WIDTHS.split(",").map(Number):[390,1440,320,430,768,1024,1920,2560];
for(const width of widths){
 const browser=await chromium.launch(launch);
 try{
  const page=await browser.newPage({viewport:{width,height:width<740?844:900},reducedMotion:"reduce",hasTouch:width<740});
  page.setDefaultTimeout(8000);
  await page.route("**/*",r=>r.request().url().startsWith(base+"/")?r.continue():r.abort());
  const go=async path=>{const res=await page.goto(base+path,{waitUntil:"domcontentloaded",timeout:15000});await page.locator("main h1").first().waitFor({timeout:8500});return res;};
  for(const path of paths){
   const errors=[];const onErr=e=>errors.push(e.message);const bad=[];
   const onNet=r=>{if(r.status()>=400&&r.url().startsWith(base+"/"))bad.push([r.status(),r.url()]);};
   page.on("pageerror",onErr);page.on("response",onNet);
   try{
    const res=await go(path);
    await page.evaluate(async()=>{await document.fonts.ready;for(const im of document.images)im.loading="eager";});
    await page.waitForFunction(()=>[...document.images].every(im=>im.complete),null,{timeout:2500}).catch(()=>{});
    const info=await page.evaluate(()=>({h1:document.querySelectorAll("main h1").length,overflow:document.documentElement.scrollWidth-innerWidth,broken:[...document.images].filter(im=>im.getAttribute("src")&&(!im.complete||!im.naturalWidth)).map(im=>im.getAttribute("src"))}));
    if(info.h1!==1||info.overflow>2||info.broken.length||(!(res?.ok())&&!path.endsWith("-qa"))||bad.length)errors.push(JSON.stringify({info,bad,status:res?.status()}));
    if([390,1440].includes(width)){
     const name=path==="/"?"home":path.slice(1).replaceAll("/","-").replace("?demo=1","-demo");
     await page.screenshot({path:output+"/"+name+"-"+width+".jpg",type:"jpeg",quality:70,fullPage:true,animations:"disabled",timeout:10000});
     if(width===390||path.includes("?demo")){
      await page.evaluate(axe.source);
      const issues=await page.evaluate(async()=> (await globalThis.axe.run()).violations.filter(x=>["critical","serious"].includes(x.impact)).map(x=>[x.id,x.nodes.map(n=>n.target)]));
      if(issues.length)errors.push(JSON.stringify(issues));
     }
    }
   }catch(e){errors.push(String(e));}finally{page.off("pageerror",onErr);page.off("response",onNet);}
   result.routes.push({path,width,errors});
  }
  const test=async(name,fn)=>{try{await fn();result.flows.push({name,width,pass:true});}catch(e){result.flows.push({name,width,error:String(e)});}};
  if([390,1440].includes(width)){
   await test("pavilion lens and controls",async()=>{await go("/");await page.getByRole("button",{name:"Reflexo",exact:true}).click();if(!await page.getByText(/Plano baixo/).isVisible())throw Error("no reflection take");await page.getByRole("button",{name:"Explorar a luz",exact:true}).click();const slider=page.getByRole("slider",{name:"Posição da iluminação"});await slider.focus();await page.keyboard.press("End");if(await slider.inputValue()!=="100")throw Error("no slider interaction");await page.getByRole("button",{name:"Fechar luz",exact:true}).click();if(await slider.isVisible())throw Error("slider stays open");});
   for(const [i,slug] of slugList.entries())await test("case → "+slug+" → independent demo",async()=>{
    await go("/portfolio/"+slug);await page.getByRole("link",{name:"Abrir protótipo",exact:true}).click();
    await page.locator("main h1").waitFor({timeout:8500});if(!page.url().endsWith("?demo=1"))throw Error("demo route mismatch");
    if(i===0){const group=page.getByRole("group",{name:"Escolher ambiente"});const btn=group.getByRole("button",{name:/Sala/});await btn.click();if(await btn.getAttribute("aria-pressed")!=="true")throw Error("plan changes");}
    if(i===1){const b=page.getByRole("button",{name:"Movimento",exact:true});await b.click();if(await b.getAttribute("aria-pressed")!=="true")throw Error("watch did not turn");}
    if(i===2){await page.getByRole("group",{name:"Escolha um cenário"}).getByRole("button").nth(1).click();await page.getByRole("button",{name:"Executar simulação",exact:true}).click();await page.waitForTimeout(1300);await page.getByRole("button",{name:/registro/i}).click();}
    if(i===3){await page.getByRole("button",{name:/Aumentar tempo-alvo/}).click();await page.getByRole("button",{name:"Ver parciais",exact:false}).click();if(!await page.locator("#vx-splits-table").isVisible())throw Error("splits missing");}
    if(i===4){await page.getByRole("button",{name:/Custo extra/}).click();if(!await page.getByRole("img",{name:/15\.700/}).isVisible())throw Error("wrong scenario");}
    if(i===5){await page.getByRole("button",{name:/Adicionar à seleção/}).click();await page.getByRole("button",{name:/Amostras 1/}).click();if(!await page.getByRole("dialog").isVisible())throw Error("drawer");await page.keyboard.press("Escape");}
    if(i===6){await page.getByRole("button",{name:"Presencial",exact:true}).click();await page.getByRole("button",{name:"14:30",exact:true}).click();await page.getByRole("button",{name:"Revisar escolha",exact:true}).click();if(!await page.getByText("Nenhum agendamento foi realizado.").isVisible())throw Error("local review missing");}
   });
  }
 }finally{await browser.close().catch(()=>{});}
 await record();
 console.log("width",width,"routes",result.routes.filter(r=>r.width===width).length,"issues",result.routes.filter(r=>r.width===width&&r.errors.length).length,"flow errors",result.flows.filter(r=>r.width===width&&!r.pass));
}
if(result.routes.some(x=>x.errors.length)||result.flows.some(x=>!x.pass))process.exitCode=1;
