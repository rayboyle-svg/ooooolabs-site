#!/usr/bin/env python3
"""Build the OOOOOLabs site from src/ into docs/ (served by GitHub Pages).

Run from the repository root:  python3 tools/build.py
At launch on ooooolabs.ai, set BASE to "/" and remove the draft notice and noindex.
"""
import os, re, shutil, time

BASE = "/ooooolabs-site/"   # GitHub Pages project address. Becomes "/" on ooooolabs.ai.
SRC, OUT = "src", "docs"
SITE = "OOOOOLabs"

ROUTES = {"home": "./", "case": "case/", "moment": "case/moment/", "going": "case/going/",
          "why": "case/why/", "scoreboard": "scoreboard/", "measures": "scoreboard/measures/",
          "method": "method/", "themes": "themes/", "ooooolabs": "ooooolabs/", "about": "about/",
          "subscribe": "./#subscribe"}
THEMES = {"institutions": "Dignity, rights and institutions", "ecology": "Ecology", "climate": "Climate",
          "food": "Food", "security": "Basic security", "health": "Health", "education": "Education",
          "governing-ai": "Building and governing AI"}

# (output folder, view, theme, page title)
PAGES = [("", "home", None, None), ("case", "case", None, "The Case"),
         ("case/moment", "moment", None, "The moment"),
         ("case/going", "going", None, "Where the capability is going"),
         ("case/why", "why", None, "Why it runs this way"),
         ("scoreboard", "scoreboard", None, "Scoreboard"),
         ("scoreboard/measures", "measures", None, "All measures"),
         ("method", "method", None, "How this site works"),
         ("themes", "themes", None, "Themes"),
         ("ooooolabs", "ooooolabs", None, "What we do"),
         ("about", "about", None, "About")]
PAGES += [("themes/" + k, "themes", k, t) for k, t in THEMES.items()]

def link(m):
    key = m.group(1)
    if key in ROUTES: return 'href="%s"' % ROUTES[key]
    if key in THEMES: return 'href="themes/%s/"' % key
    raise SystemExit("Unknown in-page link #%s" % key)

def main():
    shell = open(os.path.join(SRC, "shell.html")).read()
    ver = time.strftime("%Y%m%d%H%M")
    if os.path.isdir(OUT): shutil.rmtree(OUT)
    os.makedirs(os.path.join(OUT, "assets"))
    shutil.copytree(os.path.join(SRC, "fonts"), os.path.join(OUT, "assets", "fonts"))
    for f in ("site.css", "data.js", "app.js"):
        shutil.copy(os.path.join(SRC, f), os.path.join(OUT, "assets", f))
    for folder, view, theme, title in PAGES:
        body = open(os.path.join(SRC, "pages", view + ".html")).read()
        body = re.sub(r'href="#([a-z0-9-]+)"', link, body)
        full = "Draft · " + (title + " · " + SITE if title else SITE)
        html = (shell.replace("{{BASE}}", BASE).replace("{{TITLE}}", full).replace("{{VER}}", ver)
                .replace("{{VIEW}}", view)
                .replace("{{THEMEATTR}}", ' data-theme="%s"' % theme if theme else "")
                .replace("{{CONTENT}}", body.rstrip()))
        d = os.path.join(OUT, folder)
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, "index.html"), "w").write(html)
    # Not-found page, search-engine block, and no Jekyll processing.
    nf = (shell.replace("{{BASE}}", BASE).replace("{{TITLE}}", "Draft · Page not found · " + SITE)
          .replace("{{VER}}", ver).replace("{{VIEW}}", "missing").replace("{{THEMEATTR}}", "")
          .replace("{{CONTENT}}", '<h1>Page not found.</h1>\n<p class="lede"><a href="./">Return to the start</a></p>'))
    open(os.path.join(OUT, "404.html"), "w").write(nf)
    open(os.path.join(OUT, "robots.txt"), "w").write("User-agent: *\nDisallow: /\n")
    open(os.path.join(OUT, ".nojekyll"), "w").write("")
    print("Built %d pages into %s/" % (len(PAGES) + 1, OUT))

if __name__ == "__main__":
    main()
