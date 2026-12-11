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
export function LandingDemo({mode}:DemoProps){return <div className="concept-demo-viewport"><ConceptInterface project={1} initial={mode}/></div>}
export function AdsDemo({mode}:DemoProps){return <div className="concept-demo-viewport"><ConceptInterface project={0} initial={mode}/></div>}
export function AppDemo({mode}:DemoProps){return <div className="concept-demo-viewport"><ConceptInterface project={2} initial={mode}/></div>}
