"""Prepare downloaded course PDFs for note writing.

    python tools/prep-sources.py knowledge/_sources/<CODE>

For every <CODE>_<name>.pdf in the folder (CTM_L3.pdf, CTM_T1_Q.pdf ...) it writes:
    <name>.txt            the text of every page, each under a "===== <name> slide N =====" line
    pages/<name>/pNNN.jpg one image per page
    sheets/<name>/...jpg  for lectures (names starting with L): contact sheets of six slides, for a quick look at the figures
Needs PyMuPDF and Pillow (pip install pymupdf pillow).
"""
import fitz, glob, os, sys
fitz.TOOLS.mupdf_display_errors(False)
src = sys.argv[1]
for f in sorted(glob.glob(os.path.join(src, '*.pdf'))):
    name = os.path.basename(f)[:-4].split('_', 1)[-1]  # CTM_L1.pdf -> L1, CTM_T1_Q.pdf -> T1_Q
    d = fitz.open(f)
    with open(os.path.join(src, name + '.txt'), 'w', encoding='utf-8') as o:
        for i, p in enumerate(d):
            o.write(f'\n===== {name} slide {i+1} =====\n' + p.get_text().strip() + '\n')
    pd = os.path.join(src, 'pages', name); os.makedirs(pd, exist_ok=True)
    lecture = name.startswith('L')
    pix = []
    for i, p in enumerate(d):
        z = 1.25 if lecture else 1.6
        px = p.get_pixmap(matrix=fitz.Matrix(z, z), alpha=False)
        px.pil_save(os.path.join(pd, f'p{i+1:03d}.jpg'), quality=80)
        pix.append(i)
    if lecture:
        # contact sheets: 6 slides per sheet (2 columns x 3 rows), each 800x450
        sd = os.path.join(src, 'sheets', name); os.makedirs(sd, exist_ok=True)
        from PIL import Image, ImageDraw
        for s in range(0, len(d), 6):
            sheet = Image.new('RGB', (1600, 1350), 'white')
            for k in range(6):
                if s + k >= len(d): break
                im = Image.open(os.path.join(pd, f'p{s+k+1:03d}.jpg')).resize((800, 450))
                sheet.paste(im, ((k % 2) * 800, (k // 2) * 450))
                ImageDraw.Draw(sheet).rectangle([(k % 2) * 800, (k // 2) * 450, (k % 2) * 800 + 70, (k // 2) * 450 + 26], fill='black')
                ImageDraw.Draw(sheet).text(((k % 2) * 800 + 6, (k // 2) * 450 + 6), f'slide {s+k+1}', fill='yellow')
            sheet.save(os.path.join(sd, f's{s+1:03d}-{min(s+6,len(d)):03d}.jpg'), quality=78)
    print(name, len(d))
