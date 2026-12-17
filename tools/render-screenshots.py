#!/usr/bin/env python3
"""Render the 4 screenshots from the real game in headless Chromium."""
import functools
import http.server
import pathlib
import subprocess
import sys
import threading

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHOTS = [
    ("1-bank-or-carry-near-miss.jpg", "1"),
    ("2-seen-gate-sealed-recovery.jpg", "2"),
    ("3-apiary-codex-priced-tools.jpg", "3"),
    ("4-title-seven-rounds.jpg", "4"),
]


def chromium():
    hits = sorted(pathlib.Path.home().glob(
        ".cache/ms-playwright/chromium_headless_shell-*/chrome-linux/headless_shell"))
    hits += sorted(pathlib.Path.home().glob(
        ".cache/ms-playwright/chromium-*/chrome-linux/chrome"))
    if not hits:
        sys.exit("no playwright chromium found")
    return str(hits[-1])


handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
port = server.server_address[1]
(ROOT / "screenshots").mkdir(exist_ok=True)
for name, shot in SHOTS:
    url = f"http://127.0.0.1:{port}/game/index.html?shot={shot}"
    subprocess.run(
        [chromium(), "--headless", "--disable-gpu", "--no-sandbox",
         "--window-size=1024,720", "--hide-scrollbars",
         "--virtual-time-budget=3000",
         f"--screenshot={ROOT / 'screenshots' / name}", url],
        check=True, capture_output=True)
    from PIL import Image, ImageChops
    path = ROOT / "screenshots" / name
    image = Image.open(path).convert("RGB")
    background = Image.new("RGB", image.size, (42, 29, 14))
    bbox = ImageChops.difference(image, background).convert("L").point(
        lambda value: 255 if value > 12 else 0).getbbox()
    if bbox:
        image = image.crop(bbox)
    if image.size != (1024, 640):
        image = image.resize((1024, 640), Image.LANCZOS)
    image.save(path, quality=88)
    print(name, image.size, path.stat().st_size)
