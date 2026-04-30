#!/usr/bin/env python3
"""
BananAI — Local Dev Server
Run:  python serve.py
Open: http://localhost:8080
"""
import http.server, socketserver, os, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
DIR  = os.path.dirname(os.path.abspath(__file__))

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=DIR, **kw)
    def log_message(self, fmt, *args):
        print(f"  {self.address_string()}  {fmt % args}")
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("", PORT), H) as srv:
    print(f"\n🍌  BananAI running at  http://localhost:{PORT}\n")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
