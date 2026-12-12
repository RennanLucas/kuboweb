# Kubo Web / Opening Cut

## Direção e narrativa

1. **Matéria.** Uma escultura de titânio, vidro e luz abre o site. O título e a proposta comercial são HTML, legíveis desde o início. A câmera faz uma aproximação breve; não há vídeo obrigatório, canvas na abertura ou espera para liberar a navegação.
2. **Em cartaz.** Passagem do grafite para papel verde. Nexo, Forma e Atlas têm uma interface demonstrável; o acesso aos cases é um link explícito.
3. **Projetos.** A lista de projetos apresenta arte de campanha em vez de repetir as interfaces. Nexo usa linhas de luz; Forma, uma peça de mobiliário; Atlas, relevo e topologia. São estudos autorais, não clientes nem resultados comprovados.
4. **Rotas de apoio.** Estúdio, comércio, manutenção e atendimento têm capas vetoriais leves. Nas cidades, as cores e a composição são parametrizadas por região e slug; são estampas abstratas, não mapas geográficos.
5. **Ação.** O menu leva a uma URL de contato, tem retorno de foco por teclado e não reutiliza dashboards como fundo mobile. O briefing não envia nada automaticamente: a pessoa revisa no WhatsApp.

Referências de método: [Lusion](https://lusion.co/) (separação entre posição do estúdio e demonstração do trabalho), [Awwwards / Sites of the Day](https://www.awwwards.com/websites/sites_of_the_day/) (padrão de avaliação, não alegação de prêmio). Nenhum logo, código ou composição de terceiros foi copiado.

## Mídia e movimento

- A arte original da abertura tem 1672 × 941 px. A entrega seleciona WebP de 720, 1200 ou 1672 px; não se apresenta como 4K nativo.
- Forma tem CGI WebP próprio. Nexo, Atlas e as estampas editoriais são vetores que se mantêm nítidos em resoluções altas.
- Dolly e cortes usam CSS, respeitando movimento reduzido. Conteúdo, CTA e alternativas de teclado não dependem das animações.

## Verificação e limites

- Rodar typecheck, build com `KUBO_PREVIEW=1` e a auditoria de navegador sobre o SHA publicado.
- Conferir as 58 rotas nas três classes de tela, revisão de teclado e toque, e estados de menu, pesquisa, diagnóstico, formulário, demonstrações e projetos.
- Inspecionar capturas e vídeos visualmente. A existência de um artefato ou um deploy READY não é aprovação estética.
- Não promover, mesclar em main, excluir projetos, enviar leads reais nem remover a proteção do preview.

## Critérios práticos de revisão

- A abertura ocupa a primeira dobra sem sobrepor a linha editorial no menu. A arte preenche o lado direito em desktop e o fundo do mobile sem esconder links.
- O estudo em cartaz é uma seção independente, não o mockup flutuante antigo; os controles devem continuar clicáveis sobre toda a faixa.
- Nas capas municipais, comparar cidades curtas e longas em 390, 768 e 1440 px. O mesmo sistema visual é intencional; o selo regional não deve sumir na versão pequena.
- Na revisão do processo, verificar contraste de legenda e título no papel claro antes de olhar a cena interna. O teclado deve fechar o menu e devolver o foco ao botão inicial.

## Segundo corte: além da abertura

- Os quatro serviços têm capítulos próprios. Websites usam camadas de arquitetura; landing pages, sequência de leitura; anúncios, um sinal ao longo do percurso; aplicativos, camadas de produto. Cada desenho é vetorial e responde à etapa selecionada. A alternativa “Ver todas as etapas” deixa o escopo completo disponível em texto.
- As páginas municipais agora conectam a edição local às três soluções correspondentes. Os preços, o modelo de atendimento online e o conteúdo do briefing foram preservados.
- O encerramento reúne o crédito do estúdio, a marca, os caminhos de navegação e a volta ao topo. A imagem de rodapé é carregada sob demanda, e a navegação funciona sem interação externa.
- A auditoria inclui mudança de estágio nos quatro capítulos, expansão do escopo, navegação no município de nome longo e links do rodapé.

### Revisão visual das capas

Cinco famílias de pranchas regionais usam traçados próprios e variação por cidade; são ilustrações abstratas, não mapas nem dados locais. A capa de comércio usa volumes de embalagem em perspectiva para ligar vitrine, pedido e entrega. O SVG mantém o rodapé tipográfico separado da geometria.

### Acabamento comercial e pós-lançamento

A página de loja demonstra um percurso completo sem venda, pagamento ou cadastro real: vitrine, escolha conceitual de acabamento, quantidade e revisão. Usa a mídia autoral de Forma para vincular o capítulo comercial ao portfólio. A manutenção foi redesenhada como uma sequência editorial de conteúdo, operação e plano, preservando preço e escopo existentes. O contato compartilhado dá continuidade ao tom do site; loja e manutenção têm chamadas próprias.

### Movimento no percurso completo

A câmera se desloca com a rolagem, em vez de repetir uma animação automática. Abertura, pranchas dos cases, capas regionais, capítulos dos serviços e encerramento usam profundidades distintas. Nos cases Nexo e Atlas, o traço em destaque se forma no enquadramento. Mudanças de cena no menu, nos serviços, nos destaques e na sacola têm um corte suave. Sem travar rolagem, sem deslocar links no fluxo da página e sem esconder texto à espera de JavaScript. Com movimento reduzido, o controlador e a linha de progresso se desligam, inclusive quando a preferência muda com a página aberta.

### Montagem: matéria, luz e movimento contínuo

Novos estudos CGI abastecem a abertura, as cinco famílias municipais, as páginas auxiliares e três projetos conceituais. Os recortes regionais são paisagens abstratas, não fotos documentais. Os gráficos e protótipos continuam nas páginas como explicar o projeto, não como substituto da direção de arte. As imagens WebP têm dimensões e pesos próprios para web, sem prometer 4K nativo.

Os primeiros planos têm movimento ambiente de luz e câmera, inclusive sem rolar. A rolagem continua livre. Pausar movimento é uma escolha persistente no navegador e a preferência de movimento reduzido do sistema tem precedência. Os loops fora de vista são pausados por IntersectionObserver e as interações funcionam sem animar.
