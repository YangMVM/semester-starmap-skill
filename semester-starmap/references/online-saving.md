# Saving the reader's marks and annotations online

The notes themselves live in the Markdown files and are rebuilt into the page. What the **reader** adds while revising is different: the Key point / Mastered / Not yet marks, and the annotations made on the text (highlights, coloured text, boxes, margin notes). Those are personal, they change every day, and losing them is losing the revision record. This file explains where they are kept and how to make them follow the user across devices.

Nothing here has to be written: the page in `src/template.html` already contains all of it. Your job is to publish the page the right way and not to break it later.

## Three layers, each a fallback for the next

| Layer | Works when | What it gives |
|---|---|---|
| Browser storage | Always, including the file opened from disk | Marks and annotations survive reloads and rebuilds, in that one browser on that one device |
| Cloud sync | The page is a published Claude artifact with the `db` and `user` capabilities, opened by a signed-in person | The same marks and annotations on every device, updating live |
| Export / import file | Always | A JSON backup the reader makes by hand; also the way to move data between a local copy and the published page |

The reader sees which layer is active from the **My notes** button in the top bar. Its light is grey for "this browser only", yellow while connecting, green when synced, red when the cloud is failing or full. The menu under it says the same in a sentence and holds the Export and Import buttons.

## How cloud sync behaves

- On load the page calls `claude.use('db')` and `claude.use('user')`. If either is missing (a plain browser, a signed-out visitor, capabilities not declared) it stays on browser storage and says so. It never blocks on the cloud.
- Each person's data is in their own private area, `data/users/<their id>/`, which no other viewer and not even the page's owner can read. So the page can be shared with classmates and each keeps separate marks.
- Documents: one called `marks` (`{ v: { <topic id>: { i, m } } }`) and one per annotated topic called `an.<topic id>` (`{ list: [...] }`). One document per topic keeps writes small and lets two devices annotate different topics without overwriting each other. A third kind, `exams`, holds the exam date the reader set for each course (`{ v: { <course id>: "2027-01-11T09:00" } }`); the countdowns on the page are worked out from it.
- Nothing is sent before the cloud's copy has been read once. On that first answer, whatever this device has that the cloud lacks is sent up, so marks made offline or before publishing are not lost.
- Edits are written about a second after the reader stops, one document at a time, and only when the content changed. Changes arriving from another device are applied live, except to the note the reader is typing in at that moment.
- If the cloud cannot be reached or the storage quota is exceeded, the page keeps working on browser storage and the light turns red. Export is then the backup.

Everything is keyed by **topic id**. That is the reason ids must stay stable once a course is published: renaming an id orphans that topic's marks and annotations on every device. Annotations also remember the text they cover and a little of what comes before it, so they find their place again after a topic is rewritten, but a paragraph that is deleted takes its annotations with it. When updating a lecture, edit topics in place and keep their ids.

## Publishing so that sync works

First publish (once per project):

1. Build, then publish `semester-starmap.html` as an artifact. The built file starts with `<title>` and has no `<html>` wrapper of its own. Some tools add the wrapper and some do not: see "Which publishing tool" below.
2. Declare the capabilities on that publish: `{ "db": {}, "user": {}, "downloads": true }`. `db` and `user` are what sync needs; `downloads` lets the Export button save a file from inside the Claude apps, where an ordinary download link does not work. No `rules` are needed for `db`, because the page only writes under `data/users/<id>/`, which is private by default. If the harness has a skill or guide for artifact capabilities, read it before this publish; it is the authority on the exact declaration.
3. Store the artifact's address where the next session will find it (project memory, or a line in the project README).
4. Check it once: open the published page, set a mark on one topic, and confirm the light turns green. Where the harness can list the artifact's stored data, confirm a `marks` document appeared. Then say to the user in one line what you checked and what you could not.

Every later publish:

- Publish to the **same address**. A new artifact is a new, empty store, and the user's marks would appear to vanish. If this session has not read or published that artifact yet, read it first; the tool refuses a blind overwrite.
- **Leave the capabilities out** of the call. Omitting them carries the stored declaration forward. Passing an empty object clears them and switches sync off for everyone; passing a partial set revokes whatever is not restated.
- Do not change the runtime version unless the user asks.

### Check the live page first

The live page can hold notes that the project does not. A session that edits the published page directly (to add an explanation the reader asked for while studying, say) changes the page and not `knowledge/`, and the next publish from the project would silently remove it. This has happened: a note block lived only on the live page for three days.

Before every republish:

1. Compare the live version id (`get_artifact`) with the one recorded at your last publish. If they are the same, nothing was changed online and you can go on.
2. If it differs, or none was recorded, find what the live page has that the project lacks. The page is too large to read whole, so compare sizes first: rebuild the page as it was last published (the previous template and the current notes, in a scratch folder), wrap it, and count its lines the way `read_artifact` does (a line over 4096 bytes counts as several). If the count equals the live `total_lines`, the two match. If not, read single lines of the live page (`offset`, `limit: 1`) and find each in your rebuilt copy: where the byte offset starts to drift is where the extra text begins. Halving the range finds it in about ten reads.
3. Show the user what you found and ask whether to keep it. To keep it, write it into the topic's Markdown file, rebuild, and check that the built data now matches the live data exactly.

After publishing, record the new version id where the next session will find it.

### Which publishing tool

- **A built-in Artifact tool that takes a file path** wraps the page itself. Give it `semester-starmap.html` as it is.
- **The claude-artifacts connector** (`publish_files`) serves the bytes as they are, so it needs a complete document. Write a wrapped copy outside the project's own files (a scratch folder) and publish that as `index.html`, with the artifact's `slug`, the live `base_version` from `get_artifact`, and `shared_live` if the artifact is shared. The page is several megabytes, so use `publish_files` and not `publish_version`, which would pass it all through your context.

The wrapper is the built file placed between a head and a close. When the page is already published, read the first lines of the live page (`read_artifact` with a small `limit`) and reuse its wrapper. Otherwise use:

```
<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}</style></head><body>
... the whole of semester-starmap.html ...
</body></html>
```

The live page may also carry a `<meta name="claude:search" ...>` line after its title, a short description used for search. The build does not write it, so copy it across from the live page, corrected if the content has changed. On a first publish, write one.

Afterwards open the page and check that the new content is there and the sync light is green.

The stored data is kept across republishes, so rebuilding and republishing after every new lecture is safe.

The page stays private until the user shares it; sharing is theirs to do.

## Without artifacts

If the harness cannot publish Claude artifacts, the page still works from disk or any static host, on browser storage alone. Tell the user that marks then live in one browser, and that **My notes → Export marks, notes and exam dates** makes a backup file which **Import from a file…** merges back in (marks are merged per topic, annotations by their own ids, so importing twice does no harm). Marks that should travel with the notes themselves can also be written into the topic files as `important: yes` / `mastered: yes|no`; those are starting values, and anything set on the page wins over them.

Do not replace the cloud layer with a home-made server or a third-party database without the user asking for it: the notes are theirs, and the built-in layers already cover the case.

## If you edit the page template

Keep these, or saved data stops loading:

- the storage keys `semester-starmap-marks`, `semester-starmap-annotations` and `semester-starmap-exams` (the old project name is kept in them on purpose, so data saved before the page was renamed still loads);
- the document names `marks`, `exams` and `an.<topic id>` and their shapes;
- the `app: 'semester-starmap'` field of the export file, which the import checks;
- the rule that nothing is written to the cloud before its first answer has been read.
