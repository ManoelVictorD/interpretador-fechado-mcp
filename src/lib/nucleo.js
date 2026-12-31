
export const FONTE_CASO = {"fonte": "Catálogo de CVEs MCP atualizado em 22/12/2026; análise de mercado de 22/12/2026", "verificadoEm": "2026-12-31", "validadeDias": 21, "recorte": "O mcp-python-interpreter teve a CVE-2026-155815, nota 9,8, publicada em 21/12/2026, por ausência de autenticação com exposição de execução de código (catálogo de CVEs MCP atualizado em 22/12/2026)."};
export function texto(v){return v===null||v===undefined?"":String(v).trim();}
export function numero(v){const n=Number(String(v??"").replace(",","."));return Number.isFinite(n)?n:0;}
export function tentarJson(s){try{const v=JSON.parse(s);return v&&typeof v==="object"?v:{};}catch{return {};}}
export function achado(codigo,severidade,titulo,detalhe,alvo){return {codigo,severidade,titulo,detalhe,alvo:texto(alvo)};}
export function resultado(achados,itens,roteiro){const desconto=achados.reduce((s,a)=>s+(a.severidade==="alta"?25:a.severidade==="media"?12:5),0);
 const nota=Math.max(0,100-desconto);
 const classificacao=nota>=85?"Caminho seguro com as conferências feitas":nota>=60?"Atenção: corrija os pontos antes de seguir":nota>=35?"Risco alto: não siga sem corrigir":"Pare: o desenho é o do problema descrito na fonte";
 const resumo=achados.length?achados.length+" ponto(s) para corrigir, nota "+nota+" de 100.":"Nenhum ponto de risco nas regras conferidas, nota "+nota+" de 100.";
 return {nota,classificacao,resumo,achados,itens,roteiro,erro:null};}
export function relatorioMarkdown(r,data){const linhas=["# Relatório Interpretador Fechado MCP","","Data: "+(data||"sem data"),"Nota: "+r.nota+" de 100","Classificação: "+r.classificacao,"",r.resumo,"","## Itens conferidos"];
 for(const i of r.itens)linhas.push("- "+i.nome+": "+i.tipo);
 linhas.push("","## Achados");
 if(!r.achados.length)linhas.push("- Nenhum achado nas regras conferidas.");
 for(const a of r.achados)linhas.push("- "+a.codigo+" ("+a.severidade+") "+a.titulo+": "+a.detalhe+" Alvo: "+a.alvo);
 linhas.push("","## Roteiro");
 r.roteiro.forEach((p,i)=>linhas.push((i+1)+". "+p));
 linhas.push("","Fonte do caso: "+FONTE_CASO.fonte+". Ferramenta educativa e local, sem envio de dados.");
 return linhas.join("\n")+"\n";}


export function avaliarExpressao(expressao){const s=String(expressao||"").trim();if(!s||s.length>200||/[^0-9+\-*/().\s]/.test(s))throw new Error("expressao fora da lista permitida: só números e operadores aritméticos");
 let i=0;const pular=()=>{while(s[i]===" ")i++;};
 function expr(){let v=termo();pular();while(s[i]==="+"||s[i]==="-"){const op=s[i++];const d=termo();v=op==="+"?v+d:v-d;pular();}return v;}
 function termo(){let v=fator();pular();while(s[i]==="*"||s[i]==="/"){const op=s[i++];const d=fator();if(op==="/"&&d===0)throw new Error("divisao por zero");v=op==="*"?v*d:v/d;pular();}return v;}
 function fator(){pular();if(s[i]==="-"){i++;return -fator();}if(s[i]==="("){i++;const v=expr();pular();if(s[i]!==")")throw new Error("parentese sem fechar");i++;return v;}
  const m=s.slice(i).match(/^\d+(\.\d+)?/);if(!m)throw new Error("numero esperado");i+=m[0].length;return Number(m[0]);}
 const v=expr();pular();if(i!==s.length)throw new Error("sobra nao permitida na expressao");if(!Number.isFinite(v))throw new Error("resultado nao finito");return v;}
export function executarComToken(expressao,token,tokenEsperado){if(!tokenEsperado||!token||token!==tokenEsperado)return {executado:false,erro:"sem autenticação válida, nada executa"};
 try{return {executado:true,resultado:avaliarExpressao(expressao)};}catch(erro){return {executado:false,erro:String(erro.message||erro)};}}
export function analisar(entrada){const e=typeof entrada==="string"?tentarJson(entrada):(entrada||{});const achados=[];const itens=[];
 itens.push({nome:"Escuta",tipo:texto(e.bind)},{nome:"Autenticação",tipo:texto(e.autenticacao)},{nome:"Sandbox",tipo:texto(e.sandbox)},{nome:"Arquivos do operador",tipo:texto(e.arquivos)});
 if(!texto(e.bind).startsWith("127.0.0.1"))achados.push(achado("M01","alta","Interpretador alcançável pela rede","Fora do loopback, quem alcança a porta tenta executar. Foi o desenho da CVE-2026-155815.",texto(e.bind)));
 if(texto(e.autenticacao)==="nenhuma")achados.push(achado("M02","alta","Execução sem autenticação","Sem token por usuário não há quem responda pela execução. Nota 9,8 no caso real.","autenticacao"));
 if(texto(e.sandbox)==="mesmo processo")achados.push(achado("M03","alta","Código roda no processo do servidor","Falha no código executado vira falha do servidor e das credenciais dele.","sandbox"));
 if(texto(e.sandbox)==="container com rede")achados.push(achado("M04","media","Sandbox com rede","Rede na sandbox permite exfiltrar e baixar segunda etapa.","sandbox"));
 if(texto(e.arquivos)!=="nenhum")achados.push(achado("M05",texto(e.arquivos).includes("livres")?"alta":"media","Sandbox enxerga arquivos do operador","Arquivo do operador dentro da sandbox é segredo a um comando de distância.",texto(e.arquivos)));
 if(numero(e.timeoutSeg)<=0||numero(e.timeoutSeg)>30)achados.push(achado("M06","media","Teto de tempo frouxo ou ausente","Sem teto curto, uma execução segura a máquina do operador.",String(numero(e.timeoutSeg))));
 if(numero(e.memoriaMb)<=0||numero(e.memoriaMb)>1024)achados.push(achado("M07","media","Teto de memória frouxo ou ausente","Memória sem teto derruba o host junto com a sandbox.",String(numero(e.memoriaMb))));
 if(numero(e.limiteTaxa)<=0)achados.push(achado("M08","baixa","Sem limite de taxa","Execução ilimitada por minuto vira negação de serviço local.","taxa"));
 return resultado(achados,itens,["Escute só em 127.0.0.1 e exija token por usuário em toda chamada.","Rode em processo isolado, sem rede e sem arquivos do operador.","Fixe teto de tempo, memória e taxa, e prove em teste que sem token nada executa.","Registre cada execução com usuário, duração e resultado, sem guardar segredo."]);}


export const EXEMPLOS={"risco": {"bind": "0.0.0.0 rede inteira", "autenticacao": "nenhuma", "sandbox": "mesmo processo", "arquivos": "leitura e escrita livres", "timeoutSeg": 0, "memoriaMb": 0, "limiteTaxa": 0}, "seguro": {"bind": "127.0.0.1 loopback", "autenticacao": "token por usuario", "sandbox": "processo isolado sem rede", "arquivos": "nenhum", "timeoutSeg": 5, "memoriaMb": 128, "limiteTaxa": 30}};
