"""Arka planları bir kez boyayıp www/arka/fonN.webp olarak kaydeder (telefon her açılışta boyamasın).
Çalıştırma: python3 araclar/fon_uret.py  (playwright ve Chrome gerekir)"""
import base64, functools, http.server, os, socketserver, threading
from playwright.sync_api import sync_playwright
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "www")
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
sv = socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(S, directory=KOK)); sv.daemon_threads = True
threading.Thread(target=sv.serve_forever, daemon=True).start()
os.makedirs(os.path.join(KOK, "arka"), exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-sandbox", "--mute-audio", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
    s = b.new_page(); s.add_init_script("window.FON_URET = true;"); s.goto(f"http://127.0.0.1:{sv.server_address[1]}/index.html"); s.wait_for_function("typeof fonBoya === 'function'")
    for i in range(6):
        v = s.evaluate("(i) => fonBoya(i).toDataURL('image/webp', 0.9)", i); d = base64.b64decode(v.split(",")[1]); open(os.path.join(KOK, "arka", f"fon{i}.webp"), "wb").write(d); print(i, v[:22], len(d))
    b.close()
