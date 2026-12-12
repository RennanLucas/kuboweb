import {TrackingListener} from "./TrackingListener";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useEffect, lazy, Suspense } from "react";
import Studio, { studioPath } from "./materia/Studio";
import {collection,collectionPath} from "./materia/world/case-catalogue";
import {conceptRoute} from "./materia/world/concept-routes";
import {ConceptSite} from "./materia/world/ConceptSites";

const Servicos = lazy(() => import("./pages/Servicos"));
const Diagnostico = lazy(() => import("./pages/Diagnostico"));
const Faq = lazy(() => import("./pages/Faq"));
const Contato = lazy(() => import("./pages/Contato"));
const SitesInstitucionais = lazy(() => import("./pages/SitesInstitucionais"));
const LandingPages = lazy(() => import("./pages/LandingPages"));
const LojaVirtual = lazy(() => import("./pages/LojaVirtual"));
const Anuncios = lazy(() => import("./pages/Anuncios"));
const Manutencao = lazy(() => import("./pages/Manutencao"));
const Atendimento = lazy(() => import("./pages/Atendimento"));
const CidadeLanding = lazy(() => import("./pages/CidadeLanding"));
const GuiaInvestimentoSite = lazy(() => import("./pages/GuiaInvestimentoSite"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();
const PageLoader = () => <div className="kw studio-loader" role="status"><img src="/favicon.svg" alt="" /><span>Carregando a experiência</span><div aria-hidden="true" className="studio-loader-line"/></div>;

const ScrollToTop = () => { const { pathname } = useLocation(); useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "auto" }); }, [pathname]); return null; };

const AnimatedRoutes = () => {
  const location = useLocation();
  const concept=conceptRoute(location.pathname);
  if(concept)return <ConceptSite key={location.pathname} index={concept.index} page={concept.page}/>;
  if(new URLSearchParams(location.search).has("demo")){
    const legacy=collection.findIndex(it=>collectionPath(it.slug)===location.pathname.replace(/\/$/,""));
    if(legacy>=0)return <ConceptSite index={legacy}/>;
  }
  if (studioPath(location.pathname)) return <Studio key={location.pathname} path={location.pathname} />;
  return <AnimatePresence mode="wait" initial={false}><motion.div key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}><Suspense fallback={<PageLoader />}><Routes location={location}>
    <Route path="/servicos" element={<Servicos />} /><Route path="/diagnostico" element={<Diagnostico />} /><Route path="/faq" element={<Faq />} /><Route path="/contato" element={<Contato />} /><Route path="/servicos/sites-institucionais" element={<SitesInstitucionais />} /><Route path="/servicos/landing-pages" element={<LandingPages />} /><Route path="/servicos/loja-virtual" element={<LojaVirtual />} /><Route path="/servicos/anuncios" element={<Anuncios />} /><Route path="/manutencao" element={<Manutencao />} /><Route path="/atendimento" element={<Atendimento />} /><Route path="/criacao-de-sites-:slug/*" element={<CidadeLanding />} /><Route path="/criacao-de-sites-*" element={<CidadeLanding />} /><Route path="/guia/investimento-site-profissional" element={<GuiaInvestimentoSite />} /><Route path="*" element={<NotFound />} />
  </Routes></Suspense></motion.div></AnimatePresence>;
};

const App = () => <HelmetProvider><QueryClientProvider client={queryClient}><MotionConfig reducedMotion="user"><TooltipProvider><Toaster /><Sonner /><TrackingListener /><BrowserRouter><ScrollToTop /><AnimatedRoutes /></BrowserRouter></TooltipProvider></MotionConfig></QueryClientProvider></HelmetProvider>;
export default App;
