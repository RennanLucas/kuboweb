import { chromium } from "playwright";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const directory="audit-results";
const names=(await readdir(directory)).filter(name=>/^criacao-de-sites-[a-z0-9-]+-(390|768|1440)\.png$/.test(name)).sort();
if(!names.length){console.error("No city screenshots found");process.exit(1);}
const output=resolve(directory,"contact-sheets");
await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true});
try{
 for(const width of [390,768,1440]){
  const selected=names.filter(name=>name.endsWith("-"+width+".png"));
  for(let index=0;index<selected.length;index+=16){
   const group=selected.slice(index,index+16);
   const html='<!doctype html><meta charset="utf-8"><title>Revisão visual Kubo</title><style>*{box-sizing:border-box}body{margin:0;padding:16px;background:#18241d;color:#f1f2e9;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;font:14px system-ui}article{margin:0;min-width:0}header{font-weight:650;padding:0 0 5px}div{display:grid;grid-template-columns:1fr 1fr;gap:4px}img{width:100%;height:var(--h);object-fit:cover;object-position:center top}img:last-child{object-position:center 29.5%}</style><body style="--h:'+(width===390?255:132)+'px">'+group.map(name=>'<article><header>'+name.replace("criacao-de-sites-","").replace("-"+width+".png","")+'</header><div><img src="../'+name+'"><img src="../'+name+'"></div></article>').join("");
   const target=resolve(output,"cities-"+width+"-"+(index/16+1)+".html");
   await writeFile(target,html);
   const page=await browser.newPage({viewport:{width:1280,height:850}});
   await page.goto(pathToFileURL(target).href);
   await page.locator("img").last().waitFor({state:"visible"});
   await page.screenshot({path:target.replace(".html",".jpg"),fullPage:true,quality:86});
   await page.close();
  }
 }
}finally{await browser.close();}
