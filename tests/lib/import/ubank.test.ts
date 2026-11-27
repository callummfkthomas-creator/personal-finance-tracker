import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { parseDateWithFormat } from "@/lib/dates";
import { parseCsv } from "@/lib/import/csv";
import { detectDateFormat, detectProfile } from "@/lib/import/detect";
import { buildPreview } from "@/lib/import/preview";
import { BUILTIN_PROFILES } from "@/lib/import/profiles";

const text = fs.readFileSync("tests/fixtures/ubank.csv", "utf8");

describe("written-month dates", () => {
  it.each([
    ["01 Oct 2026", "2026-10-01"],
    ["1 Oct 2026", "2026-10-01"],
    ["14-Feb-26", "2026-02-14"],
    ["3 September 2026", "2026-09-03"],
    ["29 Feb 2028", "2028-02-29"],
  ])("%s → %s, whatever the numeric format", (raw, iso) => {
    expect(parseDateWithFormat(raw, "DMY")).toBe(iso);
    expect(parseDateWithFormat(raw, "MDY")).toBe(iso);
  });
  it("rejects impossible or unknown months", () => {
    expect(parseDateWithFormat("31 Feb 2026", "DMY")).toBeNull();
    expect(parseDateWithFormat("01 Foo 2026", "DMY")).toBeNull();
  });
  it("is never ambiguous", () =>
    expect(detectDateFormat(["01 Oct 2026", "02 Oct 2026"])).toEqual({
      format: "DMY",
      ambiguous: false,
    }));
});

describe("ubank", () => {
  it("is recognised from its header row", () =>
    expect(detectProfile(parseCsv(text).headers, BUILTIN_PROFILES)?.name).toBe(
      "ubank",
    ));

  it("imports dates, signs and balances without questions", () => {
    const p = buildPreview("ubank.csv", text, BUILTIN_PROFILES);
    expect(p.detectedProfile).toBe(true);
    expect(p.dateFormat.ambiguous).toBe(false);
    expect(p.errors).toEqual([]);
    expect(p.rows.map((r) => [r.date, r.amountCents, r.balanceCents])).toEqual([
      ["2026-10-01", 210000, 260000],
      ["2026-10-02", -8415, 251585],
      ["2026-10-03", -35000, 216585],
      ["2026-10-14", -650, 215935],
    ]);
  });

  it("also reads day-first numeric dates", () => {
    const numeric = text.replace("14 Oct 2026", "14/10/2026");
    const p = buildPreview("ubank.csv", numeric, BUILTIN_PROFILES);
    expect(p.rows[3].date).toBe("2026-10-14");
  });
});
