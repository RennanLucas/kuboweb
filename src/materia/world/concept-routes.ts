import {collection,collectionPath} from "./case-catalogue";

export const conceptPages = [
 [["inicio","Início"],["projetos","Projetos"],["residencia","Residência"],["estudio","Estúdio"]],
 [["inicio","Início"],["colecao","Coleção"],["meridian","Meridian"],["manufatura","Manufatura"]],
 [["inicio","Início"],["plataforma","Plataforma"],["fluxos","Fluxos"],["console","Console"]],
 [["inicio","Início"],["programas","Programas"],["corrida","Corrida"],["laboratorio","Laboratório"]],
 [["inicio","Início"],["produto","Produto"],["cenarios","Cenários"],["simulador","Simulador"]],
 [["inicio","Início"],["colecao","Coleção"],["perfume","Perfume"],["atelier","Ateliê"]],
 [["inicio","Início"],["atendimento","Atendimento"],["consultorio","Consultório"],["agendar","Agendar"]],
] as const;

export const conceptBase=(slug:string)=>collectionPath(slug)+"/site";
export const conceptHome=(slug:string)=>conceptBase(slug)+"/inicio";

export function conceptRoute(path:string){
 const match=/^\/portfolio\/([a-z0-9-]+)\/site(?:\/([a-z0-9-]+))?\/?$/.exec(path);
 if(!match)return null;
 const index=collection.findIndex(item=>item.slug===match[1]);
 const page=conceptPages[index]?.find(([slug])=>slug===(match[2]||"inicio"));
 return page?{index,page:page[0],label:page[1]}:null;
}
