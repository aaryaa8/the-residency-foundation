# Statue images

All statues on the site come from the gold versions in the Foundation's statue set in Drive
(folder "statue colourways", gold, the `_gold_transparent.png` files), added on 1 December 2026.
Each statue is retoned to the site's ochre, #B67F29 (`--gold` in `src/base/tokens.css`), with its
middle tone a little under that value and its highlights held down, and is placed on pure white. The script is `tools/statue-ochre.py`;
it reads the Drive files from a local folder, which is set at the top of the script.

## Framed statues at the top of pages: `public/img/statues/<name>-ochre.webp`, 1600 pixels square

| Page | Statue |
| --- | --- |
| home, top | sf2 |
| home, the program | arcadia |
| fellowship | vienna |
| donate | peer-lantern (placed on a square ground; it replaced inventors, which has no gold file in the set) |
| about | odyssey |
| FAQ | biopunk |

## Track cards: `public/img/tracks/<key>-ochre.webp`, 1000 pixels square

| File | Statue |
| --- | --- |
| climate | odyssey |
| health | biopunk |
| ai-safety | builder (placed on a square ground) |
| everyday-access | peer-lamp (placed on a square ground) |
| education-opportunity | sf2 |

To replace one, save the new image over the file of the same name at the same size.
The earlier grey files remain in `public/img/placeholder/` and are no longer shown.
