from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,json,time
from pathlib import Path
from threading import Event
done=Event()
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def do_POST(self):
  if self.path!='/result':return self.send_error(404)
  info=json.loads(self.rfile.read(int(self.headers['content-length'])))
  print(info,flush=True)
  if info.get('pass') is True: Path('/tmp/passed').touch()
  if info.get('pass') is not None:done.set()
  self.send_response(204)
  self.end_headers()
 def do_GET(self):
  if self.path=='/kgrv-ai-test/':
   print('opened',self.headers.get('User-Agent'),flush=True)
   data=Path('kgrv-ai-test/index.html').read_text().replace('<head>','<head><script src="/mobile.js"></script>').encode()
   self.send_response(200)
   self.send_header('Content-Type','text/html')
   self.send_header('Content-Length',str(len(data)))
   self.end_headers()
   self.wfile.write(data)
  else:super().do_GET()
server=ThreadingHTTPServer(('127.0.0.1',8765),Handler)
server.timeout=1
end=time.time()+180
while not done.is_set() and time.time()<end:server.handle_request()
time.sleep(1)
