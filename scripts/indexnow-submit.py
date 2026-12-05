#!/usr/bin/env python3

import argparse
import json
import xml.etree.ElementTree as ET

from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]

HOST = "periakedu.vercel.app"
BASE = "https://" + HOST
KEY = "38e88e23545144d49ec656bf31b775d4"
KEY_URL = f"{BASE}/{KEY}.txt"

ENDPOINT = "https://api.indexnow.org/indexnow"

parser = argparse.ArgumentParser(
    description="Submit updated public PERIAK URLs."
)

parser.add_argument("routes", nargs="+")
parser.add_argument("--submit", action="store_true")

args = parser.parse_args()

ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}

allowed = {
    e.text.strip()
    for e in ET.parse(ROOT / "public/sitemap.xml")
    .findall(".//s:loc", ns)
}

urls = []

for route in args.routes:
    url = route if route.startswith("https://") else (
        BASE + "/" + route.strip("/")
    )

    if url not in allowed or urlsplit(url).netloc != HOST:
        raise SystemExit(f"ABORT: URL outside public sitemap: {url}")

    if url not in urls:
        urls.append(url)

print("Public URLs selected:", len(urls))

for url in urls:
    print(url)

if not args.submit:
    print("PREVIEW ONLY. No URLs submitted.")
    raise SystemExit(0)

print("\n========== LIVE KEY VERIFICATION ==========")

with urlopen(KEY_URL, timeout=30) as response:
    if response.status != 200 or response.geturl() != KEY_URL:
        raise SystemExit("ABORT: Unexpected verification response")

    actual = response.read().decode("utf-8").strip()

if actual != KEY:
    raise SystemExit("ABORT: Live key does not match")

print("PASS: Live IndexNow key verified")

payload = {
    "host": HOST,
    "key": KEY,
    "keyLocation": KEY_URL,
    "urlList": urls
}

request = Request(
    ENDPOINT,
    data=json.dumps(payload).encode("utf-8"),
    headers={
        "Content-Type": "application/json; charset=utf-8"
    },
    method="POST"
)

try:
    with urlopen(request, timeout=30) as response:
        status = response.status
        print("IndexNow HTTP status:", status)

except HTTPError as error:
    print("IndexNow HTTP status:", error.code)
    print(error.read().decode(errors="replace")[:500])
    raise SystemExit(1)

if status == 200:
    print("SUCCESS: URLs submitted successfully.")

elif status == 202:
    print("ACCEPTED: URLs received; key validation pending.")

else:
    raise SystemExit("REVIEW: Unexpected response")

print("URLs submitted:", len(urls))
print("Submission does not guarantee indexing.")
