# Kubo Web / Pavilhão 01 e coleção autoral
Versão de trabalho: `design/kubo-world-cinematic`. Base: `1aec9818158f70ac2f7618955c5fc344651969d9`, PR #10. Não promover o preview em produção.

## Princípios de referência
- **Composição e leitura:** [TasteSkill](https://www.tasteskill.dev/) mantém a ordem de mensagem, prova e detalhe; [Obys](https://obys.agency/) e [Locomotive](https://locomotive.ca/) orientam hierarquia, escalas e o índice editorial. [Awwwards](https://www.awwwards.com/) e [CSS Design Awards](https://www.cssdesignawards.com/) são repertório e régua de avaliação, não prêmios do projeto.
- **Experiência espacial:** [Lusion](https://lusion.co/), [Active Theory](https://activetheory.net/), [Immersive Garden](https://immersive-g.com/), [Resn](https://resn.com/), [Dogstudio](https://dogstudio.co/) e [Bruno Simon](https://bruno-simon.com/) sugerem tratar a interação como exploração com propósito. A Kubo usa um pavilhão legível e controles explícitos, sem transformar o site num jogo. Páginas dependentes de WebGL/JS assistidas por leitura de fonte ou apresentação pública não equivalem a uma auditoria de implementação desses estúdios.
- **Produto e conversão:** [Apple](https://www.apple.com/) para separar vista geral e detalhe; [Linear](https://linear.app/) para mostrar a ferramenta em uso; [Stripe](https://stripe.com/) para alternar profundidade com informação verificável.
- **Audiovisual:** [BUCK](https://buck.co/), [Ordinary Folk](https://www.ordinaryfolk.co/), [ManvsMachine](https://mvsm.com/) e [FutureDeluxe](https://futuredeluxe.com/) como repertório de luz, matéria, legibilidade e pausas. [Codrops](https://tympanus.net/codrops/) como repertório de protótipos; nenhum código foi copiado.
- **Skills:** revisadas as orientações de engenharia, verificação e React e os registros internos de edições, Órbita e motion. [skills.sh](https://skills.sh/), [Taste Skill](https://github.com/Leonxlnx/taste-skill), [GSAP Skills](https://github.com/greensock/gsap-skills) e [Anthropic Skills](https://github.com/anthropics/skills) foram referências de método, não dependências executadas. O código mantém as dependências de runtime existentes. Nenhum script de terceiros foi instalado para agir no projeto.

## Sistema criativo reutilizável
- `scripts/render-pavilion.py`: geometria do pavilhão e materiais procedurais próprios. Blender/Cycles gera a matriz 1600 × 900; WebP em 768/1280/1600 px. O filtro de redução de ruído é feito fora do navegador. É CGI original, não fotografia de obra existente nem master 4K.
- `Pavilion.tsx` mantém HTML, mídia e controles funcionais independentemente de WebGL. Os três enquadramentos são recortes do render original, não movimento em uma malha ao vivo. `PavilionLight.tsx` usa um shader de iluminação sobre a imagem somente quando o visitante solicita, sem loop. Limita resolução, libera recursos no fechamento e volta ao fallback CSS se o contexto falhar. Troca de enquadramento respeita movimento reduzido e a pausa global.
- `case-catalogue.ts`, `Collection.tsx` e `collection.css`: pranchas SVG originais, moldura editorial, apresentação, decisões e capturas reais das interfaces. O catálogo central também alimenta SEO e sitemap. Cada protótipo tem import dinâmico, identidade e elementos próprios e pode ser aberto por `?demo=1` sem a folha de estilo comercial da Kubo. As demos têm noindex.
- `CinemaIndex`, `FrameMotion` e `cinema-sequence.css`: índice de cenas, movimento quando em viewport e folgas para o foco. O sistema reutiliza componentes já aprovados e evita trocar o layout do site por efeitos de vitrine.
- Erros evitados: nomes de cidade sobre o mesmo conteúdo; esculturas geradas como substituto de informação; arte decorativa impedindo teclado; links falsos; cinema sem possibilidade de pausa; rodar shader sem intenção do visitante; prometer nota estética pela existência de um build.

## Coleção independente
| Protótipo | Prova funcional |
|---|---|
| Casa Vereda | Luz ajustável, planta e ambientes |
| Aurea Horlogerie | Mostrador/verso, acabamento e inclinação |
| Pulsar AI | Execução, pausa e registro de cenários de IA simulada |
| Velox Performance | Simulador de ritmo e parciais |
| Órbita Fintech | Cenários de caixa e extrato filtrável, sem dados ou movimentação reais |
| Noma Botanicals | Acordes, luz e seleção de amostras sem compra |
| Dra. Clara Monteiro | Formato e horário fictícios com revisão local; sem coleta de dados |

Nexo, Forma e Atlas seguem acessíveis no laboratório anterior. Helena e Cristiano não foram reintroduzidos. Não foram alterados preços, destinos de formulários, logo ou favicon. Não havia uma rota legal própria no roteador/sitemap atual; este corte não inventa uma política para o negócio. A página de erro tem três caminhos reais de retorno.

## Verificação e limites
`scripts/world-review.mjs` abre 65 rotas de conteúdo, 7 demos e uma rota de erro a 320, 390, 430, 768, 1024, 1440, 1920 e 2560 px. Captura páginas em desktop e mobile, registra imagens quebradas, erros HTTP/JS, excesso de largura, contraste grave e interações das demos. Relatórios do Lighthouse são de laboratório; o preview deliberadamente não indexável não mede o SEO da produção. INP de campo e Safari em iPhone físico precisam de validação separada. Os testes não são certificado WCAG nem nota estética 9/10. Este corte não substitui individualmente todo o acervo histórico nem instala todas as tecnologias propostas.
