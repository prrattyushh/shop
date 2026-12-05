"""Local preview server for the Allied Electrical site.

Same as `python3 -m http.server` but sends strict no-cache headers on every
response, so the browser always fetches the latest files.

Run:  python3 server.py   (serves this folder on http://0.0.0.0:8000)
"""
import http.server
import os
import socketserver

os.chdir(os.path.dirname(os.path.abspath(__file__)))
PORT = 8000


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, fmt, *args):  # keep the log quiet
        pass


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    with Server(("0.0.0.0", PORT), NoCacheHandler) as httpd:
        print(f"Serving on http://0.0.0.0:{PORT} (no-cache headers on)")
        httpd.serve_forever()
