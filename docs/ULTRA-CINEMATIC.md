# Kubo Web — Ultra Cinematic Digital Experience / revisão em andamento

## Direção artística e storyboard
Conceito mineral editorial: superfícies grafite e verde floresta, papel editorial, esmeralda discreta; contraste tipográfico entre Kubo e Serifa. O trabalho deve ser evidência da competência, não apenas decoração. Pesquisa consultada: https://obys.agency/about (grid, tipografia e movimento); https://studiofreight.com/work/studio-freight (identidade e narrativa); https://cuberto.com/services/creative-development/ (demonstrações e motion); https://www.webbyawards.com/crafted-with-code/active-theory/ (experiência e WebGL). Não reproduzir sites, assets ou layouts.

| Ato | Cena | Movimento / propósito |
| --- | --- | --- |
| I Impacto | Proposta e projeto em destaque, seletor manual | Revelação em camadas, perspectiva e câmera responsiva; sem introdução bloqueante |
| II Descoberta | Especialidades e demos | Mudanças de estado explícitas e navegação direta |
| III Demonstração | Portfólio autoral e cases | Interfaces desktop/mobile, vídeo sob demanda, galeria |
| IV Confiança | Manifesto, processo, princípios | Provas e interação controlada |
| V Conversão | Briefing e assinatura | CTA legível, contato sem falsa confirmação |

## Sistema e manutenção
Tokens compartilhados em src/materia/signature-system.css. Preferir composição editorial, imagens de trabalhos autorizados, formas e gráficos vetoriais originais por contexto. Seis ilustrações em public/signature/ed-*.svg, escaláveis, sem dependência externa; são desenhos conceituais, não CGI fotorrealista. Usar Vite/React/TypeScript existentes, CSS e Web Animations, sem novas dependências de runtime. Movimento reduzido e navegação por teclado obrigatórios. Sem scroll hijacking, sem métricas/clientes fictícios. Preservar as integrações e o logotipo.

## Auditoria
Baseline 7902a2c: 182/183 testes; falha na interação studio-principles. Inspeção das aberturas de 19 rotas principais em desktop/mobile mostra repetição em capas auxiliares, pouca diversidade visual nos serviços e necessidade de mais evidência de motion. Próxima bateria: 58 rotas x 11 resoluções, fluxos funcionais e capturas. Nenhuma nota 9/10 concedida sem revisão visual individual da versão correspondente. Ainda faltam gravação desktop/mobile, métricas Lighthouse e CWV, WCAG completa, revisão de assets 4K/CGI/vídeos, auditoria GPU/memória e confirmação dos serviços adicionais com escopo comercial. Não promover produção até concluir a revisão. 

## Evidências adicionais
O pipeline também executa axe-core WCAG em 19 rotas representativas desktop/mobile, grava a navegação em WebM com movimento habilitado e mede Lighthouse em quatro rotas nas duas configurações. O relatório separa LCP/CLS/TBT de INP real de campo; a validação de SEO no preview com noindex intencional não é equivalente à de produção. Não presume conformidade WCAG nem CWV de campo. 

## Director's Cut
User feedback rejected the previous visual direction. New opening uses an original depth-sorted parametric ribbon field (SVG, not photorealistic 4K), large typographic hierarchy and an integrated selectable portfolio exhibit rather than a framed device hero. Services now use a single interactive capability stage with real conceptual project imagery, avoiding four repetitive sections. Contact opens directly on a real briefing instead of a decorative cover. Baseline c1e0fcc: 638 viewport checks passed; mobile flow failed on hidden craft label, and axe found insufficient contrast on Sálvia imprint; both targeted in this cut. Lighthouse baseline mobile home 96, services 80, portfolio 97, contact 87; new measurements required. No visual approval or production release asserted.

## Portfolio revision
User rejected the earlier three conceptual projects and the low-poly hero, lamp and basic workflow illustration. Replaced visible work with Nexo, Forma and Atlas: original responsive HTML/CSS interfaces and illustrative data, not actual clients. Old route names redirect to the new cases in Vercel; old assets remain in Git history for rollback. New interface components are reusable and have local-state interactions. The Forma product illustration is vector art, not photography/CGI. Actual rendered quality and all remaining legacy visual assets still need inspection; this is not a completion certificate.

### Active imagery
Removed the old studio cover image, hero render, lamp, legacy portfolio screenshot displays and manifest background from the active presentation. Internal covers use typographic compositions or the new concepts. The quality runner inventories visible img elements and CSS background URLs for individual route review. This does not automatically judge image aesthetics. Original photographs and cinematic video/CGI remain outstanding.
