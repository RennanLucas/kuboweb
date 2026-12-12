import { useLocation } from "react-router-dom";
import SEO from "@/components/SEO";
export default function NotFound(){
 const location=useLocation();
 return <>
 <SEO title="Página não encontrada" description="Confira o endereço ou continue pelos projetos da Kubo Web." path={location.pathname} noindex/>
 <link rel="stylesheet" href="/missing.css"/>
 <main className="missing-page"><img src="/favicon.svg" alt="Kubo Web"/><p>404 · FORA DE QUADRO</p><h1>Essa página mudou de cena.</h1><p>O endereço não levou a uma página da Kubo. Retome pela abertura ou escolha um dos caminhos abaixo.</p><nav aria-label="Caminhos para continuar"><a href="/">Voltar ao início</a><a href="/portfolio">Explorar projetos</a><a href="/atendimento">Buscar cidade</a></nav></main>
 </>;
}
