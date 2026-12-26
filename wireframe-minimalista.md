# Wireframe minimalista — Caderno de estudo

Versão: baixa fidelidade
Data: 2026-12-26

Este documento mostra estrutura, hierarquia e fluxo. Não define cores, fontes ou acabamento visual.

## Decisões que o wireframe assume

- O app abre em **Hoje**.
- A navegação móvel fica fixa na parte inferior.
- A tela principal mostra apenas o necessário para decidir se estudar agora.
- O Leitor abre diretamente no modo de leitura.
- Não existe botão `Ler`.
- A revisão começa diretamente quando há cartões.
- Frases oficiais e anotações pessoais continuam na área de Conteúdo.
- Backup permanece isolado.

## Navegação móvel global

A navegação tem cinco áreas. Cada item possui apenas nome e, se necessário, contador.

```text
┌─────────────────────────────────┐
│                                 │
│           conteúdo              │
│                                 │
├─────────────────────────────────┤
│ Hoje  Revisão  Conteúdo  Leitor │
│                         Backup  │
└─────────────────────────────────┘
```

Em telas muito estreitas, `Backup` pode ficar dentro de uma área utilitária, mas a primeira versão pode manter os cinco itens se a leitura continuar confortável.

## Tela 1 — Hoje

### Estado com estudo disponível

```text
┌─────────────────────────────────┐
│ CADERNO                         │
│ Hoje                            │
│                                 │
│ 8 cartões esperam sua lembrança │
│                                 │
│       [ Começar sessão ]        │
│                                 │
├─────────────────────────────────┤
│ PARA HOJE                       │
│                                 │
│ 8 para revisar      5 novas     │
│                                 │
│ 42 itens no caderno             │
│                                 │
├─────────────────────────────────┤
│ Uma frase por vez.              │
│ Tente lembrar antes de conferir.│
├─────────────────────────────────┤
│ Hoje  Revisão  Conteúdo  Leitor │
│                         Backup  │
└─────────────────────────────────┘
```

### Estado sem estudo disponível

```text
┌─────────────────────────────────┐
│ CADERNO                         │
│ Hoje                            │
│                                 │
│ Tudo em dia.                    │
│                                 │
│ 0 para revisar      0 novas     │
│                                 │
│ 42 itens no caderno             │
│                                 │
│ Você pode consultar o conteúdo  │
│ ou continuar uma leitura.       │
├─────────────────────────────────┤
│ Hoje  Revisão  Conteúdo  Leitor │
│                         Backup  │
└─────────────────────────────────┘
```

### Remover da tela Hoje

- `Abrir revisão`;
- `Ver conteúdo`;
- cartão `Próximo item` sem ação;
- cartão grande `Como estudar`;
- marca clicável;
- explicações repetidas.

## Tela 2 — Revisão

A rota `Revisão` deve levar diretamente à sessão. Não usar uma tela intermediária cheia de estatísticas.

### Antes de revelar

```text
┌─────────────────────────────────┐
│ Sair da sessão        1 / 8     │
│ ───────────────                 │
│                                 │
│                                 │
│             Revy porã pa?       │
│                                 │
│                                 │
│       [ Mostrar resposta ]      │
│                                 │
│ Tente lembrar antes de conferir.│
│                                 │
└─────────────────────────────────┘
```

### Depois de revelar

```text
┌─────────────────────────────────┐
│ Sair da sessão        1 / 8     │
│ ───────────────                 │
│                                 │
│          Tu estás bem?          │
│                                 │
│       frase: conferida          │
│       sentido: a conferir       │
│                                 │
│  [ Travei ]       [ Lembrei ]   │
│                                 │
└─────────────────────────────────┘
```

### Muitos atrasados

Somente quando houver mais de 15 cartões vencidos:

```text
┌─────────────────────────────────┐
│ Há 28 cartões pendentes.        │
│                                 │
│ [ Fazer 15 ]  [ Revisar tudo ]  │
│                                 │
│                         Fechar  │
└─────────────────────────────────┘
```

O modal não deve mostrar explicações longas nem repetir a tela Hoje.

## Tela 3 — Conteúdo

O nome visual pode continuar sendo `Frases` no Guarani, mas o componente-base deve aceitar `Conteúdo` como nome configurável.

```text
┌─────────────────────────────────┐
│ Conteúdo                        │
│ Frases oficiais e anotações suas│
│                                 │
│ [ Buscar frase ou palavra    ]  │
│ [ Todas as situações        v ] │
│                                 │
│ 18 itens                        │
├─────────────────────────────────┤
│ FRASE OFICIAL                   │
│ Revy porã pa?                   │
│ Tu estás bem?                   │
│ situação · saudação             │
│                                 │
├─────────────────────────────────┤
│ FRASE OFICIAL                   │
│ Avy porã.                       │
│ Estou bem.                      │
│ situação · saudação             │
│                                 │
├─────────────────────────────────┤
│ ANOTAÇÕES PESSOAIS              │
│ [ Adicionar anotação pessoal ]  │
│                                 │
│ Hoje  Revisão  Conteúdo  Leitor │
│                         Backup  │
└─────────────────────────────────┘
```

### Regras da tela

- as linhas não são botões enquanto não houver tela de detalhe;
- fonte e estado de conferência aparecem em hierarquia secundária;
- a ação pessoal não deve parecer adicionar conteúdo oficial;
- o filtro pode ser removido se houver poucos itens.

## Tela 4 — Leitor

### Biblioteca e leitura no mobile

```text
┌─────────────────────────────────┐
│ Leitor                 [ + ]    │
│ Textos no dispositivo           │
│                                 │
│ [ Texto de saudação       v ]   │
│ [ Texto de rotina          ]    │
│                                 │
├─────────────────────────────────┤
│ Texto de saudação       [Editar]│
│                                 │
│ Revy porã pa? Avy porã.        │
│ Ha'vy ndee? Xee avy porã avei.  │
│                                 │
│ Toque em uma palavra             │
│                                 │
│ Palavra: avy                    │
│ Sentido: estou / estar bem      │
│                                 │
│       [ Adicionar palavra ]     │
│                                 │
│ Hoje  Revisão  Conteúdo  Leitor │
│                         Backup  │
└─────────────────────────────────┘
```

### Estado de edição

```text
┌─────────────────────────────────┐
│ Leitor                          │
│                                 │
│ Título                          │
│ [ Texto de saudação          ]  │
│                                 │
│ [ Cole aqui o texto...       ]  │
│                                 │
│                                 │
│                 [ Concluir ]    │
└─────────────────────────────────┘
```

### Estado vazio

```text
┌─────────────────────────────────┐
│ Leitor                          │
│                                 │
│ Ainda não há textos.            │
│                                 │
│ Cole um trecho que você ouviu   │
│ fora do app.                    │
│                                 │
│          [ Criar texto ]        │
└─────────────────────────────────┘
```

### Controles removidos do Leitor

- `Ler`;
- botão duplicado de guardar;
- botões individuais do painel de vocabulário;
- promessa de selecionar trechos;
- painel lateral como segunda forma de navegação.

### Interação principal

```text
texto → tocar palavra → ver detalhe → adicionar, se necessário
```

## Tela 5 — Backup

```text
┌─────────────────────────────────┐
│ Backup                          │
│ Seus dados ficam neste aparelho.│
│                                 │
├─────────────────────────────────┤
│ EXPORTAR                        │
│ Guarde uma cópia do conteúdo,   │
│ progresso e textos.             │
│                                 │
│          [ Baixar backup ]      │
│                                 │
├─────────────────────────────────┤
│ RESTAURAR                       │
│ Traga um arquivo já salvo.      │
│                                 │
│          [ Escolher arquivo ]   │
│                                 │
│ Hoje  Revisão  Conteúdo  Leitor │
│                         Backup  │
└─────────────────────────────────┘
```

### Confirmação de restauração

```text
┌─────────────────────────────────┐
│ Restaurar este arquivo?         │
│                                 │
│ 42 itens, 3 textos e progresso  │
│ serão colocados neste aparelho. │
│                                 │
│ [ Cancelar ]        [ Restaurar]│
└─────────────────────────────────┘
```

## Expansão para desktop

No desktop, a navegação pode ficar em uma coluna fixa. O conteúdo não deve ganhar controles extras apenas porque existe mais espaço.

```text
┌──────────────┬────────────────────────────────────┐
│ Caderno      │                                    │
│              │  título da tela                    │
│ Hoje         │  ação principal                    │
│ Revisão      │                                    │
│ Conteúdo     │  conteúdo principal                 │
│ Leitor       │                                    │
│ Backup       │                                    │
│              │                                    │
│ local        │                                    │
└──────────────┴────────────────────────────────────┘
```

No Leitor desktop, três zonas podem existir sem criar funções novas:

```text
┌──────────────┬──────────────────────────┬──────────────┐
│ Meus textos  │ Texto para leitura       │ Informação   │
│              │                          │ contextual   │
│              │ palavras tocáveis        │              │
└──────────────┴──────────────────────────┴──────────────┘
```

A zona direita deve explicar a palavra selecionada, não funcionar como uma segunda biblioteca clicável.

## Sistema visual mínimo

Usar apenas três tipos de ação:

```text
[ Primária ]       iniciar, revelar, confirmar
[ Secundária ]     editar, escolher arquivo, adicionar
Texto simples      sair, cancelar, fechar
```

Ações destrutivas usam apenas uma variação de cor e confirmação. Não criar uma classe especial por tela.

## Perguntas para análise antes da implementação

1. A navegação precisa mesmo manter cinco itens no celular, ou Backup pode ficar em uma área utilitária?
2. O filtro de situação já é necessário com o volume atual de frases?
3. O usuário precisa ver a informação de conferência em todas as linhas de Conteúdo?
4. O painel lateral do Leitor deve continuar existindo no celular ou aparecer apenas em telas largas?
5. A ação `Adicionar palavra` deve abrir um modal ou um painel pequeno dentro da própria tela?
6. O contador `No caderno` é útil na tela Hoje ou pode desaparecer?

## Decisão provisória

A menor interface coerente é composta por:

- Hoje com uma ação;
- Revisão sem lobby;
- Conteúdo com busca;
- Leitor com leitura direta e edição opcional;
- Backup com duas operações;
- cinco itens de navegação;
- nenhum botão `Ler`;
- nenhuma ação duplicada para o mesmo resultado.
