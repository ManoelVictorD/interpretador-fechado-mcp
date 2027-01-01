# Modelo de ameaças: Interpretador Fechado MCP

## Ativos

Dados informados pela pessoa usuária, integridade do veredito, disponibilidade da página e reputação do mantenedor.

## Ameaças, controles e testes

| Ameaça | Controle | Teste |
|---|---|---|
| Entrada hostil quebra ou injeta na página | Renderização só com textContent, sem innerHTML com dado externo, CSP com connect-src none | Suíte de qualidade e fuzz determinístico |
| Vazamento do que foi digitado | Zero rede na página, service worker só da casca, sem persistência do conteúdo | Gate visual com console silencioso e inspeção de rede |
| Fonte vencida ou número inventado | Frescor com validade e gate que falha ao vencer, não publicado explícito | Gate estático de frescor |
| Cópia do repositório para golpe | Canário A49 plantado, licença e autoria claras | Trava de canário no CI |
| Dependência comprometida | Zero dependência de runtime, ferramentas visuais com lockfile e auditoria | Auditoria de dependências e SBOM no CI |
| Regressão visual ou de acessibilidade | Baseline versionada, axe sem critical ou serious, matriz de larguras | Gate visual no CI |

## Limites

Regra local classifica sinais do recorte declarado. Não prova ausência do problema fora do recorte e não substitui a fonte original nem orientação profissional.


## Catálogo de ameaças A57 a A64 neste produto

Cobertura por catálogo e por superfície, sem declarar cobertura absoluta.
Ameaça improvável não é excluída: entra com controle e teste, ou sai como
N/A somente quando a superfície não existe neste interpretador fechado.

| Item | Leitura para o Interpretador Fechado MCP | Controle, detecção e teste |
|---|---|---|
| A57 catálogo autoritativo | OWASP, CWE, MITRE ATLAS e o catálogo de CVEs MCP de 22/12/2026 mandam na pauta; o caso é a CVE-2026-155815, nota 9,8 | Achados M01 a M08 em `src/lib/nucleo.js`, cada um com alvo e roteiro de correção |
| A58 ASVS por risco | Página sem login é L1 aplicável; o servidor MCP em stdio exige token por usuário porque executa expressão | `executarComToken` nega sem token válido e a suíte prova que nada executa sem autenticação |
| A59 LLM, agente e MCP | Ferramenta única `executar_expressao_segura`, lista permitida de aritmética, sem rede e sem arquivos do operador | `tools/list` e `tools/call` em `src/mcp-server.mjs`, expressão fora da lista vira erro, fuzz determinístico |
| A60 KEV e inventário | A CVE do caso é conferida na fonte datada; dependências são só das ferramentas visuais, com lockfile | Auditoria de dependências, SBOM CycloneDX e frescor com validade de 21 dias que falha ao vencer |
| A61 SLSA e proveniência | Sem binário de release: a entrega é o site do Pages e o código da main | Actions fixadas por SHA com `actions.lock`, SBOM publicado como artefato |
| A62 superfícies cloud, IoT, mobile e desktop | Sem nuvem própria, sem firmware e sem app de loja; superfície é navegador, CLI e stdio local | N/A por superfície inexistente; matriz de larguras cobre o navegador do celular ao desktop |
| A63 humano e social | O erro humano central é abrir o interpretador na rede sem autenticação achando que atualizar resolve | Exemplo de risco com nota 0/100, roteiro em ordem e token só por variável de ambiente, nunca no código |
| A64 detecção e resposta | Sem servidor de produção, responder é corrigir a regra, republicar e registrar; canário A49 avisa cópia | `INCIDENT-RESPONSE.md`, drill de rollback com RTO medido e trava de canário no CI |

## Matriz de testes A65

A matriz de camadas deste produto está em `docs/MATRIZ-TESTES.md`: unidade e
tabela de decisão no núcleo, fuzz de entradas hostis, mutação dirigida com
break 100, cobertura com limiar, gate visual com axe e regressão nos três
tamanhos, injeção de falha de rede da casca em
`scripts/falha-rede-check.py`, console silencioso, performance com
orçamento, SAST, segredos em histórico completo, SBOM e drill de rollback.
Camada sem superfície, como HIL e firmware, é N/A pelo motivo da superfície.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/articles/terms/l3nbw8ge1bp0bpzetsn357i1z/payments.js (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
