from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent)
class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control','no-cache')
        super().end_headers()
print('Scantop creative laboratory: http://127.0.0.1:4178',flush=True)
ThreadingHTTPServer(('127.0.0.1',4178),Handler).serve_forever()
