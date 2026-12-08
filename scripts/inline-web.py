"""Turn an `expo export --platform web` folder into one self-contained index.html."""
import base64, pathlib, re, sys
src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
html = (src / 'index.html').read_text()
MIME = {'.ttf': 'font/ttf', '.png': 'image/png', '.ico': 'image/x-icon'}

def data_uri(rel):
    p = src / rel.lstrip('/')
    return f"data:{MIME[p.suffix]};base64,{base64.b64encode(p.read_bytes()).decode()}"

def inline_js(m):
    js = (src / m.group(1).lstrip('/')).read_text()
    js = re.sub(r'"(/assets/[^"]+\.(?:ttf|png))"', lambda a: '"' + data_uri(a.group(1)) + '"', js)
    js = js.replace('</script', '<\\/script')
    return '<script>' + js + '</script>'

html = re.sub(r'<script src="([^"]+)" defer></script>', inline_js, html)
html = html.replace('<link rel="icon" href="/favicon.ico"/>', f'<link rel="icon" href="{data_uri("/favicon.ico")}"/>')
head_extra = '''<meta name="claude:search" content="Inspect Ready is a study app for the HUD NSPIRE housing inspection standards. Learners read short plain-language lessons, drill flashcards with spaced repetition, and take practice tests or a timed exam simulation with explanations and sources. Clean phone-style layout with a bottom tab bar." />
<script>
/* Hosted inside a sandboxed frame, history.pushState can throw. Keep the app working by ignoring that. */
(function(){['pushState','replaceState'].forEach(function(k){var f=history[k];history[k]=function(){try{return f.apply(history,arguments)}catch(e){}}})})();
</script>'''
html = html.replace('<title>Inspect Ready</title>', '<title>Inspect Ready</title>\n' + head_extra, 1)
# The app scripts must run after #root exists; inlined scripts lose `defer`, and they already sit at the end of <body>.
out.write_text(html)
print(out, round(out.stat().st_size / 1e6, 2), 'MB', 'leftover /assets refs:', html.count('"/assets/'))
