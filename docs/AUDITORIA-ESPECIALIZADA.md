# Auditoria especializada

Revisão de segurança, acessibilidade, performance, dados e produto no nascimento, com correção na mesma passada. Alertas estruturais de Scorecard em repositório novo são registrados como informação, sem fingir selo.

## Vereditos AUD da correção de 31/12/2026 (auditoria das 22:40)

Base conferida: HEAD aa57f8cbea9f, CI verde nesse HEAD com 10 workflows,
capturas de `public/screenshots/` olhadas nesta passada e snapshot
sincronizado ao HEAD remoto antes de qualquer edição.

| Auditor | Veredito | Evidência desta disciplina |
|---|---|---|
| AUD-01 design e personalidade | PASSA | Folha de contato nas capturas desktop 1440 e mobile 390: terminal escuro esverdeado, título em Courier New, selo MCP e IA Aplicada, cartões de achado com borda de severidade; identidade layout-terminal registrada em `docs/DESIGN.md` com paleta #0c1210, #34d399 e #fbbf24, sem paleta Armadaine e sem recoloração do modelo |
| AUD-02 layout visual | PASSA | Screenshot desktop 1440, tablet 768 e mobile 390 olhados nesta passada, rubrica sem sobreposição, sem corte lateral e sem texto fora de card; baselines em `tests/visual/` e matriz de 10 larguras de 320 a 1920 cobradas pelo gate visual com overflow zero |
| AUD-03 UX e navegação | PASSA | Percurso exercitado nos 3 viewports: exemplo de risco preenche os 7 campos e mostra nota 0/100 com 7 achados, exemplo seguro limpa os achados, roteiro marcável com progresso, baixar e copiar relatório; foco visível no botão do exemplo e estados carregando, vazio e erro testados em `tests/ui.test.js` nesta correção |
| AUD-04 acessibilidade e performance | PASSA | Axe sem violação critical ou serious no gate visual, alvos de toque de 44px conferidos em `tests/ui.test.js`, budget em `scripts/perf-budget.mjs` e lighthouserc versionado; nesta correção entrou o bloco de cores forçadas em `src/styles.css` com CanvasText, Highlight e ButtonText |
| AUD-05 front-end e código | PASSA | Console zero em `scripts/console-check.mjs`, sem innerHTML com dado externo, CSP com connect-src none na página, lint e typecheck do núcleo no CI; mutação dirigida agora com thresholds break 100 em `scripts/mutation.mjs`, igual ao score medido de 15/15 |
| AUD-08 arsenal aplicado | PASSA | Cadeia referência, decisão e evidência em `docs/ESPECIALISTAS.md`: modelcontextprotocol/typescript-sdk sustentou o contrato tools/list e tools/call, ChromeDevTools/chrome-devtools-mcp sustentou a ferramenta única de escopo fechado e hashicorp/vault sustentou o token só por variável de ambiente |
| AUD-09 cético independente | PASSA | Tentativas de refutação registradas: a mutação dizia break 100 no nome do workflow mas saía com score 55 no script, refutação confirmada e corrigida para break 100 real; estados carregando e erro não existiam na suíte de UI e entraram com código e teste; a falha de rede da casca não tinha injeção e ganhou `scripts/falha-rede-check.py` rodando no CI com latência, corte e timeout |
