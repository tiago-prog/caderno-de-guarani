# Auditoria do lote lexical bruto

Data da auditoria: 2026-12-24

## Resultado

O lote contém **162 registros JSON válidos**, além de linhas de contagem no final. Foram encontrados **2 duplicatas por forma**, **34 registros sem URL**, **30 registros cuja URL principal é a Wikipédia**, **37 registros já marcados como parcial**, e **125 registros marcados como conferidos pelo gerador**.

Também há **13 formas com hífen de morfema**, que não foram transformadas em cartões isolados.

## Decisão

Somente 8 cartões foram incorporados ao Conjunto 2. Eles usam exemplos localizados diretamente no texto do léxico de Dooley e foram convertidos para o schema oficial do app.

Os demais registros continuam fora do conteúdo oficial porque apresentam uma ou mais destas condições:

- fonte sem URL rastreável;
- Wikipédia como fonte principal;
- forma flexionada apresentada como lema;
- morfema preso ou prefixo sem contexto suficiente;
- tradução cultural simplificada;
- frase de material de aula sem identificação de documento;
- duplicata ou variante ainda não comparada;
- OCR ou segmentação que exige conferência visual.

## Cartões incorporados

- `gn-016` — `Aike opy.`
- `gn-017` — `Avaxi ty.`
- `gn-018` — `Tereo eme a katy.`
- `gn-019` — `Xeru hekony xeryvy ro py.`
- `gn-020` — `Teko porã rupi ikuai va'e ovy'a 'rã.`
- `gn-021` — `Gueko porã reve omano.`
- `gn-022` — `Teko vai pejapove eme joupe.`
- `gn-023` — `Ndee reo ta ramo aa ta avei.`

O cartão `gn-022` permanece com a tradução marcada como `a-conferir`, pois a tradução literal e o sentido contextual exigem revisão adicional.

## Observação sobre a fonte

O lote usa repetidamente `https://www.sil.org/resources/archives/72342`, mas os cartões incorporados foram vinculados ao texto consultável do léxico de Dooley no Internet Archive, que é a referência efetivamente localizada para esses exemplos.
