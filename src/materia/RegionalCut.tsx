import { SceneAtmosphere } from "./SceneAtmosphere";
import "./regional-cut.css";

const chapters = {
  "Sudeste": { cut: "vertical", name: "Entre planos", image: "serra", tone: "metal", cue: "Presença", title: "Seja encontrado.", second: "Facilite a escolha.", copy: "Sua presença digital precisa mostrar o que você faz, por que escolher sua empresa e como falar com ela." },
  "Sul": { cut: "wide", name: "Linha de costa", image: "costa", tone: "cool", cue: "Percurso", title: "Da primeira visita", second: "à primeira conversa.", copy: "Organizamos a navegação para que a pessoa encontre seus serviços, entenda a oferta e consiga pedir uma proposta." },
  "Centro-Oeste": { cut: "diptych", name: "Horizonte aberto", image: "planalto", tone: "warm", cue: "Clareza", title: "Uma oferta clara.", second: "Um caminho direto.", copy: "Damos a cada oferta o espaço certo: uma página de campanha, um site institucional ou uma estrutura para receber leads." },
  "Nordeste": { cut: "aperture", name: "Campo de luz", image: "dunas", tone: "warm", cue: "Identidade", title: "Uma marca que", second: "não parece igual.", copy: "Desenhamos páginas com a linguagem da sua marca, sem esconder o que o visitante veio procurar." },
  "Norte": { cut: "branch", name: "Curso das águas", image: "rios", tone: "green", cue: "Conexão", title: "Do primeiro clique", second: "ao contato certo.", copy: "Ligamos descoberta, conteúdo e contato num percurso que funciona tanto no celular quanto em telas maiores." },
} as const;

const services = [
  ["Site institucional","Apresente serviços e facilite o primeiro contato.","sites-institucionais"],
  ["Landing page","Dê uma página própria a uma oferta ou campanha.","landing-pages"],
  ["Google Ads","Leve a campanha a um destino para medir as oportunidades.","anuncios"],
] as const;

export function RegionalCut({ city }: { city: { nome: string; uf: string; regiao: string; slug: string } }) {
  const scene = chapters[city.regiao as keyof typeof chapters] ?? chapters.Sudeste;
  const position = 37 + (Array.from(city.slug).reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 0) >>> 0) % 27;
  return <section className="regional-cut" data-cut={scene.cut} aria-labelledby="local-approach">
    <figure className="regional-cut__shot" aria-hidden="true">
      <div className="regional-cut__material">
        <img src={`/materia/cinema/${scene.image}.webp`} width={760} height={380} alt="" loading="lazy" decoding="async" style={{ objectPosition: `${position}% center` }}/>
      </div>
      <SceneAtmosphere tone={scene.tone} />
      <div className="regional-cut__graticule"/>
      <figcaption><span>KW / {city.uf} · {scene.cue}</span><span>02 / {scene.name}</span></figcaption>
    </figure>
    <div className="regional-cut__story">
      <p className="regional-cut__eyebrow">{city.regiao} / Atendimento online</p>
      <h2 id="local-approach">{scene.title}<br/><em>{scene.second}</em></h2>
      <p>{scene.copy}</p>
      <p>Em {city.nome}, a conversa, a revisão das telas e a aprovação final podem ser feitas online.</p>
    </div>
    <nav className="regional-cut__nav" aria-label="Soluções para sua região">
      <ol>{services.map(([name, detail, slug], index) => <li key={slug}>
        <a href={`/servicos/${slug}`}><span aria-hidden="true">0{index+1}</span><span><strong>{name}</strong><small>{detail}</small></span><span aria-hidden="true">↗</span></a>
      </li>)}</ol>
    </nav>
  </section>;
}
