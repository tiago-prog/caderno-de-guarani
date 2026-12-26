# Pesquisa e revisão geral do Caderno de Guarani

Data: 2026-12-26

## Veredito

A direção correta não é transformar o app em uma plataforma maior. É preservar um núcleo pequeno e tornar cada ação justificável.

O núcleo atual está alinhado com os princípios de aprendizagem que mais importam para este projeto:

1. tentativa de lembrar antes de ver a resposta;
2. feedback imediato;
3. repetição espaçada;
4. frases como unidade principal;
5. leitura contextual opcional;
6. armazenamento local e backup.

A interface ainda possui excesso de apresentação em relação às ações reais. O maior problema é a mistura entre informação, navegação e controle. Alguns elementos parecem funções, mas apenas mudam um estado interno ou levam para uma tela que já está disponível na navegação.

## O que a pesquisa sustenta

### A interface deve remover carga que não ajuda o estudo

A Nielsen Norman Group separa a carga própria da tarefa da carga criada pela interface. A primeira, como tentar lembrar uma frase nova, faz parte do aprendizado. A segunda inclui links redundantes, estilos sem significado e escolhas que poderiam ser evitadas. A recomendação é reduzir a desordem visual, seguir modelos conhecidos e transferir tarefas desnecessárias para o sistema.

Isso confirma a remoção de `Ler` do Leitor. Ler o texto é a tarefa. Ativar um modo chamado `Ler` não acrescenta nada quando o texto já está visível. A mesma lógica vale para `Abrir revisão` e `Ver conteúdo`, que repetem caminhos existentes.

Fonte: [Nielsen Norman Group — Minimize Cognitive Load to Maximize Usability](https://www.nngroup.com/articles/minimize-cognitive-load/)

### A revisão atual tem um fundamento pedagógico correto

A Carnegie Mellon University define prática de recuperação como tentar lembrar uma informação, em vez de apenas relê-la. A tentativa, inclusive quando falha, é útil quando existe feedback posterior. A recomendação é praticar com frequência e em sessões de baixo risco.

A revisão do app já implementa a sequência correta:

```text
Guarani → tentativa → Mostrar resposta → Lembrei ou Travei
```

Essa sequência deve receber mais espaço e menos elementos concorrentes.

Fonte: [Carnegie Mellon University — Retrieval Practice for Improved Learning](https://www.cmu.edu/teaching/resources/instructionalstrategies/activelearningstrategies/retrievalpractice/index.html)

A revisão de Dunlosky e colaboradores classificou prática de testes e prática distribuída como técnicas de alta utilidade, enquanto releitura e marcação foram classificadas como menos consistentes. Isso favorece um app que conduz à lembrança ativa e não um app que transforma a tela em uma biblioteca de informações.

Fonte: [Dunlosky et al. — Improving Students’ Learning With Effective Learning Techniques](https://doi.org/10.1177/1529100612453266)

### Cinco destinos na navegação são aceitáveis, mas não devem crescer

A documentação do Material Design recomenda navegação inferior para três a cinco destinos principais. Também recomenda que os destinos tenham importância semelhante e que a barra não seja usada para ações pontuais.

A documentação da Apple faz a mesma separação: barra de navegação serve para mudar de seção, não para executar a ação da tela atual.

Os cinco destinos atuais podem permanecer:

- Hoje;
- Revisão;
- Frases ou Conteúdo;
- Leitor;
- Backup.

Não deve ser adicionado um sexto destino. Se surgirem configurações, fontes ou diagnóstico, devem ficar dentro de uma área secundária ou da própria tela correspondente.

Fontes: [Material Design — Bottom navigation](https://m2.material.io/components/bottom-navigation) e [Apple Human Interface Guidelines — Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)

### O Leitor deve resolver a dúvida sem tirar o usuário do texto

A análise de padrões de consulta contextual destaca que a busca de uma palavra deve resolver uma dúvida sem transformar a leitura em uma navegação separada. Também recomenda separar consulta de salvamento: ver um sentido não deve automaticamente adicionar uma palavra ao caderno.

Isso confirma três decisões:

- tocar em uma palavra deve mostrar a informação sem obrigar a salvar;
- `Adicionar palavra pessoal` deve ser uma ação separada;
- a posição e a palavra selecionada devem permanecer claras.

A fonte também recomenda distinguir a forma que apareceu no texto do lema ou entrada relacionada. Isso é especialmente importante no Guarani, em que não se deve apresentar uma aproximação como tradução confirmada.

Fonte: [ScreensDesign — Dictionary lookup: keep the reader’s place](https://screensdesign.com/articles/mobile-reader-dictionary-lookup-ux/)

### Conteúdo contextual deve complementar cartões, não substituí-los

Um estudo sobre aplicativo móvel de vocabulário em aprendizagem combinada encontrou resultados positivos associados a conhecimento lexical, facilidade de uso e motivação. O estudo não prova que qualquer aplicativo móvel funciona, mas apoia a combinação de conteúdo contextual com prática intencional.

Para este projeto, a divisão atual faz sentido:

- o Leitor fornece contexto e exposição;
- Frases fornece conteúdo consultável;
- a Revisão fornece recuperação e espaçamento.

Fonte: [Poláková e Klímová — Vocabulary Mobile Learning Application in Blended English Language Learning](https://doi.org/10.3389/fpsyg.2022.869055)

## Vistoria do projeto atual

### Arquitetura visual

`src/App.tsx` concentra shell, navegação, Hoje, Revisão, Frases, Leitor e Backup. Isso ainda funciona, mas dificulta manter uma base para outros projetos.

`src/styles.css` também concentra tokens, shell, cartões, revisão, conteúdo, modais e Leitor. A próxima mudança estrutural deve separar componentes e estilos sem alterar domínio ou armazenamento.

A arquitetura deve ser dividida por feature, mas sem criar abstrações genéricas demais cedo demais.

### Hoje

A tela mostra informações úteis, mas possui caminhos repetidos:

- `Começar sessão` e `Abrir revisão` chamam a mesma função;
- `Ver conteúdo` apenas navega para Frases;
- `Próximo item` mostra uma prévia sem ação;
- `Como estudar` repete instruções já presentes na própria revisão.

Decisão: manter apenas uma ação principal e compactar os indicadores.

### Revisão

O fluxo pedagógico está correto. O problema é a tela intermediária de Revisão, que repete informações da tela Hoje e exige outro clique antes da sessão.

Decisão: a rota Revisão deve iniciar diretamente a sessão, abrir a escolha de 15 ou todos quando necessário, ou informar que não há cartões.

A saída da sessão deve se chamar `Sair da sessão`, pois `← Hoje` não descreve o efeito sobre a sessão atual.

### Conteúdo

Busca e filtro são úteis quando a base cresce. O filtro pode ser opcional no início, mas não deve ser removido por princípio.

A ação de palavra pessoal deve permanecer porque o usuário pode ouvir algo fora do Leitor. Ela deve ter hierarquia menor que o conteúdo oficial.

A tela não precisa transformar cada linha em botão enquanto não houver uma função de detalhe.

### Leitor

O modo inicial é `read`. O botão `Ler` apenas executa `setMode("read")` e não representa uma tarefa que o usuário precise realizar.

Decisões:

- remover `Ler`;
- manter `Editar texto` como ação explícita de alteração;
- usar `Concluir edição` para retornar à leitura;
- manter a biblioteca de textos;
- manter palavras clicáveis no texto;
- tornar o painel lateral informativo, não uma segunda lista de seleção;
- manter uma única ação de adicionar palavra.

Há um problema funcional concreto: `selectedText` existe no estado, mas nunca é preenchido. Portanto, a interface não oferece seleção real de trechos, embora use textos como “seleção” e “trecho”. Até essa capacidade existir, a interface deve falar apenas em palavra.

O uso de `window.prompt` para pedir o sentido da palavra também quebra a consistência visual. Deve ser substituído por um pequeno painel local de adição, sem criar uma nova etapa complexa.

A ação de guardar precisa ser idempotente. Se a palavra já estiver no caderno, o app deve informar isso e não criar uma duplicata.

### Backup

A estrutura está correta porque exportar e restaurar são tarefas diferentes. A confirmação antes da restauração é necessária. O backup também inclui textos do Leitor e deve permanecer compatível com arquivos antigos.

A tela não precisa ganhar histórico, sincronização, conta ou configurações adicionais.

## Decisões de interface

### Manter

- cinco destinos principais;
- uma ação de iniciar a revisão;
- `Mostrar resposta`;
- `Lembrei` e `Travei`;
- escolha de sessão curta ou completa quando houver muitos atrasados;
- busca e filtro de conteúdo;
- frases oficiais separadas de palavras pessoais;
- biblioteca de textos;
- palavras clicáveis no Leitor;
- edição opcional;
- exportação e restauração com confirmação.

### Remover

- marca como botão de retorno para Hoje;
- `Abrir revisão`;
- `Ver conteúdo`;
- `Ler`;
- tela intermediária de Revisão, se a rota puder iniciar diretamente;
- botões individuais do vocabulário lateral;
- segundo botão de guardar palavra;
- linguagem que promete selecionar trechos sem oferecer essa interação;
- glifos `瓜`, `今`, `學` e `文`, pois fazem a base parecer ligada a outro idioma.

### Ajustar

- `Editar` para `Editar texto`;
- retorno para `Concluir edição`;
- `Adicionar palavra` para `Adicionar palavra pessoal` ou `Adicionar anotação pessoal`;
- `← Hoje` para `Sair da sessão`;
- `Frases` como rótulo configurável, podendo ser `Conteúdo` em outros projetos;
- `window.prompt` para modal ou painel visual;
- contador e selos de conferência para não competirem com o conteúdo principal.

## Revisão do SRS

O uso de duas respostas reduz a complexidade e combina com o objetivo pessoal do projeto. A interface não deve expor parâmetros do algoritmo ao usuário.

A pesquisa sobre Anki mostra que sistemas maduros usam múltiplos estados e podem considerar atraso, dificuldade e estabilidade. Isso não significa que este projeto precise adotar FSRS agora. A prioridade é registrar dados confiáveis e observar o uso real.

A implementação atual deve continuar simples enquanto o conjunto de cartões é pequeno:

- acerto e erro;
- cartões atrasados primeiro;
- limite de novos por dia;
- cartão que falha reaparece no fim;
- progresso salvo localmente.

Uma futura evolução pode usar histórico de revisões para avaliar o agendamento, mas não deve começar pela troca do algoritmo.

Fonte: [Anki Manual — Background](https://docs.ankiweb.net/manual/background) e [Anki FAQ — What spaced repetition algorithm does Anki use?](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm)

## Recomendação de arquitetura reutilizável

### Shell

```text
AppShell
├── PrimaryNav
├── PageHeader
└── PageContent
```

### Componentes comuns

```text
Button
Modal
ConfirmAction
EmptyState
Stat
Badge
SearchToolbar
```

### Features

```text
features/
├── today/
├── review/
├── content/
├── reader/
└── backup/
```

Cada feature deve ter a própria página, componentes e estilos. O domínio continua em `domain/`, e a persistência continua em `storage/`.

### Estilos

```text
styles/
├── tokens.css
├── reset.css
├── base.css
└── layout.css

features/
├── today/today.css
├── review/review.css
├── content/content.css
├── reader/reader.css
└── backup/backup.css
```

Os valores de cor, espaçamento, tipografia e breakpoints devem ficar nos tokens. Os nomes de idioma, marca e categorias devem vir de configuração.

## Prioridades

### Prioridade 0 — corrigir promessa e comportamento

1. Remover `Ler`.
2. Remover ou substituir a promessa de seleção de trechos.
3. Trocar `window.prompt` por interface visual.
4. Impedir duplicação ao guardar palavra já existente.
5. Renomear `← Hoje`.

### Prioridade 1 — reduzir a estrutura

1. Remover `Abrir revisão`.
2. Remover `Ver conteúdo`.
3. Reduzir Hoje a uma ação principal e indicadores.
4. Reduzir ou retirar o lobby de Revisão.
5. Tornar o painel de vocabulário informativo.

### Prioridade 2 — separar a base reutilizável

1. Extrair `AppShell` e navegação.
2. Extrair componentes de botão, modal e cabeçalho.
3. Separar features em pastas.
4. Dividir estilos globais e estilos por feature.
5. Mover nomes e rótulos específicos para configuração.

### Prioridade 3 — validar com uso real

Testar três tarefas no celular:

1. abrir o app e começar a revisão;
2. colar um texto, tocar em uma palavra e adicioná-la;
3. exportar e restaurar um backup.

Observar se a pessoa pergunta:

- “onde começo?”;
- “preciso clicar em Ler?”;
- “isso adicionou a palavra ou só mostrou o sentido?”;
- “vou perder meus dados?”;
- “qual é a diferença entre Frases e Leitor?”.

Essas perguntas são sinais de que a interface ainda está cobrando trabalho mental desnecessário.

## Fontes consultadas

- [Nielsen Norman Group — Minimize Cognitive Load to Maximize Usability](https://www.nngroup.com/articles/minimize-cognitive-load/)
- [Material Design — Bottom navigation](https://m2.material.io/components/bottom-navigation)
- [Apple Human Interface Guidelines — Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- [Carnegie Mellon University — Retrieval Practice for Improved Learning](https://www.cmu.edu/teaching/resources/instructionalstrategies/activelearningstrategies/retrievalpractice/index.html)
- [Dunlosky et al. — Improving Students’ Learning With Effective Learning Techniques](https://doi.org/10.1177/1529100612453266)
- [Anki Manual — Background](https://docs.ankiweb.net/manual/background)
- [Anki FAQ — What spaced repetition algorithm does Anki use?](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm)
- [ScreensDesign — Dictionary lookup: keep the reader’s place](https://screensdesign.com/articles/mobile-reader-dictionary-lookup-ux/)
- [Poláková e Klímová — Vocabulary Mobile Learning Application in Blended English Language Learning](https://doi.org/10.3389/fpsyg.2022.869055)
