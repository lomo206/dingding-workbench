import http.server
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
DIR = sys.argv[2] if len(sys.argv) > 2 else '/workspace/dist'

class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIR, **kwargs)

    def do_GET(self):
        # If the path doesn't exist as a file, serve index.html (SPA fallback)
        file_path = os.path.join(DIR, self.path.lstrip('/'))
        if not os.path.exists(file_path) and not self.path.startswith('/assets/'):
            self.path = '/index.html'
        return super().do_GET()

if __name__ == '__main__':
    server = http.server.HTTPServer(('0.0.0.0', PORT), SPAHandler)
    print(f'Serving {DIR} on http://0.0.0.0:{PORT}')
    server.serve_forever()
