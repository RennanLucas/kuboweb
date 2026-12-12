import { chromium } from "playwright";
import { mkdir, writeFile, readFile } from "node:fs/promises";
const base = process.env.BASE_URL || "http://127.0.0.1:4173";
const routes = ["/","/servicos","/portfolio","/sobre","/contato","/diagnostico","/faq","/atendimento","/manutencao","/servicos/sites-institucionais","/servicos/landing-pages","/servicos/aplicativos","/servicos/anuncios","/servicos/loja-virtual","/portfolio/nexo","/portfolio/forma","/portfolio/atlas","/guia/investimento-site-profissional"];
const citySource = await readFile("src/data/cidades.ts", "utf8");
const cities = [...citySource.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map(m=>"/criacao-de-sites-"+m[1]);
routes.push(...cities);
await mkdir("audit-results",{recursive:true});
const browser = await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH || undefined});
const results=[];
try {
 for (const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:740},{width:375,height:812},{width:430,height:932},{width:768,height:1024},{width:1024,height:768},{width:1280,height:800},{width:1920,height:1080},{width:2560,height:1440},{width:3840,height:2160}]) {
  const context = await browser.newContext({viewport,reducedMotion:"reduce",deviceScaleFactor:1,hasTouch:viewport.width <= 430});
  const page = await context.newPage();
  const cityIdentities={title:new Set(),stages:new Set(),story:new Set(),brief:new Set()};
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
    if(cities.includes(path)){
     const expected=path.replace("/criacao-de-sites-","");
     const edition=page.locator(".city-film");
     const art=edition.locator("figure[data-prototype]");
     const [slug,rendered,title,stages,story,brief,reduced]=await Promise.all([
      edition.getAttribute("data-city"),art.getAttribute("data-prototype"),
      art.locator(".prototype-title").textContent(),art.locator(".prototype-stages").textContent(),
      edition.getByRole("heading",{level:2}).textContent(),edition.locator(".city-film__logline").textContent(),
      art.locator(".prototype-view").evaluate(node=>getComputedStyle(node).animationName==="none"),
     ]);
     if(slug!==expected||rendered!==expected||!title||!stages||!story||!brief||!reduced)throw Error("City has no independent static/reduced composition: "+expected);
     for(const [key,value] of Object.entries({title,stages,story,brief})){
      if(cityIdentities[key].has(value))throw Error("Reused city "+key+": "+expected);
      cityIdentities[key].add(value);
     }
    }
    const name=(path==="/"?"home":path.slice(1).replaceAll("/","-"))+"-"+viewport.width;
    if([390,768,1440].includes(viewport.width) || (path==="/" && viewport.width!==320)) await page.screenshot({path:"audit-results/"+name+".png",fullPage:true,animations:"disabled",timeout:20000});
    results.push({path,width:viewport.width,status:response?.status(),...layout,errors,pass:response?.ok()&&layout.headings===1&&layout.overflow<=2&&layout.brokenImages.length===0&&errors.length===0});
   }catch(e){results.push({path,width:viewport.width,pass:false,errors:[...errors,String(e)]})}
   finally{page.off("pageerror",onError)}
  }
  if([320,390,768,1440].includes(viewport.width)){
   const check=async(name,path,fn)=>{
    try{await page.goto(base+path,{waitUntil:"domcontentloaded"});if(!await fn())throw new Error("Assertion failed");results.push({flow:name,width:viewport.width,pass:true});}
    catch(e){results.push({flow:name,width:viewport.width,pass:false,errors:[String(e)]});await page.screenshot({path:"audit-results/failed-"+name+"-"+viewport.width+".png",fullPage:true,timeout:15000}).catch(()=>{});}
   };
   await check("illustrated-commerce","/servicos/loja-virtual",async()=>{
    const plate=page.locator(".edition-cover .cinema-plate");
    return await plate.isVisible() && await plate.locator("text > g").count()===0 && (await plate.textContent()).includes("CATÁLOGO / COMPRA");
   });
   await check("recife-director-path","/criacao-de-sites-recife",async()=>{
    const route=page.locator(".city-recife-route");
    await route.getByRole("button",{name:"Lançar uma oferta",exact:true}).click();
    if(!await route.getByText("Vi um anúncio",{exact:true}).isVisible())return false;
    await route.getByRole("button",{name:"Ajustar uma campanha",exact:true}).click();
    return await route.getByText("Cliquei numa promessa",{exact:true}).isVisible() &&
      await route.getByRole("button",{name:"Ajustar uma campanha",exact:true}).getAttribute("aria-pressed")==="true";
   });
   await check("santos-work-sequence","/criacao-de-sites-santos",async()=>{
    const deck=page.locator(".city-santos-deck");
    await deck.getByRole("button",{name:"Processo",exact:true}).click();
    if(!await deck.getByText("Mostre o que havia para resolver.",{exact:true}).isVisible())return false;
    await deck.getByRole("button",{name:"Contato",exact:true}).click();
    return await deck.getByText("Deixe a próxima ação já no cais.",{exact:true}).isVisible();
   });
   await check("manaus-two-doors","/criacao-de-sites-manaus",async()=>{
    const contrast=page.locator(".city-manaus-fork");
    await contrast.getByText("Entrei por um anúncio",{exact:true}).click();
    return await contrast.getByText("Comece na oferta que levou a pessoa até lá.",{exact:false}).isVisible();
   });
   await check("commerce-vitrine-sacola-entrega","/servicos/loja-virtual",async()=>{
    const demo=page.locator(".commercial-spread");
    await demo.getByRole("button",{name:"Entrega",exact:true}).click();
    if(!await demo.getByText("Adicione um item para ver o resumo da entrega.").isVisible())return false;
    await demo.getByRole("button",{name:"Ver vitrine",exact:true}).click();
    await demo.getByLabel("Acabamento para a demonstração").selectOption("Carvalho");
    await demo.getByRole("button",{name:"Adicionar à sacola",exact:true}).click();
    await demo.getByRole("button",{name:"Aumentar quantidade",exact:true}).click();
    await demo.getByRole("button",{name:"Revisar entrega",exact:true}).click();
    if(!await demo.getByText("2 × Poltrona F–01 · Carvalho",{exact:true}).isVisible() || !await demo.getByRole("heading",{name:"Antes de finalizar"}).evaluate(node=>node===document.activeElement))return false;
    await demo.getByRole("button",{name:"Voltar à sacola",exact:true}).click();
    await demo.getByRole("button",{name:"Diminuir quantidade",exact:true}).click();
    await demo.getByRole("button",{name:"Diminuir quantidade",exact:true}).click();
    return await demo.getByText("Sua sacola está vazia.",{exact:true}).isVisible();
   });
   await check("care-read-and-brief","/manutencao",async()=>{
    const timeline=page.locator(".care-timeline");
    if(await timeline.getByRole("listitem").count()!==3)return false;
    await page.getByRole("link",{name:/Solicitar proposta/}).click();
    return await page.locator("footer select[name=topic]").inputValue()==="Manutenção" && await page.getByRole("heading",{name:/Vamos cuidar do seu site/}).isVisible();
   });
   await check("motion-reduction-stays-off","/",async()=>{
    return !await page.locator(".kw-film-rail").isVisible() && await page.locator(".kw").getAttribute("data-frame-motion")===null;
   });
   await check("cinema-access-reduced-motion","/criacao-de-sites-santos",async()=>{
    const cover=page.locator(".city-film__opening");
    const artwork=cover.locator("figure[data-prototype='santos']");
    return await artwork.isVisible() &&
      !await page.getByRole("button",{name:"Pausar movimento"}).isVisible() &&
      await artwork.locator(".prototype-view").evaluate(el=>getComputedStyle(el).animationName==="none");
   });
   await check("orbit-access-reduced-motion","/",async()=>{
    const orbit=page.locator(".kubo-orbit");
    await orbit.getByRole("button",{name:/Aplicativos/}).click();
    return await orbit.locator(".kubo-orbit__spin").evaluate(el=>getComputedStyle(el).animationName==="none") &&
      await orbit.getByRole("link",{name:"Explorar Aplicativos"}).getAttribute("href")==="/servicos/aplicativos";
   });
   await check("homepage-editorial-composition","/",async()=>{
    const intro=page.locator(".taste-intro");
    const cta=intro.getByRole("link",{name:"Ver projetos em ação",exact:true});
    await cta.click();
    const frame=intro.locator("figure[data-project='nexo']");
    return new URL(page.url()).hash==="#estudo-em-cartaz" && await intro.locator("h1").isVisible() &&
      await frame.isVisible() && await frame.getByRole("button",{name:"Planejamento",exact:true}).isVisible();
   });
   await check("hero-project-switch","/",async()=>{
    const selector=page.getByRole("group",{name:"Selecionar projeto em destaque"});
    for(const label of ["Forma","Atlas","Nexo"]){
     const b=selector.getByRole("button",{name:label,exact:true});
     await b.click();
     if(await b.getAttribute("aria-pressed")!=="true"||!await page.getByRole("link",{name:"Abrir case "+label,exact:true}).isVisible())return false;
    }
    const frame=page.locator("#taste-demo");
    await frame.getByRole("button",{name:"Planejamento",exact:true}).click();
    return await frame.locator(".concept-mode-2").isVisible();
   });
   await check("homepage-service-links-and-faq","/",async()=>{
    const overview=page.locator(".taste-capabilities");
    if(await overview.getByRole("link",{name:"Explorar serviço"}).count()!==4)return false;
    const first=page.locator(".taste-questions details").first();
    await first.locator("summary").click();
    return await first.getAttribute("open")!==null;
   });
   await check("scene-index-with-reduced-motion","/",async()=>{
    const index=page.getByRole("navigation",{name:"Cenas da página",exact:true});
    await index.getByRole("button").click();
    await index.getByRole("link",{name:/Projetos em ação/}).click();
    return new URL(page.url()).hash==="#estudo-em-cartaz" &&
      await index.getByRole("button").getAttribute("aria-expanded")==="false" &&
      !await page.locator(".kw-film-rail").isVisible();
   });
   await check("projects-next-and-keyboard","/",async()=>{
    const frame=page.locator("#taste-demo");
    await frame.getByRole("button",{name:"Próximo projeto",exact:true}).click();
    if(await frame.getAttribute("data-project")!=="forma")return false;
    const tabs=page.getByRole("group",{name:"Selecionar projeto em destaque"});
    await tabs.getByRole("button",{name:"Forma",exact:true}).focus();
    await page.keyboard.press("ArrowRight");
    return await frame.getAttribute("data-project")==="atlas";
   });
   await check("city-story-step","/criacao-de-sites-recife",async()=>{
    const view=page.locator(".city-prototype");
    await view.getByRole("button",{name:"Percurso da visita",exact:true}).click();
    const status=view.getByRole("status");
    const before=await status.textContent();
    await view.getByRole("button",{name:"Avançar no percurso",exact:true}).click();
    return before!==await status.textContent()&&
      await view.locator(".prototype-stages button").nth(1).getAttribute("aria-pressed")==="true";
   });
   await check("menu-keyboard","/",async()=>{await page.getByRole("button",{name:"Menu",exact:true}).click();const menu=page.getByRole("dialog",{name:"Navegação"});if(!await menu.isVisible()||!await menu.getByRole("button",{name:/Fechar/}).evaluate(node=>document.activeElement===node))return false;await page.keyboard.press("Tab");if(!await menu.evaluate(node=>node.contains(document.activeElement)))return false;await page.keyboard.press("Escape");await menu.waitFor({state:"hidden"});return await page.getByRole("button",{name:"Menu",exact:true}).evaluate(node=>document.activeElement===node);});
   await check("studio-principles","/sobre",async()=>{for(const i of [1,2,0]){const button=page.locator(".craft-nav button").nth(i);await button.click();const caption=page.locator(".craft-caption .craft-label");await caption.waitFor({state:"visible"});if(await caption.textContent()!==["01 / Direção visual","02 / Experiência","03 / Estratégia"][i]||await button.getAttribute("aria-pressed")!=="true")return false;}return true;});
   await check("process-development","/sobre",async()=>{await page.getByRole("button",{name:"Desenvolvimento",exact:true}).click();return await page.locator(".process-proof").getByText("Da informação à decisão.",{exact:true}).isVisible();});
   await check("capability-switch","/servicos",async()=>{await page.getByRole("button",{name:/Gestão de Ads/}).click();const link=page.getByRole("link",{name:"Explorar serviço",exact:true});await link.waitFor({state:"visible"});return await link.getAttribute("href")==="/servicos/anuncios";});
   for (const [slug,key] of [["sites-institucionais","architecture"],["landing-pages","sequence"],["anuncios","signal"],["aplicativos","system"]]) {
    await check("service-editorial-"+key,"/servicos/"+slug,async()=>{
      const chapter=page.locator('[data-service-chapter="'+key+'"]');
      const items=chapter.getByRole("button");
      if(await items.count()!==3) return false;
      const details=chapter.getByRole("status");
      const initial=await details.textContent();
      await items.nth(1).click();
      if(await details.textContent()===initial || await items.nth(1).getAttribute("aria-pressed")!=="true") return false;
      await chapter.getByText("Ver todas as etapas",{exact:true}).click();
      return await chapter.locator("details").getAttribute("open")!==null;
    });
   }
   await check("city-service-path","/criacao-de-sites-sao-jose-dos-campos",async()=>{
    const local=page.getByRole("navigation",{name:"Soluções para sua região"});
    return await local.getByRole("link",{name:/Landing page/}).getAttribute("href")==="/servicos/landing-pages";
   });
   await check("credits-navigation","/",async()=>{
    const footer=page.getByRole("navigation",{name:"Navegação do rodapé"});
    const link=footer.getByRole("link",{name:"Dúvidas",exact:true});
    return await link.getAttribute("href")==="/faq"&&await page.getByRole("link",{name:/Voltar ao topo/}).getAttribute("href")==="#topo";
   });
   await check("service-demo-mobile","/servicos/sites-institucionais",async()=>{await page.getByRole("button",{name:"Mobile",exact:true}).click();return await page.locator(".demo-room").getAttribute("data-mode")==="2";});
   await check("landing-demo-action","/servicos/landing-pages",async()=>{await page.getByRole("button",{name:"Ação",exact:true}).click();return await page.locator(".landing-act-2").isVisible();});
   await check("portfolio-index-link","/portfolio",async()=>{
    const index=page.getByRole("navigation",{name:"Índice dos projetos"});
    await index.getByRole("link",{name:/Forma/}).click();
    return new URL(page.url()).hash==="#case-forma" &&
      await page.locator("#case-forma").getByRole("heading",{name:"Forma",exact:true}).isVisible();
   });
   await check("case-interface-switch","/portfolio/forma",async()=>{await page.getByRole("group",{name:"Escolher tela"}).getByRole("button",{name:"Detalhes",exact:true}).click();return await page.locator(".case-interface-review .concept-mode-1").isVisible();});
   await check("case-device-switch","/portfolio/forma",async()=>{const group=page.getByRole("group",{name:"Formato da demonstração"});await group.getByRole("button",{name:"Mobile",exact:true}).click();const stage=page.locator(".case-device-mobile");if(!await stage.isVisible())return false;await group.getByRole("button",{name:"Desktop",exact:true}).click();return await page.locator(".case-device-desktop").isVisible();});
   await check("process-scenes","/",async()=>{for(const [label,scene] of [["Imersão","discovery"],["Direção criativa","art"],["Experiência","flow"],["Desenvolvimento","engineering"],["Lançamento","quality"]]){await page.getByRole("button",{name:label,exact:true}).click();if(!await page.locator(".method-"+scene).isVisible())return false;}return true;});
   await check("nexo-reserve","/portfolio/nexo?demo=1",async()=>{
    await page.getByRole("button",{name:"Junho"}).click();
    await page.getByRole("slider").press("ArrowRight");
    return (await page.locator("output").innerText()).includes("5.838");
   });
   await check("atlas-dispatch","/portfolio/atlas?demo=1",async()=>{
    await page.getByRole("button",{name:"Sul"}).click();
    await page.getByRole("button",{name:"Confirmar chegada"}).click();
    await page.getByRole("button",{name:"Norte"}).click();
    await page.getByRole("button",{name:"Sul"}).click();
    await page.getByRole("button",{name:"Reabrir rota"}).click();
    return await page.getByText("Em trânsito",{exact:true}).isVisible();
   });
   await check("forma-bag","/portfolio/forma?demo=1",async()=>{
    await page.getByRole("button",{name:"Carvalho"}).click();
    await page.getByRole("button",{name:"Selecionar peça"}).click();
    await page.getByRole("button",{name:"Incluir outra unidade"}).click();
    return await page.getByText("2 ITENS NA SELEÇÃO").isVisible();
   });
   await check("concept-commerce","/portfolio/forma",async()=>{await page.locator(".case-interactive").getByRole("button",{name:/Selecionar peça/}).click();return await page.locator(".case-interactive").getByText("1 ITEM NA SELEÇÃO").isVisible();});
   await check("city-directory","/atendimento",async()=>{await page.getByRole("searchbox").fill("Santos");return await page.locator(".directory").getByRole("link",{name:/Santos/}).count()===1;});
   await check("city-directory-empty-recovery","/atendimento",async()=>{
    await page.getByRole("searchbox").fill("cidade-inexistente-qa");
    await page.getByRole("heading",{name:"Não encontrou sua cidade?"}).waitFor({state:"visible"});
    await page.getByRole("button",{name:"Limpar busca"}).click();
    return await page.locator(".directory a").count()===cities.length;
   });
   await check("faq-expansion","/faq",async()=>{await page.locator("main details summary").first().click();return await page.locator("main details").first().getAttribute("open")!==null;});
   await check("diagnostico-app","/diagnostico",async()=>{await page.getByRole("button",{name:/Ainda não tenho site/}).click();await page.getByRole("button",{name:/Criar um aplicativo ou sistema/}).click();await page.getByRole("button",{name:/^Não.*apresentar/i}).click();await page.getByRole("button",{name:/^Não.*contato/i}).click();await page.getByRole("button",{name:/Posicionamento e imagem/}).click();return await page.getByRole("heading",{name:"Aplicativos",exact:true}).isVisible();});
   await check("briefing-whitespace-validation","/contato",async()=>{await page.locator("select[name=topic]").selectOption({label:"Loja virtual"});await page.locator("textarea[name=brief]").fill("   ");await page.getByRole("button",{name:/Abrir no WhatsApp/}).click();return await page.getByRole("alert").isVisible();});
   await check("briefing-safe-fallback","/contato",async()=>{await page.evaluate(()=>{window.open=()=>null;});await page.locator("textarea[name=brief]").fill("Teste local sem envio");await page.getByRole("button",{name:/Abrir no WhatsApp/}).click();const link=page.getByRole("link",{name:"continue por este link"});return await link.isVisible()&&(await link.getAttribute("href")).includes("Teste%20local%20sem%20envio");});
  }
  await context.close();
 }
}finally{await browser.close();await writeFile("audit-results/report.json",JSON.stringify(results,null,2));}
const failures=results.filter(x=>!x.pass);console.log(JSON.stringify({total:results.length,passed:results.length-failures.length,failures},null,2));if(failures.length)process.exitCode=1;
