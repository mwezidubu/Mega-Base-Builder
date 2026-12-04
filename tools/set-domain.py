#!/usr/bin/env python3
"""Switch the site's public address in one step, for example when megabasebuilder.com is ready.

Usage (run from the repository root):
    python3 tools/set-domain.py megabasebuilder.com

It rewrites the old address in the page meta tags, sitemap.xml and robots.txt, and writes the CNAME file
that GitHub Pages needs. Then follow the steps in README.md (DNS records and the Pages custom-domain setting).
The 404 page already works on both addresses.
"""
import pathlib, re, sys

OLD = "https://mwezidubu.github.io/PalWorld/"
if len(sys.argv) != 2 or not re.fullmatch(r"[a-z0-9.-]+\.[a-z]{2,}", sys.argv[1]):
    sys.exit("Usage: python3 tools/set-domain.py example.com")
new = "https://" + sys.argv[1] + "/"
root = pathlib.Path(__file__).resolve().parent.parent
changed = 0
for p in root.rglob("*"):
    if p.is_file() and p.suffix in {".html", ".xml", ".txt", ".js"} and "tools" not in p.parts:
        t = p.read_text(encoding="utf-8")
        if OLD in t:
            p.write_text(t.replace(OLD, new), encoding="utf-8"); changed += 1
(root / "CNAME").write_text(sys.argv[1] + "\n")
print(f"Updated {changed} files and wrote CNAME for {sys.argv[1]}.")
