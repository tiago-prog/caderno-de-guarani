# Auditoria completa dos botões

Data: 2026-12-26

## Critério

Cada botão foi avaliado pela pergunta: “ele ajuda o usuário a estudar, navegar ou proteger seus dados?”. Um botão que apenas repete uma ação existente deve ser removido ou transformado em informação não clicável.

Classificação:

- **Manter:** ação essencial ou claramente útil.
- **Manter, mas ajustar:** ação válida com texto, posição ou hierarquia ruim.
- **Fundir:** existem dois caminhos para a mesma ação.
- **Remover:** não acrescenta valor suficiente.
- **Risco:** pode causar perda de dados, interpretação errada ou expectativa que não é cumprida.

## 1. Marca e navegação global

| Local | Botão | Ação | Decisão |
|---|---|---|---|
| Sidebar e topo móvel | Marca “Caderno” | Vai para Hoje | **Manter**. É um atalho previsível para a tela inicial. |
| Sidebar | Hoje | Abre `/` | **Manter**. É o ponto de entrada principal. |
| Sidebar e barra móvel | Revisão | Abre `/review` | **Manter**. Permite começar diretamente pela revisão. |
| Sidebar e barra móvel | Frases | Abre `/phrases` | **Manter**. É a consulta da base local. |
| Sidebar e barra móvel | Leitor | Abre `/reader` | **Manter**. É uma atividade diferente da consulta de frases. |
| Sidebar e barra móvel | Backup | Abre `/backup` | **Manter**. Protege os dados locais. |

### Observação

A navegação tem cinco destinos. Cinco é o limite razoável para a barra móvel. Não adicionar outra seção sem fundir ou remover uma existente.

## 2. Tela Hoje

| Botão | Ação | Decisão |
|---|---|---|
| `Começar sessão` no cabeçalho | Chama `requestSession` | **Manter** como CTA principal. |
| `Abrir revisão` no cartão “Para revisar” | Chama exatamente `requestSession` | **Fundir**. É duplicado do botão do cabeçalho. Remover o botão ou tornar o cartão inteiro clicável, mas não manter os dois. |
| `Ver conteúdo` no cartão “No caderno” | Abre Frases | **Manter, mas ajustar**. É útil, porém deve ser um link secundário, não competir com a revisão. |

### Elementos que parecem botão, mas não são

- Cartão “Novas hoje”: não tem ação e deve permanecer informativo.
- Barra de progresso diária: não precisa ser clicável.
- Cartão “Próximo item”: atualmente não abre a revisão. Não transformar em botão sem criar uma ação clara; o melhor é deixá-lo como prévia.
- Bloco “Como estudar”: informativo, não precisa de botão.

## 3. Modal de muitos atrasados

| Botão | Ação | Decisão |
|---|---|---|
| `×` | Fecha o modal | **Manter**. Necessário para cancelar sem escolher uma sessão. |
| `Fazer 15` | Inicia sessão limitada | **Manter**. Responde ao caso de muitos atrasados. |
| `Revisar tudo` | Inicia sessão completa | **Manter**. É a alternativa principal para quem deseja continuar. |

### Ajuste recomendado

O modal não deve aparecer novamente depois de uma escolha válida. O fluxo atual já fecha o estado ao iniciar; manter assim.

## 4. Tela Revisão antes da sessão

| Botão | Ação | Decisão |
|---|---|---|
| `Começar sessão` | Chama `onStart` | **Manter**. A rota `/review` precisa ter uma entrada própria. |

### Duplicação aceitável

Este botão repete a possibilidade de iniciar encontrada em Hoje, mas não é redundante dentro da própria tela. A pessoa pode abrir `/review` diretamente pelo menu.

## 5. Cartão durante a revisão

| Botão | Ação | Decisão |
|---|---|---|
| `← Hoje` | Sai da sessão e volta para Hoje | **Manter, mas ajustar**. O texto sugere voltar para Hoje, mas pode abandonar uma sessão em andamento. Deve pedir confirmação se já houver progresso ou ser renomeado para `Sair da sessão`. |
| `Mostrar resposta` | Revela a tradução | **Manter**. É o núcleo do exercício. |
| `Travei` | Registra falha e agenda conforme SRS | **Manter**. É uma das duas respostas fundamentais. |
| `Lembrei` | Registra acerto e agenda conforme SRS | **Manter**. É uma das duas respostas fundamentais. |

### Risco importante

`← Hoje` pode parecer uma navegação simples, mas descarta a sessão em andamento da tela. O progresso dos cartões já respondidos é salvo, porém o usuário pode não entender isso. A ação precisa ser explícita: `Sair da sessão` ou confirmação antes de sair.

## 6. Tela Frases

| Botão | Ação | Decisão |
|---|---|---|
| `Adicionar palavra` | Abre modal de palavra pessoal | **Manter, mas ajustar**. A função é secundária e deve ter hierarquia menor que a consulta da base. |
| `×` do modal | Fecha sem salvar | **Manter**. Necessário. |
| `Cancelar` | Fecha sem salvar | **Manter**. Redundante com `×`, mas aceitável em modal de preenchimento; se a interface precisar ser mais minimalista, remover o `×` e manter apenas `Cancelar`. |
| `Adicionar` | Salva palavra pessoal | **Manter**. Deve permanecer desativado enquanto faltarem forma e sentido. |

### Elementos que não devem virar botões

As linhas de frases e palavras pessoais são atualmente consulta. Não devem parecer clicáveis enquanto não houver uma tela de detalhe ou uma ação associada.

### Ajuste de prioridade

O botão `Adicionar palavra` não deve competir com o conteúdo oficial. Deve ser um botão quieto ou um link secundário.

## 7. Leitor

| Botão | Ação | Decisão |
|---|---|---|
| `Novo texto` no cabeçalho | Cria documento local | **Manter** quando já existem textos. |
| `Criar texto` no estado vazio | Cria documento local | **Manter apenas no estado vazio**. Não aparece junto com `Novo texto`. |
| Lista de textos | Seleciona documento | **Manter**. É a navegação da biblioteca. |
| `Ler` | Ativa modo de leitura | **Manter**, mas pode virar uma aba segmentada mais discreta. |
| `Editar` | Ativa textarea | **Manter**. É necessário para colar e alterar conteúdo. |
| `Apagar` | Exclui texto após confirmação | **Manter, mas tratar como destrutivo**. Deve ficar visualmente separado dos modos Ler/Editar. |
| Palavras no texto | Seleciona uma palavra | **Manter**. É a interação principal do leitor. Deve ter estado visual e acessibilidade. |
| Itens do vocabulário lateral | Selecionam palavra | **Manter**. É uma segunda forma útil de navegar pelo vocabulário. |
| `Guardar seleção no caderno` na barra inferior | Adiciona palavra ou trecho | **Fundir** com o botão do detalhe lateral. Uma única ação deve existir por seleção. |
| `Guardar no caderno` no detalhe lateral | Adiciona palavra selecionada | **Manter** como ação contextual, removendo o botão duplicado da barra inferior. |

### Problemas de botões no leitor

1. A palavra clicável é renderizada como botão, o que é bom para teclado, mas o texto inteiro fica fragmentado para cópia e seleção. O modo Editar deve ser a alternativa clara para selecionar expressões.
2. O botão de guardar seleção aparece mesmo quando a seleção já é uma entrada oficial. Isso pode criar duplicatas; a interface deve dizer `Já está no caderno` ou desabilitar a ação.
3. O leitor usa `window.prompt` para pedir a tradução. Não é um botão, mas interrompe a experiência e deve ser substituído por um pequeno modal.
4. `Ler` e `Editar` são válidos, mas não precisam ter aparência de dois CTAs iguais. Um controle segmentado mais discreto reduziria ruído.
5. `Apagar` não deve usar a mesma aparência dos botões de modo.

## 8. Backup

| Botão | Ação | Decisão |
|---|---|---|
| `Baixar backup` | Exporta conteúdo, progresso e leitor | **Manter**. Proteção essencial dos dados. |
| `Escolher arquivo` | Abre seletor de arquivo | **Manter**. Necessário para restaurar. |
| `×` do modal de restauração | Fecha sem alterar dados | **Manter**. Segurança. |
| `Cancelar` | Fecha sem restaurar | **Manter**. Ação de segurança explícita. |
| `Restaurar` | Substitui dados após confirmação | **Manter, mas destacar o risco**. Deve mostrar conteúdo, textos e progresso que serão substituídos. |

### Risco importante

`Restaurar` é uma ação destrutiva. O texto de confirmação deve dizer claramente que o conteúdo atual será substituído. O comportamento de preservar textos atuais em backups antigos deve continuar documentado.

## 9. Resumo de decisões

### Remover ou fundir primeiro

1. Remover `Abrir revisão` ou fundi-lo com o cartão “Para revisar”.
2. Manter apenas um botão de criação no leitor, dependendo do estado.
3. Manter apenas um botão de guardar seleção.
4. Considerar remover o `×` do modal de palavra e deixar `Cancelar` como único cancelamento.

### Ajustar sem remover

1. Renomear `← Hoje` para `Sair da sessão` e confirmar quando necessário.
2. Rebaixar visualmente `Adicionar palavra`.
3. Separar visualmente `Apagar` de `Ler` e `Editar`.
4. Trocar o `prompt` do leitor por modal local.
5. Desabilitar guardar quando a palavra já existe ou informar claramente que é uma adição pessoal diferente.

### Manter

- Navegação principal.
- `Mostrar resposta`.
- `Lembrei` e `Travei`.
- Escolha entre 15 e tudo quando há atrasados.
- Backup e confirmação de restauração.
- Seleção de palavra e biblioteca de textos.

## Ordem de execução sugerida

1. Remover duplicações de Hoje e do leitor.
2. Corrigir a saída da sessão.
3. Rebaixar ações secundárias.
4. Substituir o `prompt` por modal.
5. Melhorar estados de palavra já conhecida e seleção.
6. Só então revisar tipografia, ícones e marca visual.
