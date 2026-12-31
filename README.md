# Interpretador Fechado MCP

Servidor MCP de execução fechado por padrão: só loopback, token por usuário, sandbox sem rede nem arquivos do operador e tetos provados em teste.

![Captura da ferramenta no computador](public/screenshots/desktop-1440.png)

## O problema

O mcp-python-interpreter teve a CVE-2026-155815, nota 9,8, publicada em 21/12/2026, por ausência de autenticação com exposição de execução de código (catálogo de CVEs MCP atualizado em 22/12/2026).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/interpretador-fechado-mcp/ ou rode localmente com qualquer servidor estático. Use um exemplo pronto, ajuste os campos e leia o veredito, os achados e o roteiro. Tudo roda localmente: sem conta, sem envio, sem senha e sem conexão de rede na página.

CLI: `node bin/interpretador-fechado-mcp.mjs` lê JSON da entrada padrão ou de arquivo e devolve o veredito. Código de saída 2 quando a nota fica abaixo de 60.

## Recorte e fontes

Fonte do caso: Catálogo de CVEs MCP atualizado em 22/12/2026; análise de mercado de 22/12/2026. Verificado em 2026-12-31, com validade declarada no núcleo e gate de frescor que falha ao vencer. O que a fonte não publica aparece como não publicado, nunca como zero inventado. Ferramenta educativa: não substitui orientação profissional nem a conferência na fonte original.

## Desenvolvimento

`npm test` roda a suíte, `npm run coverage` mede cobertura com limiar, `npm run check` confere frescor e higiene, `npm run gate-visual` confere console, acessibilidade, regressão visual e matriz de larguras. Zero dependência de runtime.

## Licença

MIT. Projeto de portfólio de Manoel Victor Duarte.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/articles/terms/l3nbw8ge1bp0bpzetsn357i1z/payments.js (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
