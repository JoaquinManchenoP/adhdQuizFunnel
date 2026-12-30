"""Makes the website version of each PDF guide: <name>-guide.html, read only.
The guides live next to this project, with editing tools in the page. This
copies the pages and styles and leaves the editing tools and scripts out.
Run it again after a guide changes:  python3 scripts/build-guides.py
or only one:  python3 scripts/build-guides.py everyday-toolkit-guide.html
Don't edit the *-guide.html pages by hand, the next run replaces them."""
import pathlib, re, shutil, sys

SITE = pathlib.Path(__file__).resolve().parent.parent
GUIDES = {
    'executive-dysfunction-guide.html': 'executiveDysfunctionGuide',
    'relationships-guide.html': 'relationshipsGuide',
    'career-guide.html': 'careerGuide',
    'emotions-guide.html': 'emotionsGuide',
    'growth-guide.html': 'growthGuide',
    'everyday-toolkit-guide.html': 'everydayToolkitGuide',
}
# Guides whose PDF is ready. It is copied to assets/guides/ and the download
# button works. The others keep a disabled button.
PDFS = {'everyday-toolkit-guide.html': 'everyday-toolkit-guide.pdf'}
# Where "Your results" in the top bar goes: the section of the inattentive results
# page that shows this guide's card (js/screens/results/template.js).
RESULTS = 'index.html?type=inattentive'
SECTION = {
    'executive-dysfunction-guide.html': 'executive',
    'relationships-guide.html': 'relationships',
    'career-guide.html': 'areas',
    'emotions-guide.html': 'emotions',
    'growth-guide.html': 'growth',
    'everyday-toolkit-guide.html': 'toolkit',
}
ICON = re.search(r'<link rel="icon"[^\n]*>', (SITE / 'relationship-check.html').read_text())[0]

# The last block keeps the tip labels and the yellow boxes in one column on
# small screens. The first guide's own styles don't do that yet.
CSS = '''
#bar .in{display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:794px;margin:0 auto;padding:8px 20px}
#bar b{flex:1;min-width:0;font:600 18px/1.2 Fredoka,sans-serif;color:var(--ink)}
#bar #back{flex:none;display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 16px;box-sizing:border-box;border:1px solid #D9D9D2;border-radius:999px;color:var(--ink);font:800 16px Nunito,sans-serif;white-space:nowrap;text-decoration:none}
#bar #back:hover{background:var(--y50)}
#bar #back:focus-visible,#bar #pdf:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
@media screen and (max-width:600px){#bar b{display:none}}
@media screen and (max-width:350px){#bar .in{gap:8px;padding:8px 12px}#bar #back,#bar #pdf{padding:0 11px;font-size:15px}}
#bar #pdf{background:var(--accent)}
#bar a#pdf{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:999px;color:var(--ink);font:800 16px Nunito,sans-serif;white-space:nowrap;text-decoration:none}
#bar a#pdf:hover{background:var(--y500)}
html{scroll-padding-top:72px}
@media screen and (max-width:830px){.row{grid-template-columns:minmax(0,1fr)}.row>b,.row>:not(b){grid-column:1}.stat,.s .stat{grid-template-columns:minmax(0,1fr)}.stat>strong,.stat>:not(strong){grid-column:1}.stat strong,.s .stat strong{max-width:none}}
@media screen and (max-width:350px){.ct h1{font-size:40px}.pick.tick thead{display:none}.pick.tick tr{display:block;padding:8px 0;border-top:1px solid var(--line)}.pick.tick td{display:block;width:auto!important;padding:2px 0 2px 32px;border:0}.pick.tick td:first-child::before{top:3px}}
'''

TODO = '<!-- TODO: "Download PDF" does nothing yet. Add the guide to PDFS in the script when the PDF is ready. -->\n'
only = sys.argv[1:]
if set(only) - set(GUIDES):
    sys.exit(f'Unknown guide. Choose from: {", ".join(GUIDES)}')

for name, folder in GUIDES.items():
    if only and name not in only:
        continue
    pdf = PDFS.get(name)
    if pdf:
        shutil.copy(SITE.parent / folder / pdf, SITE / 'assets/guides' / pdf)
    button = f'<a id="pdf" href="assets/guides/{pdf}" download>Download PDF</a>' if pdf else '<button type="button" id="pdf" disabled>Download PDF</button>'
    src = (SITE.parent / folder / 'index.html').read_text()
    lang = re.search(r'<html lang="([^"]+)"', src)[1]
    css = re.search(r'<style id="css">(.*?)</style>', src, re.S)[1]
    fonts = re.search(r'<link href="https://fonts.googleapis.com/css2[^>]*>', src)[0]
    main = re.search(r'<main id="guide">.*?</main>', src, re.S)[0]
    title = re.sub(r'<[^>]+>', '', re.search(r'<h1>(.*?)</h1>', main, re.S)[1])
    (SITE / name).write_text(f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="robots" content="noindex,nofollow">
{ICON}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
{fonts}
<style>{css}{CSS}</style>
</head>
<body>
<!-- Made by scripts/build-guides.py. Don't edit by hand. -->
{'' if pdf else TODO}<div id="bar"><div class="in"><a id="back" href="{RESULTS}#{SECTION[name]}" aria-label="Back to your results"><span aria-hidden="true">←</span> Your results</a><b>{title}</b>{button}</div></div>
{main}
</body>
</html>
''')
    print(name, main.count('<article'), 'pages')
