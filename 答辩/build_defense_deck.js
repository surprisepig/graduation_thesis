const pptxgen = require("pptxgenjs");
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const ROOT = path.resolve(__dirname, "..");
const FIG_DIR = path.join(ROOT, "latex", "figures");
const OUT_DIR = path.join(__dirname, "defense_ppt_work");
const DERIVED_DIR = path.join(OUT_DIR, "derived_assets");
const OUT = path.join(OUT_DIR, process.env.DECK_OUT || "221900069_???_????????.pptx");

const C = {
  bg: "F7F9FC",
  white: "FFFFFF",
  ink: "162033",
  muted: "5B6678",
  lightText: "F7FBFF",
  line: "D8E0EA",
  panel: "FFFFFF",
  panel2: "EEF3F8",
  primary: "173B63",
  primaryDark: "0E2B4C",
  primarySoft: "E7EEF7",
  gold: "B07A22",
  goldSoft: "F3E6C6",
  teal: "167C80",
  blue: "2E5F8E",
  danger: "A83A32",
  green: "2F6F55",
};

const W = 10;
const H = 5.625;
const FONT = "Microsoft YaHei";
const EN_FONT = "Aptos";
const FONT_SCALE = 1.14;

function fz(size) {
  return Math.round(size * FONT_SCALE * 10) / 10;
}

function fig(name) {
  return path.join(FIG_DIR, name);
}

function resolveImage(name) {
  if (path.isAbsolute(name)) return name;
  if (name.includes("/") || name.includes("\\")) return path.join(ROOT, name);
  return fig(name);
}

async function imageSize(name) {
  const meta = await sharp(resolveImage(name)).metadata();
  return { w: meta.width, h: meta.height };
}

async function prepareDerivedAssets() {
  fs.mkdirSync(DERIVED_DIR, { recursive: true });
  const src = fig("image52.png");
  await sharp(src)
    .extract({ left: 80, top: 180, width: 420, height: 155 })
    .toFile(path.join(DERIVED_DIR, "image52_before_zoom.png"));
  await sharp(src)
    .extract({ left: 640, top: 170, width: 390, height: 170 })
    .toFile(path.join(DERIVED_DIR, "image52_after_zoom.png"));
}

function addBg(slide, color = C.bg) {
  slide.background = { color };
}

function addFooter(slide, page) {
  slide.addShape("line", {
    x: 0.45,
    y: 5.24,
    w: 9.1,
    h: 0,
    line: { color: C.line, width: 0.6 },
  });
  slide.addText("β-Ga2O3 MOSFET 功率器件仿真设计", {
    x: 0.48,
    y: 5.32,
    w: 4.8,
    h: 0.18,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(6.8),
    color: C.muted,
  });
  slide.addText(String(page).padStart(2, "0"), {
    x: 9.1,
    y: 5.3,
    w: 0.45,
    h: 0.2,
    margin: 0,
    fontFace: EN_FONT,
    fontSize: fz(7.5),
    bold: true,
    align: "right",
    color: C.primary,
  });
}

function addTitle(slide, title, kicker, page) {
  slide.addShape("rect", {
    x: 0,
    y: 0,
    w: W,
    h: 0.12,
    fill: { color: C.primaryDark },
    line: { color: C.primaryDark, transparency: 100 },
  });
  slide.addShape("rect", {
    x: 0,
    y: 0.12,
    w: W,
    h: 0.025,
    fill: { color: C.danger },
    line: { color: C.danger, transparency: 100 },
  });
  slide.addShape("rect", {
    x: 0.52,
    y: 0.32,
    w: 0.07,
    h: 0.42,
    fill: { color: C.primary },
    line: { transparency: 100 },
  });
  if (kicker) {
    slide.addShape("rect", {
      x: 8.72,
      y: 0.28,
      w: 0.74,
      h: 0.25,
      fill: { color: C.primarySoft },
      line: { color: C.line, width: 0.5 },
    });
    slide.addText(kicker, {
      x: 8.78,
      y: 0.34,
      w: 0.7,
      h: 0.1,
      margin: 0,
      fontFace: EN_FONT,
      fontSize: fz(6.8),
      bold: true,
      align: "center",
      color: C.primary,
    });
  }
  slide.addText(title, {
    x: 0.68,
    y: 0.29,
    w: 7.95,
    h: 0.36,
    margin: 0,
    fontFace: FONT,
    fontSize: title.length > 25 ? fz(14.6) : fz(16),
    bold: true,
    color: C.ink,
    fit: "shrink",
  });
  slide.addShape("line", {
    x: 0.52,
    y: 0.78,
    w: 8.94,
    h: 0,
    line: { color: C.line, width: 0.7 },
  });
  addFooter(slide, page);
}

function addPill(slide, text, x, y, w, color = C.primary, fill = C.primarySoft) {
  slide.addShape("roundRect", {
    x,
    y,
    w,
    h: 0.3,
    rectRadius: 0.03,
    fill: { color: fill },
    line: { color: fill, transparency: 100 },
  });
  slide.addText(text, {
    x: x + 0.08,
    y: y + 0.07,
    w: w - 0.16,
    h: 0.12,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(7.5),
    bold: true,
    color,
    align: "center",
  });
}

function addPanel(slide, x, y, w, h, opts = {}) {
  slide.addShape("rect", {
    x,
    y,
    w,
    h,
    fill: { color: opts.fill || C.panel },
    line: { color: opts.line || C.line, width: opts.lineWidth || 0.6 },
    shadow: opts.shadow
      ? { type: "outer", color: "000000", blur: 1.4, offset: 0.4, angle: 45, opacity: 0.09 }
      : undefined,
  });
}

function addSectionLabel(slide, text, x, y, w) {
  slide.addText(text, {
    x,
    y,
    w,
    h: 0.18,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(9),
    bold: true,
    color: C.primary,
    fit: "shrink",
  });
}

function addTakeaway(slide, text, x = 0.58, y = 4.72, w = 8.84) {
  slide.addShape("rect", {
    x,
    y,
    w,
    h: 0.38,
    fill: { color: C.primarySoft },
    line: { color: C.primarySoft, transparency: 100 },
  });
  slide.addShape("rect", {
    x,
    y,
    w: 0.08,
    h: 0.38,
    fill: { color: C.primary },
    line: { color: C.primary, transparency: 100 },
  });
  slide.addText(text, {
    x: x + 0.18,
    y: y + 0.095,
    w: w - 0.32,
    h: 0.17,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(9),
    bold: true,
    color: C.ink,
    fit: "shrink",
  });
}

function addModuleLabel(slide, label, x, y, w, color = C.primary) {
  slide.addShape("rect", {
    x,
    y,
    w,
    h: 0.24,
    fill: { color },
    line: { transparency: 100 },
  });
  slide.addText(label, {
    x: x + 0.08,
    y: y + 0.065,
    w: w - 0.16,
    h: 0.09,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(6.5),
    bold: true,
    color: C.white,
    align: "center",
    fit: "shrink",
  });
}

function addGrantPanel(slide, label, title, body, x, y, w, h, color = C.primary) {
  addPanel(slide, x, y, w, h, { fill: C.white, line: C.line });
  addModuleLabel(slide, label, x, y, 0.72, color);
  slide.addText(title, {
    x: x + 0.86,
    y: y + 0.08,
    w: w - 1.0,
    h: 0.18,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(8.8),
    bold: true,
    color,
    fit: "shrink",
  });
  slide.addText(body, {
    x: x + 0.18,
    y: y + 0.38,
    w: w - 0.36,
    h: h - 0.45,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(7.2),
    color: C.ink,
    fit: "shrink",
    breakLine: false,
    valign: "top",
  });
}

function addGrantStep(slide, n, title, body, x, y, w, h, color = C.primary) {
  addPanel(slide, x, y, w, h, { fill: C.white, line: C.line, shadow: true });
  slide.addShape("rect", { x, y, w: 0.42, h, fill: { color }, line: { transparency: 100 } });
  slide.addText(String(n), {
    x: x + 0.09,
    y: y + 0.18,
    w: 0.24,
    h: 0.18,
    margin: 0,
    fontFace: EN_FONT,
    fontSize: fz(10),
    bold: true,
    color: C.white,
    align: "center",
  });
  slide.addText(title, {
    x: x + 0.56,
    y: y + 0.15,
    w: w - 0.7,
    h: 0.2,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(8.8),
    bold: true,
    color: C.ink,
    fit: "shrink",
  });
  slide.addText(body, {
    x: x + 0.56,
    y: y + 0.47,
    w: w - 0.7,
    h: h - 0.55,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(7.0),
    color: C.muted,
    fit: "shrink",
    breakLine: false,
  });
}

function addAnalysisItem(slide, title, body, x, y, w, h, color = C.primary) {
  addPanel(slide, x, y, w, h, { fill: C.white, line: C.line });
  slide.addShape("rect", {
    x,
    y,
    w,
    h: 0.055,
    fill: { color },
    line: { transparency: 100 },
  });
  slide.addText(title, {
    x: x + 0.12,
    y: y + 0.11,
    w: w - 0.24,
    h: 0.18,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(8.8),
    bold: true,
    color,
    fit: "shrink",
  });
  slide.addText(body, {
    x: x + 0.12,
    y: y + 0.34,
    w: w - 0.24,
    h: h - 0.42,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(7.6),
    color: C.ink,
    fit: "shrink",
    valign: "top",
    breakLine: false,
  });
}

function addMiniStat(slide, label, value, note, x, y, w, color = C.primary) {
  addPanel(slide, x, y, w, 0.68, { fill: C.white, line: C.line });
  slide.addText(label, {
    x: x + 0.1,
    y: y + 0.11,
    w: w * 0.43,
    h: 0.18,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(8.2),
    bold: true,
    color: C.muted,
    fit: "shrink",
  });
  slide.addText(value, {
    x: x + w * 0.48,
    y: y + 0.08,
    w: w * 0.42,
    h: 0.22,
    margin: 0,
    fontFace: EN_FONT,
    fontSize: fz(12.2),
    bold: true,
    color,
    align: "right",
    fit: "shrink",
  });
  slide.addText(note, {
    x: x + 0.1,
    y: y + 0.39,
    w: w - 0.2,
    h: 0.18,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(7.2),
    color: C.ink,
    fit: "shrink",
  });
}

function addBulletList(slide, items, x, y, w, h, size = 9.5, color = C.ink) {
  slide.addText(
    items.map((text, i) => ({ text, options: { bullet: true, breakLine: i !== items.length - 1 } })),
    {
      x,
      y,
      w,
      h,
      margin: 0,
      breakLine: false,
      fit: "shrink",
      fontFace: FONT,
      fontSize: fz(size),
      color,
      paraSpaceAfterPt: 5,
      valign: "top",
    }
  );
}

async function addImageContain(slide, name, x, y, w, h, opts = {}) {
  const m = await imageSize(name);
  const r = Math.min(w / m.w, h / m.h);
  const iw = m.w * r;
  const ih = m.h * r;
  const ix = x + (w - iw) / 2;
  const iy = y + (h - ih) / 2;
  if (opts.frame !== false) addPanel(slide, x, y, w, h, { fill: C.white, line: C.line });
  slide.addImage({ path: resolveImage(name), x: ix, y: iy, w: iw, h: ih });
  if (opts.caption) {
    slide.addText(opts.caption, {
      x,
      y: y + h + 0.05,
      w,
      h: 0.14,
      margin: 0,
      fontFace: FONT,
      fontSize: fz(6.8),
      color: C.muted,
      align: "center",
      fit: "shrink",
    });
  }
}

function addTable(slide, rows, x, y, colW, rowH, opts = {}) {
  const data = rows.map((row, r) =>
    row.map((cell) => ({
      text: String(cell),
      options: {
        fontFace: FONT,
        fontSize: opts.fontSize || 7.5,
        color: r === 0 ? C.white : C.ink,
        bold: r === 0 || opts.boldFirstCol,
        fill: { color: r === 0 ? (opts.header || C.primary) : r % 2 === 0 ? "FAF9F7" : C.white },
        align: opts.align || "center",
        valign: "mid",
        margin: 0.04,
      },
    }))
  );
  slide.addTable(data, {
    x,
    y,
    colW,
    rowH,
    border: { type: "solid", color: C.line, pt: 0.55 },
  });
}

function addFlowStep(slide, n, title, desc, x, y, w, h, color) {
  addPanel(slide, x, y, w, h, { fill: C.white, line: C.line, shadow: true });
  slide.addShape("rect", {
    x,
    y,
    w: 0.32,
    h,
    fill: { color },
    line: { color, transparency: 100 },
  });
  slide.addText(n, {
    x: x + 0.06,
    y: y + 0.18,
    w: 0.2,
    h: 0.18,
    margin: 0,
    fontFace: EN_FONT,
    fontSize: fz(11),
    bold: true,
    color: C.white,
    align: "center",
  });
  slide.addText(title, {
    x: x + 0.45,
    y: y + 0.18,
    w: w - 0.55,
    h: 0.2,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(10.5),
    bold: true,
    color: C.ink,
    fit: "shrink",
  });
  slide.addText(desc, {
    x: x + 0.45,
    y: y + 0.52,
    w: w - 0.55,
    h: 0.42,
    margin: 0,
    fontFace: FONT,
    fontSize: fz(7.6),
    color: C.muted,
    fit: "shrink",
    breakLine: false,
  });
}

async function main() {
  await prepareDerivedAssets();
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_16x9";
  pptx.author = "诸锦玺";
  pptx.company = "南京大学集成电路学院";
  pptx.subject = "本科毕业论文答辩";
  pptx.title = "β-Ga2O3 MOSFET 功率器件仿真设计";
  pptx.lang = "zh-CN";
  pptx.theme = {
    headFontFace: FONT,
    bodyFontFace: FONT,
    lang: "zh-CN",
  };

  // Slide 1
  {
    const s = pptx.addSlide();
    addBg(s, C.bg);
    s.addShape("rect", { x: 0, y: 0, w: W, h: 0.18, fill: { color: C.primaryDark }, line: { transparency: 100 } });
    s.addShape("rect", { x: 0, y: 0.18, w: W, h: 0.035, fill: { color: C.danger }, line: { transparency: 100 } });
    s.addShape("rect", { x: 0.62, y: 0.66, w: 0.08, h: 3.15, fill: { color: C.primary }, line: { transparency: 100 } });
    s.addShape("rect", { x: 0.84, y: 4.54, w: 8.35, h: 0.02, fill: { color: C.line }, line: { transparency: 100 } });
    s.addText("本科毕业论文答辩", { x: 0.86, y: 0.72, w: 3, h: 0.24, margin: 0, fontFace: FONT, fontSize: fz(10), color: C.primary, bold: true });
    s.addText("β-Ga2O3 MOSFET\n功率器件仿真设计", {
      x: 0.86,
      y: 1.22,
      w: 7.95,
      h: 1.18,
      margin: 0,
      fontFace: FONT,
      fontSize: fz(27),
      bold: true,
      color: C.ink,
      breakLine: false,
      fit: "shrink",
    });
    s.addText("Simulation Design of β-Ga2O3 MOSFET Power Devices", {
      x: 0.88,
      y: 2.62,
      w: 8.4,
      h: 0.24,
      margin: 0,
      fontFace: EN_FONT,
      fontSize: fz(11.5),
      color: C.muted,
    });
    s.addShape("line", { x: 0.88, y: 3.04, w: 2.1, h: 0, line: { color: C.danger, width: 1.1 } });
    addPanel(s, 0.88, 3.34, 8.28, 0.72, { fill: C.white, line: C.line });
    const info = [
      ["答辩人", "诸锦玺"],
      ["学号", "221900069"],
      ["指导教师", "丁孙安 特聘教授"],
      ["院系", "南京大学集成电路学院"],
    ];
    const itemW = 1.96;
    info.forEach(([label, value], i) => {
      const x = 1.02 + i * itemW;
      if (i > 0) s.addShape("line", { x: x - 0.12, y: 3.48, w: 0, h: 0.42, line: { color: C.line, width: 0.6 } });
      s.addText(label, { x, y: 3.52, w: 0.66, h: 0.12, margin: 0, fontFace: FONT, fontSize: fz(6.4), bold: true, color: C.muted });
      s.addText(value, { x, y: 3.73, w: itemW - 0.28, h: 0.14, margin: 0, fontFace: FONT, fontSize: fz(7.8), color: C.ink, fit: "shrink" });
    });
    s.addText("2026 年 5 月", { x: 7.7, y: 4.78, w: 1.5, h: 0.2, margin: 0, fontFace: FONT, fontSize: fz(9.5), color: C.primary, align: "right" });
    s.addNotes("各位老师好，我的论文题目是 beta-Ga2O3 MOSFET 功率器件仿真设计。本文主要基于 Sentaurus TCAD，对横向氧化镓 MOSFET 的电学特性和结构优化进行研究。");
  }

  // Slide 2
  {
    const s = pptx.addSlide();
    addBg(s);
    addTitle(s, "立项依据：材料潜力需要通过器件结构兑现", "依据", 2);
    await addImageContain(s, "image2.png", 0.58, 0.96, 4.25, 1.36, { caption: "超宽禁带材料参数对比", frame: true });
    addGrantPanel(
      s,
      "科学问题",
      "高击穿场优势为何没有自动转化为高 BV 器件？",
      "β-Ga2O3 的材料参数给出高耐压低损耗潜力，但横向 MOSFET 的击穿通常由栅漏漂移区局部电势降落、表面介质耦合和几何边缘高场共同决定。因此，本答辩不泛讲材料背景，而把问题收束到结构如何调控局部电场。",
      5.05,
      0.96,
      4.35,
      1.36,
      C.danger
    );
    addSectionLabel(s, "申请书式逻辑链", 0.62, 2.47, 2);
    addGrantPanel(s, "依据 1", "材料上限", "禁带宽度和临界击穿场说明材料具备高压工作窗口，BFOM 提示低 Ron 与高 BV 可同时追求。", 0.58, 2.75, 2.75, 0.78, C.primary);
    addGrantPanel(s, "依据 2", "器件瓶颈", "热导率、p 型掺杂和表面/界面高场会削弱实际器件性能，必须回到结构与电场分布。", 3.62, 2.75, 2.75, 0.78, C.danger);
    addGrantPanel(s, "切入点", "本文对象", "以横向 MOSFET 为载体，用场板、栅介质、栅位置和 T 型栅比较 Ron-BV 权衡。", 6.66, 2.75, 2.75, 0.78, C.teal);
    addSectionLabel(s, "关键参数读法", 0.62, 3.78, 2);
    const metrics = [
      ["禁带宽度", "4.8 eV", "抑制本征载流子，高温和高压下仍有工作窗口"],
      ["临界击穿场", "8 MV/cm", "漂移区可以更短，但更依赖局部电场管理"],
      ["BFOM", "≈3214", "说明低 Ron 与高 BV 同时优化具有材料基础"],
      ["热导率", "23 W/m·K", "散热能力偏弱，实际器件仍需关注自热问题"],
    ];
    metrics.forEach(([label, value, desc], i) => {
      const x = 0.55 + i * 2.25;
      addPanel(s, x, 4.04, 2.02, 0.6, { fill: C.white, line: C.line });
      s.addText(label, { x: x + 0.12, y: 4.17, w: 0.72, h: 0.16, margin: 0, fontFace: FONT, fontSize: fz(7.2), bold: true, color: C.muted });
      s.addText(value, { x: x + 0.9, y: 4.12, w: 0.92, h: 0.22, margin: 0, fontFace: EN_FONT, fontSize: fz(10.8), bold: true, color: i === 3 ? C.danger : C.primary, align: "right", fit: "shrink" });
      s.addText(desc, { x: x + 0.12, y: 4.39, w: 1.78, h: 0.1, margin: 0, fontFace: FONT, fontSize: fz(5.8), color: C.muted, fit: "shrink" });
    });
    addTakeaway(s, "研究切入：利用 β-Ga2O3 高击穿场优势，同时通过结构设计缓解局部电场集中与导通-耐压折中。");
    s.addNotes("beta-Ga2O3 具有超宽禁带和较高理论临界击穿场，在高压、低损耗功率器件中有较大潜力。同时，它也存在低热导率、p 型掺杂困难以及局部电场集中等问题。因此，器件结构设计和电场调控是提升性能的重要方向。");
  }

  // Slide 3
  {
    const s = pptx.addSlide();
    addBg(s);
    addTitle(s, "总体方案：围绕一个科学问题组织四项研究内容", "方案", 3);
    addPanel(s, 0.64, 0.98, 8.78, 0.56, { fill: C.primarySoft, line: C.line });
    s.addText("核心科学问题", { x: 0.88, y: 1.17, w: 1.18, h: 0.14, margin: 0, fontFace: FONT, fontSize: fz(8.8), bold: true, color: C.primary });
    s.addText("如何通过场板、栅介质和栅形貌重新分配栅漏漂移区电势，在 Ron、关断漏电和 BV 之间取得可解释的结构折中。", {
      x: 2.04,
      y: 1.14,
      w: 6.95,
      h: 0.2,
      margin: 0,
      fontFace: FONT,
      fontSize: fz(8.8),
      color: C.ink,
      fit: "shrink",
    });
    const y = 1.8;
    addGrantStep(s, "1", "研究内容一：基准模型", "建立无场板横向 MOSFET；明确结构、掺杂、接触与物理模型。", 0.58, y, 2.08, 0.94, C.primary);
    addGrantStep(s, "2", "研究内容二：特性校验", "用 Id-Vd / Id-Vg 给出导通、栅控和关断趋势的基准。", 2.9, y, 2.08, 0.94, C.blue);
    addGrantStep(s, "3", "研究内容三：问题定位", "从场强和电势分布识别栅漏局部高场与击穿触发位置。", 5.22, y, 2.08, 0.94, C.danger);
    addGrantStep(s, "4", "研究内容四：结构调控", "比较场板、HfO2、XL3 和 T 型栅对 Ron-BV 权衡的影响。", 7.54, y, 1.9, 0.94, C.teal);
    for (const x of [2.68, 5.0, 7.32]) {
      s.addShape("rightArrow", { x, y: y + 0.35, w: 0.18, h: 0.2, fill: { color: C.gold }, line: { transparency: 100 } });
    }
    addTable(
      s,
      [
        ["申请书模块", "答辩中对应证据", "页码"],
        ["研究基础", "结构模型、物理模型、基础电学特性", "4-5"],
        ["关键问题", "无场板局部高场与击穿位置识别", "6-7"],
        ["研究方案", "场板长度/高度、栅介质、XL3、T 型栅", "8-9"],
      ],
      0.72,
      3.18,
      [1.22, 3.55, 0.72],
      0.31,
      { fontSize: fz(7.2), header: C.primary }
    );
    addGrantPanel(s, "变量", "结构设计空间", "沟道/刻蚀厚度、场板长度与高度、Al2O3/HfO2、XL3 和 T 型栅。", 6.46, 3.18, 1.42, 0.98, C.teal);
    addGrantPanel(s, "指标", "判断依据", "Id-Vd、Id-Vg、漏电、BV、Ron 与峰值电场位置共同评价。", 8.04, 3.18, 1.38, 0.98, C.gold);
    addTakeaway(s, "技术路线不是章节罗列，而是按“科学问题-研究内容-评价指标”组织后续结果。");
    s.addNotes("本文的工作可以概括为四步：首先建立无场板横向 MOSFET 基准模型；然后对输出和转移特性进行基础对比；接着分析无场板结构中的关断和击穿问题；最后围绕场板、栅介质、栅极位置和 T 型栅进行结构优化。");
  }

  // Slide 4
  {
    const s = pptx.addSlide();
    addBg(s);
    addTitle(s, "横向 MOSFET 结构与物理模型共同定义仿真基础", "建模", 4);
    await addImageContain(s, "image23.png", 0.55, 0.92, 5.35, 2.2, { caption: "无场板横向 β-Ga2O3 MOSFET 基准结构" });
    addTable(
      s,
      [
        ["物理模型", "在本答辩中的作用"],
        ["掺杂相关迁移率", "导通与沟道输运"],
        ["高场速度饱和", "高场下电子速度限制"],
        ["不完全电离", "β-Ga2O3 深能级施主激活"],
        ["产生-复合", "漏电与缺陷相关过程"],
        ["碰撞电离", "反向击穿分析"],
      ],
      6.22,
      0.96,
      [1.35, 1.95],
      0.36,
      { fontSize: fz(7.2) }
    );
    addMiniStat(s, "栅长 Lg", "3 μm", "决定栅控范围与栅漏边缘位置", 0.62, 3.3, 1.9, C.primary);
    addMiniStat(s, "Epi 厚度", "175 nm", "承担横向导电并影响电流截面", 2.72, 3.3, 1.9, C.blue);
    addMiniStat(s, "UID 厚度", "300 nm", "影响关断耗尽和漏电路径", 4.82, 3.3, 1.9, C.teal);
    addMiniStat(s, "栅氧厚度", "30 nm", "决定栅介质耦合和沟道电势", 6.92, 3.3, 1.9, C.gold);
    addPanel(s, 0.62, 4.12, 8.75, 0.36, { fill: C.primarySoft, line: C.line });
    s.addText("结构决定电流路径与高场位置；物理模型决定导通、关断和击穿过程如何被 TCAD 描述。", {
      x: 0.84,
      y: 4.215,
      w: 8.35,
      h: 0.16,
      margin: 0,
      fontFace: FONT,
      fontSize: fz(9.1),
      bold: true,
      color: C.ink,
      fit: "shrink",
    });
    addTakeaway(s, "仿真基础：器件几何给出横向电流通道，迁移率/复合/碰撞电离模型共同支撑导通、漏电和击穿分析。");
    s.addNotes("这里给出了本文研究的横向器件结构。Epi 层主要承担横向导电，UID 层位于沟道下方并影响关断状态，栅极通过栅介质调控沟道电子浓度。仿真中结合材料特点引入迁移率、高场速度饱和、不完全电离、产生复合和碰撞电离等物理模型。");
  }

  // Slide 5
  {
    const s = pptx.addSlide();
    addBg(s);
    addTitle(s, "无场板器件模型建立与基础特性对比", "基准", 5);
    await addImageContain(s, "image38.png", 0.52, 0.92, 4.22, 2.25, { caption: "Id-Vd 输出特性" });
    await addImageContain(s, "image40.png", 4.98, 0.92, 4.42, 2.25, { caption: "Id-Vg 转移特性对比" });
    addAnalysisItem(
      s,
      "输出特性",
      "不同栅压下漏电流随 Vd 增大呈现导通与饱和趋势，说明基准结构已经具备可比较的电流输出能力；后续 Ron 变化均以该曲线为参照。",
      0.62,
      3.34,
      2.75,
      0.9,
      C.primary
    );
    addAnalysisItem(
      s,
      "转移特性",
      "栅压扫描反映沟道电子浓度调制能力，能够观察阈值附近的开关趋势；这为后续讨论关断漏电和栅控结构变化提供基准。",
      3.62,
      3.34,
      2.75,
      0.9,
      C.blue
    );
    addAnalysisItem(
      s,
      "后续对照",
      "场板、栅介质和栅位置调整后的 Ron、BV 与场强分布，均需回到该无场板模型比较，避免把结构优化效果和模型差异混在一起。",
      6.62,
      3.34,
      2.75,
      0.9,
      C.teal
    );
    addTakeaway(s, "基准意义：输出和转移特性给出无场板器件的导通、栅控和关断趋势，后续优化均以此作为对照。");
    s.addNotes("无场板器件作为后续结构优化的基准。输出特性可以反映器件随漏压和栅压变化的导通趋势，转移特性可以反映栅极对沟道导电能力的调控。后续优化都以这个基准结构为对照。");
  }

  // Slide 6
  {
    const s = pptx.addSlide();
    addBg(s);
    addTitle(s, "无场板结构中栅漏区域存在局部电场集中", "问题", 6);
    await addImageContain(s, "image46.png", 0.62, 0.92, 3.18, 2.26, { caption: "栅漏邻近区域的局部场/分布特征" });
    await addImageContain(s, "image49.png", 4.02, 0.98, 4.95, 1.88, { caption: "刻蚀台阶、栅漏漂移区与沟道厚度关系" });
    addAnalysisItem(
      s,
      "局部高场来源",
      "栅极漏侧边缘、刻蚀台阶和介质/半导体界面存在几何突变，电场线容易在这些位置聚集。",
      0.72,
      3.42,
      2.75,
      0.82,
      C.danger
    );
    addAnalysisItem(
      s,
      "沟道厚度折中",
      "Hchannel 较厚有利于导通，但负栅压下残余电子更难耗尽；过薄又会压缩导电截面。",
      3.62,
      3.42,
      2.75,
      0.82,
      C.primary
    );
    addAnalysisItem(
      s,
      "优化需求",
      "需要把电势降落从局部区域拉开，使漂移区承担更多反向电压，场板结构因此成为后续重点。",
      6.52,
      3.42,
      2.75,
      0.82,
      C.teal
    );
    addTakeaway(s, "核心限制：漏极电压没有在整个漂移区充分展开，而是在局部位置集中降落。");
    s.addNotes("在无场板结构中，栅极漏侧边缘、刻蚀台阶以及栅漏漂移区容易形成局部高场。也就是说，漏极电压并没有在整个漂移区内充分展开，而是在局部位置集中降落，这会限制击穿电压的提升。");
  }

  // Slide 7
  {
    const s = pptx.addSlide();
    addBg(s);
    addTitle(s, "钝化层与源极场板使高场集中位置发生转移", "转折", 7);
    addPill(s, "无场板", 0.72, 0.96, 1.05, C.primary, C.primarySoft);
    addPill(s, "钝化层 + 源极场板", 4.05, 0.96, 1.6, C.teal, "E2F2F2");
    await addImageContain(s, path.join(DERIVED_DIR, "image52_before_zoom.png"), 0.6, 1.28, 3.38, 1.55, { caption: "高场集中在栅极漏侧/局部漂移区", frame: true });
    await addImageContain(s, path.join(DERIVED_DIR, "image52_after_zoom.png"), 4.0, 1.28, 3.38, 1.55, { caption: "高场位置受场板末端显著影响", frame: true });
    s.addShape("rightArrow", { x: 3.5, y: 2.1, w: 0.34, h: 0.28, fill: { color: C.gold }, line: { transparency: 100 } });
    addPanel(s, 7.62, 1.14, 1.78, 1.84, { fill: C.white, line: C.line, shadow: true });
    s.addText("核心变化", { x: 7.82, y: 1.38, w: 1.38, h: 0.18, margin: 0, fontFace: FONT, fontSize: fz(10), bold: true, color: C.primary, align: "center" });
    s.addText("高场集中位置\n由栅边缘主导\n转向受场板末端影响", {
      x: 7.88,
      y: 1.74,
      w: 1.26,
      h: 0.64,
      margin: 0,
      fontFace: FONT,
      fontSize: fz(8.2),
      color: C.ink,
      align: "center",
      fit: "shrink",
    });
    s.addText("电势分布被重新分配", {
      x: 7.82,
      y: 2.52,
      w: 1.38,
      h: 0.16,
      margin: 0,
      fontFace: FONT,
      fontSize: fz(8.4),
      bold: true,
      color: C.teal,
      align: "center",
      fit: "shrink",
    });
    addAnalysisItem(
      s,
      "无场板结构",
      "漏极高压主要在栅漏漂移区局部降落，栅极漏侧边缘和刻蚀台阶附近容易首先达到高场条件。",
      0.72,
      3.28,
      2.75,
      0.82,
      C.danger
    );
    addAnalysisItem(
      s,
      "场板调制机制",
      "源极场板经 Si3N4 钝化层与漂移区耦合，将表面电势降落向漏极方向拉伸，降低栅边缘峰值场。",
      3.62,
      3.28,
      2.75,
      0.82,
      C.primary
    );
    addAnalysisItem(
      s,
      "后续优化指向",
      "因此参数扫描应关注场板末端、漏极和刻蚀台阶之间的相对距离，而不只是增加金属长度。",
      6.52,
      3.28,
      2.75,
      0.82,
      C.teal
    );
    addTakeaway(s, "场板不是简单增加金属层，而是通过重新分配漂移区电势改变击穿触发位置。");
    s.addNotes("引入 Si3N4 钝化层和源极场板后，器件内部的电势分布发生变化。高场区域不再单纯集中在栅极漏侧边缘，而是明显受到场板末端位置的影响。这说明场板通过重新分配漂移区电势改变了击穿触发位置。");
  }

  // Slide 8
  {
    const s = pptx.addSlide();
    addBg(s);
    addTitle(s, "源极场板长度与高度体现电场调制折中", "参数", 8);
    await addImageContain(s, "image53.png", 0.58, 0.92, 2.55, 1.48, { caption: "L_FP_S 示意" });
    await addImageContain(s, "image54.png", 3.42, 0.92, 2.28, 1.48, { caption: "H_FP_S 示意" });
    addTable(
      s,
      [
        ["L_FP_S / μm", "10", "13", "16", "20"],
        ["BV / V", "2476.6", "2209.0", "2246.9", "-"],
      ],
      6.04,
      0.94,
      [1.0, 0.66, 0.66, 0.66, 0.66],
      0.42,
      { fontSize: fz(7.2) }
    );
    addTable(
      s,
      [
        ["H_FP_S / μm", "0.10", "0.15", "0.20", "0.22"],
        ["BV / V", "1927.9", "-", "2253.0", "2304.1"],
      ],
      6.04,
      2.0,
      [1.0, 0.66, 0.66, 0.66, 0.66],
      0.42,
      { fontSize: fz(7.2) }
    );
    addAnalysisItem(
      s,
      "长度扫描",
      "L_FP_S=10 μm 时 BV 为 2476.6 V；继续加长后，场板末端与漏极之间的剩余耐压距离缩短，可能形成新的高场峰。",
      0.72,
      3.2,
      2.75,
      0.82,
      C.primary
    );
    addAnalysisItem(
      s,
      "高度扫描",
      "H_FP_S 从 0.10 μm 增至 0.22 μm 时，BV 从 1927.9 V 提升至 2304.1 V，说明耦合强度变得更平缓。",
      3.62,
      3.2,
      2.75,
      0.82,
      C.blue
    );
    addAnalysisItem(
      s,
      "设计含义",
      "场板优化的对象不是长度本身，而是场板末端、漏极和刻蚀台阶之间的电势降落路径。",
      6.52,
      3.2,
      2.75,
      0.82,
      C.teal
    );
    addTakeaway(s, "场板参数的物理含义：L_FP_S 决定末端位置，H_FP_S 决定耦合强度，二者共同影响局部峰值电场。");
    s.addNotes("进一步扫描源极场板长度和高度可以看到，场板参数存在折中。长度不是越长越好，过长会缩短剩余耐压距离；高度则会影响场板与半导体表面的耦合强度。在当前范围内，L_FP_S 为 10 um 和 H_FP_S 为 0.22 um 的结果更有参考价值。");
  }

  // Slide 9
  {
    const s = pptx.addSlide();
    addBg(s);
    addTitle(s, "栅介质、栅位置与 T 型栅共同决定导通-耐压权衡", "优化", 9);
    await addImageContain(s, "image55.png", 0.55, 0.9, 2.15, 1.02, { caption: "XL2 / XL3 几何定义" });
    await addImageContain(s, "image58.png", 0.55, 2.25, 2.15, 1.02, { caption: "T 型栅结构" });
    addPanel(s, 0.55, 3.6, 2.15, 0.72, { fill: C.white, line: C.line });
    s.addText("结构变量", { x: 0.72, y: 3.82, w: 0.78, h: 0.18, margin: 0, fontFace: FONT, fontSize: fz(8.8), bold: true, color: C.primary });
    s.addText("栅介质 / XL3 / 栅形貌共同改变栅漏区域电势分布", {
      x: 1.48,
      y: 3.76,
      w: 1.02,
      h: 0.3,
      margin: 0,
      fontFace: FONT,
      fontSize: fz(7.0),
      color: C.ink,
      fit: "shrink",
    });

    const chains = [
      {
        x: 2.92,
        y: 0.88,
        color: C.primary,
        title: "栅介质：Al2O3 → HfO2",
        value: "BV > 3000 V",
        body: "高 k 介质增强栅极对沟道与漂移区表面电势的调制能力，使半导体侧局部峰值电场降低；但实际制备还需考虑界面态、固定电荷与可靠性。",
      },
      {
        x: 2.92,
        y: 2.05,
        color: C.teal,
        title: "栅位置：XL3 = 3 → 6 μm",
        value: "BV 2775 → 3588 V\nRon 1.49e-4 → 1.32e-4 Ω·mm",
        body: "有效栅漏距离增大后，电势降落范围被拉长，高场分布更平缓；在本文仿真条件下，导通电阻没有恶化，反而略有降低。",
      },
      {
        x: 2.92,
        y: 3.22,
        color: C.danger,
        title: "T 型栅：降低 Ron 但可能牺牲 BV",
        value: "最低 Ron = 1.22e-4 Ω·mm",
        body: "T 型栅可改善导通电阻，但上部金属边缘可能引入新的高场区域；当 XL3=6 μm 时 BV 从 3588 V 降至 2919 V。",
      },
    ];
    chains.forEach((c) => {
      addPanel(s, c.x, c.y, 4.24, 1.02, { fill: C.white, line: C.line, shadow: true });
      s.addShape("rect", { x: c.x, y: c.y, w: 0.08, h: 1.02, fill: { color: c.color }, line: { transparency: 100 } });
      s.addText(c.title, { x: c.x + 0.22, y: c.y + 0.13, w: 1.8, h: 0.24, margin: 0, fontFace: FONT, fontSize: fz(8.8), bold: true, color: c.color, fit: "shrink" });
      s.addText(c.value, { x: c.x + 2.08, y: c.y + 0.13, w: 1.92, h: 0.28, margin: 0, fontFace: EN_FONT, fontSize: fz(8.6), bold: true, color: c.color, align: "right", fit: "shrink" });
      s.addText(c.body, { x: c.x + 0.22, y: c.y + 0.5, w: 3.78, h: 0.32, margin: 0, fontFace: FONT, fontSize: fz(7.0), color: C.ink, fit: "shrink" });
    });

    addPanel(s, 7.38, 0.88, 2.07, 3.32, { fill: C.panel2, line: C.line, shadow: true });
    s.addText("设计判断", { x: 7.58, y: 1.14, w: 1.64, h: 0.22, margin: 0, fontFace: FONT, fontSize: fz(10.2), bold: true, color: C.primary, align: "center" });
    s.addText("优先耐压", { x: 7.62, y: 1.58, w: 0.8, h: 0.18, margin: 0, fontFace: FONT, fontSize: fz(8.0), bold: true, color: C.primary });
    s.addText("HfO2 与 XL3=6 μm 常规栅更合适，优先保证 BV", { x: 8.3, y: 1.52, w: 0.9, h: 0.34, margin: 0, fontFace: FONT, fontSize: fz(6.8), color: C.ink, fit: "shrink" });
    s.addShape("line", { x: 7.62, y: 2.02, w: 1.55, h: 0, line: { color: C.line, width: 0.6 } });
    s.addText("优先导通", { x: 7.62, y: 2.28, w: 0.8, h: 0.18, margin: 0, fontFace: FONT, fontSize: fz(8.0), bold: true, color: C.danger });
    s.addText("T 型栅可降低 Ron，但需要重新约束金属边缘高场", { x: 8.3, y: 2.2, w: 0.9, h: 0.38, margin: 0, fontFace: FONT, fontSize: fz(6.8), color: C.ink, fit: "shrink" });
    s.addShape("line", { x: 7.62, y: 2.76, w: 1.55, h: 0, line: { color: C.line, width: 0.6 } });
    s.addText("综合方案", { x: 7.62, y: 3.02, w: 0.8, h: 0.18, margin: 0, fontFace: FONT, fontSize: fz(8.0), bold: true, color: C.teal });
    s.addText("推荐常规栅 XL3=6 μm 作为后续栅形貌优化基准", { x: 8.3, y: 2.96, w: 0.9, h: 0.38, margin: 0, fontFace: FONT, fontSize: fz(6.8), color: C.ink, fit: "shrink" });
    addTakeaway(s, "综合优化结果表明：高 k 栅介质、栅漏距离和栅形貌都会改变电势分布，最终需在 Ron 与 BV 间取舍。");
    s.addNotes("除场板外，本文还比较了栅介质、栅极位置和 T 型栅结构。HfO2 作为高介电常数介质可以提升耐压；适当增大 XL3 有助于改善导通电阻和击穿电压；T 型栅可以降低导通电阻，但在部分结构下会牺牲耐压，因此需要综合权衡。");
  }

  // Slide 10
  {
    const s = pptx.addSlide();
    addBg(s, C.bg);
    s.addShape("rect", { x: 0, y: 0, w: W, h: 0.18, fill: { color: C.primaryDark }, line: { transparency: 100 } });
    s.addShape("rect", { x: 0, y: 0.18, w: W, h: 0.035, fill: { color: C.danger }, line: { transparency: 100 } });
    s.addText("结构优化缓解局部电场集中并给出后续设计方向", {
      x: 0.65,
      y: 0.42,
      w: 8.8,
      h: 0.42,
      margin: 0,
      fontFace: FONT,
      fontSize: fz(18),
      bold: true,
      color: C.ink,
      fit: "shrink",
    });
    const cards = [
      ["基准模型", "建立横向 β-Ga2O3 MOSFET TCAD 分析框架，给出无场板器件导通与转移特性基准"],
      ["问题识别", "无场板结构中栅漏区域电势降落集中，栅边缘与刻蚀台阶附近容易形成高场"],
      ["结构优化", "场板、栅介质、栅位置和 T 型栅均会改变 Ron-BV 权衡关系"],
    ];
    cards.forEach(([t, d], i) => {
      const x = 0.72 + i * 3.05;
      s.addShape("rect", { x, y: 1.14, w: 2.62, h: 1.2, fill: { color: C.white }, line: { color: C.line, width: 0.7 } });
      s.addShape("rect", { x, y: 1.14, w: 2.62, h: 0.08, fill: { color: i === 1 ? C.danger : C.primary }, line: { transparency: 100 } });
      s.addText(t, { x: x + 0.18, y: 1.42, w: 2.25, h: 0.18, margin: 0, fontFace: FONT, fontSize: fz(10.5), bold: true, color: C.primary });
      s.addText(d, { x: x + 0.18, y: 1.76, w: 2.22, h: 0.34, margin: 0, fontFace: FONT, fontSize: fz(7.2), color: C.ink, fit: "shrink", align: "center" });
    });
    s.addShape("rect", { x: 0.72, y: 2.72, w: 8.8, h: 0.54, fill: { color: C.primaryDark }, line: { color: C.primaryDark, width: 0.6 } });
    s.addText("关键结果", { x: 0.95, y: 2.91, w: 0.9, h: 0.14, margin: 0, fontFace: FONT, fontSize: fz(8.4), bold: true, color: C.goldSoft });
    s.addText("HfO2 栅介质 BV > 3000 V；XL3=6 μm 常规栅 BV=3588 V、Ron=1.32e-4 Ω·mm；T 型栅可降 Ron 但需警惕 BV 下降。", {
      x: 1.86,
      y: 2.9,
      w: 7.2,
      h: 0.15,
      margin: 0,
      fontFace: FONT,
      fontSize: fz(7.9),
      color: C.white,
      fit: "shrink",
    });
    addAnalysisItem(s, "缺陷与界面", "引入界面态、固定电荷和深能级缺陷模型，分析阈值漂移、栅漏电与可靠性。", 0.72, 3.48, 2.55, 0.82, C.primary);
    addAnalysisItem(s, "三维与热效应", "考虑边缘终端、版图宽度、自热效应和散热边界，使仿真更接近实际器件。", 3.72, 3.48, 2.55, 0.82, C.teal);
    addAnalysisItem(s, "实验验证", "结合制备结果校准迁移率、接触、电荷与击穿模型，形成可迭代设计流程。", 6.72, 3.48, 2.55, 0.82, C.gold);
    s.addText("谢谢各位老师，请批评指正", {
      x: 0.72,
      y: 4.62,
      w: 8.8,
      h: 0.34,
      margin: 0,
      fontFace: FONT,
      fontSize: fz(17),
      bold: true,
      color: C.primary,
      align: "center",
    });
    s.addText("221900069  诸锦玺", { x: 0.72, y: 5.08, w: 8.8, h: 0.16, margin: 0, fontFace: FONT, fontSize: fz(8), color: C.muted, align: "center" });
    s.addNotes("总体来看，本文建立了横向 beta-Ga2O3 MOSFET 的 TCAD 分析框架，识别了无场板结构中的局部电场集中问题，并通过场板、栅介质和栅极结构优化分析了导通与耐压之间的折中关系。后续还可以进一步考虑界面缺陷、三维边缘效应、实验验证和热效应分析。谢谢各位老师，请批评指正。");
  }

  await pptx.writeFile({ fileName: OUT, compression: true });
  console.log(OUT);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
