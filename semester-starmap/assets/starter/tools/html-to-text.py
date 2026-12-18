import sys, re, glob, os, html
for f in glob.glob(os.path.join(sys.argv[1], '*.html')):
    s = open(f, encoding='utf-8').read()
    m = re.search(r'<article[^>]*>(.*)</article>', s, re.S) or re.search(r'<main[^>]*>(.*)</main>', s, re.S)
    if m: s = m.group(1)
    s = re.sub(r'<(script|style|nav)[^>]*>.*?</\1>', '', s, flags=re.S)
    s = re.sub(r'<img[^>]*alt="([^"]*)"[^>]*>', r'[figure: \1]', s)
    s = re.sub(r'<h([1-6])[^>]*>', lambda m: '\n\n' + '#' * int(m.group(1)) + ' ', s)
    s = re.sub(r'<(p|div|li|tr|br|figcaption)[^>]*>', '\n', s)
    s = re.sub(r'<[^>]+>', '', s)
    s = html.unescape(s)
    s = re.sub(r'\n\s*\n+', '\n\n', s)
    open(f[:-5] + '.txt', 'w', encoding='utf-8').write(s)
    print(os.path.basename(f), len(s))
