"""Screenshot every demo in public/demos/ into src/assets/images/projects/<id>.webp.

Usage:  npm run thumbs      (or: python scripts/make_thumbs.py)
Needs:  Python 3 with Pillow, and Microsoft Edge or Google Chrome installed.
"""
import functools
import http.server
import os
import shutil
import subprocess
import sys
import tempfile
import threading
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OUT = ROOT / "src" / "assets" / "images" / "projects"
PORT = 5191
W, H = 1280, 800

BROWSERS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    shutil.which("google-chrome") or "",
    shutil.which("chromium") or "",
]


def find_browser():
    for b in BROWSERS:
        if b and os.path.exists(b):
            return b
    sys.exit("No Edge/Chrome found. Edit BROWSERS in scripts/make_thumbs.py.")


def main():
    browser = find_browser()
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(PUBLIC))
    handler.log_message = lambda *a: None
    server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()

    OUT.mkdir(parents=True, exist_ok=True)
    ids = sorted(p.name for p in (PUBLIC / "demos").iterdir() if p.is_dir() and not p.name.startswith("_"))
    only = set(sys.argv[1:])
    with tempfile.TemporaryDirectory() as tmp:
        for demo in ids:
            if only and demo not in only:
                continue
            png = Path(tmp) / f"{demo}.png"
            subprocess.run(
                [
                    browser, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                    f"--user-data-dir={tmp}/profile", f"--window-size={W},{H}",
                    "--virtual-time-budget=12000", f"--screenshot={png}",
                    f"http://127.0.0.1:{PORT}/demos/{demo}/index.html",
                ],
                check=True, capture_output=True, timeout=90,
            )
            img = Image.open(png).convert("RGB").resize((960, 600), Image.LANCZOS)
            img.save(OUT / f"{demo}.webp", "WEBP", quality=82, method=6)
            print("thumb", demo)
    server.shutdown()


if __name__ == "__main__":
    main()
