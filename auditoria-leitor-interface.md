# Auditoria do leitor e da interface

Data: 2026-12-26

## Conclusão geral

A interface está funcional, mas ficou mais rica do que o método do Caderno exige. O maior risco não é falta de função; é duplicação de caminhos e excesso de controles que competem com a ação principal: ler, revisar ou guardar uma palavra.

Não foram feitas remoções nesta auditoria.

## Remoções ou simplificações recomendadas

### 1. Tela Hoje: dois botões para começar a mesma sessão

Existem `Começar sessão` no cabeçalho e `Abrir revisão` no cartão “Para revisar”. Ambos chamam exatamente `requestSession`.

Recomendação: manter somente `Começar sessão` no cabeçalho e transformar o cartão em informação. Se o cartão continuar clicável, ele não deve ter um segundo botão.

Prioridade: alta.

### 2. Leitor: dois botões para criar o primeiro texto

Quando não há texto, aparecem `Novo texto` no cabeçalho e `Criar texto` no estado vazio.

Recomendação: no estado vazio, manter apenas `Criar texto`; no estado com textos, manter apenas `Novo texto` no cabeçalho.

Prioridade: média.

### 3. Leitor: guardar seleção aparece em dois lugares

A ação `Guardar seleção no caderno` aparece na barra inferior e novamente no detalhe da palavra selecionada.

Recomendação: manter uma única ação contextual no painel lateral. A barra inferior deve mostrar apenas o estado da seleção ou uma instrução curta.

Prioridade: alta.

### 4. Tela Revisão: entrada duplicada, mas aceitável

A tela Hoje inicia uma sessão e a tela Revisão também possui um botão para iniciar. A duplicação é menos grave porque Revisão é uma rota direta e precisa funcionar como ponto de entrada independente.

Recomendação: manter, mas usar o mesmo texto e a mesma hierarquia visual. Não criar mais atalhos.

Prioridade: baixa.

## Controles úteis que devem permanecer

- `Lembrei` e `Travei`: núcleo do método SRS.
- `Mostrar resposta`: necessário para separar tentativa e resposta.
- `Fazer 15` e `Revisar tudo`: necessários quando existem muitos atrasados.
- Busca e filtro em Frases: úteis para consulta local.
- `Adicionar palavra`: secundário, mas autorizado pelo método pessoal.
- `Ler` e `Editar`: são dois modos diferentes e não são redundantes.
- Seleção de texto e guarda no caderno: conecta o leitor ao método pessoal.
- `Baixar backup`, escolher arquivo, cancelar e restaurar: necessários para preservar dados.
- Apagar texto: necessário, mas deve continuar pedindo confirmação.

## Problemas de clareza, não necessariamente botões inúteis

### Leitor

- No modo Ler, é possível tocar em uma palavra, mas não selecionar uma expressão inteira. A interface deve dizer claramente: “Toque em uma palavra; para uma expressão, use Editar”.
- O painel se chama “Vocabulário do texto”, mas só mostra entradas já conhecidas. O título deveria indicar “Conhecido neste texto” ou mostrar também uma seção “Para conferir”.
- A palavra pode receber o sentido por `window.prompt`. Funciona, mas é uma experiência frágil no celular e interrompe o fluxo. No futuro, deve virar um pequeno painel ou modal local.
- O leitor salva a cada alteração. Isso é adequado para não perder texto, mas precisa de um indicador discreto “salvo neste dispositivo” para tornar o comportamento visível.
- Expressões relacionadas podem aparecer quando uma parte coincide com uma entrada, mas isso deve ser sempre identificado como expressão, nunca como tradução isolada.

### Frases

- O filtro usa valores como `Conjunto 1 · saudações`, misturando conjunto, tema e estado. Isso é útil internamente, mas pouco limpo para o usuário.
- Não há ação ao tocar em uma frase da lista. Se a lista é apenas consulta, as linhas não devem parecer cartões clicáveis.
- “Adicionar palavra” fica mais visível que a função principal, embora seja secundária. Deve ter hierarquia menor.

### Hoje

- “Novas hoje” mostra disponibilidade, enquanto “No caderno” mostra quantidade total. Ambos são úteis, mas o cartão “Como estudar” ocupa espaço e repete a lógica já explicada na revisão.
- O bloco “Próximo item” mostra a frase, mas não abre diretamente a revisão. Isso cria uma expectativa de interação que não existe.
- O indicador visual de progresso diário é informativo, mas não permite ação; deve permanecer discreto.

### Navegação

- Cinco itens na navegação móvel são o limite aceitável. Não adicionar novas telas sem remover ou agrupar alguma existente.
- “Frases” e “Leitor” são diferentes: Frases é base consultável; Leitor é material contínuo. Essa separação deve permanecer.
- O selo visual com `瓜` ainda remete ao Caderno de Mandarim. Não é um botão inútil, mas é uma inconsistência de identidade do projeto Guarani e deve ser corrigida depois.

## Ordem de correção recomendada

1. Remover o botão duplicado `Abrir revisão` do cartão de Hoje.
2. Remover o segundo botão de criação no estado vazio do leitor.
3. Deixar uma única ação de guardar seleção.
4. Trocar o `prompt` por um painel pequeno de adição contextual.
5. Diferenciar “vocabulário conhecido” de “itens para conferir”.
6. Adicionar indicação discreta de salvamento local.
7. Limpar nomes de situações e filtros.
8. Só depois avaliar mudanças estéticas ou novos recursos.

## Decisão de escopo

Não adicionar agora:

- dicionário automático;
- tradução ao tocar;
- áudio;
- leitor de PDF ou arquivo complexo;
- marcação de progresso por palavra;
- várias ações de anotação;
- métricas de leitura.

Esses recursos aumentariam a superfície do app antes de o fluxo mínimo estar limpo.
