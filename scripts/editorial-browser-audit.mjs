import { chromium } from "playwright";
import { mkdir, writeFile, readFile } from "node:fs/promises";
const base = process.env.BASE_URL || "http://127.0.0.1:4173";
const routes = ["/","/servicos","/portfolio","/sobre","/contato","/diagnostico","/faq","/atendimento","/manutencao","/servicos/sites-institucionais","/servicos/landing-pages","/servicos/aplicativos","/servicos/anuncios","/servicos/loja-virtual","/portfolio/nexo","/portfolio/forma","/portfolio/atlas","/guia/investimento-site-profissional"];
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
  if(viewport.width===390){
   try{
    await page.goto(base+"/");
    await page.getByRole("button",{name:"02 Forma",exact:true}).click();
    results.push({flow:"hero-project-switch",pass:await page.getByRole("link",{name:"Abrir case Forma",exact:true}).isVisible()});
    await page.getByRole("button",{name:"Menu",exact:true}).click();
    const menu=page.getByRole("dialog",{name:"Navegação"});
    results.push({flow:"mobile-menu-open",pass:await menu.isVisible()});
    await page.keyboard.press("Escape");
    results.push({flow:"mobile-menu-close",pass:!(await menu.isVisible())});
    const principle=page.locator(".craft-nav button").nth(1);
    await principle.click();
    await page.locator(".craft-caption .craft-label").waitFor({state:"visible",timeout:5000});
    if((await page.locator(".craft-caption .craft-label").textContent())!=="02 / Experiência")throw new Error("Principle caption did not change");
    results.push({flow:"studio-principles",pass:await principle.getAttribute("aria-pressed")==="true"});
    await page.getByRole("button",{name:"Desenvolvimento",exact:true}).click();
    results.push({flow:"process-development",pass:await page.locator(".process-proof").getByText("Da informação à decisão.",{exact:true}).isVisible()});
    await page.goto(base+"/servicos");
    await page.getByRole("button",{name:/Gestão de Ads/}).click();
    await page.getByRole("link",{name:"Explorar serviço",exact:true}).waitFor({state:"visible"});
    results.push({flow:"capability-switch",pass:await page.getByRole("link",{name:"Explorar serviço",exact:true}).getAttribute("href")==="/servicos/anuncios"});
    await page.goto(base+"/servicos/sites-institucionais");
    await page.getByRole("button",{name:"Mobile",exact:true}).click();
    results.push({flow:"service-demo-mobile",pass:await page.locator(".demo-room").getAttribute("data-mode")==="2"});
    await page.goto(base+"/portfolio/forma");
    await page.getByRole("group",{name:"Escolher tela"}).getByRole("button",{name:"Detalhes",exact:true}).click();
    results.push({flow:"case-interface-switch",pass:await page.locator(".case-interface-review .concept-mode-1").isVisible()});
    await page.locator(".case-interactive").getByRole("button",{name:"Selecionar peça"}).click();
    results.push({flow:"concept-commerce",pass:await page.locator(".case-interactive").getByText("1 ITEM NA SELEÇÃO").isVisible()});
    await page.goto(base+"/atendimento");
    await page.getByRole("searchbox").fill("Santos");
    results.push({flow:"city-directory",pass:await page.locator(".directory").getByRole("link",{name:/Santos/}).count()===1});
    await page.goto(base+"/faq");
    await page.locator("main details summary").first().click();
    results.push({flow:"faq-expansion",pass:await page.locator("main details").first().getAttribute("open")!==null});
    await page.goto(base+"/diagnostico");
    await page.getByRole("button",{name:/Ainda não tenho site/}).click();
    await page.getByRole("button",{name:/Criar um aplicativo ou sistema/}).click();
    await page.getByRole("button",{name:/^Não.*apresentar/i}).click();
    await page.getByRole("button",{name:/^Não.*contato/i}).click();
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
