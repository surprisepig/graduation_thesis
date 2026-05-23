# Defense PPT Slide Asset Map

## Production Rules

- Do not mention Areafactor.
- Use editable PPT-native text, tables, shapes, callouts, page numbers, and speaker notes.
- Insert thesis figures as image assets only where they communicate simulation results.
- Do not flatten whole slides into images.
- Use a restrained academic style; Nanjing University visual elements are optional references.
- Keep the deck to 10 slides and about 5 minutes.

## Visual System

- Background: warm white or very light gray.
- Primary accent: deep purple-red inspired by Nanjing University.
- Secondary accent: muted gold for limited emphasis.
- Body text: near-black or dark gray.
- Layout principle: one headline, one dominant visual area, one concise takeaway area.
- Fonts: Microsoft YaHei or SimHei for Chinese; Aptos or Arial for English labels.
- Avoid decorative gradients, dense card grids, and marketing-style hero pages.

## Slide Matrix

### Slide 1: beta-Ga2O3 MOSFET 功率器件仿真设计

**Purpose:** Formal opening.

**Main visual:** Academic cover. Use a clean title block and restrained purple-red accent; optional Nanjing University emblem/name if available and visually clean.

**Native editable elements:** Title, author, advisor, major/school, date.

**Speaker note intent:** Introduce thesis title and state that the work focuses on TCAD simulation and structural optimization of lateral beta-Ga2O3 MOSFETs.

**Risk note:** Keep it formal; do not overuse anniversary-template decoration.

### Slide 2: beta-Ga2O3 兼具高耐压潜力与器件实现瓶颈

**Purpose:** Establish research motivation.

**Main visual:** Prefer a native comparison row showing wide bandgap / high breakdown field / substrate cost potential. Candidate source image: `latex/figures/image2.png`; also reference `d:\Dr.Zhu\26.1.10_苗权.pptx` slide 3 for "宽禁带、大功率、低损耗" framing.

**Native editable elements:** Three motivation tiles:

| Point | Message |
|---|---|
| 材料优势 | 超宽禁带、高临界击穿场 |
| 器件瓶颈 | 低热导率、p 型掺杂困难、局部电场集中 |
| 本文切入 | 用 TCAD 分析结构参数对导通和耐压的影响 |

**Speaker note intent:** Briefly explain why beta-Ga2O3 is attractive and why structure-level field management matters.

**Risk note:** Avoid spending too long on literature background.

### Slide 3: 本文围绕“建模-问题-优化”展开 TCAD 仿真研究

**Purpose:** Act as both technical route and compact directory.

**Main visual:** Native PPT flowchart, not a screenshot.

**Native editable elements:** Four-step route:

```text
无场板基准模型 -> 基础电学特性对比 -> 局部电场集中分析 -> 栅极/场板结构优化
```

**Speaker note intent:** Tell the audience the talk has one main line: build a baseline model, identify the high-field problem, then optimize structures around that problem.

**Risk note:** Keep the flow simple; do not include every subsection title.

### Slide 4: 横向 MOSFET 结构与物理模型共同定义仿真基础

**Purpose:** Make the research object and TCAD physics basis clear.

**Main visual:** `latex/figures/image23.png` as the baseline lateral device structure.

**Native editable elements:** A two-column model-role table:

| Model | Role in this PPT |
|---|---|
| 掺杂相关迁移率 | 导通与沟道输运 |
| 高场速度饱和 | 高场下电子速度限制 |
| 不完全电离 | beta-Ga2O3 深能级施主激活 |
| 产生-复合 | 漏电与缺陷相关过程 |
| 碰撞电离 | 反向击穿分析 |

**Speaker note intent:** State that the structure defines where current flows, while the selected physical models define how conduction, leakage, and breakdown are described.

**Risk note:** Do not over-explain model equations.

### Slide 5: 无场板器件模型建立与基础特性对比

**Purpose:** Establish baseline behavior without inviting detailed calibration criticism.

**Main visual:** `latex/figures/image38.png` for Id-Vd and `latex/figures/image40.png` for Id-Vg.

**Native editable elements:** Two short takeaways:

- 输出曲线反映基本导通与饱和趋势。
- 转移曲线反映栅压对沟道导电能力的调制。

**Speaker note intent:** Say the no-field-plate device is the baseline for later comparison, and its output/transfer trends provide the foundation for structural analysis.

**Risk note:** Avoid title wording such as "模型可信度提升"; do not foreground contact resistance or UID correction.

### Slide 6: 无场板结构中栅漏区域存在局部电场集中

**Purpose:** Introduce the problem that motivates field-plate optimization.

**Main visual:** Select one or two from `latex/figures/image44.png`, `image46.png`, `image47.png`, `image48.png`, `image50.png`, `image51.png` after final visual inspection. Prefer a field/current distribution visual over a small unreadable curve.

**Native editable elements:** One problem callout:

```text
栅极漏侧边缘、刻蚀台阶与栅漏漂移区容易形成局部高场，限制击穿电压提升。
```

**Speaker note intent:** Explain that the no-field-plate structure reveals the key limitation: voltage drops too locally, so the drift region is not fully used.

**Risk note:** Do not mention Areafactor.

### Slide 7: 钝化层与源极场板使高场集中位置发生转移

**Purpose:** Core transition from problem to structure optimization.

**Main visual:** `latex/figures/image52.png`.

**Native editable elements:** Before/after labels and arrows:

| Before | After |
|---|---|
| 高场集中于栅极漏侧边缘附近 | 高场受场板末端位置显著影响 |
| 漂移区电势降落较集中 | 电势分布被重新分配 |

**Speaker note intent:** Emphasize that the field plate is not just an added metal layer; it changes the high-field location by reshaping the potential distribution.

**Risk note:** This page should receive the most explanation time among result pages.

### Slide 8: 源极场板长度与高度体现电场调制折中

**Purpose:** Show field-plate parameter optimization.

**Main visual:** `latex/figures/image53.png` and `latex/figures/image54.png` as geometry cues.

**Native editable elements:** Two native PPT tables:

| L_FP_S / um | 10 | 13 | 16 | 20 |
|---|---:|---:|---:|---:|
| BV / V | 2476.6 | 2209.0 | 2246.9 | - |

| H_FP_S / um | 0.10 | 0.15 | 0.20 | 0.22 |
|---|---:|---:|---:|---:|
| BV / V | 1927.9 | - | 2253.0 | 2304.1 |

**Speaker note intent:** Explain that field-plate length is not simply "longer is better"; it balances field modulation and remaining drift distance. Height affects coupling strength and process feasibility.

**Risk note:** Use `um` if symbol rendering is uncertain; convert to `μm` manually in PowerPoint if clean.

### Slide 9: 栅介质、栅位置与 T 型栅共同决定导通-耐压权衡

**Purpose:** Compress the remaining structure optimization into a readable matrix.

**Main visual:** `latex/figures/image55.png` for XL2/XL3 geometry and `latex/figures/image58.png` for T-gate structure. Optionally use `latex/figures/image57.png` if there is enough space.

**Native editable elements:** Optimization matrix:

| Optimization | Main result | Interpretation |
|---|---|---|
| HfO2 vs Al2O3 | BV rises to >3000 V with HfO2 | Higher-k gate dielectric can help redistribute electric field |
| XL3: 3 -> 6 um | Ron decreases from 1.49e-4 to 1.32e-4 ohm·mm; BV rises from 2775 V to 3588 V | Longer effective gate-drain distance improves field spreading |
| T-gate | Ron decreases, but BV can drop at XL3=6 um | Conductance improvement and breakdown behavior must be balanced |

**Speaker note intent:** Present these as a design matrix rather than three separate detailed stories.

**Risk note:** Keep numbers large and readable. Do not put too many curves.

### Slide 10: 结构优化缓解局部电场集中并给出后续设计方向

**Purpose:** Close with contributions and outlook.

**Main visual:** Native summary cards.

**Native editable elements:** Three contribution cards:

| Contribution | Message |
|---|---|
| 基准模型 | 建立横向 beta-Ga2O3 MOSFET TCAD 分析框架 |
| 问题识别 | 无场板结构中栅漏区域存在局部电场集中 |
| 结构优化 | 场板、栅介质和栅位置可调控导通-耐压权衡 |

Future-work row:

```text
后续：缺陷/界面态建模、三维边缘效应、实验验证与热效应分析
```

**Speaker note intent:** Summarize the work as a structure-optimization study and end with "谢谢各位老师，请批评指正。"

**Risk note:** Do not overfill the final slide; leave space for closing.

