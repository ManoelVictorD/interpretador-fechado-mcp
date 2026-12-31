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
