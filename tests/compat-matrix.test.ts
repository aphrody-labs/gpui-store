import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  buildCompatMatrix,
  extractGithubRepo,
  renderCompatibilityMarkdown,
  type ProjectsCatalog,
} from "../scripts/compat-matrix.ts";

const ROOT = resolve(import.meta.dir, "..");

describe("gpui-store compatibility matrix", () => {
  test("extractGithubRepo parses root and subpath GitHub URLs", () => {
    expect(
      extractGithubRepo("https://github.com/aphrody-labs/aphrody-kit"),
    ).toBe("aphrody-labs/aphrody-kit");
    expect(
      extractGithubRepo(
        "https://github.com/zed-industries/zed/tree/main/crates/gpui_web",
      ),
    ).toBe("zed-industries/zed");
    expect(extractGithubRepo("https://gpui.rs")).toBeNull();
  });

  test("projects.json includes Aphrody Labs stack and builds deterministic matrix", () => {
    const catalog = JSON.parse(
      readFileSync(resolve(ROOT, "projects.json"), "utf8"),
    ) as ProjectsCatalog;
    const matrix = buildCompatMatrix(catalog);

    expect(matrix.summary.totalProjects).toBe(catalog.projects.length);
    expect(matrix.summary.byTier["aphrody-labs"]).toBeGreaterThanOrEqual(3);

    const craft = matrix.entries.find((e) => e.name === "aphrody-craft-gpui");
    expect(craft).toBeDefined();
    expect(craft?.category).toBe("Libraries");
    expect(craft?.tier).toBe("aphrody-labs");
    expect(craft?.gpuiWebReadiness).toBe("web-native");
    expect(craft?.signals).toContain("wasm-web");
    expect(craft?.signals).toContain("headless");

    const md = renderCompatibilityMarkdown(matrix);
    expect(md).toContain("# GPUI Ecosystem Compatibility Matrix");
    expect(md).toContain("aphrody-craft-gpui");
    expect(md).toContain("Aphrody");
    expect(md).toContain("nie");
  });

  test("checked-in compat-matrix.json and COMPATIBILITY.md match projects.json", () => {
    const catalog = JSON.parse(
      readFileSync(resolve(ROOT, "projects.json"), "utf8"),
    ) as ProjectsCatalog;
    const matrix = buildCompatMatrix(catalog);
    const onDiskJson = readFileSync(
      resolve(ROOT, "compat-matrix.json"),
      "utf8",
    );
    const onDiskMd = readFileSync(resolve(ROOT, "COMPATIBILITY.md"), "utf8");

    expect(onDiskJson).toBe(`${JSON.stringify(matrix, null, 2)}\n`);
    expect(onDiskMd).toBe(renderCompatibilityMarkdown(matrix));
  });
});
