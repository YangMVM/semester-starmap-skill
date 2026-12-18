# Getting the course material

The goal of this step is a folder `knowledge/_sources/<CODE>/` holding the original files under predictable names, plus their extracted text and page images. Everything later depends on it: writers work from these files, and the `source` line of each topic points back into them.

## Contents

1. Where the material comes from
2. Agreeing the scope
3. Downloading from a course site
4. Naming the files
5. Preparing them
6. Things that are not PDFs
7. Coming back for files released later
8. Gaps

## 1. Where the material comes from

- **A course page link** (Moodle, KEATS, Canvas, Blackboard, a lecturer's site). These sit behind the user's university sign-in. Use a browser tool that drives the user's own, already signed-in browser. A fresh sandboxed browser will only show the login page. Never type the user's password or handle their credentials; if the session has expired, ask them to sign in and tell you when it is done.
- **A local folder or uploaded files.** Skip to section 4.
- **Public lecture notes on the web.** Save the pages as HTML into a folder and go to section 6.

## 2. Agreeing the scope

List what the page offers before downloading anything: section names, file names, types. Then tell the user what is there and ask what to take.

| Usually wanted | Only if the user says so |
|---|---|
| Lecture slides, including "pre-lecture" decks | Past exam papers and mock exams |
| Tutorial question sheets and their solutions | Coursework and assessed briefs |
| Workshops, lab sheets, notebooks | Data files, recordings |
| Formula sheets | Anything belonging to another course |

Ask each time. Approval given for one course does not cover the next, and downloading is the user's call, not yours. Record what was approved so a later session does not have to ask again for the same course.

## 3. Downloading from a course site

Practical points learned the hard way on a Moodle site; other platforms differ in detail but fail in the same ways.

- **Read the page in pieces.** Tool results that contain URLs with query strings may be blocked, and long results are cut off. Have your page script return names and resource ids only, a section at a time, and build the URLs inside the page.
- **Get the full list of files.** A Moodle course page may show one section at a time, so what is on screen is not everything. The page's own AJAX call `core_courseformat_get_state` returns every section and activity; call it from the course tab and return names and ids only.
- **The page shows guest access.** The site's session has ended, but the university sign-in may still be alive. Opening the site's `/login/index.php` then signs in without a password. If it asks for one, hand over to the user.
- **Download inside the course tab.** Script the page to `fetch` the resource, turn the response into a blob, and click a temporary `<a download="NAME">`. This uses the user's session and lets you choose the file name. The site's own origin normally allows several automatic downloads in a row.
- **Files hosted elsewhere.** A course page often links to SharePoint, OneDrive or Google Drive. Those origins tend to block more than one automatic download. What works: open the file on its own origin with the direct-download form of its address (on SharePoint, add `download=1`), fetch it there, carry the bytes as base64 in `window.name`, navigate back to the course tab and save from there. Carry the link whole, including its `?e=...` part; a shortened SharePoint link does not open.
- **Find where the browser saves.** It may not be the system Downloads folder. Ask the user or look at the browser's settings once and remember it.
- **Check every file.** A large PDF can remain under a temporary name (`.crdownload`, `.part`) although it is complete. A PDF is complete when it ends with `%%EOF`; a file that is actually an HTML login page is a failed download. Compare the count of files you got with the list from section 2.

## 4. Naming the files

Copy everything into `knowledge/_sources/<CODE>/`, where `<CODE>` is the course's short code. `prep-sources.py` derives its output names from the part after the first underscore, and treats names starting with `L` as lectures (contact sheets are made for those only).

| File | Name |
|---|---|
| Lecture 3 slides | `<CODE>_L3.pdf` |
| Pre-lecture deck for lecture 3 | `<CODE>_L3pre.pdf` |
| Revised deck for lecture 9, kept beside the first one | `<CODE>_L9new.pdf` |
| Tutorial 2 questions / solutions / short answers | `<CODE>_T2_Q.pdf` / `<CODE>_T2_S.pdf` / `<CODE>_T2_A.pdf` |
| Tutorial 2 notebook | `<CODE>_T2_NB.ipynb` |
| Workshop 1 | `<CODE>_W1.pdf` |
| Formula sheet | `<CODE>_Formula.pdf` |

Number lectures the way the course does. If the course numbers by week and some weeks have no lecture, keep the course's numbers in the file names and number the chapters consecutively.

## 5. Preparing them

```
pip install pymupdf pillow
python tools/prep-sources.py knowledge/_sources/<CODE>
```

For each PDF this writes:

- `L3.txt`: the text of every page, each under a line `===== L3 slide N =====`. This is what writers read first and what `source: L3 slides 12-18` refers to.
- `pages/L3/p012.jpg`: one image per page, for looking closely at a diagram, a graph or a handwritten derivation the text extraction missed.
- `sheets/L3/s007-012.jpg` (lectures only): six slides per image with the slide number stamped on each. A quick way to see which slides are figures and which are text, without opening forty images.

Slides that are scanned or mostly images give almost empty text. Check the size of each `.txt`; where it is tiny, tell that lecture's writer to work from the page images.

## 6. Things that are not PDFs

- **PowerPoint or Word files**: convert to PDF first, so that slide numbers and page images exist: `soffice --headless --convert-to pdf --outdir . *.pptx` (LibreOffice), then run `prep-sources.py` as usual. If no office suite is installed, ask the user before installing one and ask where it should go; some people keep their system drive free of installs. Decks whose slides are pictures of slides convert fine but give no text, so their writers work from the page images (see section 5). If conversion is not possible at all, extract what text there is and say in the brief that there are no page images.
- **Notebooks (`.ipynb`)**: keep as they are. Writers read the cells directly; the questions are in the Markdown cells and the solutions, if any, in the code cells or outputs.
- **Web pages**: save each page's HTML into a folder, then `python tools/html-to-text.py <folder>` writes a `.txt` beside each, with headings kept and images replaced by `[figure: alt text]`.
- **Recordings and transcripts**: not handled by the tools. A transcript can be given to a writer as a secondary source, but the slides remain the reference for `source`.

## 7. Coming back for files released later

Courses release material week by week, so a finished course usually needs a second visit. Compare the page's full list with `_sources/<CODE>/`, and look for revised versions of files you already have as well as new ones: late solutions, replaced decks. Show the user the difference and agree what to take, as in section 2. Then follow "New lectures in an existing course" in SKILL.md.

## 8. Gaps

If a lecture has no slides on the page, look for the lecturer's own notes, a pre-lecture deck or the previous year's slides, use the closest one, and tell the user which you used. If tutorial solutions are missing, the writer produces worked answers and labels them unofficial. Do not fill a gap from general knowledge without saying so: the notes are trusted because they follow the course.
