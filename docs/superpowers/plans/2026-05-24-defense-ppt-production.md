# Defense PPT Production Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 10-slide, 5-minute, editable PowerPoint thesis defense deck for the beta-Ga2O3 MOSFET TCAD simulation thesis.

**Architecture:** Use the approved outline and slide asset map as source-of-truth documents. Produce a restrained academic PPTX with native editable text, tables, shapes, callouts, and speaker notes; insert thesis figures only as local image assets. Use PPT Master concepts and tooling only where they preserve editability and clarity.

**Tech Stack:** PowerPoint `.pptx`, PPT Master local materials under `答辩/ppt-master-main`, Python/PPTX tooling already present in `答辩`, local thesis figures under `latex/figures/`, Git for saving spec and plan changes.

---

## File Structure

- Modify: `docs/superpowers/specs/2026-05-23-defense-ppt-outline-design.md`
  - Keeps the high-level approved design constraints and final 10-slide outline.
- Create: `docs/defense-ppt-slide-asset-map.md`
  - Defines slide-by-slide titles, figures, native objects, speaker notes, and risk notes.
- Create or modify: `答辩/defense_ppt_work/`
  - Working folder for selected figure copies, cropped variants, generated notes, and final PPT output.
- Create: `答辩/defense_ppt_work/slide_notes.md`
  - Speaker notes for each of the 10 slides.
- Create: `答辩/defense_ppt_work/figure_manifest.md`
  - Exact local paths for selected figures and their role in each slide.
- Create: `答辩/defense_ppt_work/诸锦玺_毕业论文答辩.pptx`
  - Final editable PowerPoint deck.
- Modify: `task_plan.md`, `findings.md`, `progress.md`
  - Persistent working memory for the PPT production session.

## Task 1: Lock Slide Asset Map

**Files:**
- Create: `docs/defense-ppt-slide-asset-map.md`
- Modify: `progress.md`

- [ ] **Step 1: Create the slide asset map file**

Create `docs/defense-ppt-slide-asset-map.md` with this structure:

```markdown
# Defense PPT Slide Asset Map

## Production Rules

- Do not mention Areafactor.
- Use editable PPT-native text, tables, shapes, callouts, and speaker notes.
- Insert thesis figures as image assets only where they communicate simulation results.
- Keep the visual style academic and restrained.

## Slide Matrix

| Slide | Title | Main Visual | Native Editable Elements | Speaker Note Intent |
|---|---|---|---|---|
| 1 | beta-Ga2O3 MOSFET 功率器件仿真设计 | Formal academic cover | Title, author, advisor, affiliation, date | 10-second title opening |
| 2 | beta-Ga2O3 兼具高耐压潜力与器件实现瓶颈 | Material motivation visual | 3-item motivation row | Introduce why beta-Ga2O3 is worth studying |
| 3 | 本文围绕“建模-问题-优化”展开 TCAD 仿真研究 | Native flowchart | Four-step route | State the thesis workflow |
| 4 | 横向 MOSFET 结构与物理模型共同定义仿真基础 | `latex/figures/image23.png` | Model-role table | Explain device regions and selected physics models |
| 5 | 无场板器件模型建立与基础特性对比 | `image38.png`, `image40.png` | Two concise takeaways | Show baseline output and transfer characteristics |
| 6 | 无场板结构中栅漏区域存在局部电场集中 | Selected turn-off / field figure after inspection | Problem callout | Explain why optimization is needed |
| 7 | 钝化层与源极场板使高场集中位置发生转移 | `latex/figures/image52.png` | Before/after labels and arrow callouts | Explain the main transition in the work |
| 8 | 源极场板长度与高度体现电场调制折中 | `image53.png`, `image54.png` | Native BV tables | Present L_FP_S and H_FP_S trends |
| 9 | 栅介质、栅位置与 T 型栅共同决定导通-耐压权衡 | `image55.png`, `image58.png`, optional `image57.png` | Optimization matrix | Compress final optimization results |
| 10 | 结构优化缓解局部电场集中并给出后续设计方向 | No required figure | Three summary cards and future-work row | Close with contributions and outlook |
```

- [ ] **Step 2: Record progress**

Append this line to `progress.md`:

```markdown
- Wrote `docs/defense-ppt-slide-asset-map.md` as the slide-by-slide production source.
```

## Task 2: Prepare Working Folder and Asset Manifest

**Files:**
- Create: `答辩/defense_ppt_work/`
- Create: `答辩/defense_ppt_work/figure_manifest.md`
- Create: `答辩/defense_ppt_work/slide_notes.md`

- [ ] **Step 1: Create the working directory**

Run:

```powershell
New-Item -ItemType Directory -Force -Path '答辩\defense_ppt_work'
```

Expected: directory exists at `答辩/defense_ppt_work`.

- [ ] **Step 2: Create the figure manifest**

Create `答辩/defense_ppt_work/figure_manifest.md` with the selected local paths:

```markdown
# Figure Manifest

| Slide | Figure | Role |
|---|---|---|
| 4 | `latex/figures/image23.png` | Baseline device structure |
| 5 | `latex/figures/image38.png` | Id-Vd simulation curve |
| 5 | `latex/figures/image40.png` | Id-Vg simulation/measurement comparison |
| 7 | `latex/figures/image52.png` | No-field-plate vs field-plate electric field distribution |
| 8 | `latex/figures/image53.png` | Source field-plate length definition |
| 8 | `latex/figures/image54.png` | Source field-plate height definition |
| 9 | `latex/figures/image55.png` | XL2/XL3 geometry definition |
| 9 | `latex/figures/image58.png` | T-gate structure |
```

- [ ] **Step 3: Create initial speaker notes**

Create `答辩/defense_ppt_work/slide_notes.md` with 10 sections, each 2-4 sentences. Keep each slide note speakable in 20-45 seconds.

## Task 3: Choose Visual System

**Files:**
- Modify: `docs/defense-ppt-slide-asset-map.md`
- Modify: `答辩/defense_ppt_work/slide_notes.md`

- [ ] **Step 1: Define the visual system**

Use these rules:

```markdown
## Visual System

- Background: warm white or very light gray.
- Primary accent: deep Nanjing University purple-red.
- Secondary accent: muted gold for emphasis only.
- Body text: dark gray or near-black.
- Layout: one clear title, one main visual region, one takeaway region.
- Fonts: Microsoft YaHei / SimHei for Chinese; Aptos / Arial for English labels if needed.
- Avoid decorative gradients, crowded cards, and whole-slide image flattening.
```

- [ ] **Step 2: Apply visual rules to the asset map**

Add a `Visual Layout` line under each slide in `docs/defense-ppt-slide-asset-map.md`:

```markdown
**Visual Layout:** Title at top; main visual occupies 60-70% of the slide; takeaway strip at bottom.
```

Adjust per slide where necessary.

## Task 4: Produce Editable PPT Draft

**Files:**
- Create: `答辩/defense_ppt_work/诸锦玺_毕业论文答辩.pptx`

- [ ] **Step 1: Generate the deck**

Use a PPTX workflow that creates native text boxes, shapes, tables, callouts, and speaker notes. Insert thesis figures as images only in figure slots.

- [ ] **Step 2: Verify editability**

Open or inspect the PPTX structure and confirm:

```text
Each slide contains native text boxes or shape elements.
No slide is represented only by a single full-slide bitmap.
Speaker notes are present for all 10 slides.
```

## Task 5: Review and Fix Layout

**Files:**
- Modify: `答辩/defense_ppt_work/诸锦玺_毕业论文答辩.pptx`
- Modify: `progress.md`

- [ ] **Step 1: Export thumbnails or PDF preview**

Use available local tooling to create previews. Expected result: 10 readable slide previews.

- [ ] **Step 2: Check each slide**

Check:

```text
No text overflow.
No labels overlap figures.
Figure captions are readable.
Main point is visible within 3 seconds.
Speaker note timing totals about 5 minutes.
```

- [ ] **Step 3: Record review results**

Append the review result to `progress.md`.

## Task 6: Commit Planning and Deck Artifacts

**Files:**
- Add: `docs/defense-ppt-slide-asset-map.md`
- Add: `答辩/defense_ppt_work/figure_manifest.md`
- Add: `答辩/defense_ppt_work/slide_notes.md`
- Add: `答辩/defense_ppt_work/诸锦玺_毕业论文答辩.pptx`
- Modify: `docs/superpowers/specs/2026-05-23-defense-ppt-outline-design.md`
- Modify: `task_plan.md`, `findings.md`, `progress.md`

- [ ] **Step 1: Check git status**

Run:

```powershell
git status --short
```

Expected: only selected docs and final work artifacts are staged for commit.

- [ ] **Step 2: Commit**

Run:

```powershell
git add docs/superpowers/specs/2026-05-23-defense-ppt-outline-design.md docs/defense-ppt-slide-asset-map.md task_plan.md findings.md progress.md 答辩/defense_ppt_work
git commit -m "Add defense PPT production plan and draft"
```

Expected: commit succeeds with the selected plan and PPT artifacts.

## Self-Review

- Spec coverage: The plan covers editable output, no Areafactor, speaker notes, restrained academic design, source figure mapping, visual verification, and Git recording.
- Placeholder scan: The plan contains no unresolved placeholder language.
- Scope check: The plan is focused on a single deliverable, the 10-slide thesis defense PPT.
