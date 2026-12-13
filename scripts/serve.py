"""Preview GitHub Pages' directory-index routing and custom 404 behavior."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial

ROOT = Path(__file__).resolve().parents[1] / 'out'
class PagesHandler(SimpleHTTPRequestHandler):
    def send_error(self, code, message=None, explain=None):
        if code == 404 and (ROOT / '404.html').exists():
            content = (ROOT / '404.html').read_bytes()
            self.send_response(404)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(content)))
            self.end_headers()
            if self.command != 'HEAD':
                self.wfile.write(content)
        else:
            super().send_error(code, message, explain)
    def log_message(self, *args):
        pass

print('Static export preview: http://127.0.0.1:3001', flush=True)
ThreadingHTTPServer(('127.0.0.1', 3001), partial(PagesHandler, directory=str(ROOT))).serve_forever()
