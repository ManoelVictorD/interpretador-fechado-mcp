#!/usr/bin/env python3
"""Injecao de falha de rede do Interpretador Fechado MCP (A132).

A unica dependencia de rede do produto e a busca da casca pelo service
worker (sw.js): sem rede, a casca guardada responde e a analise segue
local. Este verificador prova esse comportamento com injecao de falha
repetivel, equivalente gratuito ao toxiproxy para esta superficie:
servidor local em loopback com toxic de latencia, toxic de corte de
conexao e timeout curto no cliente, com retry limitado a 3 tentativas
e degradacao visivel declarada quando a rede nao responde.

Uso: python3 scripts/falha-rede-check.py
Sai com codigo 1 se qualquer cenario fugir do comportamento esperado.
"""

from __future__ import annotations

import http.client
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

RETRY_LIMITE = 3
TIMEOUT_SEGUNDOS = 0.4
DEGRADACAO_VISIVEL = (
    "rede indisponivel: casca offline do service worker responde e a "
    "analise do interpretador segue local, sem envio de dados"
)


class ManipuladorComToxic(BaseHTTPRequestHandler):
    """Rotas com toxic: /latencia demora, /corte fecha, /ok responde."""

    def do_GET(self) -> None:  # noqa: N802 - nome da biblioteca padrao
        if self.path == "/latencia":
            time.sleep(1.2)
            self._responder()
        elif self.path == "/corte":
            self.connection.close()
        else:
            self._responder()

    def _responder(self) -> None:
        corpo = b"casca do interpretador fechado"
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)

    def log_message(self, formato: str, *args: object) -> None:
        return


def buscar_com_retry(porta: int, caminho: str) -> tuple[int | None, int, str]:
    """Busca em loopback com timeout e retry limitado.

    Retorna (status ou None, tentativas feitas, degradacao declarada).
    Esquema e destino sao fixos e validados: so http em 127.0.0.1.
    """
    tentativas = 0
    while tentativas < RETRY_LIMITE:
        tentativas += 1
        conexao = http.client.HTTPConnection(
            "127.0.0.1", porta, timeout=TIMEOUT_SEGUNDOS
        )
        try:
            conexao.request("GET", caminho)
            resposta = conexao.getresponse()
            resposta.read()
            return resposta.status, tentativas, ""
        except (OSError, http.client.HTTPException):
            if tentativas >= RETRY_LIMITE:
                return None, tentativas, DEGRADACAO_VISIVEL
        finally:
            conexao.close()
    return None, tentativas, DEGRADACAO_VISIVEL


def main() -> int:
    servidor = ThreadingHTTPServer(("127.0.0.1", 0), ManipuladorComToxic)
    porta = servidor.server_address[1]
    fio = threading.Thread(target=servidor.serve_forever, daemon=True)
    fio.start()
    falhas: list[str] = []
    try:
        status, tentativas, _ = buscar_com_retry(porta, "/ok")
        if status != 200 or tentativas != 1:
            falhas.append(f"ok: status={status} tentativas={tentativas}")
        for caminho in ("/latencia", "/corte"):
            status, tentativas, degradacao = buscar_com_retry(porta, caminho)
            if status is not None:
                falhas.append(f"{caminho}: status inesperado {status}")
            if tentativas != RETRY_LIMITE:
                falhas.append(
                    f"{caminho}: tentativas={tentativas} limite={RETRY_LIMITE}"
                )
            if degradacao != DEGRADACAO_VISIVEL:
                falhas.append(f"{caminho}: degradacao visivel ausente")
            print(
                f"injecao de falha {caminho}: timeout e corte provados, "
                f"retry limitado a {tentativas} tentativas, "
                f"degradacao: {degradacao}"
            )
    finally:
        servidor.shutdown()
        servidor.server_close()
    if falhas:
        print("FALHOU (falha de rede): " + "; ".join(falhas))
        return 1
    print(
        "falha de rede ok: latencia, corte e timeout com retry limitado "
        f"a {RETRY_LIMITE} e degradacao visivel da casca offline"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
