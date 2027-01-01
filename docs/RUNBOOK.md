# Runbook de operação do Interpretador Fechado MCP

Operação de três superfícies sem servidor de produção: a página estática do
GitHub Pages, a CLI local e o servidor MCP em stdio que só executa expressão
aritmética com token. Quem opera é o mantenedor; quem usa não tem conta.

## Subida e publicação

1. Conferir a suíte com `npm test`, `npm run check` e `npm run coverage`
   antes de qualquer publicação, porque o veredito da página e o da CLI
   saem do mesmo núcleo em `src/lib/nucleo.js`.
2. Publicar um commit na main pela rota de API, com dry-run conferido e
   HEAD remoto relido antes e depois do push.
3. O workflow `pages.yml` sobe o site em
   https://manoelvictord.github.io/interpretador-fechado-mcp/ ; a subida só
   fecha com a página relida ao vivo e o título Interpretador Fechado MCP
   conferido, nunca só com o run verde.

## Saúde, uptime e sinais

- O workflow `uptime.yml` vigia a página publicada; falha nele é incidente
  de disponibilidade, não defeito de regra.
- Frescor da fonte: validade de 21 dias declarada em `FONTE_CASO`; vencida,
  o gate de frescor reprova até reconferir o catálogo de CVEs MCP.
- Canário A49: a trava `canary-trava.yml` exige a URL https no README e no
  THREAT-MODEL, sem acessar a URL em nenhum procedimento.
- Sinais de qualidade no HEAD: gate visual com axe e matriz de larguras,
  console silencioso, mutação dirigida com break 100, injeção de falha de
  rede em `scripts/falha-rede-check.py` e drill de rollback com RTO medido.

## Diagnóstico de incidente e falha

- Nota errada para um desenho conhecido: reproduzir pelos exemplos
  `EXEMPLOS.risco` e `EXEMPLOS.seguro`, conferir os achados M01 a M08 e
  corrigir a regra com teste na mesma passada.
- Servidor MCP recusando chamada: conferir se `INTERPRETADOR_TOKEN` está
  no ambiente do processo e se a expressão está na lista permitida de
  números e operadores; sem token válido, nada executar é o comportamento
  correto, não a falha.
- Página em branco após publicar: ler o log do run de `pages.yml` e do
  gate visual no HEAD, conferir o service worker `sw.js` e só republicar
  depois de nomear a causa, para não empilhar publicação duplicada.
- Rede cortada para quem usa: a casca guardada pelo service worker
  responde, a análise segue local e nenhum dado sai do aparelho; o
  verificador de falha de rede prova latência, corte e timeout com retry
  limitado a 3 tentativas.
- Alerta novo de varredura: ler regra e linha, corrigir a causa e deixar a
  varredura seguinte fechar; dispensa sem correção não faz parte da rotina.

## Rollback e reversão

1. Apontar o último HEAD com CI verde, página conferida e drill de
   rollback aprovado em `scripts/drill-rollback.mjs`.
2. Reverter com commit novo de reversão na main, preservando o histórico
   publicado e o canário plantado nos dois arquivos.
3. Esperar o Pages republicar, reler a página ao vivo e rodar o exemplo de
   risco para confirmar a nota 0/100 antes de encerrar o incidente.
4. Registrar causa, HEAD restaurado e teste de regressão em
   `INCIDENT-RESPONSE.md` e em `docs/DRILL-ROLLBACK.md`.

## Escalação, contatos e responsáveis

- Responsável pela decisão e pela publicação: Manoel Victor Duarte, pelo
  relato privado de vulnerabilidade do repositório e pelo `SECURITY.md`.
- Nova CVE de interpretador MCP ou correção do caso publicada: escalar
  para reconferência da fonte antes de mexer em achado, nota ou validade,
  porque o recorte inteiro nasce da CVE-2026-155815 de 21/12/2026.
- Token vazado de quem opera o servidor: revogar trocando o valor da
  variável de ambiente e reiniciar o processo stdio; o token nunca entra
  em código, issue ou log.
- Procedimento exercitado nesta correção de 31/12/2026: snapshot
  sincronizado ao HEAD remoto, dry-run de publicação, CI do novo HEAD e
  página relida após o push, registrados no log da correção.
