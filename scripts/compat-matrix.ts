#!/usr/bin/env bun
/**
 * Generate machine-readable `compat-matrix.json` and human-readable
 * `COMPATIBILITY.md` from `projects.json` without mutating upstream
 * `projects.schema.json` constraints.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

export type ProjectCategory = "Apps" | "Libraries" | "Tooling" | "Resources";

export interface CatalogProject {
  name: string;
  category: ProjectCategory;
  subcategory?: string;
  url: string;
  image?: string;
  description: string;
}

export interface ProjectsCatalog {
  $schema?: string;
  projects: CatalogProject[];
}

export type CapabilitySignal =
  | "wgpu"
  | "wasm-web"
  | "mcp-agent"
  | "components"
  | "terminal"
  | "editor-ide"
  | "database"
  | "media-creative"
  | "mobile"
  | "headless";

export type GpuiWebReadiness =
  | "web-native"
  | "wgpu-portable"
  | "headless-portable"
  | "desktop-bound"
  | "non-code";

export type EcosystemTier = "aphrody-labs" | "zed-official" | "community";

export interface MatrixEntry {
  name: string;
  category: ProjectCategory;
  subcategory: string | null;
  url: string;
  githubRepo: string | null;
  tier: EcosystemTier;
  gpuiWebReadiness: GpuiWebReadiness;
  signals: CapabilitySignal[];
}

export interface CompatMatrixSummary {
  totalProjects: number;
  byCategory: Record<ProjectCategory, number>;
  byReadiness: Record<GpuiWebReadiness, number>;
  byTier: Record<EcosystemTier, number>;
  bySignal: Record<CapabilitySignal, number>;
}

export interface CompatMatrix {
  schemaVersion: number;
  source: "projects.json";
  summary: CompatMatrixSummary;
  entries: MatrixEntry[];
}

const SIGNAL_PATTERNS: ReadonlyArray<[CapabilitySignal, RegExp]> = [
  [
    "wgpu",
    /\b(wgpu|webgpu|wgsl|shader|metal|vulkan|directx|gpu-accelerated)\b/i,
  ],
  [
    "wasm-web",
    /\b(wasm|webassembly|gpui_web|browser|webgpu|webgl|web\s+app)\b/i,
  ],
  [
    "mcp-agent",
    /\b(mcp|agent|agentic|claude|codex|antigravity|llm|ai\b|copilot)\b/i,
  ],
  [
    "components",
    /\b(component|widget|ui\s+kit|theme|design\s+system|shadcn|material|layout|chart|plot|table|markdown)\b/i,
  ],
  ["terminal", /\b(terminal|pty|tty|shell|tmux|ssh|serial)\b/i],
  [
    "editor-ide",
    /\b(editor|ide|workbench|code\s+review|git|diff|hex|notes?)\b/i,
  ],
  [
    "database",
    /\b(sql|sqlite|postgres|mysql|redis|mongo|clickhouse|duckdb|database|db\b)\b/i,
  ],
  [
    "media-creative",
    /\b(audio|video|music|player|image|canvas|paint|3d|emulat|media|podcast|pdf|ebook)\b/i,
  ],
  ["mobile", /\b(ios|android|mobile)\b/i],
  [
    "headless",
    /\b(headless|offscreen|server|daemon|cli|library|crate|binding|ffi)\b/i,
  ],
];

const ALL_SIGNALS: readonly CapabilitySignal[] = SIGNAL_PATTERNS.map(
  ([s]) => s,
);
const ALL_CATEGORIES: readonly ProjectCategory[] = [
  "Apps",
  "Libraries",
  "Tooling",
  "Resources",
];
const ALL_READINESS: readonly GpuiWebReadiness[] = [
  "web-native",
  "wgpu-portable",
  "headless-portable",
  "desktop-bound",
  "non-code",
];
const ALL_TIERS: readonly EcosystemTier[] = [
  "aphrody-labs",
  "zed-official",
  "community",
];

export function extractGithubRepo(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    if (host !== "github.com" && host !== "www.github.com") return null;
    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length < 2) return null;
    const owner = decodeURIComponent(parts[0]!);
    const repo = decodeURIComponent(parts[1]!).replace(/\.git$/, "");
    return owner && repo ? `${owner}/${repo}` : null;
  } catch {
    return null;
  }
}

export function classifyTier(url: string, repo: string | null): EcosystemTier {
  const lower = (repo ?? url).toLowerCase();
  if (lower.startsWith("aphrody-labs/") || lower.includes("aphrody.com")) {
    return "aphrody-labs";
  }
  if (
    lower.startsWith("zed-industries/") ||
    lower.includes("zed.dev") ||
    lower.includes("gpui.rs")
  ) {
    return "zed-official";
  }
  return "community";
}

export function detectSignals(project: CatalogProject): CapabilitySignal[] {
  const haystack = `${project.name} ${project.description} ${project.subcategory ?? ""}`;
  const found: CapabilitySignal[] = [];
  for (const [signal, pattern] of SIGNAL_PATTERNS) {
    if (pattern.test(haystack)) {
      found.push(signal);
    }
  }
  if (
    project.category === "Libraries" &&
    !found.includes("headless") &&
    /\bcrate\b/i.test(haystack)
  ) {
    found.push("headless");
  }
  return found;
}

export function classifyReadiness(
  project: CatalogProject,
  signals: readonly CapabilitySignal[],
): GpuiWebReadiness {
  if (project.category === "Resources") return "non-code";
  if (signals.includes("wasm-web")) return "web-native";
  if (
    project.category === "Libraries" &&
    (signals.includes("wgpu") ||
      signals.includes("components") ||
      signals.includes("headless"))
  ) {
    return "wgpu-portable";
  }
  if (signals.includes("wgpu")) return "wgpu-portable";
  if (project.category === "Libraries" || project.category === "Tooling") {
    return "headless-portable";
  }
  return "desktop-bound";
}

export function buildCompatMatrix(catalog: ProjectsCatalog): CompatMatrix {
  const byCategory = Object.fromEntries(
    ALL_CATEGORIES.map((k) => [k, 0]),
  ) as Record<ProjectCategory, number>;
  const byReadiness = Object.fromEntries(
    ALL_READINESS.map((k) => [k, 0]),
  ) as Record<GpuiWebReadiness, number>;
  const byTier = Object.fromEntries(ALL_TIERS.map((k) => [k, 0])) as Record<
    EcosystemTier,
    number
  >;
  const bySignal = Object.fromEntries(ALL_SIGNALS.map((k) => [k, 0])) as Record<
    CapabilitySignal,
    number
  >;

  const entries: MatrixEntry[] = catalog.projects.map((project) => {
    const githubRepo = extractGithubRepo(project.url);
    const tier = classifyTier(project.url, githubRepo);
    const signals = detectSignals(project);
    const gpuiWebReadiness = classifyReadiness(project, signals);

    byCategory[project.category] += 1;
    byReadiness[gpuiWebReadiness] += 1;
    byTier[tier] += 1;
    for (const s of signals) {
      bySignal[s] += 1;
    }

    return {
      name: project.name,
      category: project.category,
      subcategory: project.subcategory ?? null,
      url: project.url,
      githubRepo,
      tier,
      gpuiWebReadiness,
      signals,
    };
  });

  return {
    schemaVersion: 1,
    source: "projects.json",
    summary: {
      totalProjects: entries.length,
      byCategory,
      byReadiness,
      byTier,
      bySignal,
    },
    entries,
  };
}

function escapeCell(value: string): string {
  return value
    .replaceAll("\\", "\\\\")
    .replaceAll("|", "\\|")
    .replaceAll("\n", " ");
}

export function renderCompatibilityMarkdown(matrix: CompatMatrix): string {
  const { summary, entries } = matrix;
  const lines: string[] = [
    "# GPUI Ecosystem Compatibility Matrix",
    "",
    "> Generated deterministically from `projects.json` by `bun run matrix` (`scripts/compat-matrix.ts`).",
    "> Machine-readable JSON: [`compat-matrix.json`](./compat-matrix.json).",
    "",
    "## Summary",
    "",
    `- **Total catalog entries:** ${summary.totalProjects}`,
    `- **Categories:** Apps (${summary.byCategory.Apps}), Libraries (${summary.byCategory.Libraries}), Tooling (${summary.byCategory.Tooling}), Resources (${summary.byCategory.Resources})`,
    `- **\`gpui_web\` / WGPU readiness:** web-native (${summary.byReadiness["web-native"]}), wgpu-portable (${summary.byReadiness["wgpu-portable"]}), headless-portable (${summary.byReadiness["headless-portable"]}), desktop-bound (${summary.byReadiness["desktop-bound"]}), non-code (${summary.byReadiness["non-code"]})`,
    `- **Ecosystem tiers:** aphrody-labs (${summary.byTier["aphrody-labs"]}), zed-official (${summary.byTier["zed-official"]}), community (${summary.byTier.community})`,
    "",
    "## Capability Signals",
    "",
    "| Signal | Projects |",
    "| --- | ---: |",
    ...ALL_SIGNALS.map(
      (signal) => `| \`${signal}\` | ${summary.bySignal[signal]} |`,
    ),
    "",
    "## Aphrody Labs & Web/WGPU Spotlight",
    "",
    "| Project | Category | Tier | `gpui_web` Readiness | Signals |",
    "| --- | --- | --- | --- | --- |",
  ];

  const spotlight = entries.filter(
    (entry) =>
      entry.tier === "aphrody-labs" ||
      entry.gpuiWebReadiness === "web-native" ||
      entry.signals.includes("wgpu"),
  );

  for (const entry of spotlight) {
    const cat = entry.subcategory
      ? `${entry.category} / ${entry.subcategory}`
      : entry.category;
    const sigs =
      entry.signals.length > 0
        ? entry.signals.map((s) => `\`${s}\``).join(", ")
        : "—";
    lines.push(
      `| [${escapeCell(entry.name)}](${entry.url}) | ${escapeCell(cat)} | \`${entry.tier}\` | \`${entry.gpuiWebReadiness}\` | ${sigs} |`,
    );
  }

  lines.push(
    "",
    "## Full Libraries & Tooling Matrix",
    "",
    "| Project | Category | `gpui_web` Readiness | Signals |",
    "| --- | --- | --- | --- |",
  );

  for (const entry of entries.filter(
    (e) => e.category === "Libraries" || e.category === "Tooling",
  )) {
    const sigs =
      entry.signals.length > 0
        ? entry.signals.map((s) => `\`${s}\``).join(", ")
        : "—";
    lines.push(
      `| [${escapeCell(entry.name)}](${entry.url}) | ${entry.category} | \`${entry.gpuiWebReadiness}\` | ${sigs} |`,
    );
  }

  return `${lines.join("\n")}\n`;
}

if (import.meta.main) {
  const root = resolve(import.meta.dir, "..");
  const projectsPath = resolve(root, "projects.json");
  const matrixJsonPath = resolve(root, "compat-matrix.json");
  const matrixMdPath = resolve(root, "COMPATIBILITY.md");
  const checkOnly = Bun.argv.includes("--check");

  const catalog = JSON.parse(
    readFileSync(projectsPath, "utf8"),
  ) as ProjectsCatalog;
  const matrix = buildCompatMatrix(catalog);
  const expectedJson = `${JSON.stringify(matrix, null, 2)}\n`;
  const expectedMd = renderCompatibilityMarkdown(matrix);

  if (checkOnly) {
    const currentJson = readFileSync(matrixJsonPath, "utf8");
    const currentMd = readFileSync(matrixMdPath, "utf8");
    if (currentJson !== expectedJson || currentMd !== expectedMd) {
      console.error(
        "compat-matrix.json / COMPATIBILITY.md are out of date. Run `bun run matrix`.",
      );
      process.exit(1);
    }
    console.log(
      `compat-matrix is current (${matrix.summary.totalProjects} projects, ${matrix.summary.byTier["aphrody-labs"]} Aphrody Labs).`,
    );
  } else {
    writeFileSync(matrixJsonPath, expectedJson);
    writeFileSync(matrixMdPath, expectedMd);
    console.log(
      `Generated compat-matrix.json & COMPATIBILITY.md (${matrix.summary.totalProjects} projects, ${matrix.summary.byTier["aphrody-labs"]} Aphrody Labs).`,
    );
  }
}
