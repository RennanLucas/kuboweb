import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, MessageCircle, RotateCcw } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import { questions, getRecommendation } from "../materia/quiz";
type AnswerMap = Record<string,string>;
const Diagnostico = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const done = step >= questions.length;
  const recommendation = useMemo(() => getRecommendation(answers), [answers]);

  const select = (value: string) => {
    const question = questions[step];
    setAnswers((current) => ({ ...current, [question.id]: value }));
    setStep((current) => current + 1);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  const current = !done ? questions[step] : null;
  const progress = Math.round((Math.min(step, questions.length) / questions.length) * 100);

  return (
    <main className="min-h-screen bg-[#07101f] text-white">
      <SEO
        title="Diagnóstico Digital"
        description="Responda algumas perguntas sobre seu negócio e veja qual serviço da Kubo Web pode fazer mais sentido para o seu cenário."
        path="/diagnostico"
      />
      <Header />

      <section className="relative isolate min-h-[calc(100vh-1px)] overflow-hidden px-4 pb-20 pt-32 md:pt-40">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-48 top-0 h-[700px] w-[700px] rounded-full bg-blue-600/18 blur-[190px]" />
          <div className="absolute -right-48 top-[-120px] h-[760px] w-[760px] rounded-full bg-cyan-400/8 blur-[230px]" />
          <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
        </div>

        <div className="container mx-auto max-w-6xl">
          <div className="mb-10 flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#78a9ff]">Kubo Fit Check</p>
              <p className="mt-2 text-sm text-white/42">Diagnóstico orientativo · sem promessa automática de resultado</p>
            </div>
            {!done && <span className="text-xs font-semibold text-white/42">{step + 1}/{questions.length}</span>}
          </div>

          <div className="mb-8 h-1 overflow-hidden rounded-full bg-white/8">
            <div className="h-full rounded-full bg-[#78a9ff] transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>

          {!done && current ? (
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
              <div className="rounded-[30px] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-sm md:p-9">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/32">{current.label}</p>
                <h1 className="mt-5 text-4xl font-heading font-semibold leading-[0.98] tracking-[-0.05em] md:text-5xl">{current.question}</h1>
                <p className="mt-6 text-sm leading-7 text-white/45">Escolha a opção mais próxima do seu cenário atual. O resultado serve como ponto de partida para a conversa, não como orçamento automático.</p>
                {step > 0 && (
                  <button onClick={() => setStep((value) => Math.max(0, value - 1))} className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-white/55 transition-colors hover:text-white">
                    <ArrowLeft className="h-4 w-4" /> Voltar
                  </button>
                )}
              </div>

              <div className="grid gap-3">
                {current.options.map((option, index) => (
                  <button
                    key={option.value}
                    onClick={() => select(option.value)}
                    className="group flex min-h-[112px] items-center gap-5 rounded-[26px] border border-white/10 bg-white/[0.045] p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[#78a9ff]/40 hover:bg-white/[0.07] md:p-6"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-xs font-semibold text-white/38">0{index + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-heading font-semibold tracking-[-0.025em] text-white">{option.label}</span>
                      <span className="mt-1.5 block text-sm leading-6 text-white/42">{option.detail}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-white/25 transition-transform group-hover:translate-x-1 group-hover:text-[#78a9ff]" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[34px] bg-white p-8 text-[#07101f] md:p-11">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#2458d8]">{recommendation.eyebrow}</p>
                <h1 className="mt-5 text-4xl font-heading font-semibold leading-[0.98] tracking-[-0.05em] md:text-6xl">{recommendation.title}</h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-[#07101f]/58">{recommendation.description}</p>

                <div className="mt-8 rounded-[24px] bg-[#f4f5f7] p-5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#07101f]/38">Investimento de referência</p>
                  <p className="mt-2 text-2xl font-heading font-semibold tracking-[-0.035em]">{recommendation.price}</p>
                </div>

                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {recommendation.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-6 text-[#07101f]/65">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2458d8]/10 text-[#2458d8]"><Check className="h-3 w-3" /></span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between rounded-[34px] border border-white/10 bg-white/[0.045] p-8 md:p-10">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/32">Próximo passo</p>
                  <h2 className="mt-5 text-3xl font-heading font-semibold leading-tight tracking-[-0.04em]">Validar a recomendação com o contexto real do negócio.</h2>
                  <p className="mt-5 text-sm leading-7 text-white/45">Escopo, tecnologia, integrações, prazo e valor final só devem ser definidos depois de entender o projeto com mais detalhe.</p>
                </div>

                <div className="mt-10 space-y-3">
                  <Button asChild size="xl" className="w-full rounded-full bg-white text-[#07101f] hover:bg-white/90">
                    <a href={`https://wa.me/5511932197334?text=${encodeURIComponent(recommendation.whatsapp)}`} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-5 w-5" /> Falar no WhatsApp
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="w-full rounded-full border-white/15 bg-transparent text-white hover:bg-white/8 hover:text-white">
                    <Link to={recommendation.href}>Ver detalhes do serviço</Link>
                  </Button>
                  <button onClick={restart} className="flex w-full items-center justify-center gap-2 py-3 text-sm font-semibold text-white/45 transition-colors hover:text-white">
                    <RotateCcw className="h-4 w-4" /> Refazer diagnóstico
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
};

export default Diagnostico;
