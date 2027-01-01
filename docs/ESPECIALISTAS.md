# Especialistas e arsenal

Práticas aplicadas do arsenal vigente: frescor com validade, canário A49, actions fixadas por SHA com actions.lock, design-lint com ratchet, gate visual com matriz de larguras, console silencioso, SBOM, SAST, segredos em histórico completo, drill de rollback e dependências com cooldown. Detalhe de nascimento em docs/AUDITORIA-NASCIMENTO.md.

## Cadeia referência, decisão e evidência (arsenal aplicado)

Arsenal é para aplicar, não para colecionar (reforço de 2026-12-31). Referências estudadas em referencias-github-arsenal.md e na fila A108 da varredura de 2026-12-31:

| Referência estudada | Decisão que sustentou | Evidência no produto |
|---|---|---|
| modelcontextprotocol/typescript-sdk | contrato MCP oficial de ferramentas | tools/list e tools/call em src/mcp-server.mjs |
| ChromeDevTools/chrome-devtools-mcp | servidor MCP de ferramenta única e escopo fechado | executar_expressao_segura com lista permitida |
| hashicorp/vault | segredo fora do código | token só por variável de ambiente INTERPRETADOR_TOKEN |

Referência pertinente sem aplicação reprova e corrige na mesma passada. Não aplicável só por superfície inexistente, nomeado na tabela quando for o caso.

## Vereditos ESP-01 a ESP-21 da correção de 31/12/2026

Referência, decisão e evidência por departamento, amarrados ao HEAD base
aa57f8cbea9f e ao commit desta correção. N/A só por superfície inexistente.

| Especialista | Veredito | Evidência neste produto |
|---|---|---|
| ESP-01 Produto e requisitos | PASSA | Caso CVE-2026-155815 nota 9,8 de 21/12/2026, exemplos de risco e seguro e suíte do núcleo |
| ESP-02 Arquitetura de software | PASSA | Núcleo puro em `src/lib/nucleo.js`, servidor stdio em `src/mcp-server.mjs`, CLI em `bin/` e ADR de auditoria local sem rede |
| ESP-03 UX, UI e design system | PASSA | Identidade layout-terminal em `docs/DESIGN.md`, tokens em `src/styles.css` e capturas nos 3 tamanhos |
| ESP-04 Front-end | PASSA | Sem innerHTML, CSP fechada, console silencioso e estados carregando, vazio e erro testados |
| ESP-05 Back-end e API | PASSA | Contrato MCP tools/list e tools/call com token por usuário e erro JSON-RPC nomeado |
| ESP-06 Dados e BI | PASSA | Fonte com data, validade de 21 dias e gate de frescor; não publicado nunca vira zero |
| ESP-07 Mobile | PASSA | Captura mobile 390 e matriz de larguras desde 320 sem overflow, alvos de 44px |
| ESP-08 Desktop | N/A | Sem app desktop: navegador, CLI e stdio local são as superfícies |
| ESP-09 IoT e embarcado | N/A | Sem hardware e sem firmware neste recorte |
| ESP-10 Cloud, DevOps e SRE | PASSA | Pages por workflow, 12 workflows fixados por SHA, drill de rollback e uptime |
| ESP-11 Segurança ofensiva | PASSA | Fuzz determinístico, expressão fora da lista permitida negada e exemplo de risco com nota 0/100 |
| ESP-12 Segurança defensiva e AppSec | PASSA | CodeQL JavaScript e Python, Semgrep, Gitleaks em histórico, TruffleHog, Socket, ZAP e SBOM |
| ESP-13 Privacidade, LGPD e governança de IA Aplicada | PASSA | Zero rede na página, sem persistência do digitado, token fora do código e `PRIVACY.md` |
| ESP-14 QA e testes em todas as camadas | PASSA | Matriz A65 em `docs/MATRIZ-TESTES.md`, mutação com break 100 e injeção de falha de rede no CI |
| ESP-15 Performance | PASSA | Budget em `scripts/perf-budget.mjs`, zero dependência de runtime e lighthouserc |
| ESP-16 Acessibilidade | PASSA | Axe sem critical ou serious, foco visível, skip link e cores forçadas adicionadas nesta correção |
| ESP-17 Código limpo e higiene | PASSA | Lint, design-lint com ratchet, typecheck do núcleo e nenhum monolito acima de 800 linhas |
| ESP-18 Documentação e DX | PASSA | README com CLI e códigos de saída, THREAT-MODEL com catálogo A57 a A64 e runbook específico |
| ESP-19 Release e supply chain | PASSA | Lockfile das ferramentas visuais, Dependabot, SBOM CycloneDX e actions.lock |
| ESP-20 Observabilidade e incidente | PASSA | Canário A49 em https com trava, `INCIDENT-RESPONSE.md`, SLO e runbook com escalação |
| ESP-21 Dados, ML e IA Aplicada | PASSA | Sem modelo treinado: regra de classificação explicável M01 a M08 com alvo e roteiro, referência MCP oficial aplicada |
