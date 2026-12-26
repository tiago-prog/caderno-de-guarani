# Arquitetura e design — Caderno de Guarani

## Arquitetura

Aplicação web mobile-first local, sem backend e sem serviços externos.

```text
phrases.json + readerStore
    ↓
domínio puro de revisão e sessão
    ↓
React UI
    ↓
localStorage (conteúdo, progresso e textos do leitor)
    ↓
backup JSON (inclui textos do leitor)
```

As regras de SRS não conhecem React, localStorage ou arquivos. Datas são representadas como `YYYY-MM-DD` para manter o comportamento previsível no celular.

## Organização esperada

- `src/data`: conteúdo local de frases.
- `src/domain`: tipos, agenda SRS, fila de sessão e validação de backup.
- `src/storage`: persistência no dispositivo.
- `src/components`: shell, cartões, navegação e elementos reutilizáveis.
- `src/screens`: Hoje, Revisão, Frases e Backup.
- `src/storage/readerStore.ts`: textos locais do leitor e textos iniciais graduados.
- `src/tests`: testes do domínio.

## Design

### Direção

A linguagem visual do Caderno de Guarani reutiliza o caráter editorial e artesanal do Caderno de Mandarim: papel creme, tinta azul-petróleo, terracota para ação, serif de destaque e detalhes de caderno de estudo.

### Princípios

1. Calma e legibilidade para sessões longas no celular.
2. Hierarquia editorial, sem aparência de painel administrativo.
3. Ações principais claras, com contraste e confirmação visual.
4. Conteúdo linguístico em primeiro plano; decoração apenas como moldura.

### Paleta

- `--paper`: fundo creme.
- `--paper-2`: papel secundário.
- `--paper-3`: superfície de cartão.
- `--ink`: azul-petróleo escuro.
- `--ink-soft`: texto auxiliar.
- `--seal`: terracota de ação.
- `--jade`: verde para estados confirmados.
- `--gold`: estado de conferência pendente.

### Layout

No desktop, navegação lateral estreita e conteúdo editorial amplo. No celular, a navegação lateral desaparece e vira uma barra inferior fixa. A tela de revisão concentra atenção em um único cartão.

O Leitor usa três zonas: biblioteca de textos, área central de leitura/edição e vocabulário contextual informativo. Em telas menores, a biblioteca e o vocabulário viram faixas roláveis para preservar a leitura como foco principal. A leitura é o estado padrão; a edição é uma ação explícita. Palavras são selecionadas no texto, e o painel contextual não funciona como uma segunda navegação.

### Elementos de assinatura

- Marca tipográfica neutra, sem caracteres associados a outro idioma.
- Linhas finas, bordas sem excesso de arredondamento e sombras discretas.
- Rótulos monoespaçados em caixa alta para estados e contagens.

### Tipografia

- `DM Serif Display` para títulos e números importantes.
- `DM Sans` para textos funcionais.
- `JetBrains Mono` para rótulos, estados e datas.
- `Noto Serif SC` é mantida apenas como referência de leitura de caracteres; não é necessária para o conteúdo Guarani.

### Voz

A interface é direta, acolhedora e honesta sobre a conferência do conteúdo.

- CTA: “Começar sessão”.
- Mensagem: “Tente lembrar antes de revelar.”
- Estado: “Esta frase ainda está a conferir.”
