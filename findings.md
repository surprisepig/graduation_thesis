# Defense PPT Findings

## Source Materials

- Approved outline spec: `docs/superpowers/specs/2026-05-23-defense-ppt-outline-design.md`.
- Main thesis text: `latex/thesis_text.txt` and `latex/tmp/chunks/*.txt`.
- Key thesis figure folder: `latex/figures/`.
- Nanjing University visual reference template: `d:\和大学有关的乱七八糟的事情\其他怪事\南大模版PPT\南京大学120周年校庆专属ppt模板-朱紫耀金·朱.pptx`.
- Senior-student reference PPTs: `师兄报告/`.
- PPT Master local folder: `答辩/ppt-master-main`.

## Useful Figure Candidates

| Slide | Figure candidates | Notes |
|---|---|---|
| 2 | `latex/figures/image2.png`; background concepts from `d:\Dr.Zhu\26.1.10_苗权.pptx` slide 3 | Use as a compact material-property / motivation visual, not as a dense table |
| 3 | `latex/figures/image19.png` or a native PPT flowchart | Prefer a clean native flowchart over direct image if the original is too text-heavy |
| 4 | `latex/figures/image23.png`; optionally `latex/figures/image38.png` if using chapter numbering map ambiguity | Device cross-section is strong and readable |
| 5 | `latex/figures/image38.png`, `latex/figures/image40.png`, possibly `latex/figures/image39.png` / `image41.png` for measured curves | Use neutral wording: basic characteristic comparison |
| 6 | `latex/figures/image44.png`, `image46.png`, `image47.png`, `image48.png`, `image50.png`, `image51.png` | Select one leakage/turn-off evidence image plus one field/current distribution image after visual inspection |
| 7 | `latex/figures/image52.png` | Strong comparison page: no field plate vs passivation + field plate |
| 8 | `latex/figures/image53.png`, `latex/figures/image54.png` plus native tables for L_FP_S and H_FP_S | Use native table for BV numbers; figures serve as geometry cues |
| 9 | `latex/figures/image55.png`, `image56.png`, `image57.png`, `image58.png` plus native comparison matrix | Use matrix for HfO2/Al2O3, XL3, and T-gate; do not overload with all curves |
| 10 | No required figure | Use three native summary cards and one compact future-work row |

## Reference PPT Observations

- Senior TCAD report explicitly shows field-plate impact on breakdown point; this supports making slide 7 the core transition page.
- Senior report contains Areafactor material, but the final defense deck should not mention it.
- Nanjing University template has useful cover and section-divider aesthetics, but using it as a hard PPT Master template would add unnecessary work.

## Design Direction

- Academic, clean, and restrained.
- Deep red / purple accent can reference Nanjing University without forcing the full anniversary template.
- Use native PPT text and shapes for labels, flow, tables, and summary cards.
- Insert thesis figures as cropped image regions with native callouts.
- Add speaker notes on every slide.

## GitHub Guide Sync

- Checked `https://github.com/surprisepig/graduation_thesis` and fetched `origin` on 2026-05-24.
- Local `main` is aligned with `origin/main` at commit `30f993b Organize defense PPT production assets`.
- Active guide files:
  - `docs/superpowers/plans/2026-05-24-defense-ppt-production.md`
  - `docs/superpowers/specs/2026-05-23-defense-ppt-outline-design.md`
  - `docs/defense-ppt-slide-asset-map.md`

## Thesis/PPT Script Review

- Cover information: student `诸锦玺`, student ID `221900069`, advisor `丁孙安 特聘教授`, institute `集成电路学院`, title `β-Ga2O3 氧化镓 MOSFET 功率器件仿真设计`, submitted `2026 年 5 月 15 日`.
- Chapter 4 provides the main defense result chain: baseline no-field-plate problem, passivation/source field plate, field-plate length and height, HfO2 vs Al2O3, XL3 position, and T-gate tradeoff.
- Existing `答辩/generate_ppt.py` already creates a 10-slide draft, but it is not fully aligned with the current guide: it uses a blue visual system, includes a contents-style structure, and has an Areafactor table on the turn-off/breakdown slide.
- Existing `答辩/create_ga2o3_ppt.js` targets a broader "氧化镓最新研究进展" literature deck, not the thesis defense deck.
- For final production, reuse useful helper patterns but follow the new 10-slide guide and avoid the old Areafactor-facing slide content.
