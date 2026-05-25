# Defense PPT Production Task Plan

## Goal

Create a 5-minute, 10-slide, editable undergraduate thesis defense PowerPoint for the beta-Ga2O3 MOSFET TCAD simulation thesis.

## Current Status

- Status: in_progress
- Active phase: final review / optional commit
- Output target: editable `.pptx` with concise speaker notes

## Phases

| Phase | Status | Description |
|---|---|---|
| 1 | complete | Confirm defense constraints, slide count, narrative, and editable-PPT requirement |
| 2 | complete | Install and inspect PPT Master materials under `答辩/ppt-master-main` |
| 3 | complete | Map thesis figures, tables, and talking points to the 10-slide outline |
| 4 | complete | Prepare PPT production project and restrained academic visual system |
| 5 | complete | Generate/edit the 10-slide deck with editable text, shapes, tables, and notes |
| 6 | complete | Verify layout, text overflow, image clarity, and 5-minute speaking rhythm |
| 7 | pending | Commit final planning and generated PPT artifacts selected by the user |

## Decisions

- Do not discuss Areafactor in the PPT.
- Do not use a full artistic whole-slide image workflow.
- PPT must remain editable: native text, shapes, tables, callouts, and notes.
- Paper figures can be inserted as local images, but whole slides must not be flattened.
- Nanjing University template is a visual reference, not a hard constraint.
- Use a restrained academic style if it produces clearer defense slides.

## Risks

| Risk | Mitigation |
|---|---|
| Page 9 may become too dense | Use an optimization matrix with only one takeaway per row |
| Model calibration details may invite questions | Keep slide 5 neutral: model establishment and basic characteristic comparison |
| PPT Master defaults may produce over-designed pages | Lock a restrained academic visual direction before generation |
| Figure labels may be too small | Prefer cropped figures plus PPT-native labels and callouts |

## Generated Artifacts

- `答辩/build_defense_deck.js`
- `答辩/defense_ppt_work/221900069_诸锦玺_本科毕业论文答辩.pptx`
- `答辩/defense_ppt_work/221900069_诸锦玺_本科毕业论文答辩.pdf`
- `答辩/defense_ppt_work/preview_png/`
- `答辩/defense_ppt_work/derived_assets/`
