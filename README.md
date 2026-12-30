# Digital edition: the shared content layer

Everything here comes from the printed book, `glass-family-households-v2` (388 spreads, 29 December 2026). Private family material: keep it local, load nothing from the network, publish nothing.

**Rule for all four prototypes:** show the text, captions, pictures and order exactly as given. Do not rewrite, shorten, merge or add to them. Interface labels (buttons, "next chapter") are yours.

## After a rebuild

`tools/build_data.py` rewrites `data/book.js` from the printed book. Run `check.py` first, then `python3.12 -E tools/apply_cleanup.py`, which removes talk about the research (list in `CLEANUP.md`). After that the site text differs from the printed book by design, and the text checks in `check.py` fail.

## Loading

```html
<script src="../data/book.js"></script>   <!-- sets window.BOOK; works from file:// -->
```

Image paths are relative to `digital/`, so from `digital/ux-a/index.html` use `"../" + BOOK.images[id].large`. Do not use `fetch()` or ES module imports; browsers block both on `file://`.

## Shape

```
BOOK
  meta      {title, year, source, sourceMd5, pages}
  parts[]   {id, title, label, color, page, divider, chapters[]}      5 parts: family, glass, hunter, hamner, dittmar
              divider {page, kicker, title, subtitle, number, photo, caption} | null    photo is an image id
  front     {title, contents[], numbering, map}
  chapters[]                                                          in book order
  back      {timeline, sources, credits, index, closing[]}
  persons   {id: person}                                              for the family tree view
  images    {id: image}
```

`page` is always the printed page number: even = left page, odd = right page, spread = floor(page / 2). Strings called `html`, `caption`, `title`, `subtitle` and `kicker` are HTML (`<i>`, `<b>`, `&amp;`): use innerHTML. All other strings are plain text.

### Chapter

A chapter is one run of spreads with one set of picture numbers. Most hold one biography. Six are shared "Shorter Lives" chapters holding several (`shared: true`).

```
{ id, index, part, color, nos, shared,
  title, kicker, dates, subtitle,        heading as printed; kicker "NO. 1b · born Austin, 1973", dates is the part after the dot (or null)
  page, lastPage,
  runningHead {left, right: [[page, text], ...]},
  plate {page, number, more, name, dates} | null      the typographic opening page used where there is no portrait
  family {page, children[], entry[], parents[], childrenLabel, parentsLabel} | null
                                         the strip at the foot of the opening page; rows {no, name, person}
  entries[] {id, nos, contentsNo, contentsName, title, kicker, dates, subtitle, page}    the biographies in it
  childrenPanels[]                       indexes into blocks of the CHILDREN tables
  blocks[]                               the chapter, in printed order
  figures[] }                            the pictures, in number order
```

In a shared chapter `title` is only "Shorter Lives" and `kicker`/`subtitle` are null: use the titles in `entries`.

### Blocks

| type | fields |
|---|---|
| `heading` | `html` |
| `p` | `html`, `refs` (picture or list numbers cited), `pageEnd` if it ran on to a later page (already rejoined) |
| `figure` | `no`: look up in `figures`. It sits where the picture is first printed |
| `quote` | `html`: a pull quote |
| `panel` | `heading` and either `rows` (array of cell arrays) or `html`: the side panel |
| `entry` | `entry`: a new biography starts; print its kicker, title and subtitle from `entries` |
| `archive` | `heading`, `items[] {no, html}`: the "Also in the archive" list. Its numbers run on from the pictures |

Text blocks carry `entry`, the biography they belong to, and every block carries `page`.

Pictures are printed in date order on the pages after the text, not beside the sentence that cites them. A reading view may move them next to the text using `refs`, but the numbering must stay, and every picture must still appear.

### Figures

```
{ no, caption, page, pageEnd, entry,
  groups[] {page, printedWidth, images[]} }
```

A long clipping is cut into pieces. Images in one group are columns that stand side by side: read left to right. Further groups are the parts the book marks "continued": read in order. Show one caption for the whole figure. `printedWidth` is the size on a page 700 px wide; use it to keep small things small. In shared chapters `entry` can be null (no text cites the picture).

### Links inside the text

- `<sup class="ref" data-refs="5,6,7">5–7</sup>`: numbers in the **same chapter**, either a figure `no` or an archive item `no`.
- `<a class="pno" data-no="4">4</a>`: the "4" of "no. 4", an ancestor: `BOOK.persons["4"]`. It has no href, so add your own click and keyboard handling.
- `<span class="nb">`: set `white-space: nowrap` (keeps the raised number with its word).

### Persons

```
{ id, no, name, shortName, dates, generation, part, father, mother, spouse, children[], siblings[], relation, chapter, entry }
```

Ids are the ancestor number as a string ("2"), "1a", "1b", "1c", or an entry id for people with pages and no number. Father = 2n, mother = 2n + 1; null means not traced. "1b" (Chris) has `no: 1`, so his parents are 2 and 3, shared with 1a and 1c. `generation` is 0 for the children. Unnumbered records can stand for several people ("Lucile and Edward Hamner"). `relation` is the relation printed on the family tree page, for people without a number; where `father` and `mother` are null, use it and draw no line. `children` and `siblings` hold only people who have a record here; other children are named in the text and in `childrenPanels`.

For the 135 numbered people `name` and `dates` come from the book's own ancestor list. The names are printed; the short dates ("1914-2009") are **not** printed in that form, some rest on weak evidence, and the book's wording is in `entries[].dates`. Show the short dates only in the tree view, if at all.

### Images

```
{ id, thumb, large, width, height, thumbWidth, thumbHeight, kind }
```

`width` and `height` are those of the large file. `kind` is photograph, clipping, document or map. It is a filing label, not book text, assigned by rule plus a look at the doubtful ones: use it for filters and layout. Yearbook pictures count as photographs, yearbook text as documents. Thumbs are 400 px on the long edge. Large files are 1800 px; tall strips of type run longer (up to about 2400 px) so that the column stays readable. Small scans are sometimes doubled for sharpness, so a few old pictures are small: never stretch past `width`. Crops, rotations and trims are the printed ones.

### Front and back

- `front.contents[]` {id, label, page, color, entries[] {no, name, page, chapter, entry}}. The last group is the back matter.
- `front.numbering` {title, html[], leaves[] {no, name, chapter, entry}, alsoHeading, also[] {relation, names}, note}: how ancestors are numbered, with the four-generation chart.
- `front.map` {title, image, svg, viewBox, labels[]}: the two-page map. `svg` is a complete string you can inline; `image` is the same thing as a picture. Its fonts are Didot and Avenir Next.
- `back.timeline` {title, note, events[] {date, html, no, part, chapter}}
- `back.sources` {title, html[]}
- `back.credits` {title, note, groups[] {heading, sources[] {html, pages, chapters[]}}}
- `back.index` {title, letters[] {letter, names[] {html, pages, chapters[]}}}
- `back.closing` the last page.

`pages` is the printed page list, `chapters` the chapters those pages fall in.

## Also in the archive: the pictures

`data/archive.js` holds pictures for the "Also in the archive" lists, which the printed book names but does not show. Load it the same way as `book.js`; it sets `window.ARCHIVE`.

```
ARCHIVE
  items   {"<chapter id>:<item no>": [image id, ...]}      in reading order; an item with nothing to show has no key
  images  {id: {thumb, large, w, h, kind}}                 paths relative to digital/; w and h are those of the large file
  extra   {"<chapter id>": [{img, caption}, ...]}           gravestones that no list names; img is an id in images
```

`ARCHIVE.items[chapter.id + ":" + item.no] || []` gives an item's pictures. One picture can serve several items. The ids are separate from those in `BOOK.images`. Large files are up to 2200 px, and up to 3200 px for whole newspaper pages, census sheets and court ledgers. Small scans are sometimes doubled for sharpness.

Long PDFs show only the pages that matter to the item: the choices are in `PAGES` and `ITEM_PAGES` at the top of `tools/build_archive.py`. Gravestones and memorials are shown here (Chris, 29 December 2026), though the printed book leaves them out. The ones in `extra` come from the `MARKERS` table in the same script. `tools/archive-not-shown.json` lists every file left out, with the reason.

```
$PY -E tools/build_archive.py --trace    # which files stand behind each item, read from the book's own build code
$PY -E tools/build_archive.py            # the missing pictures and archive.js (--force remakes all)
$PY -E tools/build_archive.py --check    # must end with ALL PASSED
```

## A tiny example

```js
const c = BOOK.chapters.find(c => c.id === "christopher-ray-glass");
c.blocks[2];   // {type:"p", html:"Chris (no. 1b) was born in Austin on 18 November 1973, ...", page:17, refs:[2,3,4], entry:"christopher-ray-glass"}
const f = c.figures.find(f => f.no === 4);
for (const g of f.groups) for (const id of g.images) show("../" + BOOK.images[id].large);
caption(f.no, f.caption);
```

The printed book uses Didot for titles, Hoefler Text for the text and Avenir Next for small labels (all on a Mac), white pages, ink #1d1a16, and one color per part.

## Rebuilding

```
PY=/Library/Frameworks/Python.framework/Versions/3.12/bin/python3.12
$PY -E tools/trace_images.py    # which file each printed picture came from
$PY -E tools/build_data.py      # book.js and img/
$PY -E check.py                 # must end with ALL PASSED
```

Do not edit `book.js` by hand. If the book is reprinted, run all three; `check.py` says when `book.js` is older than the book.

## Added 29 December 2026

- "How am I related?" (`js/kin.js`): the reader's choice is kept in their own browser only.
- Lives with no photograph open on a record, a clipping or a map.
- Phone-sized copies in `img/mid/`, listed in `data/mid.js`.
- Two films on Robert Taylor Glass's page, played by their publishers' own players. No video is stored here.
- Home-screen icon and link preview (`img/app/`, `manifest.webmanifest`).

After rebuilding the data, run in this order: `tools/enhance_clippings.py`, `tools/enhance_other.py`, `tools/redact.py`, `tools/make_mid.py`.

## Your family page
`#/me` takes a typed name; `#/you` builds that person's page (js/you.js). People listed only as children or in family
passages are in js/kinfolk.js (hand-written from the book's text: add a line there when the text gains a relative).
Nothing new about anyone is stated: names, dates and parentage come from the book.
