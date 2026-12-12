# Kubo Web / direção da primeira interação

Base: PR #12, commit `52f41afd64eb0d4e7a05a16cb888d03c13ce5d5f`. A versão anterior foi reprovada visualmente: contar páginas não demonstrava a qualidade. Este corte muda a ação central e a composição de cada site, não só o volume de páginas ou a animação. As 28 rotas continuam independentes. A home comercial já aprovada, os serviços, os preços, o logo, as páginas locais e as integrações não foram reconstruídos neste corte.

| Projeto | O primeiro visitante já pode fazer |
| --- | --- |
| Casa Vereda | Trocar o ponto na planta e ver a mesma residência por outro enquadramento. |
| Aurea | Mudar entre mostrador, caixa e movimento; ativar a bancada com geometria original em GLB, inclinar e separar o movimento. Pranchas mantêm a inspeção sem 3D. |
| Pulsar AI | Selecionar um cenário, executar uma etapa em uma simulação local e abrir evidências ou seguir para o console. |
| Velox | Selecionar um trecho da prova e ver parciais mudarem junto da rota. |
| Órbita | Comparar dois cenários no mesmo gráfico, mudar a semana e abrir os valores em tabela. Nenhuma recomendação financeira ou transação. |
| Noma | Escolher um acorde que troca a prancha fotográfica e abre o produto correspondente. Amostras são seleção local, não venda. |
| Clara | Escolher o que quer saber primeiro e levar o formato selecionado à tela de horários fictícios, sem informar dados pessoais. |

O portfólio da Kubo passa a funcionar como uma exposição: o índice muda a cena, apresenta o que testar e mantém links diretos para o site e para o case. A capa de cada estudo foi recapturada do navegador.

## Como a pesquisa virou código
- [Google Model Viewer](https://github.com/google/model-viewer) e [suas anotações](https://modelviewer.dev/examples/annotations/) orientaram a relação entre objeto e controles. A implementação usa Three.js já instalado, com import dinâmico, GLBs originais gerados por `scripts/export-aurea-glb.py` e opção sem WebGL; não instalamos o componente do Google.
- [OnScrollLayoutFormations](https://github.com/codrops/OnScrollLayoutFormations) foi referência de continuidade visual; na Vereda o visitante controla a passagem com a planta, sem captura de scroll.
- [Hydrogen Demo Store](https://github.com/Shopify/hydrogen-demo-store) ajudou na ponte seleção → página de produto, não no desenho visual, na cesta real nem no checkout.
- [TasteSkill](https://github.com/Leonxlnx/taste-skill) orientou a comparação de telas renderizadas. [GSAP Skills](https://github.com/greensock/gsap-skills) foi referência de respeito à preferência de movimento; não instalamos nem executamos seu pacote.
- Não foi copiada marca, mídia ou composição dos repositórios. Os testes documentam comportamento web, não aprovação estética, experiência de Safari físico ou desempenho de campo.

## Validação
`scripts/concept-sites-review.mjs` percorre as 28 rotas nas oito larguras, verifica imagens, links, overflow e erros, e testa as sete ações iniciais e os fluxos de demonstração em 390 e 1440. A bancada 3D recebe verificação local separada em Chromium/WebGL, com pranchas independentes para a alternativa estática. Sem mudanças de produção.
