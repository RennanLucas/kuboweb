import { useLocation } from "react-router-dom";
import SEO from "@/components/SEO";
export default function NotFound(){
 const location=useLocation();
 return <>
 <SEO title="Página não encontrada" description="Confira o endereço ou continue pelos projetos da Kubo Web." path={location.pathname} noindex/>
 <link rel="stylesheet" href="/missing.css"/>
 <main className="missing-page"><img src="/favicon.svg" alt="Kubo Web"/><p>Erro 404</p><h1>Página não encontrada.</h1><p>Confira o endereço ou continue pelos projetos do estúdio.</p><nav><a href="/">Voltar ao início</a><a href="/portfolio">Explorar projetos</a></nav></main>
 </>;
}
