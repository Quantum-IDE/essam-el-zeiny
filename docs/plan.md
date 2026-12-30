# Plan: منصة عصام الزيني

Governing idea: a silent biological drawing that gains its labels as the student learns.

## Tokens
Single source: `app/globals.css`. The plate generator reads the same file, so SVG plates cannot drift from the interface. Three darker tissue shades (`rose-deep`, `teal-deep`, `ochre-deep`) are added for illustration only: section 5.1 asks for one hard-edged darker shape per form.

## Compositions
| Page | Composition | What keeps it from the generic answer |
|---|---|---|
| `/` | Lymph node bleeding off the left, poster title at the right, six blank labels between them | The drawing is an unanswered exam question, not decoration behind a headline |
| `/login` | Carmine stoma field and a plain form, no floating card | The stoma opens on success, which is what a stoma does |
| `/home` | One resume crop whose lower edge is the timeline | A single pointer carries the stopping time; no stat tiles |
| `/explain` | Unit list with a labelled crop in the margin | Open rows, large type |
| `/solve` | Silent numbered strip over a compact sortable table | A lookup tool, visibly different from explanation |
| Watch | Ink surround, player at 9 columns, glass below | Dark because of its function |
| `/library` | Leaf section over horizontal strata | Shelf height follows the number of files |
| Viewer | Toolbar over an empty page of the right proportion | Nothing fabricated |
| `/profile` | 3:1 slide with a carmine label end | A proportion, not a costume |
| `/level` | Animal cell with ten pointers | Progress is drawn, not charted |
| `/immune` | Carmine field, antibody cropped by two edges | No fake 3D |

## Decisions where the brief was silent or conflicted
- The next level item is `indicated`, but its name stays blank. Section 6 shows a name for `indicated`; section 8.10 counts written labels. Showing the name would make «ظهرت ٦ بيانات من ١٠» false.
- Labels over the leaf section and the split lymph node sit above the drawing on straight vertical lines. A side margin cannot serve a full-width strip.
- Pointer lines have a casing in the ground colour so they stay readable over dark tissue.
- Pointers use percentage coordinates inside the plate, so they are correct in server HTML and never jump on resize.
- Usernames `new` and `complete` open a new student and a completed level, so both states can be reviewed.
- The fourth unit has no videos on purpose: it shows the empty state.
