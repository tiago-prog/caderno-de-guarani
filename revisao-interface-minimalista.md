# Revisão da interface minimalista e reutilizável

Data: 2026-12-26

## Objetivo

Transformar o Caderno de Guarani em uma base visual e estrutural que possa ser reutilizada em outros projetos de estudo, sem carregar elementos específicos do Guarani, do Mandarim ou de uma identidade decorativa excessiva.

A regra principal é:

> Cada tela deve ter uma tarefa principal, uma ação principal e o mínimo de informação auxiliar.

## Diagnóstico

A interface atual é organizada, mas apresenta três camadas misturadas:

1. estrutura geral do aplicativo;
2. explicações sobre o método;
3. ações reais de estudo e manutenção.

Isso causa cartões informativos que não são acionáveis, botões duplicados e estados visuais que parecem funções independentes.

O problema não é somente quantidade de botões. É a quantidade de decisões que o usuário precisa interpretar.

## Princípios da nova interface

### 1. Uma tarefa principal por tela

- Hoje: começar ou entender a quantidade de estudo.
- Revisão: lembrar, revelar e responder.
- Conteúdo: procurar e consultar.
- Leitor: ler e selecionar uma palavra.
- Backup: exportar ou restaurar.

Tudo que não serve à tarefa principal deve ser secundário ou sair da tela.

### 2. Um CTA principal por tela

Cada tela deve ter no máximo uma ação visualmente dominante.

- Hoje: `Começar sessão`.
- Revisão: `Mostrar resposta` ou as respostas `Lembrei`/`Travei`.
- Conteúdo: nenhum CTA dominante; a busca é o foco.
- Leitor: `Novo texto` ou `Editar texto`, conforme o estado.
- Backup: `Baixar backup` e `Escolher arquivo` são duas operações independentes e justificadas.

### 3. Estados não devem parecer funções

Informações como quantidade de cartões, estado de conferência e número de textos não devem parecer botões.

Os cartões podem continuar existindo como agrupamento visual, mas não devem sugerir uma ação se não houver ação.

### 4. O método deve aparecer no comportamento, não em explicações repetidas

O usuário aprende o método ao executar:

1. ver a frase;
2. tentar lembrar;
3. revelar;
4. responder.

O cartão fixo `Como estudar` e textos explicativos repetidos podem ser reduzidos ou removidos depois da primeira utilização.

## Estrutura recomendada do aplicativo

### Navegação principal

Manter cinco áreas enquanto o app ainda é pequeno:

- Hoje;
- Revisão;
- Frases ou Conteúdo;
- Leitor;
- Backup.

Para uma base reutilizável, `Frases` deve ser renomeável para `Conteúdo`. O nome específico pode ser configurado por projeto.

A marca não deve ser botão. A navegação já possui `Hoje`.

A barra lateral desktop e a barra móvel são duas apresentações do mesmo componente, não duas estruturas independentes.

### Identidade visual

Remover símbolos que remetem a outro projeto ou idioma, como o selo com caractere chinês `瓜` e os glifos `今`, `學` e `文`.

Substituir por:

- ícones neutros;
- SVGs simples;
- ou apenas texto bem tipografado.

A base reutilizável não deve nascer com uma identidade cultural equivocada.

## Tela Hoje minimalista

### Deve mostrar

- título `Hoje`;
- quantidade de cartões vencidos;
- quantidade de novos disponíveis;
- quantidade total no caderno;
- um único botão `Começar sessão`.

### Deve sair ou ser reduzido

- `Abrir revisão`;
- `Ver conteúdo`;
- cartão `Próximo item` sem ação;
- cartão permanente `Como estudar`;
- explicações repetidas sobre a revisão.

Uma composição possível:

```text
Hoje

[Começar sessão]

8 para revisar     5 novas hoje     42 no caderno
```

Se não houver nada para revisar:

```text
Tudo em dia.
Você pode consultar o conteúdo ou ler um texto.
```

A segunda frase pode ser apenas texto, sem botão duplicado.

## Tela Revisão minimalista

A revisão deve ocupar a tela e remover distrações.

### Antes da sessão

Evitar uma tela intermediária completa. Ao abrir `Revisão`:

- iniciar diretamente quando houver cartões;
- abrir a escolha de 15 ou todos quando houver muitos atrasados;
- mostrar uma mensagem simples quando não houver cartões.

### Durante a sessão

Estado inicial:

```text
Frase em Guarani

[Mostrar resposta]
```

Estado revelado:

```text
Sentido em português

[Travei] [Lembrei]
```

Manter apenas uma saída discreta, como `Sair da sessão`.

Não exibir explicações decorativas, fontes ou partes da palavra em posição que concorra com a resposta principal. Esses dados podem aparecer abaixo, em hierarquia menor.

## Tela Conteúdo

Renomear internamente a ideia de `Frases` para `Conteúdo`, permitindo que cada projeto apresente seu próprio nome.

### Foco

- busca;
- filtro opcional;
- lista de frases oficiais;
- separação visual de palavras pessoais.

### Ação pessoal

`Adicionar palavra` deve ser uma ação secundária. Uma formulação mais reutilizável é:

> `Adicionar anotação pessoal`

O conteúdo oficial não deve parecer editável pelo usuário.

### Remover

- ações nas linhas que não possuem detalhe real;
- excesso de selos de verificação em cada linha, se eles dificultarem a leitura;
- filtros complexos antes de haver conteúdo suficiente para justificá-los.

## Leitor minimalista

O Leitor deve ter três responsabilidades, nesta ordem:

1. mostrar o texto;
2. permitir editar o texto quando necessário;
3. permitir tocar numa palavra para adicioná-la ao caderno.

### Estado normal

```text
Meus textos       [Novo texto]

Título                         [Editar texto] [Apagar]
Texto legível e clicável

Palavra selecionada: ...       [Adicionar palavra pessoal]
```

Não deve existir botão `Ler`. Abrir o texto já é ler.

### Estado de edição

```text
Título
[textarea]

[Concluir edição]
```

Não manter simultaneamente `Ler` e `Editar`.

### Vocabulário contextual

O painel lateral deve ser informativo, não uma segunda navegação.

- palavras no texto são clicáveis;
- o painel mostra a informação correspondente;
- itens da lista lateral não precisam ser botões;
- deve existir apenas uma ação de adicionar.

A interface não deve prometer seleção de trechos enquanto a seleção de trecho não existir de fato.

## Tela Backup

Manter a estrutura simples:

```text
Exportar
[Baixar backup]

Restaurar
[Escolher arquivo]
```

A confirmação de restauração é necessária porque substitui dados. Não adicionar histórico, sincronização ou outras opções nesta tela.

## Sistema de controles reutilizável

A base deve ter somente quatro níveis de controle.

### Primário

Uma ação principal por tela.

Exemplo: `Começar sessão`, `Mostrar resposta`, `Baixar backup`.

### Secundário

Ações importantes, mas não dominantes.

Exemplo: `Editar texto`, `Adicionar anotação pessoal`, `Escolher arquivo`.

### Texto

Navegação ou saída simples.

Exemplo: `Sair da sessão`, `Cancelar`.

### Destrutivo

Ações que removem ou substituem dados.

Exemplo: `Apagar`, `Restaurar`.

Não criar uma classe visual diferente para cada tela.

## Componentes que deveriam ser reutilizados

Para servir de base a outros projetos, a interface deve separar componentes genéricos de conteúdo específico:

- `AppShell`;
- `PrimaryNav`;
- `PageHeader`;
- `PrimaryButton`;
- `SecondaryButton`;
- `TextButton`;
- `DangerButton`;
- `Modal`;
- `EmptyState`;
- `Stat`;
- `SearchToolbar`;
- `ContentRow`;
- `StudyCard`;
- `ReaderLayout`;
- `LocalBackupPanel`.

Os nomes de idioma, símbolos, frases e categorias devem vir de configuração ou dados, não ficar incorporados nos componentes visuais.

## O que não deve entrar na base agora

- dicionário automático;
- áudio;
- tradução automática;
- seleção avançada de trechos;
- métricas de leitura;
- gamificação;
- notificações;
- sincronização;
- contas;
- editor de conteúdo oficial;
- vários modos de leitura;
- painel lateral cheio de ações.

## Resultado esperado

A versão minimalista deve permitir que uma pessoa:

1. abra o app;
2. veja se há revisão;
3. inicie com um toque;
4. responda os cartões;
5. consulte frases;
6. abra um texto;
7. toque numa palavra;
8. registre uma anotação pessoal;
9. faça backup.

Se um elemento não ajuda uma dessas tarefas, ele deve ser questionado antes de permanecer.

## Ordem de redução recomendada

1. Remover `Ler` do Leitor.
2. Remover `Abrir revisão`.
3. Remover `Ver conteúdo`.
4. Remover o botão da marca.
5. Remover a tela intermediária de Revisão ou reduzi-la a uma entrada automática.
6. Manter apenas um botão de adicionar palavra no Leitor.
7. Tornar o vocabulário lateral informativo, não interativo.
8. Remover os cartões sem ação de Hoje.
9. Substituir glifos culturais específicos por ícones neutros.
10. Só depois extrair componentes reutilizáveis.
