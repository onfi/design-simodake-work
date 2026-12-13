#!/usr/bin/env node
/**
 * Phase 2 & Phase 3 Mechanical Divergence Lottery (Node.js)
 *
 * Reads the canonical Markdown catalogs directly from `references/` so the
 * 96 styles, 48 color palettes, 32 layout skeletons, and typography systems
 * never drift from the skill documentation.
 *
 * Usage:
 *   node scripts/lottery.mjs --phase 2
 *   node scripts/lottery.mjs --phase 2 --p3-style-family "Avant-Garde & Constructivist"
 *   node scripts/lottery.mjs --phase 3 --locked-style "bauhaus-primary-geometry"
 *   node scripts/lottery.mjs --phase 2 --json
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { drawCatalogPalette } from "./color-lottery.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const args = {
    phase: 2,
    json: false,
    statePath: path.join(ROOT, ".simodake-design", "design-state.json"),
    p3StyleFamily: null,
    p2ColorFamily: null,
    p3SkeletonFamily: null,
    p3ColorFamily: null,
    lockedStyle: null,
    cutFamilies: null,
  };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--phase" && argv[i + 1]) args.phase = Number(argv[++i]);
    else if (a === "--json") args.json = true;
    else if (a === "--state" && argv[i + 1]) args.statePath = path.resolve(argv[++i]);
    else if (a === "--p3-style-family" && argv[i + 1]) args.p3StyleFamily = argv[++i];
    else if (a === "--p2-color-family" && argv[i + 1]) args.p2ColorFamily = argv[++i];
    else if (a === "--p3-skeleton-family" && argv[i + 1]) args.p3SkeletonFamily = argv[++i];
    else if (a === "--p3-color-family" && argv[i + 1]) args.p3ColorFamily = argv[++i];
    else if (a === "--locked-style" && argv[i + 1]) args.lockedStyle = argv[++i];
    else if (a === "--cut-families" && argv[i + 1]) {
      args.cutFamilies = argv[++i].split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    }
  }
  return args;
}

function randInt(maxExclusive) {
  return crypto.randomInt(0, maxExclusive);
}

function choice(arr) {
  if (!arr.length) return null;
  return arr[randInt(arr.length)];
}

function weightedChoice(entries) {
  const total = entries.reduce((sum, e) => sum + e.weight, 0);
  let r = (crypto.randomInt(0, 1_000_000) / 1_000_000) * total;
  for (const e of entries) {
    r -= e.weight;
    if (r <= 0) return e.value;
  }
  return entries[entries.length - 1].value;
}

function stripMd(str) {
  return str.replace(/\*\*/g, "").replace(/`/g, "").trim();
}

function parseMarkdownTableRows(filePath, sectionHeading = null) {
  const raw = fs.readFileSync(filePath, "utf8");
  const lines = raw.split(/\r?\n/);
  let inSection = sectionHeading === null;
  const rows = [];
  for (const line of lines) {
    if (sectionHeading !== null) {
      if (line.startsWith("## ")) {
        inSection = line.includes(sectionHeading);
        continue;
      }
      if (!inSection) continue;
    }
    if (!line.trim().startsWith("|")) continue;
    const cells = line.split("|").slice(1, -1).map((c) => c.trim());
    if (cells.length < 2) continue;
    if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
    rows.push(cells);
  }
  return rows.slice(1); // skip header row
}

function loadStyles() {
  const filePath = path.join(ROOT, "references/02-rough-visual-competition/visual-direction-archetypes.md");
  const rows = parseMarkdownTableRows(filePath, "## Master Selection Index");
  return rows.map((c) => {
    const m = /styles\/([^/]+)\/index\.md/.exec(c[4] || "");
    const cutRaw = stripMd(c[5] || "");
    const cutMatches = [...cutRaw.matchAll(/\b(ortho|diag|wedge|polar|strip|curve|tess|nest)\b/g)].map((x) => x[1]);
    return {
      family: stripMd(c[0]),
      name: stripMd(c[1]),
      slug: m ? m[1] : stripMd(c[1]).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      cutFamilies: [...new Set(cutMatches)],
      adjacentRule: stripMd(c[6] || ""),
    };
  });
}

function loadPalettes() {
  const filePath = path.join(ROOT, "references/03-detailed-style-definition/color-palette-catalog.md");
  const rows = parseMarkdownTableRows(filePath, "## 2. 48-Palette Catalog");
  return rows.map((c) => ({
    family: stripMd(c[0]),
    name: stripMd(c[1]),
    polarity: stripMd(c[2]),
    surface: stripMd(c[3]),
    ink: stripMd(c[4]),
    accent: stripMd(c[5]),
    secondary: stripMd(c[6]),
  }));
}

function loadSkeletons() {
  const filePath = path.join(ROOT, "references/04-page-and-asset-production/layout-skeleton-catalog.md");
  const rows = parseMarkdownTableRows(filePath, "## 2. 32-Skeleton Catalog");
  return rows.map((c) => {
    const cutRaw = stripMd(c[4] || "");
    const cutFamilies = cutRaw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    return {
      family: stripMd(c[0]),
      name: stripMd(c[1]),
      structure: stripMd(c[2]),
      reference: stripMd(c[3]),
      cutFamilies,
    };
  });
}

function loadTypographySystems() {
  const filePath = path.join(ROOT, "references/03-detailed-style-definition/typography-archetypes-and-scales.md");
  const rows = parseMarkdownTableRows(filePath, "## 2. Master Selection Index");
  return rows.map((c) => ({
    name: stripMd(c[0]),
    pairing: stripMd(c[1]),
    scale: stripMd(c[2]),
    when: stripMd(c[3]),
    reference: stripMd(c[4]),
  }));
}

function loadState(statePath) {
  try {
    if (fs.existsSync(statePath)) {
      return JSON.parse(fs.readFileSync(statePath, "utf8"));
    }
  } catch {
    // ignore malformed state
  }
  return {};
}

function drawOklchSeed(styleSlug = null) {
  const res = drawCatalogPalette(styleSlug ? { style: styleSlug } : {});
  return `${res.sourcePaletteId} [${res.mode}] (${res.polarity} | surface=${res.tokens.surface.hex}, ink=${res.tokens.ink.hex}, primary=${res.tokens.primary.hex}, secondary=${res.tokens.secondary.hex})`;
}

function drawContainment() {
  return weightedChoice([
    { weight: 70, value: "Frameless (70%枠)" },
    { weight: 30, value: "Framed (30%枠)" },
  ]);
}

function drawDensity() {
  return weightedChoice([
    { weight: 40, value: "Airy (40%枠)" },
    { weight: 40, value: "Balanced (40%枠)" },
    { weight: 20, value: "High-Density (20%枠)" },
  ]);
}

function runPhase2(args, state) {
  const styles = loadStyles();
  const palettes = loadPalettes();
  const skeletons = loadSkeletons();
  const typographies = loadTypographySystems();

  const shownStyles = new Set(state.shownStyles || state.shown_styles || []);
  const shownPalettes = new Set(state.shownPalettes || state.shown_palettes || []);
  const shownSkeletons = new Set(state.shownSkeletons || state.shown_skeletons || []);

  const availStyles = styles.filter((s) => !shownStyles.has(s.slug) && !shownStyles.has(s.name));
  const styleFamilies = [...new Set(availStyles.map((s) => s.family))];

  // Proposal 1: Mode 1 (All Curated)
  const p1 = {
    proposal: "Proposal 1",
    style: { mode: "Mode 1 (Curated)", family: "キュレーション", item: "キュレーション" },
    color: { mode: "Mode 1 (Curated)", family: "キュレーション", item: "キュレーション" },
    skeleton: { mode: "Mode 1 (Curated)", family: "キュレーション", item: "キュレーション" },
    containment: { mode: "Mode 1 (Curated)", result: "キュレーション" },
    density: { mode: "Mode 1 (Curated)", result: "キュレーション" },
    typography: { mode: "Mode 1 (Curated)", result: "キュレーション" },
  };

  // Proposal 2: Style=Mode 3 (Family-Lottery / Item-Curated), Color=Mode 2 (Family-Curated / Item-Lottery), others=Mode 1
  const p2StyleFamily = choice(styleFamilies);
  const availPalettes = palettes.filter((p) => !shownPalettes.has(p.name));
  let p2ColorItem = "キュレーションで決めたファミリー内から抽選 (--p2-color-family 未指定)";
  if (args.p2ColorFamily) {
    const pool = availPalettes.filter((p) => p.family.toLowerCase() === args.p2ColorFamily.toLowerCase());
    const picked = choice(pool);
    p2ColorItem = picked ? `${picked.name} (${picked.polarity})` : "該当ファミリーに未表示パレットなし";
  }
  const p2 = {
    proposal: "Proposal 2",
    style: { mode: "Mode 3 (Family-Lottery / Item-Curated)", family: p2StyleFamily, item: "キュレーション" },
    color: { mode: "Mode 2 (Family-Curated / Item-Lottery)", family: args.p2ColorFamily || "キュレーション", item: p2ColorItem },
    skeleton: { mode: "Mode 1 (Curated)", family: "キュレーション", item: "キュレーション" },
    containment: { mode: "Mode 1 (Curated)", result: "キュレーション" },
    density: { mode: "Mode 1 (Curated)", result: "キュレーション" },
    typography: { mode: "Mode 1 (Curated)", result: "キュレーション" },
  };

  // Proposal 3: Style=Mode 2 (Family-Curated / Item-Lottery), Color=Mode 3 (Family-Lottery / Item-Curated),
  // Skeleton=Mode 2, Containment=Mode 4, Density=Mode 4, Typography=Mode 2
  let p3StyleItem = "キュレーションで決めたファミリー内から抽選 (--p3-style-family 未指定)";
  if (args.p3StyleFamily) {
    const pool = availStyles.filter((s) => s.family.toLowerCase() === args.p3StyleFamily.toLowerCase());
    const picked = choice(pool);
    p3StyleItem = picked ? `${picked.name} [${picked.slug}]` : "該当ファミリーに未表示スタイルなし";
  }
  const paletteFamilies = [...new Set(availPalettes.map((p) => p.family))];
  const p3ColorFamily = choice(paletteFamilies);

  const availSkeletons = skeletons.filter((sk) => !shownSkeletons.has(sk.name));
  let p3SkeletonItem = "キュレーションで決めたファミリー内から抽選 (--p3-skeleton-family 未指定)";
  if (args.p3SkeletonFamily) {
    const pool = availSkeletons.filter((sk) => sk.family.toLowerCase() === args.p3SkeletonFamily.toLowerCase());
    const picked = choice(pool);
    p3SkeletonItem = picked ? `${picked.name} (${picked.cutFamilies.join(", ")})` : "該当ファミリーに未表示骨格なし";
  }
  const p3Type = choice(typographies);

  const p3 = {
    proposal: "Proposal 3",
    style: { mode: "Mode 2 (Family-Curated / Item-Lottery)", family: args.p3StyleFamily || "キュレーション", item: p3StyleItem },
    color: { mode: "Mode 3 (Family-Lottery / Item-Curated)", family: p3ColorFamily, item: "キュレーション" },
    skeleton: { mode: "Mode 2 (Family-Curated / Item-Lottery)", family: args.p3SkeletonFamily || "キュレーション", item: p3SkeletonItem },
    containment: { mode: "Mode 4 (Full-Lottery)", result: drawContainment() },
    density: { mode: "Mode 4 (Full-Lottery)", result: drawDensity() },
    typography: { mode: "Mode 2 (Family-Curated / Item-Lottery)", result: `${p3Type.name} (Scale ${p3Type.scale})` },
  };

  // Proposal 4: All Mode 4 (Full-Lottery across remaining items)
  const p4StylePool = availStyles.filter((s) => s.family !== p2StyleFamily && s.family !== args.p3StyleFamily);
  const p4Style = choice(p4StylePool.length ? p4StylePool : availStyles);
  const p4CutFilter = args.cutFamilies || (p4Style ? p4Style.cutFamilies : null);
  const p4SkelPool = p4CutFilter && p4CutFilter.length
    ? availSkeletons.filter((sk) => sk.cutFamilies.some((cf) => p4CutFilter.includes(cf)))
    : availSkeletons;
  const p4Skel = choice(p4SkelPool);
  const p4Type = choice(typographies.filter((t) => !p3Type || t.name !== p3Type.name));

  const p4 = {
    proposal: "Proposal 4",
    style: {
      mode: "Mode 4 (Full-Lottery)",
      family: p4Style ? p4Style.family : null,
      item: p4Style ? `${p4Style.name} [${p4Style.slug}]` : null,
    },
    color: {
      mode: "Mode 4 (Style-Linked Color Lottery)",
      family: p4Style ? `Style-Linked (${p4Style.slug})` : "Catalog Procedural",
      item: drawOklchSeed(p4Style ? p4Style.slug : null),
    },
    skeleton: {
      mode: "Mode 4 (Style-Bounded Lottery)",
      family: p4Skel ? p4Skel.family : "Mode B Mathematical Synthesis",
      item: p4Skel ? `${p4Skel.name} (${p4Skel.cutFamilies.join(", ")})` : "Mode B (Cut-Family適合骨格なしのため数理合成)",
    },
    containment: { mode: "Mode 4 (Full-Lottery)", result: drawContainment() },
    density: { mode: "Mode 4 (Full-Lottery)", result: drawDensity() },
    typography: { mode: "Mode 4 (Full-Lottery)", result: p4Type ? `${p4Type.name} (Scale ${p4Type.scale})` : null },
  };

  return { phase: 2, proposals: [p1, p2, p3, p4] };
}

function runPhase3(args, state) {
  const palettes = loadPalettes();
  const typographies = loadTypographySystems();
  const shownPalettes = new Set(state.shownPalettes || state.shown_palettes || []);
  const availPalettes = palettes.filter((p) => !shownPalettes.has(p.name));
  const paletteFamilies = [...new Set(availPalettes.map((p) => p.family))];

  const fillModes = ["solid_tonal", "gradient_directed", "photo_clip", "pattern_hatch", "void_canvas"];
  const edgeModes = ["none", "hairline", "heavy_rule", "inset_frame"];
  const lineStyles = ["solid", "dashed", "dotted", "double"];
  const adjacencyModes = ["strict_distinct", "tonal_step", "shared_unified"];
  const logoFinishes = ["flat_monochrome", "embossed_foil", "ink_stamp_bleed", "specular_rim_glass", "kinetic_variable"];

  const p1 = {
    proposal: "Proposal 1",
    color: { mode: "Mode 1 (Curated)", family: "キュレーション", item: "キュレーション" },
    faceFillEdge: { mode: "Mode 1 (Curated)", result: "キュレーション" },
    typography: { mode: "Mode 1 (Curated)", result: "キュレーション" },
    logoUiFinish: { mode: "Mode 1 (Curated)", result: "キュレーション" },
  };

  let p2ColorItem = "キュレーションで決めたファミリー内から抽選 (--p3-color-family 未指定)";
  if (args.p3ColorFamily) {
    const pool = availPalettes.filter((p) => p.family.toLowerCase() === args.p3ColorFamily.toLowerCase());
    const picked = choice(pool);
    p2ColorItem = picked ? `${picked.name} (${picked.polarity})` : "該当ファミリーに未表示パレットなし";
  }

  const p2 = {
    proposal: "Proposal 2",
    color: { mode: "Mode 2 (Family-Curated / Item-Lottery)", family: args.p3ColorFamily || "キュレーション", item: p2ColorItem },
    faceFillEdge: {
      mode: "Mode 2 (Family-Curated / Item-Lottery)",
      result: `fill_mode=キュレーション, edge_mode=${choice(edgeModes)}, line_style=${choice(lineStyles)}`,
    },
    typography: { mode: "Mode 1 (Curated)", result: "キュレーション" },
    logoUiFinish: { mode: "Mode 1 (Curated)", result: "キュレーション" },
  };

  const p3ColorFamily = choice(paletteFamilies);
  const p3Type = choice(typographies);
  const p3 = {
    proposal: "Proposal 3",
    color: { mode: "Mode 3 (Family-Lottery / Item-Curated)", family: p3ColorFamily, item: "キュレーション" },
    faceFillEdge: {
      mode: "Mode 3 (Family-Lottery / Item-Curated)",
      result: `fill_mode=${choice(fillModes)}, edge_mode=キュレーション, adjacency_mode=キュレーション`,
    },
    typography: { mode: "Mode 2 (Family-Curated / Item-Lottery)", result: `${p3Type.name} (Scale ${p3Type.scale})` },
    logoUiFinish: { mode: "Mode 2 (Family-Curated / Item-Lottery)", result: choice(logoFinishes) },
  };

  const p4Type = choice(typographies.filter((t) => !p3Type || t.name !== p3Type.name));
  const p4 = {
    proposal: "Proposal 4",
    color: {
      mode: "Mode 4 (Style-Linked Color Lottery)",
      family: args.lockedStyle ? `Style-Linked (${args.lockedStyle})` : "Catalog Procedural",
      item: drawOklchSeed(args.lockedStyle || null),
    },
    faceFillEdge: {
      mode: "Mode 4 (Full-Lottery)",
      result: `fill_mode=${choice(fillModes)}, edge_mode=${choice(edgeModes)}, line_style=${choice(lineStyles)}, adjacency_mode=${choice(adjacencyModes)}`,
    },
    typography: { mode: "Mode 4 (Full-Lottery)", result: `${p4Type.name} (Scale ${p4Type.scale})` },
    logoUiFinish: { mode: "Mode 4 (Full-Lottery)", result: choice(logoFinishes) },
  };

  return {
    phase: 3,
    lockedStyle: args.lockedStyle || "（Phase 2 選択スタイル）",
    proposals: [p1, p2, p3, p4],
  };
}

function formatText(out) {
  const lines = [];
  lines.push(`=== Phase ${out.phase} 抽選結果 ===`);
  if (out.lockedStyle) lines.push(`Locked Style: ${out.lockedStyle}`);
  for (const p of out.proposals) {
    lines.push(`\n[${p.proposal}]`);
    if (out.phase === 2) {
      lines.push(`  1. Style        [${p.style.mode}]: Family=${p.style.family} | Item=${p.style.item}`);
      lines.push(`  2. Color        [${p.color.mode}]: Family=${p.color.family} | Item=${p.color.item}`);
      lines.push(`  3. Skeleton     [${p.skeleton.mode}]: Family=${p.skeleton.family} | Item=${p.skeleton.item}`);
      lines.push(`  4. Containment  [${p.containment.mode}]: ${p.containment.result}`);
      lines.push(`  5. Density      [${p.density.mode}]: ${p.density.result}`);
      lines.push(`  6. Typography   [${p.typography.mode}]: ${p.typography.result}`);
    } else {
      lines.push(`  1. Color        [${p.color.mode}]: Family=${p.color.family} | Item=${p.color.item}`);
      lines.push(`  2. FaceFillEdge [${p.faceFillEdge.mode}]: ${p.faceFillEdge.result}`);
      lines.push(`  3. Typography   [${p.typography.mode}]: ${p.typography.result}`);
      lines.push(`  4. Logo/UIFinish[${p.logoUiFinish.mode}]: ${p.logoUiFinish.result}`);
    }
  }
  return lines.join("\n");
}

const args = parseArgs(process.argv);
const state = loadState(args.statePath);
const result = args.phase === 3 ? runPhase3(args, state) : runPhase2(args, state);

if (args.json) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(formatText(result));
}
