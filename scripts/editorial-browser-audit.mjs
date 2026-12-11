import { chromium } from "playwright";
import { mkdir, writeFile, readFile } from "node:fs/promises";
const base = process.env.BASE_URL || "http://127.0.0.1:4173";
const routes = ["/","/servicos","/portfolio","/sobre","/contato","/diagnostico","/faq","/atendimento","/manutencao","/servicos/sites-institucionais","/servicos/landing-pages","/servicos/aplicativos","/servicos/anuncios","/servicos/loja-virtual","/portfolio/mare","/portfolio/vereda","/portfolio/salvia","/guia/investimento-site-profissional"];
const citySource = await readFile("src/data/cidades.ts", "utf8");
const cities = [...citySource.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map(m=>"/criacao-de-sites-"+m[1]);
routes.push(...cities);
await mkdir("audit-results",{recursive:true});
const browser = await chromium.launch({headless:true});
const results=[];
try {
 for (const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:740},{width:375,height:812},{width:430,height:932},{width:768,height:1024},{width:1024,height:768},{width:1280,height:800},{width:1920,height:1080},{width:2560,height:1440},{width:3840,height:2160}]) {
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
    const layout=await page.evaluate(()=>({headings:[...document.querySelectorAll("main h1")].length,overflow:document.documentElement.scrollWidth-innerWidth,brokenImages:[...document.images].filter(img=>(!img.complete||!img.naturalWidth)&&img.getAttribute("src")).map(img=>img.getAttribute("src"))}));
    const name=(path==="/"?"home":path.slice(1).replaceAll("/","-"))+"-"+viewport.width;
    if(([390,1440].includes(viewport.width) && (!path.startsWith("/criacao-de-sites-") || path.endsWith("-santos"))) || (path==="/" && viewport.width!==320)) await page.screenshot({path:"audit-results/"+name+".png",fullPage:true,animations:"disabled",timeout:20000});
    results.push({path,width:viewport.width,status:response?.status(),...layout,errors,pass:response?.ok()&&layout.headings===1&&layout.overflow<=2&&layout.brokenImages.length===0&&errors.length===0});
   }catch(e){results.push({path,width:viewport.width,pass:false,errors:[...errors,String(e)]})}
   finally{page.off("pageerror",onError)}
  }
  if([320,390,1440].includes(viewport.width)){
   const check=async(name,path,fn)=>{
    try{
     await page.goto(base+path,{waitUntil:"domcontentloaded"});
     const pass=await fn();
     if(!pass) throw new Error("Assertion returned false");
     results.push({flow:name,width:viewport.width,pass:true});
    }catch(e){
     const diagnostics=await page.locator(".craft-caption, .craft-label").evaluateAll(nodes=>nodes.map(n=>({text:n.textContent,display:getComputedStyle(n).display,visibility:getComputedStyle(n).visibility,rect:n.getBoundingClientRect().toJSON()}))).catch(()=>[]);
     results.push({flow:name,width:viewport.width,pass:false,errors:[String(e)],diagnostics});
     await page.screenshot({path:"audit-results/failed-"+name+"-"+viewport.width+".png",fullPage:true,timeout:15000}).catch(()=>{});
    }
   };
   await check("hero-project-switch","/",async()=>{
    await page.getByRole("button",{name:"02 Maré",exact:true}).click();
    return await page.getByRole("link",{name:"Abrir case Maré",exact:true}).isVisible();
   });
   if(viewport.width<768){
    await check("mobile-menu-open","/",async()=>{
     await page.getByRole("button",{name:"Menu",exact:true}).click();
     return await page.getByRole("dialog",{name:"Navegação"}).isVisible();
    });
    await check("mobile-menu-close","/",async()=>{
     await page.getByRole("button",{name:"Menu",exact:true}).click();
     const menu=page.getByRole("dialog",{name:"Navegação"});
     await page.keyboard.press("Escape");
     await menu.waitFor({state:"hidden"});
     return !(await menu.isVisible());
    });
   }
   await check("studio-principles","/",async()=>{
    const labels=["01 / Direção visual","02 / Experiência","03 / Estratégia"];
    for(const index of [1,2,0]){
     const principle=page.locator(".craft-nav button").nth(index);
     await principle.click();
     const caption=page.locator(".craft-caption .craft-label").filter({hasText:labels[index]});
     await caption.waitFor({state:"visible",timeout:5000});
     await caption.scrollIntoViewIfNeeded();
     if(await caption.textContent()!==labels[index]||await principle.getAttribute("aria-pressed")!=="true") return false;
    }
    return true;
   });
   await check("capability-switch","/servicos",async()=>{
    await page.getByRole("button",{name:/Gestão de Ads/}).click();
    const link=page.getByRole("link",{name:"Explorar serviço",exact:true});
    await link.waitFor({state:"visible"});
    return await link.getAttribute("href")==="/servicos/anuncios";
   });
   await check("service-demo-mobile","/servicos/sites-institucionais",async()=>{
    await page.getByRole("button",{name:"Mobile",exact:true}).click();
    return await page.locator(".demo-room").getAttribute("data-mode")==="2";
   });
   await check("case-gallery-keyboard","/portfolio/vereda",async()=>{
    await page.getByRole("button",{name:/Ampliar Abertura da residência/}).click();
    const reader=page.getByRole("dialog",{name:"Telas de Vereda"});
    await page.keyboard.press("ArrowRight");
    const pass=await reader.getByText("Fachada no celular",{exact:true}).isVisible();
    await page.keyboard.press("Escape");
    await reader.waitFor({state:"hidden"});
    return pass;
   });
   await check("city-directory","/atendimento",async()=>{
    await page.getByRole("searchbox").fill("Santos");
    return await page.locator(".directory").getByRole("link",{name:/Santos/}).count()===1;
   });
   await check("faq-expansion","/faq",async()=>{
    await page.locator("main details summary").first().click();
    return await page.locator("main details").first().getAttribute("open")!==null;
   });
   await check("diagnostico-app","/diagnostico",async()=>{
    await page.getByRole("button",{name:/Ainda não tenho site/}).click();
    await page.getByRole("button",{name:/Criar um aplicativo ou sistema/}).click();
    await page.getByRole("button",{name:/^Não.*apresentar/i}).click();
    await page.getByRole("button",{name:/^Não.*contato/i}).click();
    await page.getByRole("button",{name:/Posicionamento e imagem/}).click();
    return await page.getByRole("heading",{name:"Aplicativos",exact:true}).isVisible();
   });
   await check("briefing-whitespace-validation","/contato",async()=>{
    await page.locator("select[name=topic]").selectOption({label:"Loja virtual"});
    await page.locator("textarea[name=brief]").fill("   ");
    await page.getByRole("button",{name:/Abrir no WhatsApp/}).click();
    return await page.getByRole("alert").isVisible();
   });
  }
  await context.close();
 }
}finally{await browser.close();await writeFile("audit-results/report.json",JSON.stringify(results,null,2));}
const failures=results.filter(x=>!x.pass);console.log(JSON.stringify({total:results.length,passed:results.length-failures.length,failures},null,2));if(failures.length)process.exitCode=1;
