import re, pathlib, sys
d = pathlib.Path("dist")
html = (d / "index.html").read_text()
def js(m):
    src = (d / m.group(1).lstrip("/")).read_text().replace("</script", "<\\/script")
    return f'<script type="module">{src}</script>'
def css(m):
    return f'<style>{(d / m.group(1).lstrip("/")).read_text()}</style>'
html = re.sub(r'<script type="module" crossorigin src="([^"]+)"></script>', js, html)
html = re.sub(r'<link rel="stylesheet" crossorigin href="([^"]+)">', css, html)
html = re.sub(r'<link rel="icon"[^>]*>', '', html)
pathlib.Path("bundle.html").write_text(html)
print(len(html), "src=" in html and "WARN external src left" or "ok")
