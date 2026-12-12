# Kubo Web — sete sites autorais completos

Base de revisão: PR #11, commit `834a9e92c1555a148bec87384fb7d8535ab7f278`. O usuário reprovou as demonstrações anteriores. Este corte não reaproveita os componentes, fotos ou capturas da versão reprovada; as sete aplicações são reescritas e isoladas da moldura visual da Kubo. O estado original permanece acessível na branch anterior. A Kubo preserva sua home, serviços, cidade, preços, formulários, identidade e operação.

## O que mudou

- Cada projeto tem quatro páginas com URL direta, conteúdo, navegação, identidade e adaptação para celular. São 28 novos endereços explícitos em `/portfolio/{slug}/site/{página}`. Identidade da Kubo apenas na apresentação e no pequeno crédito que identifica o estudo fictício.
- O portfólio abre o site completo e oferece o case como percurso separado. Nos cases, as capas e a prova editorial são capturas renderizadas dos sites novos, não estampas vetoriais.
- As capas, produtos, espaços e imagens esportivas são artes originais produzidas especificamente para estes projetos em WebP. A Aurea usa três renders do próprio modelo de relojoaria com Blender/Cycles (fonte em `scripts/render-aurea.py`); as demais fotografias são peças conceituais geradas para cada marca. No total, são sete direções artísticas e não um template repintado. Não são fotografias de clínicas, atletas, produtos ou clientes reais.
- Os sete sites carregam seus módulos sob demanda; nenhum checkout, cobrança, contato clínico, consulta real, cadastro de paciente ou execução de modelo foi anexado. As rotas conceituais são noindex e não adicionadas ao sitemap. URLs antigas com `?demo=1` continuam abrindo os sites correspondentes.
- Para não distorcer imagem nem encarecer a leitura no celular, cada página trabalha com composição CSS própria e uma quantidade limitada de arte. Aberturas e casos seguem imersivos sem rolagem travada.

| Site | Páginas | Prova funcional |
| --- | --- | --- |
| Casa Vereda | Início, Projetos, Residência, Estúdio | Galeria navegável e percurso da residência |
| Aurea Horlogerie | Início, Coleção, Meridian, Manufatura | Inspeção de materiais e capítulos de fabricação |
| Pulsar AI | Início, Plataforma, Fluxos, Console | Pré-seleção de cenários via URL e execução, pausa e revisão local |
| Velox Performance | Início, Programas, Corrida, Laboratório | Planos/trechos escolhíveis e cálculo de ritmo e parciais |
| Órbita Fintech | Início, Produto, Cenários, Simulador | Comparação, premissas e projeções fictícias, sem transações |
| Noma Botanicals | Início, Coleção, Perfume, Ateliê | Fragrância e tamanho, seleção local de amostras sem compra |
| Dra. Clara Monteiro | Início, Atendimento, Consultório, Agendar | Escolha e revisão de formato/horário, sem agendamento ou coleta |

## Revisão

`scripts/concept-sites-review.mjs` abre as páginas a oito larguras, verifica imagens e links, captura as páginas para revisão visual, testa o caminho entre rotas e percorre uma interação específica de cada site em 390 e 1440 px. Build e navegador são verificações técnicas, não aprovação estética. A experiência continua conceitual e em preview; a versão pública não deve ser promovida sem autorização.
