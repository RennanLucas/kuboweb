import {ConceptInterface} from "./ConceptInterface";
type DemoProps={mode:number};
export const demoModes=[["Estrutura","Desktop","Mobile"],["Oferta","Detalhes","Ação"],["Aquisição","Comportamento","Otimização"],["Visão geral","Rotas","Equipe"]];
export const demoCaptions=[
 ["A estrutura organiza a informação antes dos detalhes visuais.","Uma composição editorial com navegação e apresentação de produto.","A mesma estrutura pode ser apresentada em tela compacta."],
 ["A oferta orienta a primeira impressão.","Os detalhes ajudam a compreender a proposta.","A seleção exemplifica o próximo passo da compra."],
 ["Aquisição, mensuração e otimização são etapas diferentes.","A interface demonstra a leitura de indicadores ilustrativos.","O planejamento orienta a próxima decisão; não são resultados de campanhas reais."],
 ["A operação tem uma visão geral.","As rotas podem ser priorizadas.","A equipe e os estados de trabalho ficam visíveis."]
];
export function WebsiteDemo({mode}:DemoProps){return <div className={"concept-demo-viewport "+(mode===2?"compact-demo":"")}><ConceptInterface project={1} initial={mode===0?1:0}/></div>}
export function LandingDemo({mode}:DemoProps){return <div className={"landing-cinema landing-act-"+mode}>
 <div className="landing-scene-copy"><small>FORMA / CAMPANHA CONCEITUAL</small><strong>{["Uma oferta. Uma decisão.","Valor antes do preço.","Do interesse à ação."][mode]}</strong><p>{["Mensagem e imagem na primeira dobra.","Contexto, materiais e detalhes da proposta.","Ação central, sem caminhos concorrentes."][mode]}</p><span className="landing-scene-action">{["Conhecer a coleção","Explorar detalhes","Selecionar peça"][mode]} ↗</span></div>
 <div className="landing-scene-proof"><ConceptInterface project={1} initial={mode}/></div><div className="landing-scene-index">0{mode+1} / 03</div>
 </div>}
export function AdsDemo({mode}:DemoProps){return <div className="ads-cinema"><div className="ads-path">{["Origem","Página","Contato"].map((x,i)=><div key={x} data-current={mode===i}><span>0{i+1}</span><strong>{x}</strong></div>)}</div><div className="ads-cinema-proof"><ConceptInterface project={0} initial={mode}/></div><small>FLUXO ILUSTRATIVO / SEM DADOS DE CAMPANHAS REAIS</small></div>}
export function AppDemo({mode}:DemoProps){return <div className="concept-demo-viewport"><ConceptInterface project={2} initial={mode}/></div>}
