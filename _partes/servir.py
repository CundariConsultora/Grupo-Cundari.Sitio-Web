"""Muestra el sitio en http://localhost:3000. Uso: python _partes/servir.py"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class Servidor(ThreadingHTTPServer):
    request_queue_size = 128


class Pagina(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def log_message(self, *args):
        pass


Servidor(('127.0.0.1', 3000), partial(Pagina, directory=Path(__file__).resolve().parent.parent)).serve_forever()
