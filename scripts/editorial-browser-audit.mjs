import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
const base = process.env.BASE_URL || "http://127.0.0.1:4173";
const routes = ["/","/servicos","/portfolio","/sobre","/contato","/diagnostico","/faq","/atendimento","/manutencao","/servicos/sites-institucionais","/servicos/landing-pages","/servicos/aplicativos","/servicos/anuncios","/servicos/loja-virtual","/portfolio/mare","/portfolio/vereda","/portfolio/salvia","/guia/investimento-site-profissional","/criacao-de-sites-santos"];
await mkdir("audit-results",{recursive:true});
const browser = await chromium.launch({headless:true});
const results=[];
try {
 for (const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:740}]) {
  const context = await browser.newContext({viewport,reducedMotion:"reduce",deviceScaleFactor:1});
  const page = await context.newPage();
  // No real leads, tracking requests, or external messages are sent.
  await context.route("**/*",route=>route.request().url().startsWith(base+"/")?route.continue():route.abort());
  for(const path of routes){
   const errors=[];
   const onError=e=>errors.push(e.message);
   page.on("pageerror",onError);
   try {
    const response=await page.goto(base+path,{waitUntil:"domcontentloaded",timeout:25000});
    await page.locator("main").waitFor({state:"visible",timeout:12000});
    await page.evaluate(async()=>{await document.fonts.ready;for(const img of document.images) img.loading="eager";});
    await page.waitForFunction(()=>Array.from(document.images).every(img=>img.complete),null,{timeout:12000}).catch(()=>{});
    const layout=await page.evaluate(()=>({headings:[...document.querySelectorAll("main h1")].length,overflow:document.documentElement.scrollWidth-innerWidth,brokenImages:[...document.images].filter(img=>img.complete&&!img.naturalWidth&&img.getAttribute("src")).map(img=>img.getAttribute("src"))}));
    const name=(path==="/"?"home":path.slice(1).replaceAll("/","-"))+"-"+viewport.width;
    if(viewport.width!==320) await page.screenshot({path:"audit-results/"+name+".png",fullPage:true,animations:"disabled",timeout:20000});
    results.push({path,width:viewport.width,status:response?.status(),...layout,errors,pass:response?.ok()&&layout.headings===1&&layout.overflow<=2&&layout.brokenImages.length===0&&errors.length===0});
   }catch(e){results.push({path,width:viewport.width,pass:false,errors:[...errors,String(e)]})}
   finally{page.off("pageerror",onError)}
  }
  if(viewport.width===390){
   try{
    await page.goto(base+"/diagnostico");
    await page.getByRole("button",{name:/Ainda não tenho site/}).click();
    await page.getByRole("button",{name:/Criar um aplicativo ou sistema/}).click();
    await page.getByRole("button",{name:/Não Preciso apresentar/}).click();
    await page.getByRole("button",{name:/Não O contato/}).click();
    await page.getByRole("button",{name:/Posicionamento e imagem/}).click();
    const found=await page.getByRole("heading",{name:"Aplicativos",exact:true}).isVisible();
    results.push({flow:"diagnostico-app",pass:found});
    await page.goto(base+"/contato");
    await page.locator("select[name=topic]").selectOption({label:"Loja virtual"});
    await page.locator("textarea[name=brief]").fill("   ");
    await page.getByRole("button",{name:/Abrir no WhatsApp/}).click();
    results.push({flow:"briefing-whitespace-validation",pass:await page.getByRole("alert").isVisible()});
   }catch(e){results.push({flow:"mobile-interactions",pass:false,errors:[String(e)]})}
  }
  await context.close();
 }
}finally{await browser.close();await writeFile("audit-results/report.json",JSON.stringify(results,null,2));}
const failures=results.filter(x=>!x.pass);console.log(JSON.stringify({total:results.length,passed:results.length-failures.length,failures},null,2));if(failures.length)process.exitCode=1;
