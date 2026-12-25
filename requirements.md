# Requisitos — Caderno de Guarani

## Objetivo

Aplicativo mobile-first local para estudar frases de Guarani para Português. A primeira versão valida o ciclo essencial de estudo sem servidor, login ou IA.

## Escopo fechado

- O cartão representa uma frase completa em Guarani.
- O exercício principal é ver o Guarani e lembrar o sentido em Português.
- Falar em voz alta é um hábito do estudante, mas não recebe nota do aplicativo.
- As respostas são `Lembrei` e `Travei`.
- Ao travar pela primeira vez, o cartão volta para o fim da sessão.
- Ao travar pela segunda vez na mesma sessão, o cartão fica para o dia seguinte e reinicia o ciclo.
- Os intervalos são 1, 3, 7, 14 e 30 dias.
- Cartões vencidos e atrasados têm prioridade sobre cartões novos.
- O limite padrão é de 5 cartões novos por dia.
- Quando houver muitos atrasados, o usuário pode escolher uma sessão de 15 cartões.
- A frase, a tradução e as partes possuem estados de conferência separados.
- Todas as frases iniciais sem fonte validada começam como `a conferir`.
- O progresso é salvo no dispositivo.
- O backup é exportável, validado e pede confirmação antes de substituir os dados; inclui conteúdo, progresso, palavras pessoais e textos do leitor.
- O usuário pode adicionar uma palavra ou expressão pessoal com apenas a forma em Guarani e o sentido em Português.
- Adições pessoais começam como `a conferir`, entram no mesmo SRS quando incluídas e permanecem separadas do conteúdo oficial.

## Telas da primeira versão

- **Hoje:** revisões, cartões novos, progresso e início da sessão.
- **Revisão:** cartão, revelação da tradução e respostas.
- **Frases:** lista de frases e adições pessoais, busca, situação e estado de conferência.
- **Leitor:** textos locais graduados ou adicionados pelo usuário, modo leitura/edição, seleção de palavras e vocabulário conhecido contextual.
- **Backup:** exportação e restauração.

## Fora do escopo

Servidor, login, banco remoto, IA, dicionário automático, compartilhamento, edição de frases oficiais dentro do app, métricas detalhadas, catálogo independente de palavras, áudio integrado e sincronização entre dispositivos.

O leitor é local e deliberadamente limitado: não promete tradução automática. Quando uma palavra não existe no conteúdo local, ela pode ser selecionada e adicionada manualmente como item pessoal.

## Conteúdo

A adição de palavras isoladas é secundária e opcional. As partes da palavra aparecem apenas como apoio dentro de cada frase. Uma pesquisa lexical ampla será feita em uma etapa posterior; palavras adicionadas pelo usuário não se tornam automaticamente parte da base oficial.
