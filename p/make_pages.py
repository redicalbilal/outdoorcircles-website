"""Builds one short-link page per post: outdoorcircles.com/p/<n>/
Add the post to posts.json, then run: python3 p/make_pages.py"""
import html, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
SITE = "https://www.outdoorcircles.com"
NAMES = [("youtube", "YouTube"), ("facebook", "Facebook"), ("group", "Facebook group"),
         ("instagram", "Instagram"), ("tiktok", "TikTok"), ("x", "X"), ("threads", "Threads"),
         ("snapchat", "Snapchat"), ("pinterest", "Pinterest"), ("strava", "Strava")]
DEFAULTS = {"snapchat": "https://snapchat.com/@outdoorcircles"}

PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | Outdoor Circles</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{site}/{image}">
<meta property="og:url" content="{site}/p/{n}/">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon.png">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#f4eedf,#0c1d15);--card:light-dark(#fffaf0,#13291e);--ink:light-dark(#14281e,#f1ead8);--soft:light-dark(#4d5d53,#b9c2b4);--line:light-dark(#dcd3bd,#24402f);--orange:#e9a23b}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Poppins,system-ui,sans-serif}}
main{{max-width:560px;margin:0 auto;padding:20px 16px 40px}}
.top{{display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit;font-weight:800;font-size:18px}}
.top img{{width:40px;height:40px;border-radius:50%}}
.pic{{display:block;width:100%;border-radius:16px;margin:16px 0 12px}}
h1{{font-size:24px;margin:0}}
p{{margin:4px 0 18px;color:var(--soft)}}
ul{{list-style:none;margin:0;padding:0;display:grid;gap:10px}}
a.b{{display:flex;align-items:center;justify-content:space-between;min-height:52px;padding:0 18px;border-radius:14px;background:var(--card);border:1px solid var(--line);color:inherit;text-decoration:none;font-weight:600}}
a.b:after{{content:"\\2192";color:var(--orange)}}
a.b:hover{{border-color:var(--orange)}}
footer{{margin-top:22px;text-align:center;color:var(--soft);font-size:14px}}
footer a{{color:inherit}}
</style>
</head>
<body>
<main>
<a class="top" href="/"><img src="/assets/logo.png" alt="">Outdoor Circles</a>
<img class="pic" src="/{image}" alt="{title}">
<h1>{title}</h1>
<p>{place}</p>
<ul>
{items}
</ul>
<footer><a href="/">outdoorcircles.com</a> · Hike · Camp · Cook · Explore</footer>
</main>
</body>
</html>
"""

posts = json.loads((ROOT / "posts.json").read_text())
for post in posts:
    links = {**DEFAULTS, **post["links"]}
    items = "\n".join(
        f'<li><a class="b" href="{html.escape(links[k])}" rel="noopener">{label}</a></li>'
        for k, label in NAMES if links.get(k))
    e = lambda s: html.escape(s, quote=True)
    out = PAGE.format(title=e(post["title"]), desc=e("See it on YouTube, Facebook, Instagram, TikTok and more."),
                      site=SITE, image=e(post["image"]), n=post["n"], place=e(post.get("place", "")), items=items)
    d = ROOT / str(post["n"])
    d.mkdir(exist_ok=True)
    (d / "index.html").write_text(out)
    print("wrote", d / "index.html")
