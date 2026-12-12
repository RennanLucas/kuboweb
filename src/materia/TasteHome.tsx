import { useState } from "react";
import { faqs } from "../data/faqs";
import { ServiceScene } from "./Campaigns";
import { ConceptInterface, conceptMeta } from "./ConceptInterface";
import { OrbitShowcase } from "./OrbitShowcase";
import { WorldIndex } from "./world/Collection";
import { Pavilion } from "./world/Pavilion";

function Arrow({ down = false }: { down?: boolean }) {
  return <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none"><path d={down ? "M8 2v11m-4-4 4 4 4-4" : "M2 8h11m-4-4 4 4-4 4"} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

const offers = [
  ["Sites institucionais","Apresente seu negócio com clareza.","Serviços, projetos e contato ganham páginas próprias. Quem chega por indicação entende o que você faz antes de escrever.", "sites-institucionais"],
  ["Landing pages","Uma página para uma decisão.","Alinhamos texto, imagens e próxima ação à promessa da campanha. Quem clica no anúncio encontra a oferta que veio procurar.", "landing-pages"],
  ["Gestão de Ads","Anúncio e página no mesmo plano.","Organizamos intenção de busca, anúncio, destino e mensuração. O foco é entender quais cliques viram pedidos de contato.", "anuncios"],
  ["Aplicativos","Uma interface para a tarefa que importa.","Desenhamos o menor fluxo que resolve a tarefa, validamos num protótipo e desenvolvemos sem esconder funções atrás de efeitos.", "aplicativos"],
] as const;

const projectInfo = [
  ["Fintech","Escolha uma visão e veja como o painel muda."],
  ["Loja conceitual","Abra os detalhes e experimente selecionar uma peça."],
  ["Sistema de operações","Alterne entre o mapa, as rotas e a equipe."],
] as const;

function ProjectStage() {
  const [project, setProject] = useState(0);
  const selected = conceptMeta[project];
 const next = (step:number)=>setProject(value=>(value+step+conceptMeta.length)%conceptMeta.length);
  return <section id="estudo-em-cartaz" className="taste-work" aria-label="Demonstrações de projetos">
    <div className="taste-switch" role="group" aria-label="Selecionar projeto em destaque" onKeyDown={e=>{
      if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight"&&e.key!=="Home"&&e.key!=="End")return;
      e.preventDefault();
      const n=e.key==="Home"?0:e.key==="End"?conceptMeta.length-1:(project+(e.key==="ArrowRight"?1:-1)+conceptMeta.length)%conceptMeta.length;
      setProject(n);
      e.currentTarget.querySelectorAll("button")[n]?.focus();
    }}>
      {conceptMeta.map((m, i) => <button type="button" key={m.slug} aria-pressed={project===i} aria-controls="taste-demo" onClick={()=>setProject(i)}>{m.name}</button>)}
    </div>
    <figure className="taste-frame" id="taste-demo" data-project={selected.slug}>
      <div className="taste-frame__bar"><p><i aria-hidden="true"/> {selected.name} <span>· {projectInfo[project][0]}</span></p><div className="cinema-take-controls" role="group" aria-label="Percorrer projetos">
        <button type="button" aria-label="Projeto anterior" onClick={()=>next(-1)}><Arrow/></button>
        <span className="cinema-take-number" aria-hidden="true">{project+1}/{conceptMeta.length}</span>
        <button type="button" aria-label="Próximo projeto" onClick={()=>next(1)}><Arrow/></button>
      </div><a href={"/portfolio/"+selected.slug}>Abrir case <span className="sr-only">{selected.name}</span><Arrow/></a></div>
      <div className="taste-frame__screen" key={selected.slug}><ConceptInterface project={project} interactive/></div>
      <figcaption><span>Estudo conceitual</span><span>{projectInfo[project][1]}</span></figcaption>
    </figure>
    <p className="sr-only" role="status">Projeto em exibição: {selected.name}.</p>
  </section>;
}

export function TasteHome() {
  return <div className="taste-home">
    <section className="taste-intro" aria-labelledby="taste-title">
      <div className="taste-lead">
        <a href="/sobre" className="taste-kicker"><i aria-hidden="true"/> Estúdio independente <Arrow/></a>
        <h1 id="taste-title">Design para a web.<br/>Feito pra funcionar.</h1>
        <p>A Kubo cria sites, landing pages e aplicativos sob medida. Também cuida dos anúncios que levam as pessoas até você.</p>
        <div className="taste-cta"><a href="#estudo-em-cartaz">Ver projetos em ação <Arrow down/></a><a href="#contato">Começar meu projeto <Arrow/></a></div>
      </div>
      <Pavilion/>
      <ProjectStage/>
    </section>

    <nav className="taste-index taste-bound" aria-label="Outras soluções da Kubo">
      <span>Também na Kubo</span>
      <a href="/servicos/loja-virtual">Loja virtual <Arrow/></a>
      <a href="/manutencao">Manutenção <Arrow/></a>
      <a href="/atendimento">Cidades atendidas <Arrow/></a>
    </nav>

    <section className="taste-capabilities taste-bound" aria-labelledby="taste-cap-title">
      <div className="taste-heading"><p>O que fazemos</p><h2 id="taste-cap-title">Da primeira impressão<br/>ao uso no dia a dia.</h2></div>
      {offers.map(([label,title,copy,slug], i) => <article className={"taste-feature taste-feature-"+i} key={slug}>
        <div className="taste-feature__art"><ServiceScene n={i}/></div>
        <div className="taste-feature__copy"><p className="taste-eyebrow">{label}</p><h3>{title}</h3><p>{copy}</p><a href={"/servicos/"+slug}>Explorar serviço <Arrow/></a></div>
      </article>)}
    </section>

    <WorldIndex home/>

    <section className="taste-method taste-bound" aria-labelledby="taste-method-title">
      <div className="taste-heading"><p>Como trabalhamos</p><h2 id="taste-method-title">Do briefing à publicação.</h2><p>Você vê a direção e testa o protótipo antes de aprovar a publicação.</p></div>
      <ol>{[
        ["Briefing","Definimos a oferta, o público e o que a pessoa deve conseguir fazer no site."],
        ["Protótipo","Você navega pelo projeto e aprova a direção antes de fechar as telas."],
        ["Publicação","Revisamos celular, teclado, carregamento e os caminhos de contato."]
      ].map(([title,description],index)=><li key={title}><span>0{index+1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
      <a className="taste-method-link" href="/sobre">Conhecer o método <Arrow/></a>
    </section>

    <div className="taste-orbit-wrap taste-bound"><OrbitShowcase/></div>

    <section className="taste-faq taste-bound" aria-labelledby="taste-faq-title">
      <div className="taste-heading"><p>Antes de começar</p><h2 id="taste-faq-title">Dúvidas frequentes.</h2></div>
      <div className="taste-questions">{faqs.slice(0,6).map(f=><details key={f.question}><summary>{f.question}<span aria-hidden="true">+</span></summary><p>{f.answer}</p></details>)}</div>
      <a className="taste-method-link" href="/faq">Ver todas as perguntas <Arrow/></a>
    </section>

    <section className="taste-outro" aria-labelledby="taste-outro-title">
      <p>Seu próximo projeto</p>
      <h2 id="taste-outro-title">O que você quer<br/>colocar no ar?</h2>
      <a href="#contato">Contar minha ideia <Arrow/></a>
    </section>
  </div>;
}
